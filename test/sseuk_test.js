// Automated Playwright + FSRS-6 Verification for Sseuk (쓱)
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
          clientHeight: card ? card.clientHeight : 0,
          winHeight: window.innerHeight
        };
      });
      assert.strictEqual(modalMetrics.exists, true, `${vp.name}: onboarding modal missing`);
      assert(
        modalMetrics.scrollHeight <= modalMetrics.clientHeight + 2,
        `${vp.name}: onboarding overflow (${modalMetrics.scrollHeight} > ${modalMetrics.clientHeight})`
      );
      if (vp.name === 'iphone-portrait') {
        await page.screenshot({ path: path.join(SHOTS_DIR, '01-onboarding-iphone.png') });
      }
      await ctx.close();
    }

    // 2. Full interactive flow on iPhone XS portrait
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`flow pageerror: ${e.message}`));
    await page.goto(baseUrl, { waitUntil: 'networkidle' });

    // Test Placement Quiz -> answer 2 right -> places in Complete Beginner (cb-blocks)
    await page.click('#ob-quiz-btn');
    for (let i = 0; i < 6; i++) {
      const choiceIdx = i < 2 ? 0 : 1; // 2 right, 4 wrong -> cb-blocks
      await page.click(`[data-qopt="${choiceIdx}"]`);
    }
    const resultText = await page.textContent('#modal-root');
    assert(resultText.includes('2/6 RIGHT'), 'Quiz score should show 2/6 RIGHT');
    await page.click('#ob-scroll-go');
    await page.waitForSelector('#modal-root.hidden', { state: 'attached' });

    const stagePillText = await page.textContent('#stage-pill');
    assert(stagePillText.includes('First Blocks'), `Expected First Blocks stage, got: ${stagePillText}`);

    // Tap center card to reveal meaning
    await page.click('.feed-slide[data-slide-idx="0"] .card-stage');
    await page.waitForTimeout(320);
    const revealedVisible = await page.isVisible('.feed-slide[data-slide-idx="0"] .reveal-box');
    assert.strictEqual(revealedVisible, true, 'Reveal box should become visible after tap');
    await page.screenshot({ path: path.join(SHOTS_DIR, '02-scroll-revealed.png') });

    // Double-tap / heart via rail -> Tricky count increments & turns liked
    await page.click('#rail-like');
    const likeCount = await page.textContent('#rail-like-count');
    assert.strictEqual(likeCount.trim(), '1', 'Tricky count should increment to 1');

    // Open Jamo syllable breakdown sheet
    await page.click('#rail-breakdown');
    await page.waitForSelector('#sheet-root .jamo-chip');
    const jamoCount = await page.locator('#sheet-root .jamo-chip').count();
    assert(jamoCount >= 1, 'Expected at least 1 jamo chip in breakdown sheet');
    await page.screenshot({ path: path.join(SHOTS_DIR, '03-jamo-sheet.png') });
    await page.click('#sheet-close');

    // Switch Theme to Sunlit Reef & verify persistence across reload
    await page.click('#rail-theme');
    await page.click('[data-pick-theme="reef"]');
    await page.click('#sheet-close');
    const themeAttr = await page.getAttribute('html', 'data-theme');
    assert.strictEqual(themeAttr, 'reef', 'Theme should update to reef');

    // Switch to Anki mode -> Show Answer -> verify 4 FSRS-6 interval buttons
    await page.click('#tab-anki');
    await page.waitForSelector('#anki-show-btn');
    await page.click('#anki-show-btn');
    await page.waitForSelector('.anki-grid');
    const btns = await page.locator('.anki-btn').allTextContents();
    assert.strictEqual(btns.length, 4, 'Anki mode should show 4 FSRS-6 buttons');
    assert(btns.some((t) => t.includes('Again')) && btns.some((t) => t.includes('Good')), 'Missing Again/Good buttons');
    await page.screenshot({ path: path.join(SHOTS_DIR, '04-anki-fsrs.png') });

    // Rate Good & check localStorage FSRS record + reload persistence
    await page.click('.anki-btn[data-rating="good"]');
    await page.reload({ waitUntil: 'networkidle' });
    const persisted = await page.evaluate(() => {
      const raw = localStorage.getItem('sseuk-state-v1');
      return JSON.parse(raw);
    });
    assert.strictEqual(persisted.theme, 'reef', 'Theme should persist across reload');
    assert.strictEqual(persisted.mode, 'anki', 'Mode should persist across reload');
    assert(persisted.totalReviewed >= 1, 'totalReviewed should be >= 1');

    assert.strictEqual(errors.length, 0, 'Console/Page errors: ' + errors.join('; '));
    console.log('SSEUK_TEST_PASS', JSON.stringify({
      stagePillText: stagePillText.trim(),
      jamoCount,
      ankiButtons: btns,
      totalReviewed: persisted.totalReviewed,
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
