import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { stripVTControlCharacters } from 'node:util';
import { chromium } from 'playwright';
import { resizeHtmlText } from './text-resize.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.resolve(root, process.env.AUDIT_FIGURES_OUTPUT || 'qa/output/figures/figures.json');
const screenshots = path.dirname(output);
const port = Number(process.env.AUDIT_FIGURES_PORT || 4535);
const baseURL = `http://127.0.0.1:${port}`;
const toolNames = { belastungsverlauf: 'Belastungsverlauf', ee: 'Wenn Belastung Gespräche verändert', saeulen: 'Säulen-Check' };
const targets = [
  { id: 'm2-eisberg', route: '/module/2' },
  { id: 'm2-hypervigilanz', route: '/module/2' },
  { id: 'm3-zwei-linien', route: '/module/3', noSvgText: true, lines: '.zwei-linien-svg > path' },
  { id: 'm4-reservoir', route: '/module/4' },
  { id: 'm5-loyalitaetsknoten', route: '/module/5', noSvgText: true, lines: '.knoten-svg > path' },
  { id: 'm7-stuetzen', route: '/module/7' },
  { id: 'tool-belastung-single', tool: 'belastungsverlauf', state: 'single', selector: '.phasen-figure', noSvgText: true, lines: '.belastung-chart path' },
  { id: 'tool-belastung-multiple', tool: 'belastungsverlauf', state: 'multiple', selector: '.phasen-figure', noSvgText: true, lines: '.belastung-chart path' },
  { id: 'tool-ee-experience', tool: 'ee', state: 'experience', selector: '.tool-overlay-card', noSvgText: true },
  { id: 'tool-ee-help', tool: 'ee', state: 'help', selector: '.tool-overlay-card', noSvgText: true },
  { id: 'tool-saeulen-result', tool: 'saeulen', state: 'result', selector: '.selbsttest-result' },
  { id: 'tool-saeulen-choice', tool: 'saeulen', state: 'choice', selector: '.selbsttest-result' },
];
const scenarios = [
  ...[320, 360, 768, 1440].flatMap(width => [100, 200].map(textZoom => ({ width, textZoom, forcedColors: 'none' }))),
  ...[100, 200].map(textZoom => ({ width: 360, textZoom, forcedColors: 'active' })),
];
const report = {
  startedAt: new Date().toISOString(),
  scope: 'Built SPA: six module figures and changed burden/aspects/pillars tools; 320/360/768/1440 CSS px, 100/200% actual HTML font enlargement; Chromium forced-colors at 360px and 100/200%.',
  thresholds: { minimumHtmlTextPx: 13, tolerancePx: 1, htmlTextAt200PercentPx: 26 },
  limitations: {
    humanReview: 'Measurements and screenshots are evidence for a later visual review. They do not establish readability, comprehension, clinical correctness or layperson approval.',
    assistiveTechnology: 'No real screenreader or OS high-contrast session. Forced colors are Chromium emulation; CSS colors and dash patterns are measured, not a complete perceptual contrast assessment.',
    svgText: 'Effective SVG font size is the computed font size multiplied by the screen transformation. SVG fonts are not enlarged by resizeHtmlText. Legacy SVG label sizes are observations; repaired M3/M5/burden/aspects must contain no SVG text.',
    reflow: 'Checks horizontal geometry and text clipping in the selected region. Vertical scrolling is allowed. Screenshot metadata identifies the visible panel; a tool screenshot may show only a scrollable portion.',
    access: 'No production-host, redirect, 404, authentication or cross-browser claim. Other audit scripts cover full-site and tool keyboard behavior.',
    threshold: '13px is a project review threshold, not a claim that WCAG defines a universal minimum font size.',
  },
  checks: [], failures: [], observations: [], textResizeProofs: [], screenshots: [],
};
let browser;
let server;
let serverClosed;
let stopping = false;
let serverFailure;
let serverOutput = '';
let buildBefore;
function record(name, target, scenario, passed, details = {}) {
  const check = { name, target: target?.id || 'runner', ...scenario, passed, ...details };
  report.checks.push(check);
  if (!passed) report.failures.push(check);
}

async function buildHash() {
  const files = [];
  async function visit(directory) {
    const entries = (await fs.readdir(directory, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) await visit(file);
      else if (entry.isFile()) files.push({ file: path.relative(path.join(root, 'dist'), file), sha256: createHash('sha256').update(await fs.readFile(file)).digest('hex') });
    }
  }
  await fs.access(path.join(root, 'dist/index.html'));
  await visit(path.join(root, 'dist'));
  return { files: files.length, sha256: createHash('sha256').update(JSON.stringify(files)).digest('hex') };
}

async function startPreview() {
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('AUDIT_FIGURES_PORT must be a valid TCP port');
  server = spawn(process.execPath, [path.join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
  serverClosed = new Promise(resolve => server.once('close', resolve));
  server.stderr.on('data', chunk => { serverOutput += chunk; });
  server.on('error', error => { serverFailure = error; });
  server.on('exit', (code, signal) => { if (!stopping) serverFailure = new Error(`Owned preview exited unexpectedly: code=${code}, signal=${signal}`); });
  await new Promise((resolve, reject) => {
    let announced = '';
    const timer = setTimeout(() => reject(new Error('Owned preview startup timed out')), 15000);
    const fail = error => { clearTimeout(timer); reject(error); };
    server.once('error', fail);
    server.once('exit', (code, signal) => { if (!stopping) fail(new Error(`Owned preview startup failed: code=${code}, signal=${signal}`)); });
    server.stdout.on('data', chunk => {
      serverOutput += chunk;
      announced += chunk;
      if (stripVTControlCharacters(announced).split(/\r?\n/).some(line => line.includes('Local:') && line.includes(baseURL + '/'))) {
        clearTimeout(timer);
        resolve();
      }
    });
  });
  if (serverFailure) throw serverFailure;
  report.preview = { owned: true, baseURL };
}

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Under reduced motion the shared CSS sets a very short transition
    // duration on every element. Its default transition-property is all;
    // changing font size can therefore still produce a transient old value.
    // Wait for actual finite transitions to finish, including transitions
    // generated by the resulting inheritance/container-query recalculation.
    let quietPasses = 0;
    const deadline = performance.now() + 10000;
    for (let pass = 0; pass < 12; pass++) {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const pending = document.getAnimations().filter(animation =>
        animation.playState !== 'finished' && animation.playState !== 'idle'
        && Number.isFinite(animation.effect?.getTiming().iterations)
      );
      if (!pending.length) {
        if (++quietPasses === 2) return;
        continue;
      }
      quietPasses = 0;
      const remaining = deadline - performance.now();
      if (remaining <= 0) throw new Error('Finite layout transitions did not settle');
      let timer;
      try {
        await Promise.race([
          Promise.allSettled(pending.map(animation => animation.finished)),
          new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Finite layout transitions timed out')), remaining); }),
        ]);
      } finally {
        clearTimeout(timer);
      }
    }
    throw new Error('Layout kept generating finite transitions');
  });
}

async function enlargeAndVerify(page, target, scenario) {
  // Retain element identities and independent pre-transform measurements.
  // The helper's immediate readings are diagnostic, not the final proof.
  await page.evaluate(() => {
    window.__figureFontAuditBaseline = [...document.querySelectorAll('body, body *')]
      .filter(element => element instanceof HTMLElement)
      .map(element => ({ element, original: Number.parseFloat(getComputedStyle(element).fontSize) }));
  });
  const immediate = await resizeHtmlText(page, scenario.textZoom);
  await settle(page);
  const proof = await page.evaluate(percent => {
    const baseline = window.__figureFontAuditBaseline;
    const hiddenReason = element => {
      if (!element.isConnected) return 'detached';
      // Closed native details can retain layout rectangles/computed values
      // for their undisplayed body. Only the first direct summary and its
      // descendants are displayed. Keep that summary in the audit and walk
      // every ancestor so an open inner details cannot bypass a closed outer.
      for (let ancestor = element.parentElement; ancestor; ancestor = ancestor.parentElement) {
        if (ancestor.tagName !== 'DETAILS' || ancestor.open) continue;
        const summary = [...ancestor.children].find(child => child.tagName === 'SUMMARY');
        if (!summary?.contains(element)) return 'closed-details';
      }
      if (!element.getClientRects().length) return 'no-layout-rectangle';
      if (['hidden', 'collapse'].includes(getComputedStyle(element).visibility)) return 'css-visibility';
      return null;
    };
    const excludedClosedDetails = baseline.filter(({ element }) => hiddenReason(element) === 'closed-details');
    const measurements = baseline.filter(({ element }) => hiddenReason(element) === null)
      .map(({ element, original }) => ({
        tag: element.tagName, className: element.className,
        expected: original * percent / 100,
        actual: Number.parseFloat(getComputedStyle(element).fontSize),
        text: element.textContent.trim().replace(/\s+/g, ' ').slice(0, 120),
      }));
    const failures = measurements.filter(({ expected, actual }) => Math.abs(expected - actual) > .1);
    const known = new Set(baseline.map(({ element }) => element));
    const untrackedVisibleElements = [...document.querySelectorAll('body, body *')]
      .filter(element => element instanceof HTMLElement && hiddenReason(element) === null && !known.has(element)).length;
    delete window.__figureFontAuditBaseline;
    return {
      method: 'Each computed HTML font doubled from an independent baseline; verification after finite CSS transitions and two quiet animation-frame passes; only displayed content, preserving first summaries of closed details; unchanged 0.1px tolerance',
      measuredElements: measurements.length, failedEnlargements: failures.length,
      untrackedVisibleElements, failures,
      closedDetailsExcludedElements: excludedClosedDetails.length,
      closedDetailsExcludedSamples: excludedClosedDetails.slice(0, 8).map(({ element }) => ({ tag: element.tagName, text: element.textContent.trim().replace(/\s+/g, ' ').slice(0, 120) })),
    };
  }, scenario.textZoom);
  report.textResizeProofs.push({ target: target.id, ...scenario, ...proof, immediateHelperMeasurement: immediate });
  record('text-resize/verified', target, scenario, proof.measuredElements > 0 && proof.failedEnlargements === 0 && proof.untrackedVisibleElements === 0, proof);
}

async function openTarget(page, target) {
  const expectedAnswers = [];
  await page.goto(baseURL + (target.route || '/werkzeuge'), { waitUntil: 'networkidle' });
  await settle(page);
  if (target.tool) {
    await page.locator(`.tool-card-lg#${target.tool}`).click();
    // Wait for the named loaded tool, not its temporary loading dialog.
    const dialog = page.getByRole('dialog', { name: toolNames[target.tool], exact: true });
    await dialog.waitFor();
    if (target.tool === 'belastungsverlauf' && target.state === 'multiple') {
      await dialog.getByRole('button', { name: 'Weitere mögliche Verläufe', exact: true }).click();
      await dialog.getByRole('button', { name: 'Wiederkehr', exact: true }).focus();
      await page.keyboard.press('Enter');
    } else if (target.tool === 'ee' && target.state === 'help') {
      await dialog.getByRole('button', { name: 'Erschöpfung', exact: true }).click();
      await dialog.getByRole('tab', { name: 'Mögliche Erfahrung', exact: true }).focus();
      await page.keyboard.press('ArrowRight');
    } else if (target.tool === 'saeulen') {
      await dialog.getByRole('button', { name: /Beginnen/ }).click();
      // Deliberately varied answers: the audit expects eight verbatim answers,
      // never a calculated total or a programmatically selected priority.
      for (let index = 0; index < 8; index++) {
        const choice = dialog.locator('.selbsttest-opt').nth(index % 4);
        expectedAnswers.push((await choice.innerText()).trim());
        await choice.click();
      }
      await dialog.locator('.selbsttest-result').waitFor();
      if (target.state === 'choice') await dialog.getByRole('radio', { name: 'Beziehungen', exact: true }).check();
    }
  }
  const region = page.locator(target.selector || `[data-visual-id="${target.id}"]`);
  await region.waitFor();
  return { region, expectedAnswers };
}

async function measurements(region) {
  return region.evaluate(element => {
    const viewport = document.documentElement.clientWidth;
    const visible = node => node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden' && getComputedStyle(node).display !== 'none';
    const short = value => value.trim().replace(/\s+/g, ' ').slice(0, 160);
    const text = [];
    const horizontalClipping = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const parent = node.parentElement;
      if (!(parent instanceof HTMLElement) || !node.textContent.trim() || !visible(parent)) continue;
      const style = getComputedStyle(parent);
      const range = document.createRange();
      range.selectNodeContents(node);
      const boxes = [...range.getClientRects()].filter(box => box.width > 0 && box.height > 0);
      if (!boxes.length) continue;
      text.push({ text: short(node.textContent), fontPx: parseFloat(style.fontSize), tag: parent.tagName, className: parent.className, color: style.color });
      for (const box of boxes) {
        if (box.left < -1 || box.right > viewport + 1) horizontalClipping.push({ text: short(node.textContent), reason: 'outside viewport horizontally', left: box.left, right: box.right });
        for (let ancestor = parent; ancestor; ancestor = ancestor.parentElement) {
          const css = getComputedStyle(ancestor);
          if (!['hidden', 'clip', 'auto', 'scroll'].includes(css.overflowX)) continue;
          const clip = ancestor.getBoundingClientRect();
          if (box.left < clip.left - 1 || box.right > clip.right + 1) {
            horizontalClipping.push({ text: short(node.textContent), reason: 'outside horizontal clipping ancestor', ancestor: ancestor.className, left: box.left, right: box.right, clipLeft: clip.left, clipRight: clip.right });
            break;
          }
        }
      }
    }
    const svgText = [...element.querySelectorAll('svg text')].filter(visible).map(node => {
      const matrix = node.getScreenCTM();
      const scale = matrix ? Math.hypot(matrix.a, matrix.b) : null;
      const nominalFontPx = parseFloat(getComputedStyle(node).fontSize);
      return { text: short(node.textContent), nominalFontPx, screenScale: scale, effectiveFontPx: scale === null ? null : nominalFontPx * scale };
    });
    const svgBoxes = [...element.querySelectorAll('svg')].filter(visible).map(node => {
      const box = node.getBoundingClientRect();
      return { className: node.getAttribute('class'), width: box.width, height: box.height, left: box.left, right: box.right };
    });
    const regionBox = element.getBoundingClientRect();
    const longText = element.querySelector('.figure-text');
    return {
      viewport, pageScrollWidth: document.documentElement.scrollWidth,
      region: { width: regionBox.width, height: regionBox.height, left: regionBox.left, right: regionBox.right, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth },
      htmlText: text, minimumHtmlFontPx: Math.min(...text.map(entry => entry.fontPx)),
      horizontalClipping, svgText, svgBoxes,
      textAlternative: longText ? { visible: Boolean(visible(longText)), characters: longText.textContent.trim().length, id: longText.id } : null,
      describedBy: element.getAttribute('aria-describedby'),
    };
  });
}

async function checkLines(region, target, scenario) {
  if (!target.lines) return;
  const details = await region.locator(target.lines).evaluateAll(nodes => nodes.map(node => {
    const css = getComputedStyle(node);
    return { stroke: css.stroke, strokeWidth: parseFloat(css.strokeWidth), strokeOpacity: parseFloat(css.strokeOpacity), opacity: parseFloat(css.opacity), dasharray: css.strokeDasharray, vectorEffect: css.vectorEffect };
  }));
  const expectedCount = target.id === 'tool-belastung-single' ? 1 : target.id === 'tool-belastung-multiple' ? 3 : 2;
  record('line-encoding', target, scenario, details.length === expectedCount && new Set(details.map(line => line.dasharray)).size === expectedCount, { expectedCount, lines: details });
  if (scenario.forcedColors === 'active') {
    record('forced-colors/line-styles', target, scenario, details.every(line => line.stroke !== 'none' && !line.stroke.startsWith('url(') && line.strokeWidth > 0 && line.opacity === 1 && line.strokeOpacity === 1), { lines: details });
  }
}

async function toolChecks(page, target, scenario, expectedAnswers) {
  if (!target.tool) return;
  const dialog = page.getByRole('dialog');
  if (target.tool === 'belastungsverlauf') {
    const toggles = await dialog.locator('.belastung-toggle button').evaluateAll(nodes => nodes.map(node => ({ text: node.textContent.trim(), pressed: node.getAttribute('aria-pressed') })));
    record('tool/mode-state', target, scenario, toggles.length === 2 && toggles[0].pressed === String(target.state === 'single') && toggles[1].pressed === String(target.state === 'multiple'), { toggles });
    const legends = await dialog.locator('.figure-legend li').allTextContents();
    record('tool/visible-legend', target, scenario, legends.length === (target.state === 'multiple' ? 3 : 1), { legends });
  } else if (target.tool === 'ee') {
    const options = await dialog.locator('.ee-node').evaluateAll(nodes => nodes.map(node => ({ text: node.textContent.trim(), pressed: node.getAttribute('aria-pressed') })));
    const selected = options.filter(option => option.pressed === 'true');
    record('tool/independent-aspect-choice', target, scenario, options.length === 4 && options.every(option => ['true', 'false'].includes(option.pressed)) && selected.length === 1 && selected[0].text === (target.state === 'help' ? 'Erschöpfung' : 'Schuldgefühle'), { options });
    if (target.state === 'help') record('tool/keyboard-tab-state', target, scenario, await dialog.getByRole('tab', { name: 'Was helfen kann', exact: true }).getAttribute('aria-selected') === 'true');
  } else if (target.tool === 'saeulen') {
    const answers = await dialog.locator('.saeulen-answer-group dd').allTextContents();
    const checked = await dialog.locator('.saeulen-focus input:checked').count();
    const expectedChecked = target.state === 'choice' ? 1 : 0;
    record('tool/verbatim-answers-without-score', target, scenario, answers.length === 8 && expectedAnswers.length === 8 && answers.every((answer, index) => answer.trim() === expectedAnswers[index]) && await dialog.locator('.saeulen-answer-group').count() === 4 && await dialog.locator('.saeulen-result-score, .saeulen-result-bar, .saeulen-result-col').count() === 0 && checked === expectedChecked, { answers, expectedAnswers, checked, expectedChecked });
  }
}

async function capture(page, region, target, scenario) {
  if (![360, 1440].includes(scenario.width)) return;
  const prefix = `${target.id}-${scenario.width}-${scenario.textZoom}-${scenario.forcedColors === 'active' ? 'forced' : 'normal'}`;
  if (!target.tool) {
    // Full-element screenshots of figures taller than the viewport capture
    // the sticky navigation across the middle of the exported figure. Use
    // genuine viewport crops below that navigation, with consecutive parts.
    // No page CSS, sticky positioning or figure dimensions are modified.
    let offset = 0;
    for (let part = 1; part <= 20; part++) {
      await region.evaluate((node, offset) => {
        const navigation = document.querySelector('.module-mobile-nav');
        const reserve = navigation?.getClientRects().length ? navigation.getBoundingClientRect().height + 16 : 0;
        window.scrollTo({ top: window.scrollY + node.getBoundingClientRect().top + offset - reserve, behavior: 'instant' });
      }, offset);
      await settle(page);
      const geometry = await region.evaluate(node => {
        const box = node.getBoundingClientRect();
        const navigation = document.querySelector('.module-mobile-nav');
        const navigationBottom = navigation?.getClientRects().length ? Math.max(0, navigation.getBoundingClientRect().bottom) : 0;
        const x = Math.max(0, box.left);
        const y = Math.max(0, box.top, navigationBottom);
        const width = Math.min(innerWidth, box.right) - x;
        const height = Math.min(innerHeight, box.bottom) - y;
        return { clip: { x, y, width, height }, coveredUntil: y + height - box.top, figureHeight: box.height, scrollY, navigationBottom };
      });
      if (geometry.clip.width <= 0 || geometry.clip.height <= 0 || geometry.coveredUntil <= offset + .5) throw new Error('Figure viewport crop made no progress');
      const file = `${prefix}-part-${String(part).padStart(2, '0')}.png`;
      await page.screenshot({ path: path.join(screenshots, file), clip: geometry.clip });
      report.screenshots.push({ target: target.id, ...scenario, file, scope: 'consecutive real viewport crop of figure below sticky navigation; no UI alteration', ...geometry });
      if (geometry.coveredUntil >= geometry.figureHeight - 1) return;
      offset = geometry.coveredUntil;
    }
    throw new Error('Figure exceeded the bounded 20 screenshot parts');
  }
  // A modal has its own scroll container. Photograph the real panel at named
  // positions instead of temporarily deleting its CSS constraints.
  const panel = page.locator('.tool-overlay-card');
  const positions = target.tool === 'saeulen'
    ? [['answers-first', '.saeulen-answer-group:first-child'], ['answers-last', '.saeulen-answer-group:last-child'], ['choice', '.saeulen-focus']]
    : target.tool === 'ee'
      ? [['aspects', '.ee-stage'], ['detail', '.ee-detail']]
      : [['chart', '.phasen-figure'], ['legend', '.figure-legend']];
  for (const [label, selector] of positions) {
    const point = panel.locator(selector);
    await point.evaluate(node => node.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await settle(page);
    const file = `${prefix}-${label}.png`;
    await panel.screenshot({ path: path.join(screenshots, file) });
    const scroll = await panel.evaluate(node => ({ scrollTop: node.scrollTop, clientHeight: node.clientHeight, scrollHeight: node.scrollHeight }));
    report.screenshots.push({ target: target.id, ...scenario, file, scope: `visible tool panel at ${label}; vertical scrolling is intentional`, ...scroll });
  }
}

try {
  await fs.mkdir(screenshots, { recursive: true });
  buildBefore = await buildHash();
  report.build = { before: buildBefore };
  await startPreview();
  const installedBrowser = await fs.access(chromium.executablePath()).then(() => chromium.executablePath()).catch(() => undefined);
  const systemBrowser = installedBrowser ? undefined : await fs.access('/usr/bin/chromium').then(() => '/usr/bin/chromium').catch(() => undefined);
  browser = await chromium.launch({ headless: true, executablePath: process.env.BROWSER_EXECUTABLE_PATH || installedBrowser || systemBrowser });
  report.browser = { name: 'Chromium', version: browser.version(), executableOverride: Boolean(process.env.BROWSER_EXECUTABLE_PATH) };
  for (const scenario of scenarios) {
    const context = await browser.newContext({ viewport: { width: scenario.width, height: 1000 }, reducedMotion: 'reduce', forcedColors: scenario.forcedColors });
    for (const target of targets) {
      const page = await context.newPage();
      page.setDefaultTimeout(15000);
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      try {
        if (serverFailure) throw serverFailure;
        const { region, expectedAnswers } = await openTarget(page, target);
        if (scenario.textZoom === 200) {
          // Each target/state is loaded on a new page. No font-size doubling
          // compounds and every dynamically mounted result is included.
          await enlargeAndVerify(page, target, scenario);
        }
        await settle(page);
        const result = await measurements(region);
        const minimum = 13 * scenario.textZoom / 100;
        record('html-label-font-size', target, scenario, result.htmlText.length > 0 && result.minimumHtmlFontPx >= minimum - .1, { minimumExpectedPx: minimum, minimumMeasuredPx: result.minimumHtmlFontPx, labels: result.htmlText });
        record('horizontal-reflow', target, scenario, result.pageScrollWidth <= result.viewport + 1 && result.region.scrollWidth <= result.region.clientWidth + 1 && result.horizontalClipping.length === 0 && result.svgBoxes.every(box => box.left >= -1 && box.right <= result.viewport + 1), { ...result, htmlText: undefined });
        if (!target.tool) record('visible-complete-text-version', target, scenario, result.textAlternative?.visible === true && result.textAlternative.characters > 120 && result.describedBy === result.textAlternative.id, { textAlternative: result.textAlternative, describedBy: result.describedBy });
        if (target.noSvgText) record('no-svg-small-lettering', target, scenario, await region.locator('svg text').count() === 0, { svgText: result.svgText });
        if (result.svgText.some(label => label.effectiveFontPx === null || label.effectiveFontPx < 13)) report.observations.push({ name: 'legacy-svg-label-below-project-threshold', target: target.id, ...scenario, svgText: result.svgText, action: 'Review screenshot; a complete HTML text version does not prove that visible image labels are comfortable to read.' });
        await checkLines(region, target, scenario);
        await toolChecks(page, target, scenario, expectedAnswers);
        if (scenario.forcedColors === 'active') {
          record('forced-colors/emulation-active', target, scenario, await page.evaluate(() => matchMedia('(forced-colors: active)').matches));
          const styles = await region.evaluate(node => [...node.querySelectorAll('svg path, svg line, svg rect, svg text, button, input, .figure-line')].filter(element => element.getClientRects().length).map(element => {
            const css = getComputedStyle(element);
            return { tag: element.tagName, className: element.getAttribute('class'), color: css.color, background: css.backgroundColor, stroke: css.stroke, fill: css.fill, border: css.borderTopStyle, borderColor: css.borderTopColor, forcedColorAdjust: css.forcedColorAdjust };
          }));
          report.observations.push({ name: 'forced-colors-computed-styles', target: target.id, ...scenario, styles });
        }
        await capture(page, region, target, scenario);
        record('runtime/no-page-errors', target, scenario, errors.length === 0, { errors });
      } catch (error) {
        record('target-runner', target, scenario, false, { error: error.stack, errors });
      } finally {
        await page.close();
      }
    }
    await context.close();
    console.log(`Figures: ${scenario.width}px / ${scenario.textZoom}% / forced-colors ${scenario.forcedColors}`);
  }
} catch (error) {
  record('runner', null, {}, false, { error: error.stack, serverOutput });
} finally {
  await browser?.close();
  if (serverFailure) record('preview/lifecycle', null, {}, false, { error: serverFailure.message, serverOutput });
  stopping = true;
  if (server) {
    server.kill();
    const killTimer = setTimeout(() => server.kill('SIGKILL'), 5000);
    await serverClosed;
    clearTimeout(killTimer);
  }
  if (buildBefore) {
    try {
      const after = await buildHash();
      report.build.after = after;
      record('build/unchanged', null, {}, buildBefore.sha256 === after.sha256, { before: buildBefore, after });
    } catch (error) {
      record('build/unchanged', null, {}, false, { error: error.message });
    }
  }
  report.completedAt = new Date().toISOString();
  await fs.mkdir(screenshots, { recursive: true });
  await fs.writeFile(output, JSON.stringify(report, null, 2) + '\n');
  console.log(`${report.checks.length} checks, ${report.failures.length} failures, ${report.observations.length} observations. ${output}`);
  process.exitCode = report.failures.length ? 1 : 0;
}
