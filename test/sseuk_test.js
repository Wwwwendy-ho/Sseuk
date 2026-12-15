// Automated Playwright + FSRS-6 Verification for Sseuk (쓱) v2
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
    // 1. Check onboarding zero-overflow across 4 viewports
    const viewports = [
      { name: 'iphone-portrait', width: 375, height: 812 },
      { name: 'iphone-landscape', width: 812, height: 375 },
      { name: 'tablet', width: 768, height: 1024 },
      { name: 'desktop', width: 1440, height: 900 }
    ];

    for (const vp of viewports) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => errors.push(`${vp.name} pageerror: ${e.message}`));
      await page.goto(baseUrl, { waitUntil: 'networkidle' });

      const modalMetrics = await page.evaluate(() => {
        const card = document.querySelector('#modal-root .modal-card');
        return {
          exists: Boolean(card),
          scrollHeight: card ? card.scrollHeight : 0,
          clientHeight: card ? card.clientHeight : 0
        };
      });
      assert.strictEqual(modalMetrics.exists, true, `${vp.name}: onboarding modal missing`);
      assert(
        modalMetrics.scrollHeight <= modalMetrics.clientHeight + 2,
        `${vp.name}: onboarding overflow (${modalMetrics.scrollHeight} > ${modalMetrics.clientHeight})`
      );
      await ctx.close();
    }

    // 2. Full interactive flow on iPhone XS portrait
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`flow pageerror: ${e.message}`));
    await page.goto(baseUrl, { waitUntil: 'networkidle' });

    // Confirm 0.75x speed button is removed
    const slowBtnCount = await page.locator('#rail-slow').count();
    assert.strictEqual(slowBtnCount, 0, '#rail-slow should be removed');

    // Placement Quiz -> 2 right -> cb-blocks
    await page.click('#ob-quiz-btn');
    for (let i = 0; i < 6; i++) {
      const choiceIdx = i < 2 ? 0 : 1;
      await page.click(`[data-qopt="${choiceIdx}"]`);
    }
    await page.click('#ob-scroll-go');
    await page.waitForSelector('#modal-root.hidden', { state: 'attached' });

    // Tap center card to reveal meaning
    await page.click('.feed-slide[data-slide-idx="0"] .card-stage');
    await page.waitForTimeout(300);
    assert.strictEqual(await page.isVisible('.feed-slide[data-slide-idx="0"] .reveal-box'), true);

    // Click Review Soon (#rail-soon) -> updates counter & shows toast
    await page.click('#rail-soon');
    const soonText = await page.textContent('#rail-soon-count');
    assert(soonText.includes('1'), `Expected Soon 1, got ${soonText}`);

    // Open rich Notes comment section (#rail-breakdown)
    await page.click('#rail-breakdown');
    await page.waitForSelector('#sheet-root .comment-item');
    const commentCount = await page.locator('#sheet-root .comment-item').count();
    const jamoCount = await page.locator('#sheet-root .jamo-chip').count();
    assert(commentCount >= 3, `Expected >= 3 explanation comments, got ${commentCount}`);
    assert(jamoCount >= 1, 'Expected >= 1 jamo chip');
    await page.screenshot({ path: path.join(SHOTS_DIR, '05-notes-comments.png') });
    await page.click('#sheet-close');

    // Open Theme Picker -> verify 12 themes & pick dynamic Aurora Pulse
    await page.click('#rail-theme');
    const themeCount = await page.locator('#sheet-root [data-pick-theme]').count();
    assert.strictEqual(themeCount, 12, `Expected 12 themes, got ${themeCount}`);
    await page.click('[data-pick-theme="aurora-dyn"]');
    await page.screenshot({ path: path.join(SHOTS_DIR, '06-themes-dynamic.png') });
    await page.click('#sheet-close');

    // Switch to Anki mode -> Show Answer -> Rate Good
    await page.click('#tab-anki');
    await page.click('#anki-show-btn');
    await page.waitForSelector('.anki-grid');
    await page.click('.anki-btn[data-rating="good"]');

    // Open revamped Stats Dashboard (#stats-btn)
    await page.click('#stats-btn');
    await page.waitForSelector('#sheet-root .insight-banner');
    const weekBars = await page.locator('#sheet-root .week-bar-col').count();
    const masteryExists = await page.locator('#sheet-root .mastery-bar').count();
    const stageRows = await page.locator('#sheet-root .stage-prog-row').count();
    assert.strictEqual(weekBars, 7, 'Expected 7 day bars in stats');
    assert.strictEqual(masteryExists, 1, 'Expected mastery bar');
    assert(stageRows >= 4, 'Expected stage progress rows');
    await page.screenshot({ path: path.join(SHOTS_DIR, '07-stats-dashboard.png') });
    await page.click('#sheet-close');

    // Reload & verify persistence
    await page.reload({ waitUntil: 'networkidle' });
    const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem('sseuk-state-v1')));
    assert.strictEqual(persisted.theme, 'aurora-dyn', 'Dynamic theme should persist');
    assert.strictEqual(persisted.mode, 'anki', 'Anki mode should persist');
    assert(persisted.totalReviewed >= 1, 'totalReviewed should be >= 1');

    assert.strictEqual(errors.length, 0, 'Console/Page errors: ' + errors.join('; '));
    console.log('SSEUK_V2_TEST_PASS', JSON.stringify({
      slowBtnCount,
      soonText: soonText.trim(),
      commentCount,
      jamoCount,
      themeCount,
      weekBars,
      stageRows,
      theme: persisted.theme
    }));
    await ctx.close();
  } finally {
    await browser.close();
    server.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
