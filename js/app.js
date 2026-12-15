// Sseuk (쓱) — Iceberg Engine: Smart "For You" Feed, Native Audio, Challenges & Checkpoints
(function (global) {
  'use strict';

  const F = global.SseukFSRS;
  const C = global.SseukCurriculum;
  const OB = global.SseukOnboarding;

  const THEMES = [
    // 18 Living Animated Canvas Scenes
    { id: 'snow-dyn', cat: 'scenes', name: 'Seoul Snow', color: 'linear-gradient(135deg,#e0f2fe,#3b82f6)', dynamic: true },
    { id: 'marine-dyn', cat: 'scenes', name: 'Marine Reef', color: 'linear-gradient(135deg,#22d3ee,#0284c7)', dynamic: true },
    { id: 'sakura-dyn', cat: 'scenes', name: 'Cherry Wind', color: 'linear-gradient(135deg,#f9a8d4,#fb7185)', dynamic: true },
    { id: 'koi-dyn', cat: 'scenes', name: 'Koi Pond', color: 'linear-gradient(135deg,#fb923c,#113834)', dynamic: true },
    { id: 'lantern-dyn', cat: 'scenes', name: 'Sky Lanterns', color: 'linear-gradient(135deg,#fde047,#ea580c)', dynamic: true },
    { id: 'autumn-dyn', cat: 'scenes', name: 'Autumn Leaves', color: 'linear-gradient(135deg,#fbbf24,#dc2626)', dynamic: true },
    { id: 'aurora-dyn', cat: 'scenes', name: 'Northern Lights', color: 'linear-gradient(135deg,#34d399,#8b5cf6)', dynamic: true },
    { id: 'firefly-dyn', cat: 'scenes', name: 'Firefly Woods', color: 'linear-gradient(135deg,#a3e635,#15803d)', dynamic: true },
    { id: 'rain-dyn', cat: 'scenes', name: 'Neon Rain', color: 'linear-gradient(135deg,#fe2c55,#25f4ee)', dynamic: true },
    { id: 'cosmos-dyn', cat: 'scenes', name: 'Shooting Stars', color: 'linear-gradient(135deg,#38bdf8,#6366f1)', dynamic: true },
    { id: 'clouds-dyn', cat: 'scenes', name: 'Pastel Clouds', color: 'linear-gradient(135deg,#ffffff,#93c5fd)', dynamic: true },
    { id: 'butterfly-dyn', cat: 'scenes', name: 'Meadow Wings', color: 'linear-gradient(135deg,#f472b6,#6d28d9)', dynamic: true },
    { id: 'cafe-dyn', cat: 'scenes', name: 'Rainy Cafe', color: 'linear-gradient(135deg,#fbbf24,#292524)', dynamic: true },
    { id: 'dandelion-dyn', cat: 'scenes', name: 'Dandelion', color: 'linear-gradient(135deg,#e2e8f0,#1d2d26)', dynamic: true },
    { id: 'jelly-dyn', cat: 'scenes', name: 'Deep Biolume', color: 'linear-gradient(135deg,#22d3ee,#7e22ce)', dynamic: true },
    { id: 'ember-dyn', cat: 'scenes', name: 'Campfire', color: 'linear-gradient(135deg,#f97316,#1c0f0a)', dynamic: true },
    { id: 'hanriver-dyn', cat: 'scenes', name: 'Night River', color: 'linear-gradient(135deg,#fbbf24,#0f172a)', dynamic: true },
    { id: 'bamboo-dyn', cat: 'scenes', name: 'Misty Bamboo', color: 'linear-gradient(135deg,#86efac,#0b1c17)', dynamic: true },

    // 10 Craft & Paper Textured Themes
    { id: 'hanji', cat: 'craft', name: 'Warm Paper', color: 'repeating-linear-gradient(25deg,#f3ebdc,#e7dac4 6px)', dynamic: false },
    { id: 'wood', cat: 'craft', name: 'Cedar Wood', color: 'repeating-linear-gradient(90deg,#2c1d13,#18110c 5px)', dynamic: false },
    { id: 'hinoki', cat: 'craft', name: 'Pale Pine', color: 'repeating-linear-gradient(90deg,#f5ead7,#dec8a8 5px)', dynamic: false },
    { id: 'celadon', cat: 'craft', name: 'Jade Tile', color: 'linear-gradient(135deg,#1d443d,#102320)', dynamic: false },
    { id: 'slate', cat: 'craft', name: 'Lattice Slate', color: 'linear-gradient(135deg,#13223d,#090f1c)', dynamic: false },
    { id: 'obsidian', cat: 'craft', name: 'Charcoal Linen', color: '#111116', dynamic: false },
    { id: 'rose', cat: 'craft', name: 'Blush Paper', color: '#f5e7ec', dynamic: false },
    { id: 'terracotta', cat: 'craft', name: 'Terracotta', color: 'linear-gradient(135deg,#44221a,#21110e)', dynamic: false },
    { id: 'sagepaper', cat: 'craft', name: 'Sage Paper', color: '#e7ede4', dynamic: false },
    { id: 'blueprint', cat: 'craft', name: 'Draft Grid', color: 'linear-gradient(135deg,#122a4f,#09162b)', dynamic: false },

    // 8 Atmosphere Palettes
    { id: 'jeju', cat: 'atmosphere', name: 'Basalt', color: '#242930', dynamic: false },
    { id: 'seoul-dusk', cat: 'atmosphere', name: 'Twilight', color: 'linear-gradient(135deg,#2c1e3d,#120c1a)', dynamic: false },
    { id: 'busan', cat: 'atmosphere', name: 'Deep Cove', color: 'linear-gradient(135deg,#0f3652,#05131f)', dynamic: false },
    { id: 'milk-tea', cat: 'atmosphere', name: 'Oat Latte', color: '#ede1d1', dynamic: false },
    { id: 'lavender', cat: 'atmosphere', name: 'Lilac Mist', color: '#ece7f5', dynamic: false },
    { id: 'plum', cat: 'atmosphere', name: 'Mulberry', color: 'linear-gradient(135deg,#3c1835,#190b17)', dynamic: false },
    { id: 'moss', cat: 'atmosphere', name: 'Forest Moss', color: 'linear-gradient(135deg,#1c3324,#0b140e)', dynamic: false },
    { id: 'ivory-grid', cat: 'atmosphere', name: '5mm Grid', color: '#f7f4ec', dynamic: false }
  ];

  const LEGACY_THEME_MAP = {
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
  let tapHintShown = false;
  let tapHintTimer = null;
  let slideEnteredAt = Date.now();
  let slideReplays = 0;
  let recentCardIds = [];
  let usedWildIds = {};
  let waveCursor = 0;
  let comboCount = 0;
  const CHALLENGE_GAPS = [3, 5, 4, 6];

  function scheduleTapHintFade(el) {
    if (!el) return;
    tapHintShown = true;
    clearTimeout(tapHintTimer);
    tapHintTimer = setTimeout(function () {
      el.classList.add('fade-out');
      setTimeout(function () {
        if (el && el.classList) el.classList.add('hidden');
      }, 480);
    }, 2400);
  }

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

  function playCardAudio(card, rate) {
    slideReplays += 1;
    if (!card || state.muted) return;
    F.speakKo(C.getSpeakText(card), rate || 1, card.id);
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

    const now = Date.now();
    const soonMap = state.reviewSoon || {};
    const stageIdx = C.STAGES.findIndex(function (s) { return s.id === state.stageId; });
    const unlockedStageIds = C.STAGES.slice(0, Math.max(1, stageIdx + 1)).map(function (s) { return s.id; });

    // Smart "For You" blend: Review Soon + FSRS due across unlocked stages + current stage cards
    const seenIds = {};
    const blended = [];

    Object.keys(soonMap).forEach(function (id) {
      const card = C.getCardById(id);
      if (card && !seenIds[id]) { seenIds[id] = true; blended.push(card); }
    });

    C.CARDS.forEach(function (card) {
      if (seenIds[card.id]) return;
      if (unlockedStageIds.indexOf(card.stage) === -1) return;
      const rec = state.cards[card.id];
      if (rec && rec.due && rec.due <= now) {
        seenIds[card.id] = true;
        blended.push(card);
      }
    });

    C.getCardsForStage(state.stageId).forEach(function (card) {
      if (!seenIds[card.id]) { seenIds[card.id] = true; blended.push(card); }
    });

    blended.sort(function (a, b) {
      const sa = soonMap[a.id] ? 1 : 0;
      const sb = soonMap[b.id] ? 1 : 0;
      if (sa !== sb) return sb - sa;
      const ca = state.cards[a.id] || {};
      const cb = state.cards[b.id] || {};
      const ta = ca.tricky ? 1 : 0;
      const tb = cb.tricky ? 1 : 0;
      if (ta !== tb) return tb - ta;
      const currA = a.stage === state.stageId ? 0 : 1;
      const currB = b.stage === state.stageId ? 0 : 1;
      if (currA !== currB) return currA - currB;
      return (ca.due || 0) - (cb.due || 0);
    });

    return blended;
  }

  function pickListenChallenge(card, pool) {
    const distractors = pool.filter(function (x) { return x.id !== card.id && x.ko !== card.ko; }).slice(0, 2);
    const options = [card].concat(distractors).sort(function (a, b) { return a.ko.localeCompare(b.ko); });
    return { type: 'listen', card: card, options: options, answered: null };
  }

  function pickClozeChallenge(card, pool) {
    if (!card.ex || card.ex.indexOf(card.ko) === -1) return null;
    const masked = card.ex.replace(card.ko, '____');
    const distractors = pool.filter(function (x) { return x.id !== card.id && x.ko !== card.ko; }).slice(0, 2);
    if (distractors.length < 2) return null;
    const options = [card].concat(distractors).sort(function (a, b) { return a.ko.localeCompare(b.ko); });
    return { type: 'cloze', card: card, sentence: masked, hint: card.exEn, options: options, answered: null };
  }

  function insertUpcomingSlide(offsetFromActive, item) {
    if (!els.feed || !item) return;
    const targetIdx = Math.min(feedItems.length, activeSlideIdx + Math.max(1, offsetFromActive));
    feedItems.splice(targetIdx, 0, item);
    const node = createSlideElement(item, targetIdx);
    const refNode = els.feed.children[targetIdx] || null;
    els.feed.insertBefore(node, refNode);
    for (let i = targetIdx; i < els.feed.children.length; i++) {
      els.feed.children[i].setAttribute('data-slide-idx', String(i));
    }
  }

  function appendMoreFypSlides(count) {
    const base = getActiveDeckCards();
    if (!base.length) return;
    const familiar = base.filter(function (c) {
      const r = state.cards[c.id];
      return r && (r.reps || 0) >= 1 && !r.tricky;
    });
    const stretch = base.filter(function (c) {
      const r = state.cards[c.id];
      return !r || (r.reps || 0) === 0 || r.tricky;
    });

    const added = [];
    for (let i = 0; i < (count || 6); i++) {
      const isStretchBeat = (waveCursor % 4 === 2);
      const pool = (isStretchBeat && stretch.length) ? stretch : (familiar.length ? familiar : base);
      const card = pool[(waveCursor + i) % pool.length];
      waveCursor += 1;
      added.push({ type: 'card', card: card, revealed: false });

      if (waveCursor % CHALLENGE_GAPS[waveCursor % CHALLENGE_GAPS.length] === 0) {
        // Prioritize unresolved Confusion-Pair Radar items first
        const confMap = state.confusions || {};
        const hotKey = Object.keys(confMap).find(function (k) {
          return (confMap[k].misses || 0) > (confMap[k].hits || 0);
        });
        const hotPair = hotKey && C.CONFUSION_PAIRS.find(function (p) { return p.key === hotKey; });
        if (hotPair) {
          added.push({ type: 'poll', poll: hotPair, confusionKey: hotPair.key, answered: null });
        } else {
          const wild = C.getWildSignForCards(recentCardIds, usedWildIds, state.stageId);
          if (wild) {
            usedWildIds[wild.id] = true;
            added.push({ type: 'wild', sign: wild, revealed: false });
          } else {
            added.push(pickListenChallenge(card, base));
          }
        }
      }
    }

    const startIdx = feedItems.length;
    added.forEach(function (it, offset) {
      feedItems.push(it);
      els.feed.appendChild(createSlideElement(it, startIdx + offset));
    });
  }

  function buildFeedItems() {
    let base = getActiveDeckCards().slice();
    if (!drillSoonMode && (state.stageId === 'cb-vowels' || state.stageId === 'cb-consonants')) {
      const seen = {};
      base.forEach(function (card) { seen[card.id] = true; });
      const nextStages = state.stageId === 'cb-vowels' ? ['cb-consonants', 'cb-syllables'] : ['cb-syllables'];
      nextStages.forEach(function (sid) {
        C.getCardsForStage(sid).forEach(function (card) {
          if (!seen[card.id]) {
            seen[card.id] = true;
            base.push(card);
          }
        });
      });
    }

    const stageObj = C.getStage(state.stageId);
    const isBeginnerHangul = stageObj.tier === 'complete_beginner';
    const twoPartDrills = C.BUILDER_DRILLS.filter(function (d) { return !d.T; });
    const threePartDrills = C.BUILDER_DRILLS.filter(function (d) { return Boolean(d.T); });
    const out = [];
    let challengeSeq = 0;
    let gapCursor = 0;
    let sinceChallenge = 0;
    let seededWild = false;
    usedWildIds = {};
    recentCardIds = [];

    base.forEach(function (card, idx) {
      out.push({ type: 'card', card: card, revealed: false });
      sinceChallenge += 1;
      const targetGap = CHALLENGE_GAPS[gapCursor % CHALLENGE_GAPS.length];
      if (sinceChallenge >= targetGap && idx < base.length - 1) {
        sinceChallenge = 0;
        gapCursor += 1;
        const kind = challengeSeq % 5;
        challengeSeq += 1;

        if (!seededWild && idx >= 2) {
          const wild = C.getWildSignForCards([card.id], usedWildIds, state.stageId);
          if (wild) {
            seededWild = true;
            usedWildIds[wild.id] = true;
            out.push({ type: 'wild', sign: wild, revealed: false });
            return;
          }
        }

        if (kind === 0 && isBeginnerHangul && C.BUILDER_DRILLS.length) {
          const useThree = (card.stage === 'cb-batchim' || (card.stage === 'cb-syllables' && idx > 30)) && threePartDrills.length;
          const pool = useThree ? threePartDrills : (twoPartDrills.length ? twoPartDrills : C.BUILDER_DRILLS);
          const drill = pool[(idx + challengeSeq) % pool.length];
          out.push({ type: 'builder', drill: drill, pickedL: '', pickedV: '', pickedT: '', solved: false });
        } else if (kind === 1) {
          out.push(pickListenChallenge(card, base));
        } else if (kind === 2) {
          const cloze = pickClozeChallenge(card, base);
          out.push(cloze || pickListenChallenge(base[(idx + 1) % base.length], base));
        } else if (kind === 3) {
          const wild = C.getWildSignForCards([card.id], usedWildIds, state.stageId);
          if (wild) {
            usedWildIds[wild.id] = true;
            out.push({ type: 'wild', sign: wild, revealed: false });
          } else {
            const poll = C.MINIMAL_PAIRS[(idx + base.length) % C.MINIMAL_PAIRS.length];
            out.push({ type: 'poll', poll: poll, answered: null });
          }
        } else {
          const poll = C.MINIMAL_PAIRS[(idx + base.length) % C.MINIMAL_PAIRS.length];
          out.push({ type: 'poll', poll: poll, answered: null });
        }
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
    return item && item.card ? item.card : null;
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
    els.captionTags.textContent = stage.tag + (state.dayStreak > 0 ? ' · ' + state.dayStreak + 'd streak' : '');
    els.captionAudio.textContent = card ? '♪ ' + card.ko + ' · Tap to hear' : '♪ Active Check';
  }

  function showToast(text) {
    els.streakToast.textContent = text;
    els.streakToast.classList.remove('hidden');
    clearTimeout(els.streakToast._t);
    els.streakToast._t = setTimeout(function () {
      els.streakToast.classList.add('hidden');
    }, 1800);
  }

  function maybeInsertMilestoneSlide() {
    if (state.mode !== 'scroll') return;
    if (state.todayCount >= state.dailyGoal && state.milestoneShownDate !== state.todayDate) {
      state.milestoneShownDate = state.todayDate;
      const msItem = {
        type: 'milestone',
        todayCount: state.todayCount,
        dayStreak: state.dayStreak || 1
      };
      const insertAt = Math.min(feedItems.length, activeSlideIdx + 1);
      feedItems.splice(insertAt, 0, msItem);
      const refSlide = els.feed.querySelector('[data-slide-idx="' + activeSlideIdx + '"]');
      const node = createSlideElement(msItem, insertAt);
      if (refSlide && refSlide.nextSibling) {
        els.feed.insertBefore(node, refSlide.nextSibling);
      } else {
        els.feed.appendChild(node);
      }
      // Re-index data-slide-idx attributes
      els.feed.querySelectorAll('.feed-slide').forEach(function (el, i) {
        el.setAttribute('data-slide-idx', String(i));
      });
    }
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
        showToast('Tough streak? Open Progress to step back a Checkpoint');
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

    maybeInsertMilestoneSlide();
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

  function renderEyebrowHtml(stageTitle) {
    const label = drillSoonMode ? 'Review Soon' : stageTitle;
    return '<span class="stage-eyebrow">' + label + '</span>';
  }

  function buildFrontHint(card, cpLevel, isAnki) {
    if (cpLevel === 1) return { rom: card.rom, prompt: isAnki ? 'Tap card or Show Answer' : 'Tap anywhere to reveal' };
    if (cpLevel === 2) return { rom: F.maskRomanization(card.rom), prompt: isAnki ? 'Tap card or Show Answer' : 'Tap anywhere to reveal' };
    if (cpLevel === 3) return { rom: '', prompt: isAnki ? 'Read aloud, then Show Answer' : 'Read aloud, then tap' };
    return { rom: '', prompt: isAnki ? 'Solo reading · Show Answer' : 'Tap to check' };
  }

  function buildRevealHtml(card, cpLevel, stageId) {
    // Hangul letters & syllable bits only need sound & assembly — no translation or description clutter
    if (card.stage === 'cb-vowels' || card.stage === 'cb-consonants' || card.stage === 'cb-syllables') {
      return (
        '<div class="en-gloss">' + card.en + '</div>' +
        (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '')
      );
    }

    const soundBracket = card.pron ? '[' + card.pron + ']' : '';

    if (cpLevel === 1) {
      return (
        '<div class="en-gloss">' + card.en + '</div>' +
        (soundBracket ? '<div class="ex-en">' + soundBracket + '</div>' : '') +
        (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '') +
        (card.exEn ? '<div class="ex-en">' + card.exEn + '</div>' : '') +
        (card.tip ? '<div class="tip-line">' + card.tip + '</div>' : '')
      );
    }
    if (cpLevel === 2) {
      return (
        '<div class="en-gloss">' + card.en + '</div>' +
        '<div class="ex-en">' + (soundBracket ? soundBracket + ' · ' : '') + card.rom + '</div>' +
        (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '') +
        (card.exEn ? '<div class="ex-en">' + card.exEn + '</div>' : '')
      );
    }
    if (cpLevel === 3) {
      return (
        '<div class="en-gloss">' + card.en + '</div>' +
        '<div class="ex-en">' + (soundBracket || card.rom) + '</div>' +
        (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '') +
        (card.exEn ? '<button type="button" class="cp-peek-btn" data-peek-en="' + card.exEn.replace(/"/g, '&quot;') + '">Show translation</button>' : '')
      );
    }
    return (
      '<div class="en-gloss">' + card.en + '</div>' +
      (card.ex ? '<div class="ex-ko">' + card.ex + '</div>' : '')
    );
  }

  function wireScaffoldButtons(rootEl) {
    rootEl.querySelectorAll('.cp-trigger').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        openCheckpointSheet(btn.getAttribute('data-cp-stage'));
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

  function createSlideElement(item, idx) {
    const stage = C.getStage(state.stageId);
    const slide = document.createElement('section');
    slide.className = 'feed-slide';
    slide.setAttribute('data-slide-idx', String(idx));

    if (item.type === 'milestone') {
      slide.innerHTML =
        '<div class="milestone-card">' +
          '<span class="stage-eyebrow">Daily Goal Reached</span>' +
          '<div class="en-gloss">' + item.todayCount + ' done today · ' + item.dayStreak + '-day streak</div>' +
          '<p class="modal-sub">Keep scrolling if you are in the zone, or take a break — your FSRS schedule is saved.</p>' +
          '<div class="cta-row">' +
            '<button type="button" class="btn-secondary" data-ms-stats>View progress</button>' +
            '<button type="button" class="btn-primary" data-ms-next>Keep scrolling</button>' +
          '</div>' +
        '</div>';
      slide.querySelector('[data-ms-stats]').addEventListener('click', openStatsSheet);
      slide.querySelector('[data-ms-next]').addEventListener('click', function () {
        els.feed.scrollBy({ top: els.feed.clientHeight, behavior: 'smooth' });
      });
      return slide;
    }

    if (item.type === 'listen') {
      const optsHtml = item.options.map(function (opt) {
        return '<button type="button" class="choice-row" data-listen-id="' + opt.id + '">' + opt.ko + '</button>';
      }).join('');
      slide.innerHTML =
        '<div class="poll-card">' +
          '<span class="stage-eyebrow">Listen &amp; Pick</span>' +
          '<button type="button" class="listen-play-btn" data-listen-play aria-label="Play audio">' +
            '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>' +
          '</button>' +
          '<div class="choice-stack">' + optsHtml + '</div>' +
        '</div>';
      slide.querySelector('[data-listen-play]').addEventListener('click', function () {
        playCardAudio(item.card, 1);
      });
      slide.querySelectorAll('[data-listen-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (item.answered) return;
          const picked = btn.getAttribute('data-listen-id');
          item.answered = picked;
          const ok = picked === item.card.id;
          btn.classList.add(ok ? 'correct' : 'wrong');
          if (ok) {
            F.playChime('good', state.muted);
            logReview(item.card, 'good');
          } else {
            const rightBtn = slide.querySelector('[data-listen-id="' + item.card.id + '"]');
            if (rightBtn) rightBtn.classList.add('correct');
          }
        });
      });
      return slide;
    }

    if (item.type === 'cloze') {
      const optsHtml = item.options.map(function (opt) {
        return '<button type="button" class="choice-row" data-cloze-id="' + opt.id + '">' + opt.ko + '</button>';
      }).join('');
      slide.innerHTML =
        '<div class="poll-card">' +
          '<span class="stage-eyebrow">Fill the Blank</span>' +
          '<div class="en-gloss">' + item.sentence + '</div>' +
          '<div class="ex-en">' + item.hint + '</div>' +
          '<div class="choice-stack">' + optsHtml + '</div>' +
        '</div>';
      slide.querySelectorAll('[data-cloze-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (item.answered) return;
          const picked = btn.getAttribute('data-cloze-id');
          item.answered = picked;
          const ok = picked === item.card.id;
          btn.classList.add(ok ? 'correct' : 'wrong');
          if (ok) {
            F.playChime('good', state.muted);
            playCardAudio(item.card, 1);
            logReview(item.card, 'good');
          } else {
            const rightBtn = slide.querySelector('[data-cloze-id="' + item.card.id + '"]');
            if (rightBtn) rightBtn.classList.add('correct');
          }
        });
      });
      return slide;
    }

    if (item.type === 'builder') {
      const d = item.drill;
      const hasFinal = Boolean(d.T && d.finals && d.finals.length);
      slide.innerHTML =
        '<div class="poll-card">' +
          '<span class="stage-eyebrow">Build Syllable · ' + d.meaning + '</span>' +
          '<div class="builder-preview">' +
            '<span class="builder-slot" data-slot-l>?</span>' +
            '<span>+</span>' +
            '<span class="builder-slot" data-slot-v>?</span>' +
            (hasFinal ? '<span>+</span><span class="builder-slot" data-slot-t>?</span>' : '') +
            '<span>→</span>' +
            '<span class="builder-slot" data-slot-res>' + d.target + '</span>' +
          '</div>' +
          '<div class="builder-grid">' +
            d.consonants.map(function (ch) { return '<button type="button" class="builder-tile" data-bl="' + ch + '">' + ch + '</button>'; }).join('') +
            d.vowels.map(function (ch) { return '<button type="button" class="builder-tile" data-bv="' + ch + '">' + ch + '</button>'; }).join('') +
            (hasFinal ? d.finals.map(function (ch) { return '<button type="button" class="builder-tile" data-bt="' + ch + '">' + ch + '</button>'; }).join('') : '') +
          '</div>' +
        '</div>';

      const checkBuild = function () {
        if (item.solved || !item.pickedL || !item.pickedV || (hasFinal && !item.pickedT)) return;
        const built = C.hangulCompose(item.pickedL, item.pickedV, hasFinal ? item.pickedT : '');
        const resEl = slide.querySelector('[data-slot-res]');
        if (built === d.target) {
          item.solved = true;
          resEl.classList.add('done');
          F.playChime('good', state.muted);
          F.speakKo(d.target, 1);
          logReview(null, 'good');
        } else {
          item.pickedL = '';
          item.pickedV = '';
          item.pickedT = '';
          slide.querySelectorAll('.builder-tile').forEach(function (t) { t.classList.remove('picked'); });
          slide.querySelector('[data-slot-l]').textContent = '?';
          slide.querySelector('[data-slot-v]').textContent = '?';
          const slotT = slide.querySelector('[data-slot-t]');
          if (slotT) slotT.textContent = '?';
        }
      };

      slide.querySelectorAll('[data-bl]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (item.solved) return;
          item.pickedL = btn.getAttribute('data-bl');
          slide.querySelectorAll('[data-bl]').forEach(function (t) { t.classList.remove('picked'); });
          btn.classList.add('picked');
          slide.querySelector('[data-slot-l]').textContent = item.pickedL;
          checkBuild();
        });
      });

      slide.querySelectorAll('[data-bv]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (item.solved) return;
          item.pickedV = btn.getAttribute('data-bv');
          slide.querySelectorAll('[data-bv]').forEach(function (t) { t.classList.remove('picked'); });
          btn.classList.add('picked');
          slide.querySelector('[data-slot-v]').textContent = item.pickedV;
          checkBuild();
        });
      });

      slide.querySelectorAll('[data-bt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (item.solved) return;
          item.pickedT = btn.getAttribute('data-bt');
          slide.querySelectorAll('[data-bt]').forEach(function (t) { t.classList.remove('picked'); });
          btn.classList.add('picked');
          const slotT = slide.querySelector('[data-slot-t]');
          if (slotT) slotT.textContent = item.pickedT;
          checkBuild();
        });
      });
      return slide;
    }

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
            comboCount += 1;
            if (item.confusionKey && state.confusions && state.confusions[item.confusionKey]) {
              state.confusions[item.confusionKey].hits = (state.confusions[item.confusionKey].hits || 0) + 1;
            }
            F.playChime(item.confusionKey ? 'unlock' : 'combo', state.muted, comboCount);
            if (global.SseukScenes) global.SseukScenes.pulse(item.confusionKey ? 'unlock' : 'good', 0.85);
            logReview(null, 'good');
          } else {
            comboCount = 0;
            F.saveState(state);
            const other = slide.querySelector('[data-choice="' + p.answer + '"]');
            if (other) other.classList.add('correct');
          }
        });
      });
      return slide;
    }

    if (item.type === 'wild') {
      const w = item.sign;
      slide.innerHTML =
        '<div class="card-stage">' +
          '<span class="stage-eyebrow">Wild Read · ' + w.sub + '</span>' +
          '<div class="wild-card wild-' + (w.style || 'cafe') + '">' +
            '<div class="wild-ko">' + w.ko + '</div>' +
            '<div class="wild-reveal ' + (item.revealed ? '' : 'hidden') + '">' +
              '<div class="wild-en">' + w.en + '</div>' +
              '<div class="wild-rom">' + w.rom + '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      slide.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest('button, a')) return;
        item.revealed = !item.revealed;
        const rev = slide.querySelector('.wild-reveal');
        if (rev) rev.classList.toggle('hidden', !item.revealed);
        if (item.revealed) {
          comboCount += 1;
          F.playChime('unlock', state.muted);
          if (global.SseukScenes) global.SseukScenes.pulse('unlock', 1.0);
        }
        if (!state.muted) F.speakKo(w.ko, 1, w.speakId);
      });
      return slide;
    }

    // Standard Hangul / Vocab Card Slide
    const card = item.card;
    const cardStageId = card.stage || state.stageId;
    const cp = F.getStageCheckpoint(state, cardStageId);
    const front = buildFrontHint(card, cp.level, false);
    const isLong = card.ko.length >= 6;
    const cardStageObj = C.getStage(cardStageId);
    const showPrompt = idx === 0 && !tapHintShown && !item.revealed && Boolean(front.prompt);

    slide.innerHTML =
      '<div class="card-stage" data-card-id="' + card.id + '">' +
        renderEyebrowHtml(cardStageObj ? cardStageObj.title : stage.title, cardStageId) +
        '<div class="ko-hero ' + (isLong ? 'long-phrase' : '') + '">' + card.ko + '</div>' +
        (front.rom ? '<div class="rom-hint">' + front.rom + '</div>' : '') +
        (showPrompt ? '<div class="tap-prompt">' + front.prompt + '</div>' : '') +
        '<div class="reveal-box ' + (item.revealed ? '' : 'hidden') + '">' +
          buildRevealHtml(card, cp.level, cardStageId) +
        '</div>' +
      '</div>';

    if (showPrompt && state.onboarded) {
      scheduleTapHintFade(slide.querySelector('.tap-prompt'));
    }

    wireScaffoldButtons(slide);

    // Full-screen tap to flip & play native Korean audio (double-tap marks Tricky)
    slide.addEventListener('click', function (ev) {
      if (ev.target && ev.target.closest('button, a, .poll-card, .milestone-card')) return;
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
        const promptEl = slide.querySelector('.tap-prompt');
        if (promptEl) promptEl.classList.add('hidden');
        slide.querySelector('.reveal-box').classList.toggle('hidden', !item.revealed);
        playCardAudio(card, 1);
      }, 220);
    });

    return slide;
  }

  function renderScrollFeed() {
    els.feed.innerHTML = '';
    feedItems.forEach(function (item, idx) {
      els.feed.appendChild(createSlideElement(item, idx));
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
    const showAnkiPrompt = ankiIdx === 0 && !tapHintShown && !ankiRevealed && Boolean(front.prompt);

    els.ankiWrap.innerHTML =
      '<div class="card-stage" id="anki-card-tap">' +
        renderEyebrowHtml(stage.title, cardStageId) +
        '<div class="ko-hero ' + (isLong ? 'long-phrase' : '') + '">' + card.ko + '</div>' +
        ((!ankiRevealed && front.rom) ? '<div class="rom-hint">' + front.rom + '</div>' : '') +
        (showAnkiPrompt ? '<div class="tap-prompt">' + front.prompt + '</div>' : '') +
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
    if (showAnkiPrompt && state.onboarded) {
      scheduleTapHintFade(els.ankiWrap.querySelector('.tap-prompt'));
    }

    const revealFn = function () {
      if (!ankiRevealed) {
        ankiRevealed = true;
        playCardAudio(card, 1);
        renderAnkiCard();
      } else {
        playCardAudio(card, 1);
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
        F.playChime(rating === 'again' ? 'tap' : 'combo', state.muted, state.streak || 1);
        if ((rating === 'good' || rating === 'easy') && global.SseukScenes) {
          global.SseukScenes.pulse('good', rating === 'easy' ? 0.9 : 0.6);
        }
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
    const parts = C.decomposeHangul(card.ko);
    const hasBlocks = parts.some(function (p) { return p.isBlock; });
    const pronSub = card.pron ? '[' + card.pron + ']' : (card.rom || '');
    const subLine = [card.en, pronSub].filter(Boolean).join(' · ');

    const lettersHtml = hasBlocks
      ? '<div class="notes-section">' +
          '<div class="notes-label">Letters</div>' +
          '<div class="jamo-list">' + parts.map(function (p) {
            const desc = p.isBlock ? (p.L + ' + ' + p.V + (p.T ? ' + ' + p.T : '')) : 'Letter';
            return (
              '<div class="jamo-chip">' +
                '<span class="jamo-char">' + p.ch + '</span>' +
                '<span class="jamo-parts">' + desc + '</span>' +
                (p.rom ? '<span style="font-size:10.5px;color:var(--muted)">' + p.rom + '</span>' : '') +
              '</div>'
            );
          }).join('') + '</div>' +
        '</div>'
      : '';

    const isMinimalHangul = card.stage === 'cb-vowels' || card.stage === 'cb-consonants' || card.stage === 'cb-syllables';
    const exampleHtml = (card.ex && !isMinimalHangul)
      ? '<div class="notes-section">' +
          '<div class="notes-label">Example</div>' +
          '<div class="ex-ko">' + card.ex + '</div>' +
          (card.exEn ? '<div class="ex-en">' + card.exEn + '</div>' : '') +
        '</div>'
      : '';

    let tipText = card.tip || '';
    if (!tipText && !isMinimalHangul) {
      const comments = C.explainCard(card);
      const pronItem = comments.find(function (cm) { return cm.title === 'Pronunciation'; });
      if (pronItem && pronItem.body) {
        const cleaned = pronItem.body.replace(/^Spoken naturally as \[[^\]]+\]\.\s*/, '');
        tipText = cleaned.split('. ')[0] + (cleaned.includes('.') ? '.' : '');
      }
    }
    const tipHtml = tipText
      ? '<div class="notes-section"><div class="notes-label">Tip</div><div class="comment-body">' + tipText + '</div></div>'
      : '';

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Notes</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="notes-hero">' +
        '<div>' +
          '<div class="notes-ko">' + card.ko + '</div>' +
          '<div class="notes-sub">' + subLine + '</div>' +
        '</div>' +
        '<button type="button" class="notes-play-btn" data-speak-ko="' + C.getSpeakText(card) + '" data-speak-id="' + card.id + '" aria-label="Listen">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
        '</button>' +
      '</div>' +
      lettersHtml +
      exampleHtml +
      tipHtml
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
    els.sheetRoot.querySelectorAll('[data-speak-ko]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        F.speakKo(btn.getAttribute('data-speak-ko'), 0.96, btn.getAttribute('data-speak-id'));
      });
    });
  }

  function openThemeSheet(activeCat) {
    const curObj = THEMES.find(function (t) { return t.id === state.theme; }) || THEMES[0];
    const cat = (typeof activeCat === 'string' && activeCat) ? activeCat : (curObj.cat || 'scenes');
    const cats = [
      { id: 'scenes', label: 'Scenes (18)' },
      { id: 'craft', label: 'Craft (10)' },
      { id: 'atmosphere', label: 'Mood (8)' }
    ];

    const tabsHtml = cats.map(function (cItem) {
      return '<button type="button" class="theme-tab ' + (cat === cItem.id ? 'active' : '') + '" data-theme-cat="' + cItem.id + '">' + cItem.label + '</button>';
    }).join('');

    const gridHtml = THEMES.filter(function (t) { return t.cat === cat; }).map(function (t) {
      return (
        '<button type="button" class="theme-swatch ' + (state.theme === t.id ? 'active' : '') + '" data-pick-theme="' + t.id + '">' +
          (t.dynamic ? '<span class="theme-live-dot" aria-hidden="true"></span>' : '') +
          '<span class="swatch-dot" style="background:' + t.color + '"></span>' +
          '<span>' + t.name + '</span>' +
        '</button>'
      );
    }).join('');

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Backgrounds · ' + THEMES.length + '</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="theme-tabs">' + tabsHtml + '</div>' +
      '<div class="theme-grid">' + gridHtml + '</div>'
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);

    els.sheetRoot.querySelectorAll('[data-theme-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openThemeSheet(btn.getAttribute('data-theme-cat'));
      });
    });
    els.sheetRoot.querySelectorAll('[data-pick-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-pick-theme'));
        openThemeSheet(cat);
      });
    });
  }

  function openCheckpointSheet(stageId) {
    const sid = stageId || state.stageId;
    const stage = C.getStage(sid);
    const cp = F.getStageCheckpoint(state, sid);
    const curInfo = F.CHECKPOINTS[cp.level - 1];
    const progressText = cp.level < 4
      ? (cp.stepCount + '/' + curInfo.cardsToAdvance + ' toward Checkpoint ' + (cp.level + 1) + ' · Step back anytime')
      : 'Solo reading active · Step back anytime';

    const rowsHtml = F.CHECKPOINTS.map(function (item) {
      const isCur = item.level === cp.level;
      return (
        '<button type="button" class="cp-row ' + (isCur ? 'active' : '') + '" data-pick-cp="' + item.level + '">' +
          '<div class="cp-row-head">' +
            '<span>Checkpoint ' + item.level + ' · ' + item.name + '</span>' +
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
        F.setStageCheckpoint(state, state.stageId, lvl);
        F.saveState(state);
        refreshCurrentMode();
        openStatsSheet();
      });
    });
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

  function openStageSheet(activeTierId) {
    const curStageObj = C.getStage(state.stageId);
    const tierId = (typeof activeTierId === 'string' && activeTierId)
      ? activeTierId
      : ((curStageObj && curStageObj.tier) || 'complete_beginner');
    const tierTabs = [
      { id: 'complete_beginner', label: 'Hangul' },
      { id: 'beginner', label: 'Basics' },
      { id: 'medium', label: 'Medium' },
      { id: 'advanced', label: 'Advanced' }
    ];

    const tabsHtml = tierTabs.map(function (t) {
      return '<button type="button" class="theme-tab ' + (tierId === t.id ? 'active' : '') + '" data-stage-tier="' + t.id + '">' + t.label + '</button>';
    }).join('');

    const rowsHtml = C.STAGES.filter(function (s) { return s.tier === tierId; }).map(function (s) {
      const count = C.getCardsForStage(s.id).length;
      const cp = F.getStageCheckpoint(state, s.id);
      const isCur = !drillSoonMode && s.id === state.stageId;
      return (
        '<button type="button" class="stage-row ' + (isCur ? 'active' : '') + '" data-pick-stage="' + s.id + '">' +
          '<div class="stage-row-main">' +
            '<strong>' + s.title + '</strong>' +
            '<span>' + count + ' cards · Checkpoint ' + cp.level + '/4</span>' +
          '</div>' +
          '<span class="stage-row-check">' + (isCur ? '✓' : '') + '</span>' +
        '</button>'
      );
    }).join('');

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Stages</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="theme-tabs">' + tabsHtml + '</div>' +
      '<div class="stage-list">' + rowsHtml + '</div>' +
      '<button type="button" class="btn-secondary" id="retake-quiz-btn">Find my level</button>'
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
    els.sheetRoot.querySelectorAll('[data-stage-tier]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openStageSheet(btn.getAttribute('data-stage-tier'));
      });
    });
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

  function openStatsSheet(activeTab) {
    const tab = activeTab === 'details' ? 'details' : 'overview';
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

    const curStage = C.getStage(state.stageId);
    const curCp = F.getStageCheckpoint(state, state.stageId);
    const curCpInfo = F.CHECKPOINTS[curCp.level - 1];
    const reqSteps = curCpInfo.cardsToAdvance || 6;
    const cpPct = Math.min(100, Math.round((((curCp.level - 1) + (curCp.level < 4 ? curCp.stepCount / reqSteps : 0)) / 3) * 100));
    const cpDotsHtml = F.CHECKPOINTS.map(function (cpItem) {
      const cls = cpItem.level < curCp.level ? 'done' : (cpItem.level === curCp.level ? 'active' : '');
      const shortNames = ['Guided', 'Hints', 'Hangul', 'Solo'];
      return (
        '<button type="button" class="cp-dot-btn ' + cls + '" data-pick-cp="' + cpItem.level + '" aria-label="Set checkpoint ' + cpItem.level + ' ' + cpItem.name + '">' +
          '<span class="cp-dot"></span>' +
          '<span class="cp-dot-lbl">' + shortNames[cpItem.level - 1] + '</span>' +
        '</button>'
      );
    }).join('');

    const statsTabsHtml =
      '<div class="theme-tabs">' +
        '<button type="button" class="theme-tab ' + (tab === 'overview' ? 'active' : '') + '" data-stats-tab="overview">Overview</button>' +
        '<button type="button" class="theme-tab ' + (tab === 'details' ? 'active' : '') + '" data-stats-tab="details">Activity &amp; Backup</button>' +
      '</div>';

    const overviewHtml =
      '<div class="stats-grid">' +
        '<div class="stat-box"><strong>' + st.todayCount + '/' + st.dailyGoal + '</strong><span>Today</span><div class="goal-track"><div class="goal-fill" style="width:' + st.goalPct + '%"></div></div></div>' +
        '<div class="stat-box"><strong>' + st.dayStreak + 'd</strong><span>Streak</span></div>' +
        '<div class="stat-box"><strong>' + (st.retentionPct !== null ? st.retentionPct + '%' : st.totalReviewed) + '</strong><span>' + (st.retentionPct !== null ? 'Recall' : 'Seen') + '</span></div>' +
      '</div>' +
      '<div class="stats-section">' +
        '<div class="stats-card-title"><span>' + curStage.title + ' · Checkpoint ' + curCp.level + '/4</span><span>' + curCpInfo.name + '</span></div>' +
        '<div class="cp-bar-wrap">' +
          '<div class="cp-bar-track"><div class="cp-bar-fill" style="width:' + cpPct + '%"></div></div>' +
          '<div class="cp-dots">' + cpDotsHtml + '</div>' +
        '</div>' +
        '<p class="modal-sub">Tap any dot to adjust</p>' +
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
        (st.mastery.reviewSoonCount > 0
          ? '<button type="button" class="btn-primary" style="padding:8px 12px;font-size:12px" id="drill-soon-btn">Practice Review Soon (' + st.mastery.reviewSoonCount + ')</button>'
          : '') +
      '</div>';

    const attentionChips = st.needsAttention.length > 0
      ? '<div class="stats-section">' +
          '<div class="stats-card-title"><span>Flagged</span></div>' +
          '<div class="attention-chips">' +
            st.needsAttention.slice(0, 6).map(function (a) {
              return '<span class="attention-chip">' + a.ko + ' · ' + a.reason + '</span>';
            }).join('') +
          '</div>' +
        '</div>'
      : '';

    const recentHtml = (state.recentLog || []).slice(0, 3).map(function (item) {
      return (
        '<div class="recent-row">' +
          '<span><strong>' + item.ko + '</strong> · ' + item.en + '</span>' +
          '<span style="color:var(--muted);font-weight:700;text-transform:uppercase;font-size:10.5px">' + item.rating + '</span>' +
        '</div>'
      );
    }).join('');

    const detailsHtml =
      '<div class="stats-section" style="border-top:0;padding-top:2px">' +
        '<div class="stats-card-title"><span>Last 7 Days</span><span>' + st.totalReviewed + ' total</span></div>' +
        '<div class="week-chart">' + weekBarsHtml + '</div>' +
      '</div>' +
      attentionChips +
      (recentHtml ? '<div class="stats-section"><div class="stats-card-title"><span>Recent</span></div><div class="recent-log">' + recentHtml + '</div></div>' : '') +
      '<div class="stats-section backup-box">' +
        '<div class="stats-card-title"><span>Offline (Airplane Mode)</span></div>' +
        '<p class="modal-sub" id="offline-status-text">Checking offline audio cache…</p>' +
        '<button type="button" class="btn-secondary" id="download-offline-btn">Download all audio for offline</button>' +
      '</div>' +
      '<div class="stats-section backup-box">' +
        '<div class="stats-card-title"><span>Backup</span></div>' +
        '<div class="cta-row">' +
          '<button type="button" class="btn-secondary" id="export-backup-btn">Copy code</button>' +
          '<button type="button" class="btn-secondary" id="import-backup-btn">Restore</button>' +
        '</div>' +
        '<div id="backup-restore-wrap" class="hidden" style="display:flex;gap:6px">' +
          '<input type="text" id="backup-code-input" class="backup-input" placeholder="Paste SSEUK1:... code" />' +
          '<button type="button" class="btn-primary" style="padding:8px 12px;font-size:12px;white-space:nowrap" id="apply-backup-btn">Apply</button>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="btn-secondary" id="reset-stats-btn">Reset Progress</button>';

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Progress</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      statsTabsHtml +
      (tab === 'overview' ? overviewHtml : detailsHtml)
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
    els.sheetRoot.querySelectorAll('[data-stats-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openStatsSheet(btn.getAttribute('data-stats-tab'));
      });
    });

    els.sheetRoot.querySelectorAll('[data-pick-cp]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const lvl = Number(btn.getAttribute('data-pick-cp'));
        F.setStageCheckpoint(state, state.stageId, lvl);
        F.saveState(state);
        refreshCurrentMode();
        openStatsSheet('overview');
      });
    });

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

    const offlineText = els.sheetRoot.querySelector('#offline-status-text');
    const offlineBtn = els.sheetRoot.querySelector('#download-offline-btn');
    if (offlineText && offlineBtn && F.getOfflineAudioStatus) {
      const renderOfflineState = function (res) {
        if (!res.supported) {
          offlineText.textContent = 'Offline audio caching unavailable in this browser.';
          offlineBtn.disabled = true;
          return;
        }
        if (res.cached >= res.total && res.total > 0) {
          offlineText.textContent = 'Ready for flights · ' + res.cached + '/' + res.total + ' audio clips saved';
          offlineBtn.textContent = 'All ' + res.total + ' clips ready ✓';
        } else {
          offlineText.textContent = res.cached + '/' + res.total + ' audio clips saved (~3 MB)';
          offlineBtn.textContent = 'Download all audio for offline';
        }
      };
      F.getOfflineAudioStatus().then(renderOfflineState);
      offlineBtn.addEventListener('click', function () {
        offlineBtn.disabled = true;
        offlineBtn.textContent = 'Saving offline audio…';
        F.downloadAllOfflineAudio(function (done, total) {
          offlineText.textContent = 'Saving audio ' + done + '/' + total + '…';
        }).then(function (res) {
          offlineBtn.disabled = false;
          renderOfflineState(Object.assign({ supported: true }, res));
          if (res.cached >= res.total) showToast('Ready for offline use');
        });
      });
    }

    const exportBtn = els.sheetRoot.querySelector('#export-backup-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', function () {
        const code = F.exportBackup(state);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(function () {});
        }
        const wrap = els.sheetRoot.querySelector('#backup-restore-wrap');
        const input = els.sheetRoot.querySelector('#backup-code-input');
        wrap.classList.remove('hidden');
        input.value = code;
        showToast('Backup code ready');
      });
    }

    const importBtn = els.sheetRoot.querySelector('#import-backup-btn');
    if (importBtn) {
      importBtn.addEventListener('click', function () {
        els.sheetRoot.querySelector('#backup-restore-wrap').classList.remove('hidden');
        els.sheetRoot.querySelector('#backup-code-input').focus();
      });
    }

    const applyBtn = els.sheetRoot.querySelector('#apply-backup-btn');
    if (applyBtn) {
      applyBtn.addEventListener('click', function () {
        try {
          const code = els.sheetRoot.querySelector('#backup-code-input').value;
          state = F.importBackup(code);
          applyTheme(state.theme);
          closeSheet();
          refreshCurrentMode();
          showToast('Backup restored');
        } catch (_) {
          showToast('Invalid backup code');
        }
      });
    }

    let confirmReset = false;
    const resetBtn = els.sheetRoot.querySelector('#reset-stats-btn');
    if (resetBtn) {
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
      playCardAudio(currentCard(), 0.96);
    });

    els.railTheme.addEventListener('click', function () {
      openThemeSheet();
    });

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
          const dwellMs = Date.now() - slideEnteredAt;
          F.playChime('tick', state.muted);
          const prevItem = feedItems[activeSlideIdx];
          if (prevItem && prevItem.type === 'card') {
            const cId = prevItem.card.id;
            recentCardIds.push(cId);
            if (recentCardIds.length > 10) recentCardIds.shift();

            const prevRec = state.cards[cId] || {};
            const struggled = dwellMs > 3800 || (prevItem.revealed && slideReplays >= 2);
            const confident = dwellMs < 2400 && !prevItem.revealed && slideReplays === 0;

            if (struggled) {
              comboCount = 0;
              state.cards[cId] = Object.assign({}, prevRec, F.gradeCardFSRS6(prevRec, 'hard', Date.now()));
              logReview(prevItem.card, 'hard');
              // Schedule micro-echo 3 slides ahead
              const deckPool = getActiveDeckCards();
              insertUpcomingSlide(3, pickListenChallenge(prevItem.card, deckPool));
              // Confusion-Pair Radar
              const confPair = C.getConfusionForCard(cId);
              if (confPair) {
                state.confusions = state.confusions || {};
                const curConf = state.confusions[confPair.key] || { misses: 0, hits: 0 };
                curConf.misses += 1;
                state.confusions[confPair.key] = curConf;
                insertUpcomingSlide(4, { type: 'poll', poll: confPair, confusionKey: confPair.key, answered: null });
              }
            } else {
              const autoRating = (confident && (prevRec.reps || 0) >= 2 && !prevRec.tricky) ? 'easy' : 'good';
              comboCount += 1;
              state.cards[cId] = Object.assign({}, prevRec, F.gradeCardFSRS6(prevRec, autoRating, Date.now()));
              logReview(prevItem.card, autoRating);
              F.playChime('combo', state.muted, comboCount);
              if (global.SseukScenes) global.SseukScenes.pulse('good', confident ? 0.65 : 0.35);

              // Short-Term Memory Callback -> Wild Read unlock
              const wild = C.getWildSignForCards(recentCardIds, usedWildIds, state.stageId);
              if (wild && (comboCount % 4 === 0 || recentCardIds.length >= 3)) {
                usedWildIds[wild.id] = true;
                insertUpcomingSlide(2, { type: 'wild', sign: wild, revealed: false });
              }
            }
          }
        }
        activeSlideIdx = nextIdx;
        slideEnteredAt = Date.now();
        slideReplays = 0;
        if (activeSlideIdx >= feedItems.length - 5) {
          appendMoreFypSlides(6);
        }
        const activeItem = feedItems[activeSlideIdx];
        if (activeItem && activeItem.type === 'listen') {
          playCardAudio(activeItem.card, 1);
        }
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
    if (navigator.onLine && typeof caches !== 'undefined' && F.getOfflineAudioStatus && F.downloadAllOfflineAudio) {
      setTimeout(function () {
        F.getOfflineAudioStatus().then(function (res) {
          if (res.supported && res.cached < res.total) {
            F.downloadAllOfflineAudio();
          }
        }).catch(function () {});
      }, 2500);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
