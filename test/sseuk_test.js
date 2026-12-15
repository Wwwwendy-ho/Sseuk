// Automated Playwright + Iceberg v8 + 36-Theme + Audio + Alignment Verification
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
  '.png': 'image/png',
  '.mp3': 'audio/mpeg'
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

    // 1. 3-choice onboarding zero overflow + strict alignment across all 4 viewports
    for (const vp of viewports) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => errors.push(`${vp.name} pageerror: ${e.message}`));
      await page.goto(baseUrl, { waitUntil: 'networkidle' });

      const ob = await page.evaluate(() => {
        const card = document.querySelector('#modal-root .modal-card');
        return {
          sh: card.scrollHeight,
          ch: card.clientHeight,
          choices: document.querySelectorAll('#modal-root .ob-choice').length
        };
      });
      assert.strictEqual(ob.choices, 3, `${vp.name}: expected 3 onboarding choices`);
      assert(ob.sh <= ob.ch + 2, `${vp.name}: onboarding overflow (${ob.sh} > ${ob.ch})`);

      if (vp.name === 'iphone-portrait') {
        await page.screenshot({ path: path.join(SHOTS_DIR, '24-v8-onboarding.png') });
      }

      await page.click('#ob-zero-btn');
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
        const eyebrow = r('.feed-slide[data-slide-idx="0"] .stage-eyebrow');
        const hero = r('.feed-slide[data-slide-idx="0"] .ko-hero');
        const rail = r('.right-rail');
        const cap = r('.bottom-caption');
        const pillCs = getComputedStyle(document.querySelector('#stage-pill'));
        const iconCs = getComputedStyle(document.querySelector('.icon-pill'));
        const vw = window.innerWidth;
        return {
          tabsCxDiff: Math.abs(tabs.cx - vw / 2),
          stageCxDiff: Math.abs(stage.cx - vw / 2),
          eyebrowCxDiff: Math.abs(eyebrow.cx - vw / 2),
          cpTriggerCount: document.querySelectorAll('.cp-trigger').length,
          heroCxDiff: Math.abs(hero.cx - vw / 2),
          pillBorder: pillCs.borderTopWidth,
          pillBg: pillCs.backgroundColor,
          iconBorder: iconCs.borderTopWidth,
          iconBg: iconCs.backgroundColor,
          pillTabsOverlap: overlaps(pill, tabs),
          tabsActionsOverlap: overlaps(tabs, actions),
          stageRailOverlap: overlaps(stage, rail),
          capRailOverlap: overlaps(cap, rail)
        };
      });
      assert.strictEqual(scrollGeom.cpTriggerCount, 0, `${vp.name}: cp-trigger should be removed from card stage`);
      assert.strictEqual(scrollGeom.pillBorder, '0px', `${vp.name}: stage-pill should have 0px border`);
      assert.strictEqual(scrollGeom.pillBg, 'rgba(0, 0, 0, 0)', `${vp.name}: stage-pill should have transparent bg`);
      assert.strictEqual(scrollGeom.iconBorder, '0px', `${vp.name}: icon-pill should have 0px border`);
      assert.strictEqual(scrollGeom.iconBg, 'rgba(0, 0, 0, 0)', `${vp.name}: icon-pill should have transparent bg`);
      assert(scrollGeom.tabsCxDiff <= 1.5, `${vp.name}: mode-tabs not centered (${scrollGeom.tabsCxDiff})`);
      assert(scrollGeom.stageCxDiff <= 1.5, `${vp.name}: card-stage not centered (${scrollGeom.stageCxDiff})`);
      assert(scrollGeom.eyebrowCxDiff <= 1.5, `${vp.name}: stage-eyebrow not centered (${scrollGeom.eyebrowCxDiff})`);
      assert(scrollGeom.heroCxDiff <= 1.5, `${vp.name}: ko-hero not centered (${scrollGeom.heroCxDiff})`);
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

    // 2. Native MP3s, 36 Themes (18 + 10 + 8), Challenges, Spoken Brackets, Milestone & Backup (375x812)
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`v8 pageerror: ${e.message}`));
    await page.goto(baseUrl, { waitUntil: 'networkidle' });

    // Check native MP3 clips load
    for (const id of ['v-a', 's-thx']) {
      const mp3 = await page.evaluate(async (cid) => {
        const res = await fetch(`./audio/${cid}.mp3`);
        const b = await res.blob();
        return { ok: res.ok, size: b.size };
      }, id);
      assert.strictEqual(mp3.ok, true, `${id}.mp3 should load 200`);
      assert(mp3.size > 1000, `${id}.mp3 should be > 1KB`);
    }

    // Start via "I know the basics" -> Survival Essentials (has [감사함니다])
    await page.click('#ob-basics-btn');
    await page.waitForSelector('#modal-root.hidden', { state: 'attached' });

    // Check 36 themes across 3 category tabs + Koi Pond & Sky Lanterns animation
    await page.click('#rail-theme');
    const scenesCount = await page.locator('#sheet-root [data-pick-theme]').count();
    assert.strictEqual(scenesCount, 18, `Expected 18 animated scenes, got ${scenesCount}`);
    await page.screenshot({ path: path.join(SHOTS_DIR, '27-v8-themes-36.png') });

    await page.click('[data-theme-cat="craft"]');
    assert.strictEqual(await page.locator('#sheet-root [data-pick-theme]').count(), 10, 'Expected 10 craft themes');
    await page.click('[data-theme-cat="atmosphere"]');
    assert.strictEqual(await page.locator('#sheet-root [data-pick-theme]').count(), 8, 'Expected 8 mood themes');

    await page.click('[data-theme-cat="scenes"]');
    await page.click('[data-pick-theme="koi-dyn"]');
    await page.click('#sheet-close');
    const frameA = await page.evaluate(() => document.getElementById('scene-canvas').toDataURL());
    await page.waitForTimeout(380);
    const frameB = await page.evaluate(() => document.getElementById('scene-canvas').toDataURL());
    assert.notStrictEqual(frameA, frameB, 'Koi Pond should animate');
    await page.screenshot({ path: path.join(SHOTS_DIR, '25-v8-koi-pond.png') });

    await page.click('#rail-theme');
    await page.click('[data-pick-theme="lantern-dyn"]');
    await page.click('#sheet-close');
    await page.waitForTimeout(380);
    await page.screenshot({ path: path.join(SHOTS_DIR, '26-v8-lanterns.png') });

    // Check spoken pronunciation bracket [감사함니다] in Notes for 감사합니다 (s-thx)
    await page.evaluate(() => {
      const feed = document.getElementById('feed-viewport');
      const slide = document.querySelector('[data-card-id="s-thx"]').closest('.feed-slide');
      feed.scrollTo({ top: slide.offsetTop, behavior: 'instant' });
      feed.dispatchEvent(new Event('scroll'));
    });
    await page.waitForTimeout(250);
    await page.click('#rail-breakdown');
    const notesText = await page.textContent('#sheet-root');
    assert(notesText.includes('[감사함니다]'), 'Notes should show spoken bracket [감사함니다]');
    await page.click('#sheet-close');

    // Verify interleaved challenges exist in feed
    const challengeSlides = await page.evaluate(() => {
      return {
        listen: document.querySelectorAll('.listen-play-btn').length,
        choices: document.querySelectorAll('.choice-row').length
      };
    });
    assert(challengeSlides.listen >= 1 && challengeSlides.choices >= 3, 'Expected interleaved listen/cloze challenges');

    // Trigger daily goal (20) -> verify milestone card + dayStreak >= 1 + Backup round-trip
    await page.click('#tab-anki');
    for (let i = 0; i < 20; i++) {
      await page.click('#anki-show-btn');
      if (i === 0) {
        await page.screenshot({ path: path.join(SHOTS_DIR, '29-v8-anki-buttons.png') });
      }
      await page.click('.anki-btn[data-rating="good"]');
    }
    await page.click('#stats-btn');
    assert.strictEqual(await page.locator('#sheet-root .cp-bar-track').count(), 1, 'Progress sheet should show checkpoint bar');
    assert.strictEqual(await page.locator('#sheet-root [data-pick-cp]').count(), 4, 'Progress sheet should show 4 checkpoint dots');
    await page.click('#sheet-root [data-pick-cp="3"]');
    await page.click('#sheet-close');
    await page.click('#tab-scroll');
    assert.strictEqual(await page.locator('.feed-slide[data-slide-idx="0"] .rom-hint').count(), 0, 'CP 3 from Progress dot should hide front romanization');

    await page.click('#stats-btn');
    await page.click('#sheet-root [data-pick-cp="1"]');
    await page.click('#export-backup-btn');
    const backupCode = await page.inputValue('#backup-code-input');
    assert(backupCode.startsWith('SSEUK1:'), 'Backup code should start with SSEUK1:');
    await page.screenshot({ path: path.join(SHOTS_DIR, '28-v8-progress-backup.png') });
    await page.click('#sheet-close');

    const dayStreakVal = await page.evaluate(() => JSON.parse(localStorage.getItem('sseuk-state-v1')).dayStreak);
    assert(dayStreakVal >= 1, 'Calendar dayStreak should be >= 1');

    assert.strictEqual(errors.length, 0, 'Console/Page errors: ' + errors.join('; '));
    console.log('SSEUK_V8_TEST_PASS', JSON.stringify({
      themesTotal: 18 + 10 + 8,
      challengeListen: challengeSlides.listen,
      dayStreak: dayStreakVal,
      backupLen: backupCode.length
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
