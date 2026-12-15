// Automated Playwright + Geometry + Full-Screen Tap + Textured Themes + Marine Reef Verification (v7)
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
    const viewports = [
      { name: 'iphone-portrait', width: 375, height: 812 },
      { name: 'iphone-landscape', width: 812, height: 375 },
      { name: 'tablet', width: 768, height: 1024 },
      { name: 'desktop', width: 1440, height: 900 }
    ];

    // 1. Strict geometry, centering, overflow & overlap checks across all 4 viewports
    for (const vp of viewports) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => errors.push(`${vp.name} pageerror: ${e.message}`));
      await page.goto(baseUrl, { waitUntil: 'networkidle' });

      await page.click('#ob-start-btn');
      await page.waitForSelector('#modal-root.hidden', { state: 'attached' });

      const scrollGeom = await page.evaluate(() => {
        const r = (sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const b = el.getBoundingClientRect();
          return { left: b.left, right: b.right, top: b.top, bottom: b.bottom, cx: b.left + b.width / 2 };
        };
        const overlaps = (a, b) => a && b && !(a.right <= b.left + 1 || a.left >= b.right - 1 || a.bottom <= b.top + 1 || a.top >= b.bottom - 1);
        const pill = r('#stage-pill');
        const tabs = r('.mode-tabs');
        const actions = r('.top-actions');
        const stage = r('.feed-slide[data-slide-idx="0"] .card-stage');
        const rail = r('.right-rail');
        const cap = r('.bottom-caption');
        const vw = window.innerWidth;
        return {
          tabsCxDiff: Math.abs(tabs.cx - vw / 2),
          stageCxDiff: Math.abs(stage.cx - vw / 2),
          pillTabsOverlap: overlaps(pill, tabs),
          tabsActionsOverlap: overlaps(tabs, actions),
          stageRailOverlap: overlaps(stage, rail),
          capRailOverlap: overlaps(cap, rail)
        };
      });
      assert(scrollGeom.tabsCxDiff <= 2, `${vp.name}: mode-tabs not centered`);
      assert(scrollGeom.stageCxDiff <= 2, `${vp.name}: card-stage not centered`);
      assert.strictEqual(scrollGeom.pillTabsOverlap, false, `${vp.name}: stage-pill overlaps mode-tabs`);
      assert.strictEqual(scrollGeom.tabsActionsOverlap, false, `${vp.name}: mode-tabs overlaps top-actions`);
      assert.strictEqual(scrollGeom.stageRailOverlap, false, `${vp.name}: card-stage overlaps right-rail`);
      assert.strictEqual(scrollGeom.capRailOverlap, false, `${vp.name}: bottom-caption overlaps right-rail`);

      await page.click('#tab-anki');
      await page.click('#anki-show-btn');
      const ankiGeom = await page.evaluate(() => {
        const r = (sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const b = el.getBoundingClientRect();
          return { left: b.left, right: b.right, top: b.top, bottom: b.bottom, cx: b.left + b.width / 2 };
        };
        const overlaps = (a, b) => a && b && !(a.right <= b.left + 1 || a.left >= b.right - 1 || a.bottom <= b.top + 1 || a.top >= b.bottom - 1);
        const stage = r('#anki-stage-wrap .card-stage');
        const dock = r('.anki-dock');
        const rail = r('.right-rail');
        const cap = r('.bottom-caption');
        return {
          dockCxDiff: Math.abs(dock.cx - window.innerWidth / 2),
          stageRailOverlap: overlaps(stage, rail),
          dockRailOverlap: overlaps(dock, rail),
          dockCapOverlap: overlaps(dock, cap)
        };
      });
      assert(ankiGeom.dockCxDiff <= 2, `${vp.name}: anki-dock not centered`);
      assert.strictEqual(ankiGeom.stageRailOverlap, false, `${vp.name}: anki stage overlaps right-rail`);
      assert.strictEqual(ankiGeom.dockRailOverlap, false, `${vp.name}: anki-dock overlaps right-rail`);
      assert.strictEqual(ankiGeom.dockCapOverlap, false, `${vp.name}: anki-dock overlaps bottom-caption`);

      await ctx.close();
    }

    // 2. Verify Seoul Snow default, full-screen tap flip, realistic Marine Reef & textured themes (375x812)
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`v7 pageerror: ${e.message}`));
    await page.goto(baseUrl, { waitUntil: 'networkidle' });

    const defaultTheme = await page.getAttribute('html', 'data-theme');
    assert.strictEqual(defaultTheme, 'snow-dyn', 'Seoul Snow (snow-dyn) must be the default theme');

    await page.click('#ob-start-btn');
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(SHOTS_DIR, '19-v7-snow-default.png') });

    // Tap empty outer space (x: 42, y: 180) on Scroll slide -> flips & reveals card!
    await page.mouse.click(42, 180);
    await page.waitForTimeout(300);
    const revealedByOuterTap = await page.isVisible('.feed-slide[data-slide-idx="0"] .reveal-box');
    assert.strictEqual(revealedByOuterTap, true, 'Tapping outer screen area should flip/reveal Scroll card');

    // Marine Reef realistic scene
    await page.click('#rail-theme');
    await page.screenshot({ path: path.join(SHOTS_DIR, '23-v7-themes-sheet.png') });
    await page.click('[data-pick-theme="marine-dyn"]');
    await page.click('#sheet-close');
    await page.waitForTimeout(420);
    await page.screenshot({ path: path.join(SHOTS_DIR, '20-v7-marine-realistic.png') });

    // Hanji Paper & Cedar Wood textured static themes
    await page.click('#rail-theme');
    await page.click('[data-pick-theme="hanji"]');
    await page.click('#sheet-close');
    await page.screenshot({ path: path.join(SHOTS_DIR, '21-v7-hanji-paper.png') });

    await page.click('#rail-theme');
    await page.click('[data-pick-theme="wood"]');
    await page.click('#sheet-close');
    await page.screenshot({ path: path.join(SHOTS_DIR, '22-v7-wood-grain.png') });

    // Anki outer screen tap reveals answer
    await page.click('#tab-anki');
    await page.mouse.click(42, 180);
    const ankiRevealedByOuterTap = await page.isVisible('.anki-grid');
    assert.strictEqual(ankiRevealedByOuterTap, true, 'Tapping outer screen area should reveal Anki card');

    assert.strictEqual(errors.length, 0, 'Console/Page errors: ' + errors.join('; '));
    console.log('SSEUK_V7_TEST_PASS', JSON.stringify({ defaultTheme, revealedByOuterTap, ankiRevealedByOuterTap }));
    await ctx.close();
  } finally {
    await browser.close();
    server.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
