// Automated Playwright + Living Canvas Scenes + Logo Verification for Sseuk (쓱) v3
const assert = require('assert');
const http = require('http');
const fs = require('fs');
const path = require('path');

let chromium;
try {
  ({ chromium } = require('/mnt/c/Users/20750/.gemini/antigravity/scratch/Coral-Classroom/game/tools/check/node_modules/playwright'));
} catch (_) {
  ({ chromium } = require('playwright'));
}

const ROOT = path.resolve(__dirname, '..');
const SHOTS_DIR = '/mnt/c/Users/20750/.gemini/antigravity/brain/ea6e5964-1afc-4fec-840c-563db867fbbd/scratch/sseuk_shots';
fs.mkdirSync(SHOTS_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png'
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let filePath = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(ROOT, 'index.html');
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

(async () => {
  const { server, port } = await startServer();
  const baseUrl = `http://127.0.0.1:${port}/`;
  const browser = await chromium.launch({ headless: true });
  const errors = [];

  try {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    await page.goto(baseUrl, { waitUntil: 'networkidle' });

    // 1. Verify PWA icons return HTTP 200 and non-empty bytes
    for (const sz of [180, 192, 512]) {
      const status = await page.evaluate(async (s) => {
        const res = await fetch(`./icons/icon-${s}.png?v=3`);
        const blob = await res.blob();
        return { ok: res.ok, size: blob.size };
      }, sz);
      assert.strictEqual(status.ok, true, `icon-${sz}.png should load with 200`);
      assert(status.size > 1000, `icon-${sz}.png should be > 1KB`);
    }

    // Complete onboarding quickly
    await page.click('#ob-start-btn');
    await page.waitForSelector('#modal-root.hidden', { state: 'attached' });

    // Confirm #rail-slow removed and #rail-soon present
    assert.strictEqual(await page.locator('#rail-slow').count(), 0);
    assert.strictEqual(await page.locator('#rail-soon').count(), 1);

    // 2. Test Marine Reef living scene + real pixel animation
    await page.click('#rail-theme');
    await page.click('[data-pick-theme="marine-dyn"]');
    await page.click('#sheet-close');

    const sceneName = await page.evaluate(() => window.SseukScenes && window.SseukScenes.getActiveScene());
    assert.strictEqual(sceneName, 'marine-dyn', 'Active scene should be marine-dyn');

    const frameA = await page.evaluate(() => document.getElementById('scene-canvas').toDataURL());
    await page.waitForTimeout(450);
    const frameB = await page.evaluate(() => document.getElementById('scene-canvas').toDataURL());
    assert.notStrictEqual(frameA, frameB, 'Marine Reef canvas pixels should animate over time');
    await page.screenshot({ path: path.join(SHOTS_DIR, '08-scene-marine.png') });

    // 3. Capture Cherry Wind (sakura-dyn)
    await page.click('#rail-theme');
    await page.click('[data-pick-theme="sakura-dyn"]');
    await page.click('#sheet-close');
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(SHOTS_DIR, '09-scene-sakura.png') });

    // 4. Capture Seoul Snow (snow-dyn)
    await page.click('#rail-theme');
    await page.click('[data-pick-theme="snow-dyn"]');
    await page.click('#sheet-close');
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(SHOTS_DIR, '10-scene-snow.png') });

    // 5. Verify Notes, Soon & Stats still work cleanly
    await page.click('#rail-soon');
    await page.click('#rail-breakdown');
    assert((await page.locator('#sheet-root .comment-item').count()) >= 3);
    await page.click('#sheet-close');
    await page.click('#stats-btn');
    assert.strictEqual(await page.locator('#sheet-root .week-bar-col').count(), 7);
    await page.click('#sheet-close');

    assert.strictEqual(errors.length, 0, 'Console/Page errors: ' + errors.join('; '));
    console.log('SSEUK_V3_TEST_PASS', JSON.stringify({ sceneName, animated: frameA !== frameB }));
    await ctx.close();
  } finally {
    await browser.close();
    server.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
