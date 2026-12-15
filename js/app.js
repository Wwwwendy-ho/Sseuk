// Sseuk (쓱) — Main TikTok-Style Scroll & Anki FSRS-6 App
(function (global) {
  'use strict';

  const F = global.SseukFSRS;
  const C = global.SseukCurriculum;
  const OB = global.SseukOnboarding;

  const THEMES = [
    { id: 'obsidian', name: 'Obsidian', color: '#0a0a0e' },
    { id: 'midnight', name: 'Midnight', color: '#0f2f52' },
    { id: 'reef', name: 'Sunlit Reef', color: '#0f4c5c' },
    { id: 'sunset', name: 'Sunset', color: '#5b1f3a' },
    { id: 'matcha', name: 'Matcha', color: '#1e4231' },
    { id: 'cream', name: 'Warm Cream', color: '#f6f1e7' }
  ];

  let state = F.loadState();
  let feedItems = [];
  let activeSlideIdx = 0;
  let ankiIdx = 0;
  let ankiRevealed = false;
  let lastTapTime = 0;
  let singleTapTimer = null;

  const els = {};

  function cacheDom() {
    els.app = document.getElementById('sseuk-app');
    els.stagePill = document.getElementById('stage-pill');
    els.tabScroll = document.getElementById('tab-scroll');
    els.tabAnki = document.getElementById('tab-anki');
    els.muteBtn = document.getElementById('mute-btn');
    els.statsBtn = document.getElementById('stats-btn');
    els.feed = document.getElementById('feed-viewport');
    els.ankiWrap = document.getElementById('anki-stage-wrap');
    els.railLike = document.getElementById('rail-like');
    els.railLikeCount = document.getElementById('rail-like-count');
    els.railBreakdown = document.getElementById('rail-breakdown');
    els.railSave = document.getElementById('rail-save');
    els.railSlow = document.getElementById('rail-slow');
    els.railTheme = document.getElementById('rail-theme');
    els.captionHandle = document.getElementById('caption-handle');
    els.captionTags = document.getElementById('caption-tags');
    els.captionAudio = document.getElementById('caption-audio');
    els.modalRoot = document.getElementById('modal-root');
    els.sheetRoot = document.getElementById('sheet-root');
    els.streakToast = document.getElementById('streak-toast');
  }

  function applyTheme(themeId) {
    state.theme = themeId || 'obsidian';
    document.documentElement.setAttribute('data-theme', state.theme);
    F.saveState(state);
  }

  function buildFeedItems() {
    const base = C.getCardsForStage(state.stageId).slice();
    // Prioritize tricky cards + due FSRS cards first
    base.sort(function (a, b) {
      const ca = state.cards[a.id] || {};
      const cb = state.cards[b.id] || {};
      const ta = ca.tricky ? 1 : 0;
      const tb = cb.tricky ? 1 : 0;
      if (ta !== tb) return tb - ta;
      return (ca.due || 0) - (cb.due || 0);
    });

    const out = [];
    base.forEach(function (card, idx) {
      out.push({ type: 'card', card: card, revealed: false });
      if ((idx + 1) % 5 === 0 && idx < base.length - 1) {
        const poll = C.MINIMAL_PAIRS[(idx + base.length) % C.MINIMAL_PAIRS.length];
        out.push({ type: 'poll', poll: poll, answered: null });
      }
    });
    feedItems = out;
  }

  function currentCard() {
    if (state.mode === 'anki') {
      const cards = C.getCardsForStage(state.stageId);
      return cards[ankiIdx % cards.length];
    }
    const item = feedItems[activeSlideIdx];
    return item && item.type === 'card' ? item.card : null;
  }

  function updateChrome() {
    const stage = C.getStage(state.stageId);
    const tier = C.getTier(stage.tier);
    els.stagePill.textContent = tier.badge + ' · ' + stage.title + ' ▾';

    els.tabScroll.classList.toggle('active', state.mode === 'scroll');
    els.tabAnki.classList.toggle('active', state.mode === 'anki');
    els.feed.classList.toggle('hidden', state.mode !== 'scroll');
    els.ankiWrap.classList.toggle('hidden', state.mode !== 'anki');

    els.muteBtn.setAttribute('aria-label', state.muted ? 'Unmute sound' : 'Mute sound');
    els.muteBtn.innerHTML = state.muted
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

    const card = currentCard();
    const rec = card ? (state.cards[card.id] || {}) : {};
    const liked = Boolean(rec.tricky);
    const saved = Boolean(card && state.saved[card.id]);

    els.railLike.classList.toggle('liked', liked);
    els.railSave.classList.toggle('saved', saved);
    const trickyTotal = Object.keys(state.cards).filter(function (k) { return state.cards[k].tricky; }).length;
    els.railLikeCount.textContent = String(trickyTotal);

    const pos = state.mode === 'anki'
      ? ((ankiIdx % C.getCardsForStage(state.stageId).length) + 1) + '/' + C.getCardsForStage(state.stageId).length
      : (activeSlideIdx + 1) + '/' + feedItems.length;

    els.captionHandle.textContent = stage.handle + ' · ' + pos;
    els.captionTags.textContent = stage.tag + (state.streak > 0 ? ' · 🔥' + state.streak : '');
    els.captionAudio.textContent = card ? '♫ ' + card.ko + ' · Tap to hear' : '♫ Micro-Poll · Tap an option';
  }

  function showToast(text) {
    els.streakToast.textContent = text;
    els.streakToast.classList.remove('hidden');
    clearTimeout(els.streakToast._t);
    els.streakToast._t = setTimeout(function () {
      els.streakToast.classList.add('hidden');
    }, 1800);
  }

  function bumpStreak() {
    state.streak += 1;
    state.totalReviewed += 1;
    state.todayCount += 1;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    if (state.streak === 10 || state.streak === 25 || (state.streak > 25 && state.streak % 25 === 0)) {
      F.playChime('streak', state.muted);
      showToast('🔥 ' + state.streak + ' Streak!');
    }
    F.saveState(state);
  }

  function spawnHeartBurst(x, y) {
    const div = document.createElement('div');
    div.className = 'heart-burst';
    div.style.left = x + 'px';
    div.style.top = y + 'px';
    div.innerHTML = '<svg width="74" height="74" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
    document.body.appendChild(div);
    setTimeout(function () { div.remove(); }, 680);
  }

  function toggleTricky(card, forceOn, clientX, clientY) {
    if (!card) return;
    const prev = state.cards[card.id] || {};
    const nextVal = typeof forceOn === 'boolean' ? forceOn : !prev.tricky;
    const graded = nextVal ? F.gradeCardFSRS6(prev, 'hard', Date.now()) : prev;
    state.cards[card.id] = Object.assign({}, prev, graded, { tricky: nextVal });
    F.saveState(state);
    if (nextVal) {
      F.playChime('heart', state.muted);
      if (clientX && clientY) spawnHeartBurst(clientX, clientY);
      // Queue quick return ~4 slides ahead in Scroll mode
      if (state.mode === 'scroll') {
        const insertAt = Math.min(feedItems.length, activeSlideIdx + 4);
        feedItems.splice(insertAt, 0, { type: 'card', card: card, revealed: false });
      }
    }
    updateChrome();
  }

  function renderScrollFeed() {
    els.feed.innerHTML = '';
    const stage = C.getStage(state.stageId);

    feedItems.forEach(function (item, idx) {
      const slide = document.createElement('section');
      slide.className = 'feed-slide';
      slide.setAttribute('data-slide-idx', String(idx));

      if (item.type === 'poll') {
        const p = item.poll;
        slide.innerHTML =
          '<div class="poll-card">' +
            '<span class="stage-badge">QUICK CHECK</span>' +
            '<div class="en-gloss">' + p.prompt + '</div>' +
            '<div class="poll-options">' +
              '<button type="button" class="poll-btn" data-choice="a"><span class="poll-ko">' + p.a.ko + '</span><span class="poll-sub">' + p.a.sub + '</span></button>' +
              '<button type="button" class="poll-btn" data-choice="b"><span class="poll-ko">' + p.b.ko + '</span><span class="poll-sub">' + p.b.sub + '</span></button>' +
            '</div>' +
          '</div>';

        slide.querySelectorAll('.poll-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            if (item.answered) return;
            const choice = btn.getAttribute('data-choice');
            item.answered = choice;
            const isCorrect = choice === p.answer;
            btn.classList.add(isCorrect ? 'correct' : 'wrong');
            if (isCorrect) {
              F.playChime('good', state.muted);
              bumpStreak();
            } else {
              const other = slide.querySelector('[data-choice="' + p.answer + '"]');
              if (other) other.classList.add('correct');
            }
          });
        });
      } else {
        const card = item.card;
        const isLong = card.ko.length >= 6;
        slide.innerHTML =
          '<div class="card-stage" data-card-id="' + card.id + '">' +
            '<span class="stage-badge">' + stage.title.toUpperCase() + '</span>' +
            '<div class="ko-hero ' + (isLong ? 'long-phrase' : '') + '">' + card.ko + '</div>' +
            '<div class="rom-hint">' + card.rom + '</div>' +
            '<div class="tap-prompt ' + (item.revealed ? 'hidden' : '') + '">Tap to reveal meaning · Double-tap ♥</div>' +
            '<div class="reveal-box ' + (item.revealed ? '' : 'hidden') + '">' +
              '<div class="en-gloss">' + card.en + '</div>' +
              (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '') +
              (card.exEn ? '<div class="ex-en">' + card.exEn + '</div>' : '') +
              (card.tip ? '<div class="tip-line">💡 ' + card.tip + '</div>' : '') +
            '</div>' +
          '</div>';

        const cardEl = slide.querySelector('.card-stage');
        cardEl.addEventListener('click', function (ev) {
          const now = Date.now();
          if (now - lastTapTime < 280) {
            clearTimeout(singleTapTimer);
            lastTapTime = 0;
            toggleTricky(card, true, ev.clientX, ev.clientY);
            return;
          }
          lastTapTime = now;
          singleTapTimer = setTimeout(function () {
            item.revealed = !item.revealed;
            slide.querySelector('.tap-prompt').classList.toggle('hidden', item.revealed);
            slide.querySelector('.reveal-box').classList.toggle('hidden', !item.revealed);
            if (item.revealed && !state.muted) F.speakKo(card.ko, 1);
          }, 220);
        });
      }

      els.feed.appendChild(slide);
    });

    activeSlideIdx = 0;
    els.feed.scrollTop = 0;
    updateChrome();
  }

  function renderAnkiCard() {
    const cards = C.getCardsForStage(state.stageId);
    const card = cards[ankiIdx % cards.length];
    const rec = state.cards[card.id] || {};
    const ivls = F.previewIntervals(rec, Date.now());
    const stage = C.getStage(state.stageId);
    const isLong = card.ko.length >= 6;

    els.ankiWrap.innerHTML =
      '<div class="card-stage" id="anki-card-tap">' +
        '<span class="stage-badge">FSRS-6 · ' + stage.title.toUpperCase() + '</span>' +
        '<div class="ko-hero ' + (isLong ? 'long-phrase' : '') + '">' + card.ko + '</div>' +
        '<div class="rom-hint">' + (ankiRevealed ? card.rom : 'Tap card or Show Answer') + '</div>' +
        (ankiRevealed
          ? '<div class="reveal-box">' +
              '<div class="en-gloss">' + card.en + '</div>' +
              (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '') +
              (card.exEn ? '<div class="ex-en">' + card.exEn + '</div>' : '') +
              (card.tip ? '<div class="tip-line">💡 ' + card.tip + '</div>' : '') +
            '</div>'
          : '') +
      '</div>' +
      '<div class="anki-dock">' +
        (!ankiRevealed
          ? '<button type="button" class="anki-show-btn" id="anki-show-btn">Show Answer</button>'
          : '<div class="anki-grid">' +
              '<button type="button" class="anki-btn" data-rating="again"><strong>Again</strong><span>' + ivls.again + '</span></button>' +
              '<button type="button" class="anki-btn" data-rating="hard"><strong>Hard</strong><span>' + ivls.hard + '</span></button>' +
              '<button type="button" class="anki-btn" data-rating="good"><strong>Good</strong><span>' + ivls.good + '</span></button>' +
              '<button type="button" class="anki-btn" data-rating="easy"><strong>Easy</strong><span>' + ivls.easy + '</span></button>' +
            '</div>') +
      '</div>';

    const revealFn = function () {
      if (ankiRevealed) return;
      ankiRevealed = true;
      if (!state.muted) F.speakKo(card.ko, 1);
      renderAnkiCard();
    };

    const showBtn = els.ankiWrap.querySelector('#anki-show-btn');
    if (showBtn) showBtn.addEventListener('click', revealFn);
    els.ankiWrap.querySelector('#anki-card-tap').addEventListener('click', revealFn);

    els.ankiWrap.querySelectorAll('[data-rating]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const rating = btn.getAttribute('data-rating');
        const nextRec = F.gradeCardFSRS6(rec, rating, Date.now());
        state.cards[card.id] = Object.assign({}, rec, nextRec, { tricky: rating === 'again' || rating === 'hard' });
        bumpStreak();
        F.playChime(rating === 'again' ? 'tap' : 'good', state.muted);
        ankiIdx = (ankiIdx + 1) % cards.length;
        ankiRevealed = false;
        renderAnkiCard();
      });
    });

    updateChrome();
  }

  function openSheet(html) {
    els.sheetRoot.innerHTML = '<div class="sheet-card" role="dialog" aria-modal="true">' + html + '</div>';
    els.sheetRoot.classList.remove('hidden');
  }

  function closeSheet() {
    els.sheetRoot.classList.add('hidden');
    els.sheetRoot.innerHTML = '';
  }

  function openBreakdownSheet() {
    const card = currentCard();
    if (!card) return;
    const parts = C.decomposeHangul(card.ko);
    const jamoHtml = parts.length
      ? parts.map(function (p) {
          const desc = p.isBlock
            ? (p.L + ' + ' + p.V + (p.T ? ' + ' + p.T : ''))
            : 'Jamo letter';
          return (
            '<div class="jamo-chip">' +
              '<span class="jamo-char">' + p.ch + '</span>' +
              '<span class="jamo-parts">' + desc + '</span>' +
              (p.rom ? '<span style="font-size:11px;color:var(--muted)">' + p.rom + '</span>' : '') +
            '</div>'
          );
        }).join('')
      : '<p class="modal-sub">Tap a Korean word card to see its syllable breakdown.</p>';

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Syllable Breakdown · ' + card.ko + '</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 10px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="jamo-list">' + jamoHtml + '</div>' +
      (card.tip ? '<div class="tip-line">💡 ' + card.tip + '</div>' : '')
    );
    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
  }

  function openThemeSheet() {
    const swatches = THEMES.map(function (t) {
      return (
        '<button type="button" class="theme-swatch ' + (state.theme === t.id ? 'active' : '') + '" data-pick-theme="' + t.id + '">' +
          '<span class="swatch-dot" style="background:' + t.color + '"></span>' +
          '<span>' + t.name + '</span>' +
        '</button>'
      );
    }).join('');

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Background Theme</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 10px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="theme-grid">' + swatches + '</div>'
    );
    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
    els.sheetRoot.querySelectorAll('[data-pick-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-pick-theme'));
        openThemeSheet();
      });
    });
  }

  function openStageSheet() {
    const items = C.STAGES.map(function (s) {
      const tier = C.getTier(s.tier);
      const count = C.getCardsForStage(s.id).length;
      return (
        '<button type="button" class="stage-item ' + (s.id === state.stageId ? 'active' : '') + '" data-pick-stage="' + s.id + '">' +
          '<span class="tier-badge">' + tier.badge + ' · ' + count + ' CARDS</span>' +
          '<strong>' + s.title + '</strong>' +
          '<span>' + s.handle + '</span>' +
        '</button>'
      );
    }).join('');

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Choose Stage (Hangul → Fluent)</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 10px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="stage-grid">' + items + '</div>' +
      '<button type="button" class="btn-secondary" id="retake-quiz-btn">Retake Level / Placement Quiz</button>'
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
    els.sheetRoot.querySelector('#retake-quiz-btn').addEventListener('click', function () {
      closeSheet();
      launchOnboarding();
    });
    els.sheetRoot.querySelectorAll('[data-pick-stage]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sid = btn.getAttribute('data-pick-stage');
        const st = C.getStage(sid);
        state.stageId = sid;
        state.tier = st.tier;
        ankiIdx = 0;
        ankiRevealed = false;
        F.saveState(state);
        closeSheet();
        refreshCurrentMode();
      });
    });
  }

  function openStatsSheet() {
    const savedCount = Object.keys(state.saved).length;
    const trickyCount = Object.keys(state.cards).filter(function (k) { return state.cards[k].tricky; }).length;
    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Your Sseuk Stats</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 10px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="stats-grid">' +
        '<div class="stat-box"><strong>' + state.todayCount + '</strong><span>Today</span></div>' +
        '<div class="stat-box"><strong>' + state.streak + '</strong><span>Streak</span></div>' +
        '<div class="stat-box"><strong>' + state.totalReviewed + '</strong><span>Total</span></div>' +
      '</div>' +
      '<p class="modal-sub">Saved bookmarks: ' + savedCount + ' · Tricky cards: ' + trickyCount + ' · Best streak: ' + state.bestStreak + '</p>' +
      '<button type="button" class="btn-secondary" id="reset-stats-btn">Reset Progress</button>'
    );
    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
    els.sheetRoot.querySelector('#reset-stats-btn').addEventListener('click', function () {
      state = F.resetProgress();
      closeSheet();
      launchOnboarding();
    });
  }

  function refreshCurrentMode() {
    if (state.mode === 'anki') {
      renderAnkiCard();
    } else {
      buildFeedItems();
      renderScrollFeed();
    }
  }

  function launchOnboarding() {
    OB.renderOnboarding(els.modalRoot, state, function (res) {
      state.onboarded = true;
      state.tier = res.tier;
      state.stageId = res.stageId;
      if (res.mode) state.mode = res.mode;
      F.saveState(state);
      els.modalRoot.classList.add('hidden');
      els.modalRoot.innerHTML = '';
      refreshCurrentMode();
    });
  }

  function bindEvents() {
    els.tabScroll.addEventListener('click', function () {
      if (state.mode === 'scroll') return;
      state.mode = 'scroll';
      F.saveState(state);
      refreshCurrentMode();
    });

    els.tabAnki.addEventListener('click', function () {
      if (state.mode === 'anki') return;
      state.mode = 'anki';
      ankiRevealed = false;
      F.saveState(state);
      refreshCurrentMode();
    });

    els.stagePill.addEventListener('click', openStageSheet);
    els.statsBtn.addEventListener('click', openStatsSheet);

    els.muteBtn.addEventListener('click', function () {
      state.muted = !state.muted;
      F.saveState(state);
      updateChrome();
    });

    els.railLike.addEventListener('click', function () {
      toggleTricky(currentCard());
    });

    els.railBreakdown.addEventListener('click', openBreakdownSheet);

    els.railSave.addEventListener('click', function () {
      const card = currentCard();
      if (!card) return;
      if (state.saved[card.id]) {
        delete state.saved[card.id];
      } else {
        state.saved[card.id] = true;
        F.playChime('tap', state.muted);
      }
      F.saveState(state);
      updateChrome();
    });

    els.railSlow.addEventListener('click', function () {
      const card = currentCard();
      if (card) F.speakKo(card.ko, 0.72);
    });

    els.captionAudio.addEventListener('click', function () {
      const card = currentCard();
      if (card) F.speakKo(card.ko, 0.95);
    });

    els.railTheme.addEventListener('click', openThemeSheet);

    els.sheetRoot.addEventListener('click', function (ev) {
      if (ev.target === els.sheetRoot) closeSheet();
    });

    // Track snap-scroll slide transitions and log Good on swipe-past
    let scrollTimer = null;
    els.feed.addEventListener('scroll', function () {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        const h = els.feed.clientHeight || 1;
        const nextIdx = Math.max(0, Math.min(feedItems.length - 1, Math.round(els.feed.scrollTop / h)));
        if (nextIdx > activeSlideIdx) {
          const prevItem = feedItems[activeSlideIdx];
          if (prevItem && prevItem.type === 'card') {
            const prevRec = state.cards[prevItem.card.id] || {};
            state.cards[prevItem.card.id] = Object.assign({}, prevRec, F.gradeCardFSRS6(prevRec, 'good', Date.now()));
            bumpStreak();
          }
        }
        activeSlideIdx = nextIdx;
        updateChrome();
      }, 90);
    }, { passive: true });
  }

  function init() {
    cacheDom();
    applyTheme(state.theme);
    bindEvents();
    refreshCurrentMode();
    if (!state.onboarded) {
      launchOnboarding();
    }
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
