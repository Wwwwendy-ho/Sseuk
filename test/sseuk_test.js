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
  '.mp3': 'audio/mpeg',
  '.wasm': 'application/wasm'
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
      { name: 'iphone-se', width: 375, height: 667 },
      { name: 'iphone-xs', width: 375, height: 812 },
      { name: 'iphone-promax', width: 430, height: 932 },
      { name: 'iphone-landscape', width: 812, height: 375 },
      { name: 'tablet', width: 768, height: 1024 },
      { name: 'desktop', width: 1440, height: 900 }
    ];

    // 1. 3-choice onboarding zero overflow + strict alignment + Anki sizing across all 6 viewports
    for (const vp of viewports) {
      const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => errors.push(`${vp.name} pageerror: ${e.message}`));
      page.on('console', (msg) => {
        if (msg.type() === 'error' || /vibrate/i.test(msg.text())) {
          errors.push(`${vp.name} console ${msg.type()}: ${msg.text()}`);
        }
      });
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

      if (vp.name === 'iphone-xs') {
        await page.screenshot({ path: path.join(SHOTS_DIR, '24-v8-onboarding.png') });
      }

      await page.click('#ob-zero-btn');
      await page.waitForSelector('#modal-root.hidden', { state: 'attached' });

      const scrollGeom = await page.evaluate(() => {
        const r = (sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const b = el.getBoundingClientRect();
          return { left: b.left, right: b.right, top: b.top, bottom: b.bottom, width: b.width, cx: b.left + b.width / 2 };
        };
        const overlaps = (a, b) => a && b && !(a.right <= b.left + 1 || a.left >= b.right - 1 || a.bottom <= b.top + 1 || a.top >= b.bottom - 1);
        const pill = r('#stage-pill');
        const tabs = r('.mode-tabs');
        const actions = r('.top-actions');
        const topBar = r('.top-bar');
        const stage = r('.feed-slide[data-slide-idx="0"] .card-stage');
        const eyebrow = r('.feed-slide[data-slide-idx="0"] .stage-eyebrow');
        const hero = r('.feed-slide[data-slide-idx="0"] .ko-hero');
        const rail = r('.right-rail');
        const cap = r('.bottom-caption');
        const capHandle = r('#caption-handle');
        const capTags = r('#caption-tags');
        const capAudio = r('#caption-audio');
        const hairline = r('#goal-hairline');
        const railLabels = Array.from(document.querySelectorAll('.right-rail .rail-label')).map((el) => el.textContent.trim());
        const emblemEl = document.querySelector('.theme-emblem');
        const emblemRect = emblemEl.getBoundingClientRect();
        const emblemCs = getComputedStyle(emblemEl);
        const pillCs = getComputedStyle(document.querySelector('#stage-pill'));
        const iconCs = getComputedStyle(document.querySelector('.icon-pill'));
        const vw = window.innerWidth;
        return {
          horizOverflow: document.documentElement.scrollWidth > vw,
          tabsCxDiff: Math.abs(tabs.cx - vw / 2),
          stageCxDiff: Math.abs(stage.cx - vw / 2),
          eyebrowCxDiff: Math.abs(eyebrow.cx - vw / 2),
          cpTriggerCount: document.querySelectorAll('.cp-trigger').length,
          heroCxDiff: Math.abs(hero.cx - vw / 2),
          audioHandleLeftDiff: Math.abs(capAudio.left - capHandle.left),
          audioTagsLeftDiff: capTags.width > 0 ? Math.abs(capAudio.left - capTags.left) : 0,
          pillCapLeftDiff: Math.abs(pill.left - cap.left),
          hairlineHeight: hairline ? (hairline.bottom - hairline.top) : 0,
          railLabels,
          emblemIsCircle: Math.abs(emblemRect.width - emblemRect.height) <= 0.5 && parseFloat(emblemCs.borderTopLeftRadius) >= emblemRect.width / 2 - 1,
          noGeneralDecks: window.SseukDecks.SAMPLE_GENERAL_DECK === undefined && window.SseukDecks.ENABLE_GENERAL_DECKS === undefined,
          pillBorder: pillCs.borderTopWidth,
          pillBg: pillCs.backgroundColor,
          iconBorder: iconCs.borderTopWidth,
          iconBg: iconCs.backgroundColor,
          pillTabsOverlap: overlaps(pill, tabs),
          tabsActionsOverlap: overlaps(tabs, actions),
          railTopOverlap: overlaps(topBar, rail),
          stageRailOverlap: overlaps(stage, rail),
          stageRight: Math.round(stage.right),
          railLeft: Math.round(rail.left),
          capRailOverlap: overlaps(cap, rail),
          railCapBottomDiff: Math.abs(rail.bottom - cap.bottom),
          capBottomGap: Math.round(window.innerHeight - cap.bottom)
        };
      });
      assert.strictEqual(scrollGeom.horizOverflow, false, `${vp.name}: horizontal scroll overflow`);
      assert.strictEqual(scrollGeom.cpTriggerCount, 0, `${vp.name}: cp-trigger should be removed from card stage`);
      assert.deepStrictEqual(scrollGeom.railLabels, ['Tricky', 'Notes', 'Review', 'Drill', 'Themes'], `${vp.name}: right-rail labels mismatch`);
      assert.strictEqual(scrollGeom.emblemIsCircle, true, `${vp.name}: Themes emblem should be a true circle`);
      assert.strictEqual(scrollGeom.noGeneralDecks, true, `${vp.name}: non-language decks must be removed from SseukDecks`);
      assert.strictEqual(scrollGeom.railTopOverlap, false, `${vp.name}: right-rail overlaps top-bar`);
      assert(scrollGeom.audioHandleLeftDiff <= 0.5, `${vp.name}: caption-audio misaligned vs caption-handle (${scrollGeom.audioHandleLeftDiff})`);
      assert(scrollGeom.audioTagsLeftDiff <= 0.5, `${vp.name}: caption-audio misaligned vs caption-tags (${scrollGeom.audioTagsLeftDiff})`);
      assert(scrollGeom.pillCapLeftDiff <= 1.5, `${vp.name}: stage-pill left misaligned vs bottom-caption (${scrollGeom.pillCapLeftDiff})`);
      assert.strictEqual(scrollGeom.hairlineHeight, 2, `${vp.name}: goal-hairline height should be 2px`);
      if (vp.name === 'iphone-xs') {
        await page.screenshot({ path: path.join(SHOTS_DIR, '55-v17-right-rail-mobile.png') });
      } else if (vp.name === 'iphone-landscape') {
        await page.screenshot({ path: path.join(SHOTS_DIR, '56-v17-right-rail-landscape.png') });
      }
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
      assert.strictEqual(scrollGeom.stageRailOverlap, false, `${vp.name}: card-stage overlaps right-rail (stageRight=${scrollGeom.stageRight}, railLeft=${scrollGeom.railLeft})`);
      assert.strictEqual(scrollGeom.capRailOverlap, false, `${vp.name}: bottom-caption overlaps right-rail`);
      assert(scrollGeom.railCapBottomDiff <= 2, `${vp.name}: bottom-caption not inline with right-rail Themes (${scrollGeom.railCapBottomDiff})`);
      assert(scrollGeom.capBottomGap <= 24, `${vp.name}: bottom-caption too high from screen bottom (${scrollGeom.capBottomGap}px)`);

      await page.click('#tab-anki');
      await page.click('#anki-show-btn');
      const ankiGeom = await page.evaluate(() => {
        const r = (sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const b = el.getBoundingClientRect();
          return { left: b.left, right: b.right, top: b.top, bottom: b.bottom, width: b.width, cx: b.left + b.width / 2 };
        };
        const overlaps = (a, b) => a && b && !(a.right <= b.left + 1 || a.left >= b.right - 1 || a.bottom <= b.top + 1 || a.top >= b.bottom - 1);
        const stage = r('#anki-stage-wrap .card-stage');
        const dock = r('.anki-dock');
        const rail = r('.right-rail');
        const cap = r('.bottom-caption');
        const minBtnWidth = Math.min.apply(null, Array.from(document.querySelectorAll('.anki-btn')).map((b) => b.getBoundingClientRect().width));
        return {
          dockCxDiff: Math.abs(dock.cx - window.innerWidth / 2),
          minBtnWidth,
          stageRailOverlap: overlaps(stage, rail),
          dockRailOverlap: overlaps(dock, rail),
          dockRight: Math.round(dock.right),
          railLeft: Math.round(rail.left),
          dockCapOverlap: overlaps(dock, cap)
        };
      });
      assert(ankiGeom.dockCxDiff <= 2, `${vp.name}: anki-dock not centered`);
      assert(ankiGeom.minBtnWidth >= 56, `${vp.name}: anki button width too small (${ankiGeom.minBtnWidth})`);
      assert.strictEqual(ankiGeom.stageRailOverlap, false, `${vp.name}: anki stage overlaps right-rail`);
      assert.strictEqual(ankiGeom.dockRailOverlap, false, `${vp.name}: anki-dock overlaps right-rail (dockRight=${ankiGeom.dockRight}, railLeft=${ankiGeom.railLeft})`);
      assert.strictEqual(ankiGeom.dockCapOverlap, false, `${vp.name}: anki-dock overlaps bottom-caption`);

      if (vp.name === 'iphone-se') {
        await page.screenshot({ path: path.join(SHOTS_DIR, '35-v9-iphone-se-anki.png') });
      }
      if (vp.name === 'desktop') {
        await page.screenshot({ path: path.join(SHOTS_DIR, '36-v9-desktop-anki.png') });
      }

      await ctx.close();
    }

    // 2. Native MP3s, 36 Themes (18 + 10 + 8), Challenges, Spoken Brackets, Milestone & Backup (375x812)
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(`v8 pageerror: ${e.message}`));
    await page.goto(baseUrl, { waitUntil: 'networkidle' });

    // Check native MP3 clips load (including new Syllable Bits)
    for (const id of ['v-a', 's-thx', 'sy-sa', 'sy-seo', 'sy-guk']) {
      const mp3 = await page.evaluate(async (cid) => {
        const res = await fetch(`./audio/${cid}.mp3`);
        const b = await res.blob();
        return { ok: res.ok, size: b.size };
      }, id);
      assert.strictEqual(mp3.ok, true, `${id}.mp3 should load 200`);
      assert(mp3.size > 1000, `${id}.mp3 should be > 1KB`);
    }

    // Verify Hangul Scroll build-up + first-card-only auto-fading tap prompt
    await page.click('#ob-zero-btn');
    await page.waitForSelector('#modal-root.hidden', { state: 'attached' });
    const promptInit = await page.evaluate(() => ({
      slide0Count: document.querySelectorAll('.feed-slide[data-slide-idx="0"] .tap-prompt').length,
      otherCount: document.querySelectorAll('.feed-slide:not([data-slide-idx="0"]) .tap-prompt').length
    }));
    assert.strictEqual(promptInit.slide0Count, 1, 'First card should show tap-prompt initially');
    assert.strictEqual(promptInit.otherCount, 0, 'Cards after the first should NOT show tap-prompt');
    await page.waitForTimeout(3000);
    const promptFaded = await page.evaluate(() => {
      const el = document.querySelector('.feed-slide[data-slide-idx="0"] .tap-prompt');
      return !el || el.classList.contains('hidden') || el.classList.contains('fade-out') || getComputedStyle(el).opacity === '0';
    });
    assert.strictEqual(promptFaded, true, 'First card tap-prompt should auto-fade after a couple seconds');
    const hangulRamp = await page.evaluate(() => ({
      sa: Boolean(document.querySelector('[data-card-id="sy-sa"]')),
      seo: Boolean(document.querySelector('[data-card-id="sy-seo"]')),
      guk: Boolean(document.querySelector('[data-card-id="sy-guk"]'))
    }));
    assert(hangulRamp.sa && hangulRamp.seo && hangulRamp.guk, 'Hangul zero feed should build up to Syllable Bits (사, 서, 국)');

    // Verify FYP Engine: Theme-reactive pulse, Wild Read card, Hesitation Radar & JIT infinite queue
    await page.evaluate(() => window.SseukScenes && window.SseukScenes.pulse('unlock', 1));
    // Trigger silent struggle on slide 0 (v-a): reveal + 2 replays + scroll to slide 1
    await page.click('.feed-slide[data-slide-idx="0"] .ko-hero');
    await page.waitForTimeout(250);
    await page.click('#caption-audio');
    await page.click('#caption-audio');
    const beforeHesitateSlides = await page.locator('.feed-slide').count();
    await page.evaluate(() => {
      const feed = document.getElementById('feed-viewport');
      feed.scrollTo({ top: feed.clientHeight, behavior: 'instant' });
      feed.dispatchEvent(new Event('scroll'));
    });
    await page.waitForTimeout(180);
    const afterHesitateSlides = await page.locator('.feed-slide').count();
    assert(afterHesitateSlides > beforeHesitateSlides, `Hesitation should inject micro-echo + confusion duel (${beforeHesitateSlides} -> ${afterHesitateSlides})`);

    // Scroll to Wild Read card, reveal & verify zero overlap + capture screenshot
    const wildCount = await page.locator('.wild-card').count();
    assert(wildCount >= 1, 'Expected at least 1 Wild Read card in FYP feed');
    await page.evaluate(() => {
      const feed = document.getElementById('feed-viewport');
      const slide = document.querySelector('.wild-card').closest('.feed-slide');
      feed.scrollTo({ top: slide.offsetTop, behavior: 'instant' });
      feed.dispatchEvent(new Event('scroll'));
    });
    await page.waitForTimeout(200);
    await page.click('.wild-card');
    const wildRevealed = await page.evaluate(() => {
      const rev = document.querySelector('.wild-card .wild-reveal');
      const wc = document.querySelector('.wild-card').getBoundingClientRect();
      const rail = document.querySelector('.right-rail').getBoundingClientRect();
      const cap = document.querySelector('.bottom-caption').getBoundingClientRect();
      const overlaps = (a, b) => !(a.right <= b.left + 1 || a.left >= b.right - 1 || a.bottom <= b.top + 1 || a.top >= b.bottom - 1);
      return {
        shown: rev && !rev.classList.contains('hidden'),
        railOverlap: overlaps(wc, rail),
        capOverlap: overlaps(wc, cap)
      };
    });
    assert.strictEqual(wildRevealed.shown, true, 'Wild Read card should reveal on tap');
    assert.strictEqual(wildRevealed.railOverlap, false, 'Wild Read card must not overlap right-rail');
    assert.strictEqual(wildRevealed.capOverlap, false, 'Wild Read card must not overlap bottom-caption');
    await page.screenshot({ path: path.join(SHOTS_DIR, '43-v14-wild-read.png') });

    // Scroll near end of feed to verify JIT infinite queue extension
    const countBeforeEnd = await page.locator('.feed-slide').count();
    await page.evaluate(() => {
      const feed = document.getElementById('feed-viewport');
      const slides = feed.querySelectorAll('.feed-slide');
      const target = slides[Math.max(0, slides.length - 2)];
      feed.scrollTo({ top: target.offsetTop, behavior: 'instant' });
      feed.dispatchEvent(new Event('scroll'));
    });
    await page.waitForTimeout(200);
    const countAfterEnd = await page.locator('.feed-slide').count();
    assert(countAfterEnd > countBeforeEnd, `JIT infinite queue should extend feed (${countBeforeEnd} -> ${countAfterEnd})`);

    // Switch to cb-syllables, reveal sy-guk, confirm clean sound + assembly formula, capture screenshot
    await page.click('#stage-pill');
    await page.click('[data-pick-stage="cb-syllables"]');
    await page.waitForSelector('#sheet-root.hidden', { state: 'attached' });
    const sylCount = await page.locator('.card-stage[data-card-id^="sy-"]').count();
    assert.strictEqual(sylCount, 24, `Expected 24 Syllable Bits cards, got ${sylCount}`);
    await page.evaluate(() => {
      const feed = document.getElementById('feed-viewport');
      const slide = document.querySelector('[data-card-id="sy-guk"]').closest('.feed-slide');
      feed.scrollTo({ top: slide.offsetTop, behavior: 'instant' });
      feed.dispatchEvent(new Event('scroll'));
    });
    await page.waitForTimeout(200);
    await page.click('[data-card-id="sy-guk"] .ko-hero');
    const gukText = await page.textContent('[data-card-id="sy-guk"] .reveal-box');
    assert(gukText.includes('guk') && gukText.includes('ㄱ + ㅜ + ㄱ'), `sy-guk reveal should show sound + formula, got: ${gukText}`);
    await page.screenshot({ path: path.join(SHOTS_DIR, '37-v10-syllable-bits.png') });

    // Switch to Survival Essentials (has [감사함니다]) via tiered Stages sheet + verify zero overflow + screenshot
    await page.click('#stage-pill');
    await page.click('[data-stage-tier="complete_beginner"]');
    const stageOverflow = await page.evaluate(() => {
      const sc = document.querySelector('#sheet-root .sheet-card');
      return sc.scrollHeight > sc.clientHeight + 2;
    });
    assert.strictEqual(stageOverflow, false, 'Stages sheet (Hangul tab) should fit cleanly without vertical scroll');
    await page.screenshot({ path: path.join(SHOTS_DIR, '39-v12-stages.png') });
    await page.click('[data-stage-tier="beginner"]');
    await page.click('[data-pick-stage="beg-survival"]');
    await page.waitForSelector('#sheet-root.hidden', { state: 'attached' });

    // Check 36 themes across 3 category tabs (anti-twitch, fixed-height, culturally localized per active language)
    const sheetHeights = [];
    await page.click('#rail-theme');
    await page.waitForTimeout(280);
    const settledTop = await page.evaluate(() => {
      const sc = document.querySelector('#sheet-root .sheet-card');
      sc.__sameNode = true;
      return sc.getBoundingClientRect().top;
    });
    sheetHeights.push(await page.evaluate(() => document.querySelector('#sheet-root .sheet-card').getBoundingClientRect().height));
    assert.strictEqual(await page.locator('#sheet-root [data-theme-cat]').count(), 3, 'Backgrounds should have 3 tabs (Scenes, Craft, Mood)');
    const scenesCount = await page.locator('#sheet-root [data-pick-theme]').count();
    assert.strictEqual(scenesCount, 18, `Expected 18 animated scenes, got ${scenesCount}`);
    const sceneNames = await page.locator('#sheet-root [data-pick-theme]').allTextContents();
    assert(sceneNames.some((n) => n.includes('Seoul Snow')), 'Korean should show Seoul Snow');
    assert(sceneNames.some((n) => n.includes('Han River')), 'Korean should show Han River');
    assert(sceneNames.some((n) => n.includes('Ginkgo Leaves')), 'Korean should show Ginkgo Leaves');
    assert(sceneNames.some((n) => n.includes('Damyang Bamboo')), 'Korean should show Damyang Bamboo');
    await page.screenshot({ path: path.join(SHOTS_DIR, '59-v20-themes-ko-scenes.png') });

    await page.click('[data-theme-cat="craft"]');
    const craftCheck = await page.evaluate(() => {
      const sc = document.querySelector('#sheet-root .sheet-card');
      return { same: Boolean(sc.__sameNode), top: sc.getBoundingClientRect().top };
    });
    assert.strictEqual(craftCheck.same, true, 'Switching to Craft should reuse .sheet-card without re-animating');
    assert(Math.abs(craftCheck.top - settledTop) <= 1, `Sheet twitched on Craft tab (${craftCheck.top} vs ${settledTop})`);
    sheetHeights.push(await page.evaluate(() => document.querySelector('#sheet-root .sheet-card').getBoundingClientRect().height));
    assert.strictEqual(await page.locator('#sheet-root [data-pick-theme]').count(), 10, 'Expected 10 craft themes');
    const craftNames = await page.locator('#sheet-root [data-pick-theme]').allTextContents();
    assert(craftNames.some((n) => n.includes('Hanji Paper')) && craftNames.some((n) => n.includes('Goryeo Celadon')), 'Korean craft themes missing');

    await page.click('[data-theme-cat="atmosphere"]');
    const moodCheck = await page.evaluate(() => {
      const sc = document.querySelector('#sheet-root .sheet-card');
      return { same: Boolean(sc.__sameNode), top: sc.getBoundingClientRect().top };
    });
    assert.strictEqual(moodCheck.same, true, 'Switching to Mood should reuse .sheet-card without re-animating');
    assert(Math.abs(moodCheck.top - settledTop) <= 1, `Sheet twitched on Mood tab (${moodCheck.top} vs ${settledTop})`);
    sheetHeights.push(await page.evaluate(() => document.querySelector('#sheet-root .sheet-card').getBoundingClientRect().height));
    assert.strictEqual(await page.locator('#sheet-root [data-pick-theme]').count(), 8, 'Expected 8 mood themes');
    const moodNames = await page.locator('#sheet-root [data-pick-theme]').allTextContents();
    assert(moodNames.some((n) => n.includes('Jeju Basalt')) && moodNames.some((n) => n.includes('Namsan Dusk')), 'Korean mood themes missing');

    const maxH = Math.max.apply(null, sheetHeights);
    const minH = Math.min.apply(null, sheetHeights);
    assert(maxH - minH <= 2, `Backgrounds sheet height changed across tabs (${minH} vs ${maxH})`);

    // Verify all 18 languages have distinct cultural names for hanriver-dyn & autumn-dyn
    const distinctCultOk = await page.evaluate(() => {
      const langs = window.SseukLanguages.LANGUAGES;
      const rivers = new Set(langs.map((l) => window.SseukLanguages.getLocalizedThemeName('hanriver-dyn', l.id, '')));
      const autumns = new Set(langs.map((l) => window.SseukLanguages.getLocalizedThemeName('autumn-dyn', l.id, '')));
      return rivers.size === 18 && autumns.size === 18;
    });
    assert.strictEqual(distinctCultOk, true, 'All 18 languages should have distinct cultural names for hanriver-dyn & autumn-dyn');

    await page.click('[data-theme-cat="scenes"]');
    const sceneShots = [
      { id: 'koi-dyn', shot: null },
      { id: 'lantern-dyn', shot: '30-v9-sky-lanterns.png' },
      { id: 'bamboo-dyn', shot: '32-v9-misty-bamboo.png' },
      { id: 'cafe-dyn', shot: '33-v9-rainy-cafe.png' },
      { id: 'hanriver-dyn', shot: '34-v9-night-river.png' }
    ];
    for (let si = 0; si < sceneShots.length; si++) {
      const sc = sceneShots[si];
      if (si > 0) await page.click('#rail-theme');
      await page.click(`[data-pick-theme="${sc.id}"]`);
      await page.click('#sheet-close');
      const frameA = await page.evaluate(() => document.getElementById('scene-canvas').toDataURL());
      await page.waitForTimeout(380);
      const frameB = await page.evaluate(() => document.getElementById('scene-canvas').toDataURL());
      assert.notStrictEqual(frameA, frameB, `${sc.id} should animate`);
      if (sc.shot) await page.screenshot({ path: path.join(SHOTS_DIR, sc.shot) });
    }

    // Also capture Desktop (1440x900) Rainy Cafe screenshot
    const deskCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const deskPage = await deskCtx.newPage();
    await deskPage.goto(baseUrl, { waitUntil: 'networkidle' });
    await deskPage.click('#ob-basics-btn');
    await deskPage.waitForSelector('#modal-root.hidden', { state: 'attached' });
    await deskPage.click('#rail-theme');
    await deskPage.click('[data-pick-theme="cafe-dyn"]');
    await deskPage.click('#sheet-close');
    await deskPage.waitForTimeout(380);
    await deskPage.screenshot({ path: path.join(SHOTS_DIR, '38-v11-rainy-cafe-desktop.png') });
    await deskCtx.close();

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
    await page.screenshot({ path: path.join(SHOTS_DIR, '41-v12-notes.png') });
    await page.click('#sheet-close');

    // Verify interleaved challenges exist in feed
    const challengeSlides = await page.evaluate(() => {
      return {
        listen: document.querySelectorAll('.listen-play-btn').length,
        choices: document.querySelectorAll('.choice-row').length
      };
    });
    assert(challengeSlides.listen >= 1 && challengeSlides.choices >= 3, 'Expected interleaved listen/cloze challenges');

    // Trigger daily goal (20) -> verify Again vs Hard color separation + Progress Checkpoint spelling + Backup round-trip
    await page.click('#tab-anki');
    for (let i = 0; i < 20; i++) {
      await page.click('#anki-show-btn');
      if (i === 0) {
        const colorDist = await page.evaluate(() => {
          const parseRgb = (str) => (str.match(/\d+/g) || [0, 0, 0]).slice(0, 3).map(Number);
          const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
          const agBtn = document.querySelector('.anki-btn[data-rating="again"]');
          const hdBtn = document.querySelector('.anki-btn[data-rating="hard"]');
          const agTxt = parseRgb(getComputedStyle(agBtn.querySelector('strong')).color);
          const hdTxt = parseRgb(getComputedStyle(hdBtn.querySelector('strong')).color);
          const agBg = parseRgb(getComputedStyle(agBtn).backgroundColor);
          const hdBg = parseRgb(getComputedStyle(hdBtn).backgroundColor);
          return { txtDist: dist(agTxt, hdTxt), bgDist: dist(agBg, hdBg) };
        });
        assert(colorDist.txtDist > 70, `Again vs Hard text color distance too small (${colorDist.txtDist})`);
        assert(colorDist.bgDist > 70, `Again vs Hard bg color distance too small (${colorDist.bgDist})`);
        await page.screenshot({ path: path.join(SHOTS_DIR, '31-v9-anki-colors.png') });
      }
      await page.click('.anki-btn[data-rating="good"]');
    }
    await page.click('#stage-pill');
    const stagesText = await page.textContent('#sheet-root');
    assert(!/\bCP\b/.test(stagesText), 'Stages sheet should not abbreviate Checkpoint as CP');
    assert(stagesText.includes('Checkpoint'), 'Stages sheet should spell out Checkpoint');
    await page.click('#sheet-close');

    await page.click('#stats-btn');
    const statsText = await page.textContent('#sheet-root');
    assert(!/\bCP\b/.test(statsText), 'Progress sheet should not abbreviate Checkpoint as CP');
    assert(statsText.includes('Checkpoint'), 'Progress sheet should spell out Checkpoint');
    const progOverflow = await page.evaluate(() => {
      const sc = document.querySelector('#sheet-root .sheet-card');
      return sc.scrollHeight > sc.clientHeight + 2;
    });
    assert.strictEqual(progOverflow, false, 'Progress Overview tab should fit cleanly without vertical scroll');
    await page.screenshot({ path: path.join(SHOTS_DIR, '40-v12-progress.png') });
    assert.strictEqual(await page.locator('#sheet-root .cp-bar-track').count(), 1, 'Progress sheet should show checkpoint bar');
    assert.strictEqual(await page.locator('#sheet-root [data-pick-cp]').count(), 4, 'Progress sheet should show 4 checkpoint dots');
    await page.click('#sheet-root [data-pick-cp="3"]');
    await page.click('#sheet-close');
    await page.click('#tab-scroll');
    assert.strictEqual(await page.locator('.feed-slide[data-slide-idx="0"] .rom-hint').count(), 0, 'Checkpoint 3 from Progress dot should hide front romanization');
    await page.click('.feed-slide[data-slide-idx="0"] .ko-hero');
    assert.strictEqual(await page.locator('.cp-stepback-btn').count(), 0, 'Inline Back to Checkpoint button must not appear on cards');

    await page.click('#stats-btn');
    await page.click('#sheet-root [data-pick-cp="1"]');
    await page.waitForTimeout(280);
    await page.screenshot({ path: path.join(SHOTS_DIR, '45-v15-progress-dots.png') });
    await page.click('[data-stats-tab="details"]');
    await page.click('#export-backup-btn');
    const backupCode = await page.inputValue('#backup-code-input');
    assert(backupCode.startsWith('SSEUK1:'), 'Backup code should start with SSEUK1:');
    await page.screenshot({ path: path.join(SHOTS_DIR, '28-v8-progress-backup.png') });
    await page.keyboard.press('Escape');
    assert(await page.locator('#sheet-root.hidden').count() === 1, 'Escape should close open sheet');

    // Theme-color meta sync check
    await page.click('#rail-theme');
    await page.click('[data-theme-cat="craft"]');
    await page.click('[data-pick-theme="hanji"]');
    await page.click('#sheet-close');
    const themeColorHanji = await page.getAttribute('meta[name="theme-color"]', 'content');
    assert.strictEqual(themeColorHanji, '#f1e9da', 'theme-color meta should sync to hanji #f1e9da');
    await page.click('#rail-theme');
    await page.click('[data-theme-cat="scenes"]');
    await page.click('[data-pick-theme="snow-dyn"]');
    await page.click('#sheet-close');
    await page.click('#tab-scroll');
    await page.screenshot({ path: path.join(SHOTS_DIR, '44-v15-aligned-mobile.png') });

    // 4th Rail Button (#rail-drill) opens active language/level drill directly
    await page.click('#rail-drill');
    await page.waitForTimeout(240);
    const railDrillText = await page.textContent('#sheet-root');
    assert(railDrillText.includes('Korean') && railDrillText.includes('Beginner'), '#rail-drill should open interactive drill sheet');
    await page.keyboard.press('Escape');

    // Unified Languages Tab (Korean Default, Switch (18) Picker, 18 x 3 = 54 Drills)
    await page.click('#stage-pill');
    await page.waitForTimeout(280);
    const defaultSheetText = await page.textContent('#sheet-root');
    assert(defaultSheetText.includes('Korean · 한국어'), 'Languages tab should default to Korean · 한국어');
    assert(!defaultSheetText.includes('General Subject') && !defaultSheetText.includes('Trivia'), 'Non-language UI should stay hidden');
    await page.screenshot({ path: path.join(SHOTS_DIR, '50-v16-languages-korean-default.png') });

    // Verify all 18 languages have beginner/intermediate/advanced drills (54 total)
    const drillCoverage = await page.evaluate(() => {
      const langs = window.SseukLanguages.LANGUAGES;
      let total = 0;
      langs.forEach((l) => {
        ['beginner', 'intermediate', 'advanced'].forEach((k) => {
          if (l.levels && l.levels[k] && l.levels[k].drill) total += 1;
        });
      });
      return { langCount: langs.length, drillCount: total, firstId: langs[0].id };
    });
    assert.strictEqual(drillCoverage.langCount, 18, 'Expected 18 languages');
    assert.strictEqual(drillCoverage.drillCount, 54, 'Expected 54 level-tailored drills (18 x 3)');
    assert.strictEqual(drillCoverage.firstId, 'ko', 'Korean should be first');

    // Open Switch (18) picker inside Languages tab
    await page.click('#toggle-lang-picker');
    await page.waitForTimeout(280);
    const langCount = await page.locator('#sheet-root .lang-row').count();
    assert.strictEqual(langCount, 18, `Expected 18 languages in picker, got ${langCount}`);
    const langsText = await page.textContent('#sheet-root');
    assert(langsText.includes('Chinese (Simplified)') && langsText.includes('简体中文'), 'Missing Chinese (Simplified) · 简体中文');
    assert(langsText.includes('Chinese (Traditional)') && langsText.includes('繁體中文'), 'Missing Chinese (Traditional) · 繁體中文');
    await page.screenshot({ path: path.join(SHOTS_DIR, '51-v16-language-picker-18.png') });

    // Pick Japanese -> verify 3-level switcher -> Intermediate & Advanced drills
    await page.click('[data-pick-lang="ja"]');
    await page.waitForTimeout(280);
    await page.screenshot({ path: path.join(SHOTS_DIR, '52-v16-japanese-3levels.png') });
    await page.click('[data-sel-lvl="intermediate"]');
    await page.click('[data-try-lang="ja"][data-try-lvl="intermediate"]');
    assert.strictEqual(await page.locator('#sheet-root .drill-opt-sub').count(), 0, 'Language drill subtitles must stay hidden before answering');
    await page.click('[data-demo-opt="で"]');
    assert((await page.locator('#sheet-root .drill-opt-sub').count()) > 0, 'Language drill subtitles should reveal after answering');
    assert((await page.textContent('#sheet-root .drill-explain')).includes('で'), 'Japanese intermediate drill should explain で');
    await page.click('[data-demo-lvl="advanced"]');
    await page.click('[data-demo-opt="お帰りになりました"]');
    assert((await page.textContent('#sheet-root .drill-explain')).includes('sonkeigo') || (await page.textContent('#sheet-root .drill-explain')).includes('elevates'), 'Japanese advanced Keigo drill should explain');
    await page.waitForTimeout(280);
    await page.screenshot({ path: path.join(SHOTS_DIR, '53-v16-advanced-drill.png') });
    await page.click('#demo-back-btn');

    // Chinese (Simplified) 3-level check (Beginner tone -> Intermediate measure word -> Advanced chengyu)
    await page.click('#toggle-lang-picker');
    await page.click('[data-pick-lang="zh-Hans"]');
    await page.click('[data-sel-lvl="beginner"]');
    await page.click('[data-try-lang="zh-Hans"]');
    await page.click('[data-demo-opt="3rd ˇ"]');
    assert((await page.textContent('#sheet-root .drill-explain')).includes('mǎ'), 'Chinese beginner tone drill failed');
    await page.click('[data-demo-lvl="intermediate"]');
    await page.click('[data-demo-opt="本 běn"]');
    assert((await page.textContent('#sheet-root .drill-explain')).includes('本'), 'Chinese intermediate measure word drill failed');
    await page.click('[data-demo-lvl="advanced"]');
    await page.click('[data-demo-opt="Overdoing & ruining it"]');
    assert((await page.textContent('#sheet-root .drill-explain')).includes('snake'), 'Chinese advanced chengyu drill failed');
    await page.click('#demo-back-btn');

    // My Decks: Sample Spanish Language Deck + Cloze + .apkg / CSV / JSON Round-Trip
    await page.click('[data-sheet-sec="decks"]');
    await page.click('#sample-deck-btn');
    await page.waitForSelector('#sheet-root.hidden', { state: 'attached' });
    const clozeFront = await page.textContent('.feed-slide[data-slide-idx="0"] .ko-hero');
    assert(clozeFront.includes('[...]'), `Cloze card front should mask answer with [...], got: ${clozeFront}`);

    await page.click('.feed-slide[data-slide-idx="0"] .ko-hero');
    await page.waitForTimeout(320);
    const clozeReveal = await page.textContent('.feed-slide[data-slide-idx="0"] .reveal-box');
    assert(clozeReveal.includes('El café'), 'Revealed cloze should show El café');

    await page.click('#stage-pill');
    await page.waitForTimeout(280);
    await page.screenshot({ path: path.join(SHOTS_DIR, '54-v16-my-decks-lang.png') });
    await page.click('#sheet-close');

    // Verify Backgrounds Scenes tab localizes to Spanish while studying Spanish Cafe Starter
    await page.click('#rail-theme');
    await page.waitForTimeout(280);
    const esSceneText = await page.textContent('#sheet-root');
    assert(esSceneText.includes('Guadalquivir') && esSceneText.includes('Retiro Autumn') && esSceneText.includes('Madrid Cafe'), 'Spanish cultural scene names missing');
    assert(esSceneText.includes('Northern Lights') && esSceneText.includes('Shooting Stars'), 'Universal themes must keep consistent names');
    await page.screenshot({ path: path.join(SHOTS_DIR, '68-v21-themes-es-swatches.png') });

    // Capture Spanish rendered scenes & canvas data URLs for pixel-diff verification
    const captureScene = async (themeId, shotName) => {
      await page.click(`[data-pick-theme="${themeId}"]`);
      await page.click('#sheet-close');
      await page.waitForTimeout(220);
      if (shotName) await page.screenshot({ path: path.join(SHOTS_DIR, shotName) });
      const data = await page.evaluate(() => {
        const c = document.getElementById('scene-canvas');
        const bgGrad = getComputedStyle(document.documentElement).getPropertyValue('--bg-grad').trim();
        return { dataUrl: c ? c.toDataURL() : '', bgGrad };
      });
      await page.click('#rail-theme');
      await page.waitForTimeout(160);
      return data;
    };
    const esSnow = await captureScene('snow-dyn', '62-v21-es-sierra-nevada.png');
    const esAutumn = await captureScene('autumn-dyn', '64-v21-es-retiro-autumn.png');
    const esRiver = await captureScene('hanriver-dyn', '66-v21-es-guadalquivir.png');
    const esBamboo = await captureScene('bamboo-dyn', '71-v23-es-cypress-reed.png');
    const esCafe = await captureScene('cafe-dyn', '73-v23-es-madrid-cafe.png');
    await page.click('[data-theme-cat="craft"]');
    await captureScene('celadon', '72-v23-es-alhambra-tile.png');
    await page.click('[data-theme-cat="scenes"]');
    await page.click('[data-pick-theme="snow-dyn"]');
    await page.click('#sheet-close');

    // Verify 8 universal themes + 28 culturally distinct visual specs across ko / ja / es
    const themeSpecAudit = await page.evaluate(() => {
      const L = window.SseukLanguages;
      const univ = L.UNIVERSAL_THEME_IDS || [];
      const allIds = [
        'snow-dyn','marine-dyn','sakura-dyn','koi-dyn','lantern-dyn','autumn-dyn','firefly-dyn','rain-dyn','cosmos-dyn',
        'aurora-dyn','clouds-dyn','butterfly-dyn','cafe-dyn','dandelion-dyn','jelly-dyn','ember-dyn','hanriver-dyn','bamboo-dyn',
        'hanji','wood','hinoki','celadon','slate','obsidian','rose','terracotta','sagepaper','blueprint',
        'jeju','seoul-dusk','busan','milk-tea','lavender','plum','moss','ivory-grid'
      ];
      let univSame = true;
      univ.forEach((id) => {
        const ko = L.getThemeVisualSpec(id, 'ko', { name: id, color: '#111' });
        const ja = L.getThemeVisualSpec(id, 'ja', { name: id, color: '#111' });
        const es = L.getThemeVisualSpec(id, 'es', { name: id, color: '#111' });
        if (!ko.universal || !ja.universal || !es.universal || ko.name !== ja.name || ko.color !== es.color) univSame = false;
      });
      let cultDiffCount = 0;
      allIds.filter((id) => univ.indexOf(id) === -1).forEach((id) => {
        const ko = L.getThemeVisualSpec(id, 'ko', { name: id, color: '#111' });
        const ja = L.getThemeVisualSpec(id, 'ja', { name: id, color: '#111' });
        const es = L.getThemeVisualSpec(id, 'es', { name: id, color: '#111' });
        if (!ko.universal && ko.name !== es.name && ko.bgGrad !== ja.bgGrad && ko.bgGrad !== es.bgGrad) {
          cultDiffCount += 1;
        }
      });
      return { univCount: univ.length, univSame, cultDiffCount };
    });
    assert.strictEqual(themeSpecAudit.univCount, 8, 'Expected 8 universal themes (~22%)');
    assert.strictEqual(themeSpecAudit.univSame, true, 'Universal themes must stay identical across languages');
    assert.strictEqual(themeSpecAudit.cultDiffCount, 28, `Expected all 28 cultural themes to differ visually, got ${themeSpecAudit.cultDiffCount}`);

    // Real sql.js .apkg + CSV + JSON round-trip test
    const roundTrip = await page.evaluate(async () => {
      const st = window.SseukFSRS.loadState();
      const deck = window.SseukDecks.getDeck(st, st.activeDeckId);
      const csvText = window.SseukDecks.exportCsv(deck);
      const fromCsv = window.SseukDecks.parseCsvOrTsv(csvText, 'CSV Test');
      const jsonText = window.SseukDecks.exportJson(deck);
      const fromJson = window.SseukDecks.importJson(jsonText, 'JSON Test');
      const apkgBytes = await window.SseukDecks.exportApkgBytes(deck);
      const fromApkg = await window.SseukDecks.importApkgBytes(apkgBytes, 'sample.apkg');
      return {
        origCount: deck.cards.length,
        csvCount: fromCsv.cards.length,
        jsonCount: fromJson.cards.length,
        apkgCount: fromApkg.cards.length,
        apkgTitle: fromApkg.title,
        apkgFirstFront: fromApkg.cards[0].front
      };
    });
    assert.strictEqual(roundTrip.csvCount, roundTrip.origCount, 'CSV round-trip count mismatch');
    assert.strictEqual(roundTrip.jsonCount, roundTrip.origCount, 'JSON round-trip count mismatch');
    assert.strictEqual(roundTrip.apkgCount, roundTrip.origCount, 'APKG round-trip count mismatch');
    assert.strictEqual(roundTrip.apkgTitle, 'Spanish Cafe Starter', 'APKG deck title mismatch');
    assert(roundTrip.apkgFirstFront.includes('{{c1::El café}}'), 'APKG should preserve cloze syntax');

    // Switch back to Korean cleanly
    await page.click('#stage-pill');
    await page.click('[data-sheet-sec="languages"]');
    await page.click('#toggle-lang-picker');
    await page.click('[data-pick-lang="ko"]');
    await page.click('[data-stage-tier="complete_beginner"]');
    await page.click('[data-pick-stage="cb-vowels"]');

    // Capture Korean rendered scenes & assert real canvas pixel + bgGrad differences vs Spanish
    await page.click('#rail-theme');
    await page.waitForTimeout(240);
    await page.screenshot({ path: path.join(SHOTS_DIR, '67-v21-themes-ko-swatches.png') });
    const koSnow = await captureScene('snow-dyn', '61-v21-ko-seoul-snow.png');
    const koAutumn = await captureScene('autumn-dyn', '63-v21-ko-ginkgo.png');
    const koRiver = await captureScene('hanriver-dyn', '65-v21-ko-han-river.png');
    const koBamboo = await captureScene('bamboo-dyn', '70-v23-ko-bamboo.png');
    const koCafe = await captureScene('cafe-dyn', '74-v23-ko-hongdae-cafe.png');
    await captureScene('aurora-dyn', '69-v23-northern-lights.png');
    await page.click('[data-pick-theme="snow-dyn"]');
    await page.click('#sheet-close');

    assert.notStrictEqual(koSnow.dataUrl, esSnow.dataUrl, 'Seoul Snow and Sierra Nevada canvases must render different pixels');
    assert.notStrictEqual(koSnow.bgGrad, esSnow.bgGrad, 'Seoul Snow and Sierra Nevada gradients must differ');
    assert.notStrictEqual(koAutumn.dataUrl, esAutumn.dataUrl, 'Ginkgo Leaves and Retiro Autumn canvases must render different pixels');
    assert.notStrictEqual(koRiver.dataUrl, esRiver.dataUrl, 'Han River and Guadalquivir canvases must render different pixels');
    assert.notStrictEqual(koBamboo.dataUrl, esBamboo.dataUrl, 'Damyang Bamboo and Andalusian Reed canvases must render different pixels');
    assert.notStrictEqual(koCafe.dataUrl, esCafe.dataUrl, 'Hongdae Cafe and Madrid Cafe canvases must render different pixels');

    // v28 Feature Suite: Autoplay, Skim Floor, R(t) Ranking, Forecast, Notes (Alphabet Names + Casual + Word Web), Starter Decks, Quick Paste, Share Link, File Backup, Expanding Library, Hangul Chart & Search History
    const v28Core = await page.evaluate(() => {
      const F = window.SseukFSRS;
      const C = window.SseukCurriculum;
      const D = window.SseukDecks;
      const st = F.loadState();

      // 1. No visual shape giveaways in quiz prompts
      const qPrompts = C.PLACEMENT_QUESTIONS.map((q) => q.prompt)
        .concat(C.MINIMAL_PAIRS.map((p) => p.prompt))
        .concat(C.CONFUSION_PAIRS.map((p) => p.prompt))
        .join(' ');
      const hasShapeGiveaway = /tick right|points right|points up|H-shape|cup shape|top hat/i.test(qPrompts);

      // 2. Scroll container uses native flick momentum (no scroll-behavior: smooth)
      const feedSb = getComputedStyle(document.getElementById('feed-viewport')).scrollBehavior;

      // 3. R(t) ranking prioritizes desirable-difficulty (R ~ 0.80) over mastered (R ~ 0.99)
      const now = Date.now();
      const testState = Object.assign({}, st, {
        reviewSoon: {},
        cards: {
          'v-a': { fsrsS: 30, fsrsD: 5, fsrsLast: now - 0.1 * 86400000, reps: 4, interval: 30, due: now + 29 * 86400000 },
          'v-eo': { fsrsS: 5, fsrsD: 5, fsrsLast: now - 1.2 * 86400000, reps: 2, interval: 5, due: now + 3 * 86400000 }
        }
      });
      const ranked = F.rankDeckByRetrievability([C.getCardById('v-a'), C.getCardById('v-eo')], testState, now);

      // 4. Per-card hint fade (mastered fades to 4 while unseen stays 1)
      const cpMastered = F.getEffectiveCardCheckpoint({
        checkpoints: { 'cb-vowels': { level: 1, stepCount: 0, maxReached: 1, manual: false } },
        cards: { 'v-a': { reps: 5, interval: 10, readStrength: 4 } }
      }, C.getCardById('v-a'), 'cb-vowels');
      const cpUnseen = F.getEffectiveCardCheckpoint({
        checkpoints: { 'cb-vowels': { level: 1, stepCount: 0, maxReached: 1, manual: false } },
        cards: {}
      }, C.getCardById('v-eo'), 'cb-vowels');

      // 5. Memory forecast & Quick Paste & Share Link
      const fc = F.computeMemoryForecast(testState, C.CARDS, now);
      const pasted = D.parseQuickPaste('사랑 - love\n우정 - friendship', 'Quick Test', 'ko');
      const shareHash = D.encodeDeckShareHash(pasted);
      const decoded = D.decodeDeckShareHash(shareHash);

      // 6. 4x20 Starter Decks
      const starterCounts = ['ja', 'zh-Hans', 'es', 'fr'].map((lid) => D.getStarterDeck(lid).cards.length);

      // 7. JSON File Backup round-trip
      const filePayload = F.exportBackupFilePayload(st);
      const restored = F.importBackupPayload(filePayload);

      return {
        hasShapeGiveaway,
        feedSb,
        rankedFirst: ranked[0].id,
        cpMastered,
        cpUnseen,
        fcMastered: fc.mastered,
        pastedCount: pasted.cards.length,
        decodedTitle: decoded.title,
        starterCounts,
        restoredOk: typeof restored.cards === 'object',
        jamoName: C.getJamoInfo('ㄱ').name
      };
    });
    assert.strictEqual(v28Core.hasShapeGiveaway, false, 'Quiz prompts must not give away Hangul shape clues');
    assert.notStrictEqual(v28Core.feedSb, 'smooth', 'feed-viewport should not force scroll-behavior: smooth');
    assert.strictEqual(v28Core.rankedFirst, 'v-eo', 'R(t) ranking should prioritize desirable-difficulty card over R=0.99 card');
    assert.strictEqual(v28Core.cpMastered, 4, 'Mastered card should fade hints per-card to 4');
    assert.strictEqual(v28Core.cpUnseen, 1, 'Unseen card should keep Guided hints (1)');
    assert(v28Core.fcMastered >= 1, 'Memory forecast should count mastered cards');
    assert.strictEqual(v28Core.pastedCount, 2, 'Quick Paste parser should parse 2 pairs');
    assert.strictEqual(v28Core.decodedTitle, 'Quick Test', 'Share link round-trip title mismatch');
    assert.deepStrictEqual(v28Core.starterCounts, [20, 20, 20, 20], 'All 4 starter decks should have 20 cards');
    assert.strictEqual(v28Core.restoredOk, true, 'JSON file backup round-trip failed');
    assert.strictEqual(v28Core.jamoName, 'giyeok', 'Jamo info should return giyeok for ㄱ');

    // v29 Anti-Giveaway checks: poll subtitles hidden before answer & builder target hidden
    const antiGiveaway = await page.evaluate(() => {
      const C = window.SseukCurriculum;
      const pollSubsHidden = Array.from(document.querySelectorAll('.poll-options .poll-sub')).every((el) => el.classList.contains('hidden'));
      const builderResTexts = Array.from(document.querySelectorAll('[data-slot-res]')).map((el) => el.textContent.trim());
      const buildersHidden = builderResTexts.every((t) => t === '?');
      const q1Ko = C.PLACEMENT_QUESTIONS[0].ko;
      return { pollSubsHidden, buildersHidden, q1Ko };
    });
    assert.strictEqual(antiGiveaway.pollSubsHidden, true, 'Quick Check poll subtitles must be hidden before answering');
    assert.strictEqual(antiGiveaway.buildersHidden, true, 'Syllable Builder target slot must show ? before solving');
    assert.strictEqual(antiGiveaway.q1Ko.includes('ㅜ'), true, 'Placement q1 should not eliminate ㅜ');
    assert.strictEqual(await page.locator('.rom-hint').count(), 0, 'Unrevealed cards must never show .rom-hint bottom text');

    // Verify extra neural MP3s in audio/extra/ return 200 OK
    for (const extraKey of ['st-ja-01', 'st-zh-01', 'st-es-01', 'st-fr-01', 'cas-s-thx']) {
      const exRes = await page.evaluate(async (k) => {
        const res = await fetch(`./audio/extra/${k}.mp3`);
        const b = await res.blob();
        return { ok: res.ok, size: b.size };
      }, extraKey);
      assert.strictEqual(exRes.ok, true, `extra/${extraKey}.mp3 should return 200`);
      assert(exRes.size > 1000, `extra/${extraKey}.mp3 should be > 1KB`);
    }

    // Verify Notes shows Hangul letter names + Casual (반말) + Related Words on s-thx
    await page.click('#stage-pill');
    await page.click('[data-stage-tier="beginner"]');
    await page.click('[data-pick-stage="beg-survival"]');
    await page.evaluate(() => {
      const feed = document.getElementById('feed-viewport');
      const slide = document.querySelector('[data-card-id="s-thx"]').closest('.feed-slide');
      feed.scrollTo({ top: slide.offsetTop, behavior: 'instant' });
      feed.dispatchEvent(new Event('scroll'));
    });
    await page.waitForTimeout(200);
    await page.click('#rail-breakdown');
    const richNotesText = await page.textContent('#sheet-root');
    assert(richNotesText.includes('Hangul (한글)'), 'Notes should show Hangul (한글) alphabet name');
    assert(richNotesText.includes('giyeok') || richNotesText.includes('기역'), 'Notes should show letter names');
    assert(richNotesText.includes('Casual (반말)') && richNotesText.includes('고마워'), 'Notes should show Casual (반말) 고마워');
    assert(richNotesText.includes('Related Words'), 'Notes should show Related Words web');
    await page.click('#sheet-close');

    // Verify Expanding Library + Search History + Hangul Chart inside #stage-pill -> Library
    await page.click('#stage-pill');
    await page.click('[data-sheet-sec="library"]');
    const libText = await page.textContent('#sheet-root');
    assert(libText.includes('Vocab ('), 'Library should show Vocab subtab with discovered count');
    assert(libText.includes('more Korean words unlock'), 'Library should show expanding unlock counter');
    await page.fill('#lib-search-input', 'thank');
    await page.press('#lib-search-input', 'Enter');
    const afterSearchText = await page.textContent('#sheet-root');
    assert(afterSearchText.includes('감사합니다'), 'Library search should find 감사합니다');
    assert(afterSearchText.includes('Recent:'), 'Search history chip should persist after search');
    await page.click('[data-lib-sub="chart"]');
    await page.click('[data-chart-ch="ㅎ"]');
    const chartReadout = await page.textContent('#hangul-readout');
    assert(chartReadout.includes('hieut') && chartReadout.includes('하'), 'Hangul Chart combiner should show ㅎ hieut -> 하');
    await page.click('#sheet-close');

    const dayStreakVal = await page.evaluate(() => JSON.parse(localStorage.getItem('sseuk-state-v1')).dayStreak);
    assert(dayStreakVal >= 1, 'Calendar dayStreak should be >= 1');

    assert.strictEqual(errors.length, 0, 'Console/Page errors: ' + errors.join('; '));

    // 3. True Airplane Mode (Offline) Verification: SW shell + 224 MP3s + 206 byte-range audio
    const offCtx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const offPage = await offCtx.newPage();
    offPage.on('pageerror', (e) => errors.push(`offline pageerror: ${e.message}`));
    await offPage.goto(baseUrl, { waitUntil: 'networkidle' });
    await offPage.click('#ob-zero-btn');
    await offPage.waitForSelector('#modal-root.hidden', { state: 'attached' });
    await offPage.evaluate(() => navigator.serviceWorker.ready);

    await offPage.click('#stats-btn');
    await offPage.click('[data-stats-tab="details"]');
    await offPage.click('#download-offline-btn');
    await offPage.waitForFunction(() => {
      const el = document.getElementById('offline-status-text');
      return el && el.textContent.includes('224/224');
    }, { timeout: 25000 });
    await offPage.screenshot({ path: path.join(SHOTS_DIR, '42-v13-offline-ready.png') });
    await offPage.click('#sheet-close');

    // Go completely offline and reload
    await offCtx.setOffline(true);
    await offPage.reload({ waitUntil: 'domcontentloaded' });
    await offPage.waitForSelector('#sseuk-app');
    const offlineAudio = await offPage.evaluate(async () => {
      const fullRes = await fetch('./audio/v-a.mp3');
      const fullBlob = await fullRes.blob();
      const rangeRes = await fetch('./audio/sy-guk.mp3', { headers: { Range: 'bytes=0-1' } });
      const rangeHeader = rangeRes.headers.get('content-range') || '';
      return {
        fullStatus: fullRes.status,
        fullSize: fullBlob.size,
        rangeStatus: rangeRes.status,
        rangeHeader
      };
    });
    assert.strictEqual(offlineAudio.fullStatus, 200, 'Offline full MP3 should return 200');
    assert(offlineAudio.fullSize > 1000, 'Offline full MP3 should be > 1KB');
    assert.strictEqual(offlineAudio.rangeStatus, 206, 'Offline ranged MP3 should return 206 Partial Content for iOS Safari');
    assert(offlineAudio.rangeHeader.startsWith('bytes 0-1/'), `Unexpected Content-Range: ${offlineAudio.rangeHeader}`);
    await offCtx.close();

    assert.strictEqual(errors.length, 0, 'Console/Page errors (incl offline): ' + errors.join('; '));
    console.log('SSEUK_V8_TEST_PASS', JSON.stringify({
      themesTotal: 18 + 10 + 8,
      challengeListen: challengeSlides.listen,
      dayStreak: dayStreakVal,
      backupLen: backupCode.length,
      offlineAudio: offlineAudio.rangeStatus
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
