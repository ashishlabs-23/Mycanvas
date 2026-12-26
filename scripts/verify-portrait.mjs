import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';

// Connect to the existing interactive Chrome; do not launch a second browser.
const url = process.argv[2] ?? 'http://127.0.0.1:3000/';
const output = process.argv[3] ?? '/tmp/portrait-validation';
const targets = await (await fetch('http://127.0.0.1:9222/json/list')).json();
const target = targets.find((item) => item.type === 'page' && item.url.includes('8328-'))
  ?? targets.find((item) => item.type === 'page' && item.url.startsWith(url));
assert(target, 'Open the portfolio in the interactive browser before running this check');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve) => ws.addEventListener('open', resolve, { once: true }));
let serial = 0;
const waiting = new Map();
const errors = [];
ws.addEventListener('message', (event) => {
  const result = JSON.parse(event.data);
  if (result.id) {
    const pending = waiting.get(result.id);
    if (pending) {
      waiting.delete(result.id);
      result.error ? pending.reject(new Error(JSON.stringify(result.error))) : pending.resolve(result.result);
    }
  }
  if (result.method === 'Runtime.exceptionThrown') errors.push(result.params.exceptionDetails);
  if (result.method === 'Network.responseReceived' && result.params.response.status >= 400) {
    errors.push({ url: result.params.response.url, status: result.params.response.status });
  }
});
function call(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++serial;
    waiting.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const response = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  assert(!response.exceptionDetails, JSON.stringify(response.exceptionDetails));
  return response.result.value;
}
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function ready() {
  for (let i = 0; i < 60; i++) {
    if (await evaluate(`Boolean(document.querySelector('[data-portrait-stage] [class*="canvasReady"] canvas'))`)) {
      await delay(1800);
      return;
    }
    await delay(250);
  }
  throw new Error('Portrait did not finish its first WebGL frame');
}
await mkdir(output, { recursive: true });
await call('Runtime.enable');
await call('Network.enable');
await call('Page.enable');
await call('Page.bringToFront');
await call('Page.navigate', { url });
await ready();
const results = [];
try {
  for (const [width, height] of [[1440, 900], [1920, 1080], [768, 1024], [390, 844]]) {
    for (const theme of ['light', 'dark']) {
      const errorStart = errors.length;
      await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
      await evaluate(`localStorage.setItem('ashish.theme', '${theme}'); localStorage.setItem('ashish.portrait', 'dust'); window.scrollTo(0, 0);`);
      await call('Page.reload', { ignoreCache: false });
      await ready();
      await evaluate('window.scrollTo(0, 0)');
      await delay(250);
      const result = await evaluate(`(() => {
        const anchor = document.querySelector('[data-portrait-anchor]').getBoundingClientRect();
        const title = document.querySelector('#hero-title').getBoundingClientRect();
        const nav = document.querySelector('header')?.getBoundingClientRect();
        const stage = document.querySelector('[data-portrait-stage]').getBoundingClientRect();
        const chip = document.querySelector('#top a[class*="available"]').getBoundingClientRect();
        const bottom = document.querySelector('#top div[class*="bottom"]');
        return {
          theme: document.documentElement.dataset.theme,
          width: innerWidth, height: innerHeight,
          scrollWidth: document.documentElement.scrollWidth,
          filter: getComputedStyle(document.querySelector('[class*="canvasWrap"]')).filter,
          anchor: { top: anchor.top, width: anchor.width, height: anchor.height },
          titleTop: title.top,
          faceBottomEstimate: anchor.top + anchor.height * (380 / 1211),
          stageHeight: stage.height,
          navBottom: nav?.bottom,
          chipBottom: chip.bottom,
          bottomOpacity: Number(getComputedStyle(bottom).opacity),
          statementText: document.querySelector('#about p[class*="statement"]').textContent,
          footerName: document.querySelector('footer a[aria-label]').getAttribute('aria-label'),
          glanceItems: document.querySelectorAll('ul[aria-label="At a glance"] > li').length,
          ovalLayers: document.querySelectorAll('[data-portrait-stage] [class*="glow"]').length
        };
      })()`);
      assert.equal(result.theme, theme);
      assert.equal(result.width, width);
      assert(result.scrollWidth <= width, `Horizontal overflow: ${JSON.stringify(result)}`);
      assert(result.statementText.startsWith('There was a computer'), 'Animated text lost its real spaces');
      assert.equal(result.glanceItems, 5);
      assert(result.footerName.includes('Ashish N'));
      assert.equal(result.ovalLayers, 0);
      assert(result.anchor.top >= result.navBottom + 4, 'Portrait head overlaps navigation');
      assert(result.faceBottomEstimate <= result.titleTop, 'Title intrudes on the full face');
      if (width <= 1080) assert(result.anchor.top >= result.chipBottom + 4, 'Status chip crosses portrait hair');
      assert(result.bottomOpacity >= 0.99, 'Hero bottom labels are accidentally faded at scroll top');
      if (theme === 'light') assert.equal(result.filter, 'none', 'Light portrait was filtered/inverted');
      assert.equal(errors.length - errorStart, 0, JSON.stringify(errors.slice(errorStart)));
      const capture = await call('Page.captureScreenshot', { format: 'png', fromSurface: true });
      const path = `${output}/${theme}-${width}x${height}.png`;
      await writeFile(path, Buffer.from(capture.data, 'base64'));
      results.push({ ...result, screenshot: path, runtimeErrors: errors.length - errorStart });
      console.log(`PASS ${theme} ${width}x${height}: no overflow, correct theme, WebGL ready, semantic checks passed`);
    }
  }
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2) + '\n');
  console.log(`Results saved to ${output}/results.json`);
} finally {
  ws.close();
}
