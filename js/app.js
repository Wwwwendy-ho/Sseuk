// Sseuk (쓱) — Main TikTok-Style Scroll & Anki FSRS-6 App
(function (global) {
  'use strict';

  const F = global.SseukFSRS;
  const C = global.SseukCurriculum;
  const OB = global.SseukOnboarding;

  const THEMES = [
    // Living Animated Canvas Scenes (Seoul Snow first as default)
    { id: 'snow-dyn', name: 'Seoul Snow', color: 'linear-gradient(135deg,#e0f2fe,#3b82f6)', dynamic: true },
    { id: 'marine-dyn', name: 'Marine Reef', color: 'linear-gradient(135deg,#22d3ee,#0284c7)', dynamic: true },
    { id: 'sakura-dyn', name: 'Cherry Wind', color: 'linear-gradient(135deg,#f9a8d4,#fb7185)', dynamic: true },
    { id: 'firefly-dyn', name: 'Firefly Woods', color: 'linear-gradient(135deg,#a3e635,#15803d)', dynamic: true },
    { id: 'rain-dyn', name: 'Neon Rain', color: 'linear-gradient(135deg,#fe2c55,#25f4ee)', dynamic: true },
    { id: 'cosmos-dyn', name: 'Shooting Stars', color: 'linear-gradient(135deg,#38bdf8,#6366f1)', dynamic: true },
    // Textured & Patterned Static Themes
    { id: 'hanji', name: 'Hanji Paper', color: 'repeating-linear-gradient(25deg,#f3ebdc,#e7dac4 6px)', dynamic: false },
    { id: 'wood', name: 'Cedar Wood', color: 'repeating-linear-gradient(90deg,#2c1d13,#18110c 5px)', dynamic: false },
    { id: 'celadon', name: 'Celadon', color: 'linear-gradient(135deg,#1d443d,#102320)', dynamic: false },
    { id: 'slate', name: 'Lattice Slate', color: 'linear-gradient(135deg,#13223d,#090f1c)', dynamic: false },
    { id: 'obsidian', name: 'Sumi Linen', color: '#111116', dynamic: false },
    { id: 'rose', name: 'Washi Rose', color: '#f5e7ec', dynamic: false }
  ];

  const LEGACY_THEME_MAP = {
    'aurora-dyn': 'marine-dyn',
    'ocean-dyn': 'marine-dyn',
    'seoul-dyn': 'rain-dyn',
    'sunset-dyn': 'sakura-dyn',
    'auto-dyn': 'cosmos-dyn',
    'cream': 'hanji',
    'matcha': 'wood',
    'reef': 'celadon',
    'midnight': 'slate'
  };

  let state = F.loadState();
  let feedItems = [];
  let activeSlideIdx = 0;
  let ankiIdx = 0;
  let ankiRevealed = false;
  let drillSoonMode = false;
  let consecutiveMisses = 0;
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
    els.railNotesCount = document.getElementById('rail-notes-count');
    els.railSoon = document.getElementById('rail-soon');
    els.railSoonCount = document.getElementById('rail-soon-count');
    els.railTheme = document.getElementById('rail-theme');
    els.captionHandle = document.getElementById('caption-handle');
    els.captionTags = document.getElementById('caption-tags');
    els.captionAudio = document.getElementById('caption-audio');
    els.modalRoot = document.getElementById('modal-root');
    els.sheetRoot = document.getElementById('sheet-root');
    els.streakToast = document.getElementById('streak-toast');
  }

  function applyTheme(themeId) {
    const mapped = LEGACY_THEME_MAP[themeId] || themeId || 'snow-dyn';
    state.theme = mapped;
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.removeAttribute('data-auto-phase');
    if (global.SseukScenes) global.SseukScenes.setTheme(state.theme);
    F.saveState(state);
  }

  function getActiveDeckCards() {
    if (drillSoonMode) {
      const soonIds = Object.keys(state.reviewSoon || {});
      const soonCards = soonIds.map(function (id) { return C.getCardById(id); }).filter(Boolean);
      if (soonCards.length > 0) return soonCards;
      drillSoonMode = false;
    }
    const base = C.getCardsForStage(state.stageId).slice();
    const soonMap = state.reviewSoon || {};
    base.sort(function (a, b) {
      const sa = soonMap[a.id] ? 1 : 0;
      const sb = soonMap[b.id] ? 1 : 0;
      if (sa !== sb) return sb - sa;
      const ca = state.cards[a.id] || {};
      const cb = state.cards[b.id] || {};
      const ta = ca.tricky ? 1 : 0;
      const tb = cb.tricky ? 1 : 0;
      if (ta !== tb) return tb - ta;
      return (ca.due || 0) - (cb.due || 0);
    });
    return base;
  }

  function buildFeedItems() {
    const base = getActiveDeckCards();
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
      const cards = getActiveDeckCards();
      return cards[ankiIdx % cards.length];
    }
    const item = feedItems[activeSlideIdx];
    return item && item.type === 'card' ? item.card : null;
  }

  function updateChrome() {
    const stage = C.getStage(state.stageId);
    const tier = C.getTier(stage.tier);
    const labelText = drillSoonMode
      ? 'Review Soon'
      : (tier.badge.replace(' ', '') + ' · ' + (stage.short || stage.title));

    els.stagePill.innerHTML =
      '<span class="stage-pill-text">' + labelText + '</span>' +
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>';

    els.tabScroll.classList.toggle('active', state.mode === 'scroll');
    els.tabAnki.classList.toggle('active', state.mode === 'anki');
    els.feed.classList.toggle('hidden', state.mode !== 'scroll');
    els.ankiWrap.classList.toggle('hidden', state.mode !== 'anki');

    els.muteBtn.setAttribute('aria-label', state.muted ? 'Unmute sound' : 'Mute sound');
    els.muteBtn.innerHTML = state.muted
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
      : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

    const card = currentCard();
    const rec = card ? (state.cards[card.id] || {}) : {};
    const liked = Boolean(rec.tricky);
    const isSoon = Boolean(card && state.reviewSoon && state.reviewSoon[card.id]);

    els.railLike.classList.toggle('liked', liked);
    els.railSoon.classList.toggle('soon', isSoon);

    const trickyTotal = Object.keys(state.cards).filter(function (k) { return state.cards[k].tricky; }).length;
    const soonTotal = Object.keys(state.reviewSoon || {}).length;
    els.railLikeCount.textContent = String(trickyTotal);
    els.railNotesCount.textContent = card ? String(C.explainCard(card).length) : 'Notes';
    els.railSoonCount.textContent = soonTotal > 0 ? ('Soon ' + soonTotal) : 'Soon';

    const deckLen = getActiveDeckCards().length;
    const pos = state.mode === 'anki'
      ? ((ankiIdx % deckLen) + 1) + '/' + deckLen
      : (activeSlideIdx + 1) + '/' + feedItems.length;

    els.captionHandle.textContent = (drillSoonMode ? '@review.soon' : stage.handle) + ' · ' + pos;
    els.captionTags.textContent = stage.tag + (state.streak > 0 ? ' · ' + state.streak + ' streak' : '');
    els.captionAudio.textContent = card ? '♪ ' + card.ko + ' · Tap to hear' : '♪ Quick Check';
  }

  function showToast(text) {
    els.streakToast.textContent = text;
    els.streakToast.classList.remove('hidden');
    clearTimeout(els.streakToast._t);
    els.streakToast._t = setTimeout(function () {
      els.streakToast.classList.add('hidden');
    }, 1800);
  }

  function logReview(card, rating) {
    F.recordReviewEvent(state, card, rating);
    if (state.streak === 10 || state.streak === 25 || (state.streak > 25 && state.streak % 25 === 0)) {
      F.playChime('streak', state.muted);
      showToast(state.streak + ' streak');
    }

    const targetStage = (card && card.stage) || state.stageId;
    if (rating === 'again') {
      consecutiveMisses += 1;
      const cp = F.getStageCheckpoint(state, targetStage);
      if (consecutiveMisses >= 2 && cp.level > 1) {
        showToast('Tough streak? Tap CP to step back');
      }
    } else if (rating === 'good' || rating === 'easy') {
      consecutiveMisses = 0;
      if (card) {
        const res = F.advanceCheckpointProgress(state, targetStage);
        if (res.advanced) {
          const cpInfo = F.CHECKPOINTS[res.level - 1];
          F.playChime('streak', state.muted);
          showToast('Checkpoint ' + res.level + ' · ' + cpInfo.name);
        }
      }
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
      if (state.mode === 'scroll') {
        const insertAt = Math.min(feedItems.length, activeSlideIdx + 4);
        feedItems.splice(insertAt, 0, { type: 'card', card: card, revealed: false });
      }
    }
    updateChrome();
  }

  function toggleReviewSoon(card) {
    if (!card) return;
    state.reviewSoon = state.reviewSoon || {};
    if (state.reviewSoon[card.id]) {
      delete state.reviewSoon[card.id];
      showToast('Removed from Review Soon');
    } else {
      state.reviewSoon[card.id] = Date.now();
      const prev = state.cards[card.id] || {};
      state.cards[card.id] = Object.assign({}, prev, { due: Date.now() + 5 * 60000 });
      F.playChime('tap', state.muted);
      showToast('Queued for Review Soon');
      if (state.mode === 'scroll') {
        const insertAt = Math.min(feedItems.length, activeSlideIdx + 3);
        feedItems.splice(insertAt, 0, { type: 'card', card: card, revealed: false });
      }
    }
    F.saveState(state);
    updateChrome();
  }

  function renderEyebrowHtml(stageTitle, stageId) {
    const cp = F.getStageCheckpoint(state, stageId);
    let pips = '';
    for (let i = 1; i <= 4; i++) {
      pips += '<i class="cp-pip ' + (i <= cp.level ? 'filled' : '') + '"></i>';
    }
    const label = drillSoonMode ? 'Review Soon' : (stageTitle + ' · CP ' + cp.level + '/4');
    return (
      '<button type="button" class="stage-eyebrow cp-trigger" data-cp-stage="' + stageId + '" aria-label="Change scaffolding checkpoint">' +
        '<span>' + label + '</span>' +
        '<span class="cp-pips" aria-hidden="true">' + pips + '</span>' +
      '</button>'
    );
  }

  function buildFrontHint(card, cpLevel, isAnki) {
    if (cpLevel === 1) return { rom: card.rom, prompt: isAnki ? 'Tap card or Show Answer' : 'Tap to reveal' };
    if (cpLevel === 2) return { rom: F.maskRomanization(card.rom), prompt: isAnki ? 'Tap card or Show Answer' : 'Tap to reveal' };
    if (cpLevel === 3) return { rom: '', prompt: isAnki ? 'Read aloud, then Show Answer' : 'Read aloud, then tap' };
    return { rom: '', prompt: isAnki ? 'Solo reading · Show Answer' : 'Tap to check' };
  }

  function buildRevealHtml(card, cpLevel, stageId) {
    const stepBackBtn = cpLevel > 1
      ? '<button type="button" class="cp-stepback-btn" data-stepback-stage="' + stageId + '" data-stepback-to="' + (cpLevel - 1) + '">Back to CP ' + (cpLevel - 1) + '</button>'
      : '';

    if (cpLevel === 1) {
      return (
        '<div class="en-gloss">' + card.en + '</div>' +
        (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '') +
        (card.exEn ? '<div class="ex-en">' + card.exEn + '</div>' : '') +
        (card.tip ? '<div class="tip-line">' + card.tip + '</div>' : '')
      );
    }
    if (cpLevel === 2) {
      return (
        '<div class="en-gloss">' + card.en + '</div>' +
        '<div class="ex-en">' + card.rom + '</div>' +
        (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '') +
        (card.exEn ? '<div class="ex-en">' + card.exEn + '</div>' : '') +
        stepBackBtn
      );
    }
    if (cpLevel === 3) {
      return (
        '<div class="en-gloss">' + card.en + '</div>' +
        '<div class="ex-en">' + card.rom + '</div>' +
        (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '') +
        (card.exEn ? '<button type="button" class="cp-peek-btn" data-peek-en="' + card.exEn.replace(/"/g, '&quot;') + '">Show translation</button>' : '') +
        stepBackBtn
      );
    }
    // CP 4: Solo Reading — concise meaning + Korean-only example
    return (
      '<div class="en-gloss">' + card.en + '</div>' +
      (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '') +
      stepBackBtn
    );
  }

  function wireScaffoldButtons(rootEl) {
    rootEl.querySelectorAll('.cp-trigger').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        openCheckpointSheet(btn.getAttribute('data-cp-stage'));
      });
    });
    rootEl.querySelectorAll('.cp-stepback-btn').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        const sid = btn.getAttribute('data-stepback-stage');
        const toLvl = Number(btn.getAttribute('data-stepback-to'));
        F.setStageCheckpoint(state, sid, toLvl);
        F.saveState(state);
        showToast('Stepped back to CP ' + toLvl);
        refreshCurrentMode();
      });
    });
    rootEl.querySelectorAll('.cp-peek-btn').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        const text = btn.getAttribute('data-peek-en');
        const div = document.createElement('div');
        div.className = 'ex-en';
        div.textContent = text;
        btn.replaceWith(div);
      });
    });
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
            '<span class="stage-eyebrow">Quick Check</span>' +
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
            state.pollStats = state.pollStats || { right: 0, total: 0 };
            state.pollStats.total += 1;
            if (isCorrect) {
              state.pollStats.right += 1;
              F.playChime('good', state.muted);
              logReview(null, 'good');
            } else {
              F.saveState(state);
              const other = slide.querySelector('[data-choice="' + p.answer + '"]');
              if (other) other.classList.add('correct');
            }
          });
        });
      } else {
        const card = item.card;
        const cardStageId = card.stage || state.stageId;
        const cp = F.getStageCheckpoint(state, cardStageId);
        const front = buildFrontHint(card, cp.level, false);
        const isLong = card.ko.length >= 6;

        slide.innerHTML =
          '<div class="card-stage" data-card-id="' + card.id + '">' +
            renderEyebrowHtml(stage.title, cardStageId) +
            '<div class="ko-hero ' + (isLong ? 'long-phrase' : '') + '">' + card.ko + '</div>' +
            (front.rom ? '<div class="rom-hint">' + front.rom + '</div>' : '') +
            '<div class="tap-prompt ' + (item.revealed ? 'hidden' : '') + '">' + front.prompt + '</div>' +
            '<div class="reveal-box ' + (item.revealed ? '' : 'hidden') + '">' +
              buildRevealHtml(card, cp.level, cardStageId) +
            '</div>' +
          '</div>';

        wireScaffoldButtons(slide);

        // Full-screen tap to flip & play audio (double-tap marks Tricky)
        slide.addEventListener('click', function (ev) {
          if (ev.target && ev.target.closest('button, a, .poll-card')) return;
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
            if (!state.muted) F.speakKo(card.ko, 1);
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
    const cards = getActiveDeckCards();
    const card = cards[ankiIdx % cards.length];
    const rec = state.cards[card.id] || {};
    const ivls = F.previewIntervals(rec, Date.now());
    const cardStageId = card.stage || state.stageId;
    const stage = C.getStage(cardStageId);
    const cp = F.getStageCheckpoint(state, cardStageId);
    const front = buildFrontHint(card, cp.level, true);
    const isLong = card.ko.length >= 6;

    els.ankiWrap.innerHTML =
      '<div class="card-stage" id="anki-card-tap">' +
        renderEyebrowHtml(stage.title, cardStageId) +
        '<div class="ko-hero ' + (isLong ? 'long-phrase' : '') + '">' + card.ko + '</div>' +
        ((ankiRevealed || front.rom)
          ? '<div class="rom-hint">' + (ankiRevealed ? (cp.level >= 3 ? '' : '') : front.rom) + '</div>'
          : '') +
        (!ankiRevealed ? '<div class="tap-prompt">' + front.prompt + '</div>' : '') +
        (ankiRevealed
          ? '<div class="reveal-box">' + buildRevealHtml(card, cp.level, cardStageId) + '</div>'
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

    wireScaffoldButtons(els.ankiWrap);

    const revealFn = function () {
      if (!ankiRevealed) {
        ankiRevealed = true;
        if (!state.muted) F.speakKo(card.ko, 1);
        renderAnkiCard();
      } else if (!state.muted) {
        F.speakKo(card.ko, 1);
      }
    };

    const showBtn = els.ankiWrap.querySelector('#anki-show-btn');
    if (showBtn) showBtn.addEventListener('click', revealFn);
    els.ankiWrap.onclick = function (ev) {
      if (ev.target && ev.target.closest('button, a')) return;
      revealFn();
    };

    els.ankiWrap.querySelectorAll('[data-rating]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const rating = btn.getAttribute('data-rating');
        const nextRec = F.gradeCardFSRS6(rec, rating, Date.now());
        state.cards[card.id] = Object.assign({}, rec, nextRec, { tricky: rating === 'again' || rating === 'hard' });
        if ((rating === 'good' || rating === 'easy') && state.reviewSoon && state.reviewSoon[card.id]) {
          delete state.reviewSoon[card.id];
        }
        logReview(card, rating);
        F.playChime(rating === 'again' ? 'tap' : 'good', state.muted);
        ankiIdx = (ankiIdx + 1) % getActiveDeckCards().length;
        ankiRevealed = false;
        renderAnkiCard();
      });
    });

    updateChrome();
  }

  function openSheet(html) {
    els.sheetRoot.innerHTML = '<div class="sheet-card" role="dialog" aria-modal="true"><div class="sheet-grabber"></div>' + html + '</div>';
    els.sheetRoot.classList.remove('hidden');
  }

  function closeSheet() {
    els.sheetRoot.classList.add('hidden');
    els.sheetRoot.innerHTML = '';
  }

  function openBreakdownSheet() {
    const card = currentCard();
    if (!card) return;
    const comments = C.explainCard(card);

    const commentsHtml = comments.map(function (cm) {
      const jamoHtml = cm.parts && cm.parts.length
        ? '<div class="jamo-list">' + cm.parts.map(function (p) {
            const desc = p.isBlock ? (p.L + ' + ' + p.V + (p.T ? ' + ' + p.T : '')) : 'Letter';
            return (
              '<div class="jamo-chip">' +
                '<span class="jamo-char">' + p.ch + '</span>' +
                '<span class="jamo-parts">' + desc + '</span>' +
                (p.rom ? '<span style="font-size:10.5px;color:var(--muted)">' + p.rom + '</span>' : '') +
              '</div>'
            );
          }).join('') + '</div>'
        : '';

      const speakHtml = cm.speakText
        ? '<button type="button" class="comment-speak-btn" data-speak-ko="' + cm.speakText + '">' +
            '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
            '<span>Listen</span>' +
          '</button>'
        : '';

      return (
        '<div class="comment-item">' +
          '<div class="comment-head">' +
            '<span class="comment-title-wrap"><span class="comment-stamp">' + cm.stamp + '</span><span class="comment-handle">' + cm.title + '</span></span>' +
            '<span class="comment-tag">' + cm.tag + '</span>' +
          '</div>' +
          '<div class="comment-body">' + cm.body + '</div>' +
          speakHtml +
          jamoHtml +
        '</div>'
      );
    }).join('');

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">' + card.ko + ' · Notes</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="comment-list">' + commentsHtml + '</div>'
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
    els.sheetRoot.querySelectorAll('[data-speak-ko]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        F.speakKo(btn.getAttribute('data-speak-ko'), 0.92);
      });
    });
  }

  function openThemeSheet() {
    const dynHtml = THEMES.filter(function (t) { return t.dynamic; }).map(function (t) {
      return (
        '<button type="button" class="theme-swatch ' + (state.theme === t.id ? 'active' : '') + '" data-pick-theme="' + t.id + '">' +
          '<span class="theme-live-dot" aria-hidden="true"></span>' +
          '<span class="swatch-dot" style="background:' + t.color + '"></span>' +
          '<span>' + t.name + '</span>' +
        '</button>'
      );
    }).join('');

    const staticHtml = THEMES.filter(function (t) { return !t.dynamic; }).map(function (t) {
      return (
        '<button type="button" class="theme-swatch ' + (state.theme === t.id ? 'active' : '') + '" data-pick-theme="' + t.id + '">' +
          '<span class="swatch-dot" style="background:' + t.color + '"></span>' +
          '<span>' + t.name + '</span>' +
        '</button>'
      );
    }).join('');

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Backgrounds</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="theme-section-label">Animated Scenes</div>' +
      '<div class="theme-grid">' + dynHtml + '</div>' +
      '<div class="theme-section-label">Solid</div>' +
      '<div class="theme-grid">' + staticHtml + '</div>'
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
    els.sheetRoot.querySelectorAll('[data-pick-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-pick-theme'));
        openThemeSheet();
      });
    });
  }

  function openCheckpointSheet(stageId) {
    const sid = stageId || state.stageId;
    const stage = C.getStage(sid);
    const cp = F.getStageCheckpoint(state, sid);
    const curInfo = F.CHECKPOINTS[cp.level - 1];
    const progressText = cp.level < 4
      ? (cp.stepCount + '/' + curInfo.cardsToAdvance + ' toward CP ' + (cp.level + 1) + ' · Step back anytime')
      : 'Solo reading active · Step back anytime';

    const rowsHtml = F.CHECKPOINTS.map(function (item) {
      const isCur = item.level === cp.level;
      return (
        '<button type="button" class="cp-row ' + (isCur ? 'active' : '') + '" data-pick-cp="' + item.level + '">' +
          '<div class="cp-row-head">' +
            '<span>CP ' + item.level + ' · ' + item.name + '</span>' +
            (isCur ? '<span class="cp-row-badge">Current</span>' : '') +
          '</div>' +
          '<div class="cp-row-desc">' + item.desc + '</div>' +
        '</button>'
      );
    }).join('');

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">' + stage.title + ' · Checkpoints</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<p class="modal-sub">' + progressText + '</p>' +
      '<div class="cp-rows">' + rowsHtml + '</div>'
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
    els.sheetRoot.querySelectorAll('[data-pick-cp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const lvl = Number(btn.getAttribute('data-pick-cp'));
        F.setStageCheckpoint(state, sid, lvl);
        F.saveState(state);
        closeSheet();
        showToast('Checkpoint ' + lvl + ' · ' + F.CHECKPOINTS[lvl - 1].name);
        refreshCurrentMode();
      });
    });
  }

  function openStageSheet() {
    const items = C.STAGES.map(function (s) {
      const tier = C.getTier(s.tier);
      const count = C.getCardsForStage(s.id).length;
      const cp = F.getStageCheckpoint(state, s.id);
      return (
        '<button type="button" class="stage-item ' + (!drillSoonMode && s.id === state.stageId ? 'active' : '') + '" data-pick-stage="' + s.id + '">' +
          '<span class="tier-badge">' + tier.badge + ' · ' + count + ' cards · CP ' + cp.level + '/4</span>' +
          '<strong>' + s.title + '</strong>' +
          '<span>' + s.handle + '</span>' +
        '</button>'
      );
    }).join('');

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Stages</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="stage-grid">' + items + '</div>' +
      '<button type="button" class="btn-secondary" id="retake-quiz-btn">Retake level / placement quiz</button>'
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
    els.sheetRoot.querySelector('#retake-quiz-btn').addEventListener('click', function () {
      closeSheet();
      launchOnboarding();
    });
    els.sheetRoot.querySelectorAll('[data-pick-stage]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        drillSoonMode = false;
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
    const st = F.computeStats(state, C.CARDS, C.STAGES);
    const maxDay = Math.max(5, Math.max.apply(null, st.last7Days.map(function (d) { return d.count; })));

    const weekBarsHtml = st.last7Days.map(function (d) {
      const hPct = d.count > 0 ? Math.max(12, Math.round((d.count / maxDay) * 100)) : 0;
      return (
        '<div class="week-bar-col">' +
          '<div class="week-bar-wrap">' +
            (hPct > 0 ? '<div class="week-bar-fill" style="height:' + hPct + '%"></div>' : '') +
          '</div>' +
          '<span class="week-bar-lbl">' + d.label + '</span>' +
        '</div>'
      );
    }).join('');

    const totalM = Math.max(1, st.mastery.totalCards);
    const mPct = Math.round((st.mastery.mastered / totalM) * 100);
    const rPct = Math.round((st.mastery.reviewing / totalM) * 100);
    const lPct = Math.round((st.mastery.learning / totalM) * 100);
    const sPct = Math.round((st.mastery.reviewSoonCount / totalM) * 100);

    const attentionHtml = st.needsAttention.length > 0
      ? '<div class="attention-chips">' +
          st.needsAttention.map(function (a) {
            return '<span class="attention-chip">' + a.ko + ' · ' + a.reason + '</span>';
          }).join('') +
        '</div>' +
        (st.mastery.reviewSoonCount > 0
          ? '<button type="button" class="btn-primary" style="padding:8px 12px;font-size:12px" id="drill-soon-btn">Drill Review Soon (' + st.mastery.reviewSoonCount + ')</button>'
          : '')
      : '<p class="modal-sub">No cards flagged yet. Tap Soon or double-tap ♥ on tricky words.</p>';

    const stageRowsHtml = st.stageProgress.slice(0, 6).map(function (sp) {
      const cp = F.getStageCheckpoint(state, sp.id);
      return (
        '<div class="stage-prog-row">' +
          '<span>' + sp.title + ' · CP ' + cp.level + '/4</span>' +
          '<span style="color:var(--muted)">' + sp.seen + '/' + sp.total + '</span>' +
          '<div class="stage-prog-track"><div class="stage-prog-fill" style="width:' + sp.pct + '%"></div></div>' +
        '</div>'
      );
    }).join('');

    const recentHtml = (state.recentLog || []).slice(0, 4).map(function (item) {
      return (
        '<div class="recent-row">' +
          '<span><strong>' + item.ko + '</strong> · ' + item.en + '</span>' +
          '<span style="color:var(--muted);font-weight:700;text-transform:uppercase;font-size:10.5px">' + item.rating + '</span>' +
        '</div>'
      );
    }).join('');

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Progress</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="insight-banner">' + st.insight + '</div>' +
      '<div class="stats-grid">' +
        '<div class="stat-box"><strong>' + st.todayCount + '/' + st.dailyGoal + '</strong><span>Today</span><div class="goal-track"><div class="goal-fill" style="width:' + st.goalPct + '%"></div></div></div>' +
        '<div class="stat-box"><strong>' + st.streak + '</strong><span>Streak (Best ' + st.bestStreak + ')</span></div>' +
        '<div class="stat-box"><strong>' + (st.retentionPct !== null ? st.retentionPct + '%' : st.totalReviewed) + '</strong><span>' + (st.retentionPct !== null ? 'Recall Rate' : 'Total Seen') + '</span></div>' +
      '</div>' +
      '<div class="stats-section">' +
        '<div class="stats-card-title"><span>Last 7 Days</span><span>' + st.totalReviewed + ' total</span></div>' +
        '<div class="week-chart">' + weekBarsHtml + '</div>' +
      '</div>' +
      '<div class="stats-section">' +
        '<div class="stats-card-title"><span>Memory</span><span>' + st.mastery.totalCards + ' cards</span></div>' +
        '<div class="mastery-bar">' +
          '<div class="mastery-seg mastered" style="width:' + mPct + '%"></div>' +
          '<div class="mastery-seg reviewing" style="width:' + rPct + '%"></div>' +
          '<div class="mastery-seg learning" style="width:' + lPct + '%"></div>' +
          '<div class="mastery-seg soon" style="width:' + sPct + '%"></div>' +
        '</div>' +
        '<div class="mastery-legend">' +
          '<span class="legend-item"><i class="legend-dot mastered"></i>Mastered: ' + st.mastery.mastered + '</span>' +
          '<span class="legend-item"><i class="legend-dot reviewing"></i>Reviewing: ' + st.mastery.reviewing + '</span>' +
          '<span class="legend-item"><i class="legend-dot learning"></i>Learning: ' + st.mastery.learning + '</span>' +
          '<span class="legend-item"><i class="legend-dot soon"></i>Soon: ' + st.mastery.reviewSoonCount + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="stats-section">' +
        '<div class="stats-card-title"><span>Review Soon & Tricky</span></div>' +
        attentionHtml +
      '</div>' +
      '<div class="stats-section">' +
        '<div class="stats-card-title"><span>Stages</span></div>' +
        '<div class="stage-prog-list">' + stageRowsHtml + '</div>' +
      '</div>' +
      (recentHtml ? '<div class="stats-section"><div class="stats-card-title"><span>Recent</span></div><div class="recent-log">' + recentHtml + '</div></div>' : '') +
      '<button type="button" class="btn-secondary" id="reset-stats-btn">Reset Progress</button>'
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);

    const drillBtn = els.sheetRoot.querySelector('#drill-soon-btn');
    if (drillBtn) {
      drillBtn.addEventListener('click', function () {
        drillSoonMode = true;
        ankiIdx = 0;
        ankiRevealed = false;
        closeSheet();
        refreshCurrentMode();
      });
    }

    let confirmReset = false;
    const resetBtn = els.sheetRoot.querySelector('#reset-stats-btn');
    resetBtn.addEventListener('click', function () {
      if (!confirmReset) {
        confirmReset = true;
        resetBtn.textContent = 'Tap again to confirm Reset';
        return;
      }
      drillSoonMode = false;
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
      drillSoonMode = false;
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

    els.railSoon.addEventListener('click', function () {
      toggleReviewSoon(currentCard());
    });

    els.captionAudio.addEventListener('click', function () {
      const card = currentCard();
      if (card) F.speakKo(card.ko, 0.95);
    });

    els.railTheme.addEventListener('click', openThemeSheet);

    els.sheetRoot.addEventListener('click', function (ev) {
      if (ev.target === els.sheetRoot) closeSheet();
    });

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
            logReview(prevItem.card, 'good');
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
