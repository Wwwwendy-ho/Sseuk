// Sseuk (쓱) — Iceberg Engine: Smart "For You" Feed, Native Audio, Challenges & Checkpoints
(function (global) {
  'use strict';

  const F = global.SseukFSRS;
  const C = global.SseukCurriculum;
  const OB = global.SseukOnboarding;
  const L = global.SseukLanguages;
  const D = global.SseukDecks;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getActiveCustomDeck() {
    if (drillSoonMode || !D || !state || !state.activeDeckId) return null;
    const deck = D.getDeck(state, state.activeDeckId);
    return (deck && deck.cards && deck.cards.length) ? deck : null;
  }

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
    els.railDrill = document.getElementById('rail-drill');
    els.railTheme = document.getElementById('rail-theme');
    els.themeEmblemFill = document.getElementById('theme-emblem-fill');
    els.captionHandle = document.getElementById('caption-handle');
    els.captionTags = document.getElementById('caption-tags');
    els.captionAudio = document.getElementById('caption-audio');
    els.modalRoot = document.getElementById('modal-root');
    els.sheetRoot = document.getElementById('sheet-root');
    els.streakToast = document.getElementById('streak-toast');
    els.goalHairlineFill = document.getElementById('goal-hairline-fill');
  }

  function playCardAudio(card, rate) {
    slideReplays += 1;
    if (!card || state.muted) return;
    if (card.isCustom) {
      if (card.langId && L && F.speakText) {
        const lang = L.getLanguage(card.langId);
        const text = D ? D.parseCloze(card.ko).plain : card.ko;
        if (lang && text) F.speakText(text, lang.bcp47, rate || 1);
      }
      return;
    }
    F.speakKo(C.getSpeakText(card), rate || 1, card.id);
  }

  function getActiveStudyLangId() {
    const customDeck = getActiveCustomDeck();
    return (customDeck && customDeck.langId) ? customDeck.langId : 'ko';
  }

  function findAnyTheme(themeId) {
    return THEMES.find(function (t) { return t.id === themeId; }) ||
      (L && L.findCulturalTheme ? L.findCulturalTheme(themeId) : null);
  }

  function applyTheme(themeId) {
    const mapped = LEGACY_THEME_MAP[themeId] || themeId || 'snow-dyn';
    state.theme = mapped;
    const cult = L && L.findCulturalTheme ? L.findCulturalTheme(mapped) : null;
    const rootStyle = document.documentElement.style;
    const appEl = document.getElementById('sseuk-app');

    if (cult) {
      document.documentElement.setAttribute('data-theme', cult.light ? 'hanji' : 'obsidian');
      document.documentElement.removeAttribute('data-auto-phase');
      rootStyle.setProperty('--bg', cult.bg);
      rootStyle.setProperty('--accent', cult.accent);
      if (appEl) appEl.style.background = cult.dynamic ? '' : (cult.bgCss || cult.bg);
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta && cult.bg) themeMeta.setAttribute('content', cult.bg);
      if (els.themeEmblemFill && cult.color) els.themeEmblemFill.style.background = cult.color;
      if (global.SseukScenes) global.SseukScenes.setTheme(cult.baseScene || (cult.light ? 'hanji' : 'obsidian'));
    } else {
      rootStyle.removeProperty('--bg');
      rootStyle.removeProperty('--accent');
      if (appEl) appEl.style.background = '';
      document.documentElement.setAttribute('data-theme', state.theme);
      document.documentElement.removeAttribute('data-auto-phase');
      const bgHex = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta && bgHex) themeMeta.setAttribute('content', bgHex);
      if (els.themeEmblemFill) {
        const themeObj = THEMES.find(function (t) { return t.id === state.theme; });
        if (themeObj && themeObj.color) els.themeEmblemFill.style.background = themeObj.color;
      }
      if (global.SseukScenes) global.SseukScenes.setTheme(state.theme);
    }
    F.saveState(state);
  }

  function getActiveDeckCards() {
    if (drillSoonMode) {
      const soonIds = Object.keys(state.reviewSoon || {});
      const soonCards = soonIds.map(function (id) {
        return C.getCardById(id) || (D ? D.findCustomCardById(state, id) : null);
      }).filter(Boolean);
      if (soonCards.length > 0) return soonCards;
      drillSoonMode = false;
    }

    const customDeck = getActiveCustomDeck();
    if (customDeck) {
      const customCards = D.getPlayableCardsForDeck(customDeck);
      if (customCards.length > 0) return customCards;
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
        const customDeck = getActiveCustomDeck();
        if (customDeck) {
          const drill = L ? L.generateDrillForCustomCard(customDeck, card, base) : null;
          if (drill) {
            added.push({ type: 'lang_drill', drill: drill, deck: customDeck, pickedL: '', pickedR: '', answered: null });
          } else if (customDeck.kind === 'language' && base.length >= 3) {
            added.push(pickListenChallenge(card, base));
          }
          continue;
        }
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
    const customDeck = getActiveCustomDeck();
    if (!customDeck && !drillSoonMode && (state.stageId === 'cb-vowels' || state.stageId === 'cb-consonants')) {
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

        if (customDeck) {
          const drill = L ? L.generateDrillForCustomCard(customDeck, card, base) : null;
          if (drill) {
            out.push({ type: 'lang_drill', drill: drill, deck: customDeck, pickedL: '', pickedR: '', answered: null });
          } else if (customDeck.kind === 'language' && base.length >= 3) {
            out.push(pickListenChallenge(card, base));
          }
          return;
        }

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
    const customDeck = getActiveCustomDeck();
    const customLang = (customDeck && customDeck.langId && L) ? L.getLanguage(customDeck.langId) : null;
    const stage = C.getStage(state.stageId);
    const tier = C.getTier(stage.tier);
    const labelText = drillSoonMode
      ? 'Review Soon'
      : (customDeck
          ? ((customLang ? customLang.english : 'Deck') + ' · ' + customDeck.title)
          : (tier.badge.replace(' ', '') + ' · ' + (stage.short || stage.title)));

    els.stagePill.innerHTML =
      '<span class="stage-pill-text">' + escapeHtml(labelText) + '</span>' +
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

    const soonTotal = Object.keys(state.reviewSoon || {}).length;
    els.railLikeCount.textContent = 'Tricky';
    els.railNotesCount.textContent = 'Notes';
    els.railSoonCount.textContent = isSoon ? 'Queued' : (soonTotal > 0 ? ('Review ' + soonTotal) : 'Review');

    const deckLen = getActiveDeckCards().length;
    const pos = state.mode === 'anki'
      ? ((ankiIdx % deckLen) + 1) + '/' + deckLen
      : (activeSlideIdx + 1) + '/' + feedItems.length;

    if (customDeck) {
      const slug = customDeck.title.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 14) || 'custom';
      const tagLabel = customLang ? L.formatLanguageLabel(customLang) : 'General Deck';
      els.captionHandle.textContent = '@deck.' + slug + ' · ' + pos;
      els.captionTags.textContent = tagLabel + (state.dayStreak > 0 ? ' · ' + state.dayStreak + 'd streak' : '');
      const plainFront = (card && D) ? D.parseCloze(card.ko).plain : (card ? card.ko : '');
      els.captionAudio.textContent = (card && card.langId)
        ? ('♪ ' + plainFront.slice(0, 22) + ' · Tap to hear')
        : '♪ Custom Deck · Tap card';
    } else {
      els.captionHandle.textContent = (drillSoonMode ? '@review.soon' : stage.handle) + ' · ' + pos;
      els.captionTags.textContent = stage.tag + (state.dayStreak > 0 ? ' · ' + state.dayStreak + 'd streak' : '');
      els.captionAudio.textContent = card ? '♪ ' + card.ko + ' · Tap to hear' : '♪ Active Check';
    }
    if (els.goalHairlineFill) {
      const pct = Math.min(100, Math.round(((state.todayCount || 0) / Math.max(1, state.dailyGoal || 20)) * 100));
      els.goalHairlineFill.style.width = pct + '%';
    }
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
    if (card && card.isCustom) {
      return {
        rom: card.rom || '',
        prompt: isAnki ? 'Tap card or Show Answer' : 'Tap anywhere to reveal'
      };
    }
    if (cpLevel === 1) return { rom: card.rom, prompt: isAnki ? 'Tap card or Show Answer' : 'Tap anywhere to reveal' };
    if (cpLevel === 2) return { rom: F.maskRomanization(card.rom), prompt: isAnki ? 'Tap card or Show Answer' : 'Tap anywhere to reveal' };
    if (cpLevel === 3) return { rom: '', prompt: isAnki ? 'Read aloud, then Show Answer' : 'Read aloud, then tap' };
    return { rom: '', prompt: isAnki ? 'Solo reading · Show Answer' : 'Tap to check' };
  }

  function buildRevealHtml(card, cpLevel, stageId) {
    if (card && card.isCustom) {
      const cloze = D ? D.parseCloze(card.ko) : { hasCloze: false, revealed: escapeHtml(card.ko) };
      return (
        (cloze.hasCloze ? '<div class="ex-ko">' + cloze.revealed + '</div>' : '') +
        '<div class="en-gloss">' + escapeHtml(card.en) + '</div>' +
        (card.ex ? '<div class="ex-en">' + escapeHtml(card.ex) + '</div>' : '') +
        (card.tip ? '<div class="tip-line">' + escapeHtml(card.tip) + '</div>' : '')
      );
    }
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

    if (item.type === 'lang_drill') {
      const dr = item.drill;
      const deckLang = (item.deck && item.deck.langId && L) ? L.getLanguage(item.deck.langId) : null;
      if (dr.kind === 'compose') {
        const preview = (item.pickedL && item.pickedR)
          ? ((item.pickedL === dr.targetLeft && item.pickedR === dr.targetRight) ? dr.result : (item.pickedL + item.pickedR))
          : ((item.pickedL || '?') + ' + ' + (item.pickedR || '?'));
        const leftHtml = dr.leftOptions.map(function (o) {
          return '<button type="button" class="builder-tile ' + (item.pickedL === o ? 'active' : '') + '" data-ld-l="' + escapeHtml(o) + '">' + escapeHtml(o) + '</button>';
        }).join('');
        const rightHtml = dr.rightOptions.map(function (o) {
          return '<button type="button" class="builder-tile ' + (item.pickedR === o ? 'active' : '') + '" data-ld-r="' + escapeHtml(o) + '">' + escapeHtml(o) + '</button>';
        }).join('');
        slide.innerHTML =
          '<div class="poll-card">' +
            '<span class="stage-eyebrow">' + escapeHtml(dr.title) + '</span>' +
            '<div class="poll-prompt">' + escapeHtml(dr.prompt) + '</div>' +
            '<div class="builder-preview ' + (item.answered === 'good' ? 'ok' : '') + '">' + escapeHtml(preview) + '</div>' +
            '<div class="builder-row"><span class="builder-label">' + escapeHtml(dr.leftLabel || 'Part 1') + '</span>' + leftHtml + '</div>' +
            '<div class="builder-row"><span class="builder-label">' + escapeHtml(dr.rightLabel || 'Part 2') + '</span>' + rightHtml + '</div>' +
            '<div class="drill-explain">' + (item.answered === 'good' ? ('✓ ' + escapeHtml(dr.explain || dr.reading)) : '') + '</div>' +
          '</div>';
        const checkCompose = function () {
          if (item.pickedL && item.pickedR) {
            const ok = item.pickedL === dr.targetLeft && item.pickedR === dr.targetRight;
            if (ok) {
              item.answered = 'good';
              comboCount += 1;
              F.playChime('combo', state.muted, comboCount);
              if (deckLang && dr.speakText && !state.muted && F.speakText) F.speakText(dr.speakText, deckLang.bcp47, 1);
            } else {
              F.playChime('tap', state.muted);
            }
          }
          slide.replaceWith(createSlideElement(item, idx));
        };
        slide.querySelectorAll('[data-ld-l]').forEach(function (b) {
          b.addEventListener('click', function () { item.pickedL = b.getAttribute('data-ld-l'); checkCompose(); });
        });
        slide.querySelectorAll('[data-ld-r]').forEach(function (b) {
          b.addEventListener('click', function () { item.pickedR = b.getAttribute('data-ld-r'); checkCompose(); });
        });
      } else {
        const optsHtml = dr.options.map(function (o) {
          const cls = item.answered ? (o.label === dr.answer ? 'ok' : (item.answered === o.label ? 'bad' : '')) : '';
          return '<button type="button" class="choice-row ' + cls + '" data-ld-opt="' + escapeHtml(o.label) + '">' +
            '<span>' + escapeHtml(o.label) + '</span>' +
            (o.sub ? '<span class="drill-opt-sub">' + escapeHtml(o.sub) + '</span>' : '') +
          '</button>';
        }).join('');
        slide.innerHTML =
          '<div class="poll-card">' +
            '<span class="stage-eyebrow">' + escapeHtml(dr.title) + '</span>' +
            '<div class="poll-prompt">' + escapeHtml(dr.prompt) + '</div>' +
            '<div class="choice-stack">' + optsHtml + '</div>' +
            '<div class="drill-explain">' + (item.answered ? escapeHtml(dr.explain || '') : '') + '</div>' +
          '</div>';
        slide.querySelectorAll('[data-ld-opt]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            if (item.answered) return;
            const pick = btn.getAttribute('data-ld-opt');
            item.answered = pick;
            const ok = pick === dr.answer;
            recordPoll(ok);
            if (ok) {
              comboCount += 1;
              F.playChime('combo', state.muted, comboCount);
            } else {
              comboCount = 0;
              F.playChime('tap', state.muted);
            }
            if (deckLang && dr.speakText && !state.muted && F.speakText) F.speakText(dr.speakText, deckLang.bcp47, 1);
            slide.replaceWith(createSlideElement(item, idx));
          });
        });
      }
      return slide;
    }

    // Standard Hangul / Vocab / Custom Card Slide
    const card = item.card;
    const cardStageId = card.stage || state.stageId;
    const cp = F.getStageCheckpoint(state, cardStageId);
    const front = buildFrontHint(card, cp.level, false);
    const cloze = (card.isCustom && D) ? D.parseCloze(card.ko) : null;
    const plainFront = cloze ? cloze.plain : card.ko;
    const isLong = plainFront.length >= 6;
    const isCustomLong = Boolean(card.isCustom && plainFront.length >= 16);
    const customDeck = card.isCustom && D ? D.getDeck(state, card.deckId) : null;
    const cardStageObj = card.isCustom ? null : C.getStage(cardStageId);
    const eyebrowTitle = customDeck ? customDeck.title : (cardStageObj ? cardStageObj.title : stage.title);
    const frontHtml = cloze ? cloze.masked : escapeHtml(card.ko);
    const showPrompt = idx === 0 && !tapHintShown && !item.revealed && Boolean(front.prompt);

    slide.innerHTML =
      '<div class="card-stage" data-card-id="' + escapeHtml(card.id) + '">' +
        renderEyebrowHtml(eyebrowTitle, cardStageId) +
        '<div class="ko-hero ' + (isLong ? 'long-phrase ' : '') + (isCustomLong ? 'custom-long' : '') + '">' + frontHtml + '</div>' +
        (front.rom ? '<div class="rom-hint">' + escapeHtml(front.rom) + '</div>' : '') +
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
    const customDeck = card.isCustom && D ? D.getDeck(state, card.deckId) : null;
    const stage = customDeck ? { title: customDeck.title } : C.getStage(cardStageId);
    const cp = F.getStageCheckpoint(state, cardStageId);
    const front = buildFrontHint(card, cp.level, true);
    const cloze = (card.isCustom && D) ? D.parseCloze(card.ko) : null;
    const plainFront = cloze ? cloze.plain : card.ko;
    const isLong = plainFront.length >= 6;
    const isCustomLong = Boolean(card.isCustom && plainFront.length >= 16);
    const frontHtml = cloze ? cloze.masked : escapeHtml(card.ko);
    const showAnkiPrompt = ankiIdx === 0 && !tapHintShown && !ankiRevealed && Boolean(front.prompt);

    els.ankiWrap.innerHTML =
      '<div class="card-stage" id="anki-card-tap">' +
        renderEyebrowHtml(stage.title, cardStageId) +
        '<div class="ko-hero ' + (isLong ? 'long-phrase ' : '') + (isCustomLong ? 'custom-long' : '') + '">' + frontHtml + '</div>' +
        ((!ankiRevealed && front.rom) ? '<div class="rom-hint">' + escapeHtml(front.rom) + '</div>' : '') +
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
    const cardEl = els.sheetRoot.querySelector('.sheet-card');
    if (cardEl) {
      let dragStartY = 0;
      let dragDelta = 0;
      let dragging = false;
      cardEl.addEventListener('touchstart', function (e) {
        if (cardEl.scrollTop <= 0 && e.touches.length === 1) {
          dragStartY = e.touches[0].clientY;
          dragDelta = 0;
          dragging = true;
          cardEl.style.transition = 'none';
        }
      }, { passive: true });
      cardEl.addEventListener('touchmove', function (e) {
        if (!dragging) return;
        const dy = e.touches[0].clientY - dragStartY;
        if (dy > 0 && cardEl.scrollTop <= 0) {
          dragDelta = dy;
          cardEl.style.transform = 'translateY(' + Math.min(dy, 260) + 'px)';
        } else if (dy < -8) {
          dragging = false;
          cardEl.style.transform = '';
        }
      }, { passive: true });
      cardEl.addEventListener('touchend', function () {
        if (!dragging) return;
        dragging = false;
        cardEl.style.transition = 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)';
        if (dragDelta > 88) {
          closeSheet();
        } else {
          cardEl.style.transform = '';
        }
      }, { passive: true });
    }
  }

  function closeSheet() {
    els.sheetRoot.classList.add('hidden');
    els.sheetRoot.innerHTML = '';
  }

  function openBreakdownSheet() {
    const card = currentCard();
    if (!card) return;

    if (card.isCustom) {
      const lang = (card.langId && L) ? L.getLanguage(card.langId) : null;
      const cloze = D ? D.parseCloze(card.ko) : { plain: card.ko };
      const subLine = [card.en, card.rom].filter(Boolean).join(' · ');
      const tagsHtml = (card.tags && card.tags.length)
        ? '<div class="notes-section"><div class="notes-label">Tags</div><div class="comment-body">' + escapeHtml(card.tags.join(', ')) + '</div></div>'
        : '';
      const langTipHtml = lang
        ? '<div class="notes-section"><div class="notes-label">' + escapeHtml(L.formatLanguageLabel(lang)) + ' · ' + escapeHtml(lang.featureName) + '</div><div class="comment-body">' + escapeHtml(lang.featureShort) + '</div></div>'
        : '';
      openSheet(
        '<div class="modal-head">' +
          '<h3 class="modal-title">Card Notes</h3>' +
          '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
        '</div>' +
        '<div class="notes-hero">' +
          '<div>' +
            '<div class="notes-ko" style="font-size:22px">' + escapeHtml(cloze.plain) + '</div>' +
            '<div class="notes-sub">' + escapeHtml(subLine) + '</div>' +
          '</div>' +
          (lang ? '<button type="button" class="notes-play-btn" id="custom-notes-play" aria-label="Listen">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
          '</button>' : '') +
        '</div>' +
        (card.ex ? '<div class="notes-section"><div class="notes-label">Example</div><div class="comment-body">' + escapeHtml(card.ex) + '</div></div>' : '') +
        (card.tip ? '<div class="notes-section"><div class="notes-label">Notes</div><div class="comment-body">' + escapeHtml(card.tip) + '</div></div>' : '') +
        tagsHtml +
        langTipHtml +
        '<button type="button" class="btn-secondary" id="edit-custom-deck-btn">Edit Deck &amp; Cards</button>'
      );
      els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);
      const playBtn = els.sheetRoot.querySelector('#custom-notes-play');
      if (playBtn) playBtn.addEventListener('click', function () { playCardAudio(card, 1); });
      const editBtn = els.sheetRoot.querySelector('#edit-custom-deck-btn');
      if (editBtn) editBtn.addEventListener('click', function () { openDeckEditorSheet(card.deckId); });
      return;
    }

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

  function openThemeSheet(activeCat, culturalLangId) {
    const curCult = L && L.findCulturalTheme ? L.findCulturalTheme(state.theme) : null;
    const curObj = THEMES.find(function (t) { return t.id === state.theme; }) || THEMES[0];
    const cat = (typeof activeCat === 'string' && activeCat)
      ? activeCat
      : (curCult ? 'cultural' : (curObj.cat || 'scenes'));
    const selCultLangId = culturalLangId || (curCult ? curCult.langId : getActiveStudyLangId());
    const selCultLang = (L && L.getLanguage(selCultLangId)) || (L && L.LANGUAGES[0]);
    const cats = [
      { id: 'cultural', label: selCultLang ? selCultLang.english : 'Cultural' },
      { id: 'scenes', label: 'Scenes' },
      { id: 'craft', label: 'Craft' },
      { id: 'atmosphere', label: 'Mood' }
    ];

    const tabsHtml = cats.map(function (cItem) {
      return '<button type="button" class="theme-tab ' + (cat === cItem.id ? 'active' : '') + '" data-theme-cat="' + cItem.id + '">' + escapeHtml(cItem.label) + '</button>';
    }).join('');

    let scrollInnerHtml = '';
    if (cat === 'cultural' && L && L.getCulturalThemes) {
      const langOpts = L.LANGUAGES.map(function (l) {
        return '<option value="' + escapeHtml(l.id) + '" ' + (l.id === selCultLangId ? 'selected' : '') + '>' + escapeHtml(L.formatLanguageLabel(l)) + '</option>';
      }).join('');
      const cultList = L.getCulturalThemes(selCultLangId);
      const cultGrid = cultList.map(function (t) {
        return (
          '<button type="button" class="theme-swatch ' + (state.theme === t.id ? 'active' : '') + '" data-pick-theme="' + escapeHtml(t.id) + '">' +
            (t.dynamic ? '<span class="theme-live-dot" aria-hidden="true"></span>' : '') +
            '<span class="swatch-dot" style="background:' + t.color + '"></span>' +
            '<span>' + escapeHtml(t.name) + '</span>' +
            (t.native ? '<span class="theme-native-sub">' + escapeHtml(t.native) + '</span>' : '') +
          '</button>'
        );
      }).join('');
      scrollInnerHtml =
        '<select id="cultural-theme-lang" class="deck-select" aria-label="Theme language">' + langOpts + '</select>' +
        '<div class="theme-grid">' + cultGrid + '</div>';
    } else {
      const gridHtml = THEMES.filter(function (t) { return t.cat === cat; }).map(function (t) {
        return (
          '<button type="button" class="theme-swatch ' + (state.theme === t.id ? 'active' : '') + '" data-pick-theme="' + t.id + '">' +
            (t.dynamic ? '<span class="theme-live-dot" aria-hidden="true"></span>' : '') +
            '<span class="swatch-dot" style="background:' + t.color + '"></span>' +
            '<span>' + t.name + '</span>' +
          '</button>'
        );
      }).join('');
      scrollInnerHtml = '<div class="theme-grid">' + gridHtml + '</div>';
    }

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Backgrounds</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      '<div class="theme-tabs">' + tabsHtml + '</div>' +
      '<div class="theme-scroll-area">' + scrollInnerHtml + '</div>'
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', closeSheet);

    const cultSel = els.sheetRoot.querySelector('#cultural-theme-lang');
    if (cultSel) {
      cultSel.addEventListener('change', function () {
        openThemeSheet('cultural', cultSel.value);
      });
    }

    els.sheetRoot.querySelectorAll('[data-theme-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openThemeSheet(btn.getAttribute('data-theme-cat'), selCultLangId);
      });
    });
    els.sheetRoot.querySelectorAll('[data-pick-theme]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-pick-theme'));
        openThemeSheet(cat, selCultLangId);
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

  let sheetSelectedLangId = 'ko';
  let sheetLangPickerOpen = false;
  let sheetSelectedLevel = 'beginner';

  function openLanguageDrillDemo(langId, levelKey) {
    const lang = L && L.getLanguage(langId);
    if (!lang) return;
    let curLevel = (levelKey === 'intermediate' || levelKey === 'advanced') ? levelKey : 'beginner';
    let pickedL = '';
    let pickedR = '';
    let pickedChoice = '';

    function renderDemo() {
      const lv = L.getLevelFeature(lang.id, curLevel);
      if (!lv || !lv.drill) return;
      const dr = lv.drill;

      const levelTabsHtml = '<div class="section-switch" style="grid-template-columns:repeat(3,1fr)">' +
        (L.LEVEL_META || []).map(function (m) {
          return '<button type="button" class="theme-tab ' + (curLevel === m.id ? 'active' : '') + '" data-demo-lvl="' + m.id + '">' + m.label + '</button>';
        }).join('') +
      '</div>';

      let bodyHtml = '';
      if (dr.kind === 'compose') {
        const solved = pickedL === dr.targetLeft && pickedR === dr.targetRight;
        const preview = (pickedL && pickedR)
          ? (solved ? dr.result : (pickedL + pickedR))
          : ((pickedL || '?') + ' + ' + (pickedR || '?'));
        bodyHtml =
          '<div class="poll-prompt">' + escapeHtml(dr.prompt) + '</div>' +
          '<div class="builder-preview ' + (solved ? 'ok' : '') + '">' + escapeHtml(preview) + '</div>' +
          '<div class="builder-row"><span class="builder-label">' + escapeHtml(dr.leftLabel) + '</span>' +
            dr.leftOptions.map(function (o) {
              return '<button type="button" class="builder-tile ' + (pickedL === o ? 'active' : '') + '" data-demo-l="' + escapeHtml(o) + '">' + escapeHtml(o) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="builder-row"><span class="builder-label">' + escapeHtml(dr.rightLabel) + '</span>' +
            dr.rightOptions.map(function (o) {
              return '<button type="button" class="builder-tile ' + (pickedR === o ? 'active' : '') + '" data-demo-r="' + escapeHtml(o) + '">' + escapeHtml(o) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="drill-explain">' + (solved ? ('✓ ' + escapeHtml(dr.explain)) : '') + '</div>';
      } else {
        bodyHtml =
          '<div class="poll-prompt">' + escapeHtml(dr.prompt) + '</div>' +
          '<div class="choice-stack">' +
            dr.options.map(function (o) {
              const cls = pickedChoice ? (o.label === dr.answer ? 'ok' : (pickedChoice === o.label ? 'bad' : '')) : '';
              return '<button type="button" class="choice-row ' + cls + '" data-demo-opt="' + escapeHtml(o.label) + '">' +
                '<span>' + escapeHtml(o.label) + '</span>' +
                (o.sub ? '<span class="drill-opt-sub">' + escapeHtml(o.sub) + '</span>' : '') +
              '</button>';
            }).join('') +
          '</div>' +
          '<div class="drill-explain">' + (pickedChoice ? escapeHtml(dr.explain) : '') + '</div>';
      }

      openSheet(
        '<div class="modal-head">' +
          '<h3 class="modal-title">' + escapeHtml(L.formatLanguageLabel(lang)) + '</h3>' +
          '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="demo-back-btn">Back</button>' +
        '</div>' +
        levelTabsHtml +
        '<div class="modal-sub" style="margin-top:-2px"><strong>' + escapeHtml(lv.featureName) + '</strong> · ' + escapeHtml(lv.featureShort) + '</div>' +
        bodyHtml +
        '<div class="cta-row">' +
          '<button type="button" class="btn-secondary" id="demo-listen-btn">Listen</button>' +
          (lang.id === 'ko'
            ? '<button type="button" class="btn-primary" id="demo-study-ko">Study Korean</button>'
            : '<button type="button" class="btn-primary" id="demo-create-deck">+ ' + escapeHtml(lang.english) + ' Deck</button>') +
        '</div>'
      );

      els.sheetRoot.querySelectorAll('[data-demo-lvl]').forEach(function (b) {
        b.addEventListener('click', function () {
          curLevel = b.getAttribute('data-demo-lvl');
          sheetSelectedLevel = curLevel;
          pickedL = '';
          pickedR = '';
          pickedChoice = '';
          renderDemo();
        });
      });

      els.sheetRoot.querySelector('#demo-back-btn').addEventListener('click', function () {
        sheetSelectedLangId = lang.id;
        sheetSelectedLevel = curLevel;
        openStageSheet('languages');
      });
      els.sheetRoot.querySelector('#demo-listen-btn').addEventListener('click', function () {
        if (lang.id === 'ko') F.speakKo(dr.speakText, 1);
        else if (F.speakText) F.speakText(dr.speakText, lang.bcp47, 1);
      });
      const koBtn = els.sheetRoot.querySelector('#demo-study-ko');
      if (koBtn) {
        koBtn.addEventListener('click', function () {
          state.activeDeckId = '';
          drillSoonMode = false;
          F.saveState(state);
          closeSheet();
          refreshCurrentMode();
        });
      }
      const mkBtn = els.sheetRoot.querySelector('#demo-create-deck');
      if (mkBtn) {
        mkBtn.addEventListener('click', function () { openDeckEditorSheet('', lang.id); });
      }
      els.sheetRoot.querySelectorAll('[data-demo-l]').forEach(function (b) {
        b.addEventListener('click', function () {
          const lv = L.getLevelFeature(lang.id, curLevel);
          const dr = lv.drill;
          pickedL = b.getAttribute('data-demo-l');
          if (pickedL === dr.targetLeft && pickedR === dr.targetRight) {
            F.playChime('combo', state.muted, 2);
            if (!state.muted && F.speakText) F.speakText(dr.speakText, lang.bcp47, 1);
          } else {
            F.playChime('tap', state.muted);
          }
          renderDemo();
        });
      });
      els.sheetRoot.querySelectorAll('[data-demo-r]').forEach(function (b) {
        b.addEventListener('click', function () {
          const lv = L.getLevelFeature(lang.id, curLevel);
          const dr = lv.drill;
          pickedR = b.getAttribute('data-demo-r');
          if (pickedL === dr.targetLeft && pickedR === dr.targetRight) {
            F.playChime('combo', state.muted, 2);
            if (!state.muted && F.speakText) F.speakText(dr.speakText, lang.bcp47, 1);
          } else {
            F.playChime('tap', state.muted);
          }
          renderDemo();
        });
      });
      els.sheetRoot.querySelectorAll('[data-demo-opt]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (pickedChoice) return;
          const lv = L.getLevelFeature(lang.id, curLevel);
          const dr = lv.drill;
          pickedChoice = b.getAttribute('data-demo-opt');
          F.playChime(pickedChoice === dr.answer ? 'combo' : 'tap', state.muted, 2);
          if (!state.muted && F.speakText) F.speakText(dr.speakText, lang.bcp47, 1);
          renderDemo();
        });
      });
    }
    renderDemo();
  }

  function openExportDeckSheet(deckId) {
    const deck = D && D.getDeck(state, deckId);
    if (!deck) return;
    const slug = deck.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'sseuk-deck';
    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Export · ' + escapeHtml(deck.title) + '</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="exp-back">Back</button>' +
      '</div>' +
      '<div class="modal-sub" style="margin-top:-4px">' + deck.cards.length + ' cards · Works offline in Anki Desktop, AnkiMobile, Excel, or Sseuk.</div>' +
      '<div class="stage-list">' +
        '<button type="button" class="stage-row" id="exp-apkg"><div class="stage-row-main"><strong>Anki Package (.apkg)</strong><span>Full SQLite collection — open directly in Anki</span></div><span class="stage-row-check">↓</span></button>' +
        '<button type="button" class="stage-row" id="exp-csv"><div class="stage-row-main"><strong>Spreadsheet / Anki Text (.csv)</strong><span>UTF-8 CSV (Front, Back, Hint, Example, Notes, Tags)</span></div><span class="stage-row-check">↓</span></button>' +
        '<button type="button" class="stage-row" id="exp-json"><div class="stage-row-main"><strong>Sseuk Deck Backup (.json)</strong><span>Preserves deck kind, language &amp; all card fields</span></div><span class="stage-row-check">↓</span></button>' +
      '</div>' +
      '<div class="modal-sub" id="exp-status"></div>'
    );
    els.sheetRoot.querySelector('#exp-back').addEventListener('click', function () { openStageSheet('decks'); });
    els.sheetRoot.querySelector('#exp-csv').addEventListener('click', function () {
      D.triggerDownload(D.exportCsv(deck), slug + '.csv', 'text/csv;charset=utf-8');
      showToast('Exported ' + slug + '.csv');
    });
    els.sheetRoot.querySelector('#exp-json').addEventListener('click', function () {
      D.triggerDownload(D.exportJson(deck), slug + '.sseuk.json', 'application/json');
      showToast('Exported ' + slug + '.sseuk.json');
    });
    els.sheetRoot.querySelector('#exp-apkg').addEventListener('click', async function () {
      const st = els.sheetRoot.querySelector('#exp-status');
      if (st) st.textContent = 'Building .apkg archive…';
      try {
        const bytes = await D.exportApkgBytes(deck);
        D.triggerDownload(bytes, slug + '.apkg', 'application/apkg');
        if (st) st.textContent = 'Exported ' + slug + '.apkg (' + Math.round(bytes.length / 1024) + ' KB)';
        showToast('Exported ' + slug + '.apkg');
      } catch (err) {
        if (st) st.textContent = 'Export failed: ' + (err && err.message ? err.message : 'Error');
      }
    });
  }

  function openImportDeckSheet(presetLangId) {
    let parsedDeck = null;
    const allowGen = Boolean(D && D.ENABLE_GENERAL_DECKS);
    const defaultLang = presetLangId || (sheetSelectedLangId !== 'ko' ? sheetSelectedLangId : 'es');
    const langOptsHtml = (L ? L.LANGUAGES : []).map(function (l) {
      return '<option value="' + escapeHtml(l.id) + '" ' + (l.id === defaultLang ? 'selected' : '') + '>' + escapeHtml(L.formatLanguageLabel(l)) + '</option>';
    }).join('');

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">Import Deck</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="imp-back">Back</button>' +
      '</div>' +
      '<div class="modal-sub" style="margin-top:-4px">Supports Anki <code>.apkg</code>, <code>.csv</code> / <code>.tsv</code> / <code>.txt</code>, and <code>.json</code> — 100% offline on your device.</div>' +
      '<div class="deck-form">' +
        '<input type="file" id="imp-file" class="deck-input" accept=".apkg,.csv,.tsv,.txt,.json" />' +
        '<textarea id="imp-paste" class="deck-input" rows="3" placeholder="Or paste cards (Front<tab>Back or Front,Back,Hint per line)…"></textarea>' +
        '<div class="deck-row-inline">' +
          '<input type="text" id="imp-title" class="deck-input" placeholder="Deck title" />' +
          (allowGen
            ? '<select id="imp-kind" class="deck-select"><option value="general">General Subject</option><option value="language">Language</option></select>'
            : '<select id="imp-lang" class="deck-select">' + langOptsHtml + '</select>') +
        '</div>' +
        (allowGen ? '<select id="imp-lang" class="deck-select hidden">' + langOptsHtml + '</select>' : '') +
        '<div class="modal-sub" id="imp-preview">Choose a file or paste cards above.</div>' +
      '</div>' +
      '<button type="button" class="btn-primary" id="imp-save" disabled>Import &amp; Study</button>'
    );

    const fileEl = els.sheetRoot.querySelector('#imp-file');
    const pasteEl = els.sheetRoot.querySelector('#imp-paste');
    const titleEl = els.sheetRoot.querySelector('#imp-title');
    const kindEl = els.sheetRoot.querySelector('#imp-kind');
    const langEl = els.sheetRoot.querySelector('#imp-lang');
    const prevEl = els.sheetRoot.querySelector('#imp-preview');
    const saveEl = els.sheetRoot.querySelector('#imp-save');

    function syncPreview(res) {
      parsedDeck = res;
      if (res && !titleEl.value.trim()) titleEl.value = res.title || 'Imported Deck';
      if (kindEl && res && res.kind) kindEl.value = res.kind;
      if (res && res.langId) langEl.value = res.langId;
      if (kindEl) langEl.classList.toggle('hidden', kindEl.value !== 'language');
      if (res && res.cards && res.cards.length) {
        prevEl.textContent = 'Ready: ' + res.cards.length + ' cards detected.';
        saveEl.disabled = false;
      } else {
        saveEl.disabled = true;
      }
    }

    if (kindEl) {
      kindEl.addEventListener('change', function () {
        langEl.classList.toggle('hidden', kindEl.value !== 'language');
      });
    }

    els.sheetRoot.querySelector('#imp-back').addEventListener('click', function () { openStageSheet('decks'); });

    pasteEl.addEventListener('input', function () {
      const txt = pasteEl.value.trim();
      if (!txt) { saveEl.disabled = true; prevEl.textContent = 'Choose a file or paste cards above.'; return; }
      try {
        const res = txt.charAt(0) === '{' || txt.charAt(0) === '['
          ? D.importJson(txt, 'Pasted Deck')
          : D.parseCsvOrTsv(txt, 'Pasted Deck');
        syncPreview(res);
      } catch (err) {
        prevEl.textContent = err.message || 'Could not parse pasted text';
        saveEl.disabled = true;
      }
    });

    fileEl.addEventListener('change', async function () {
      const f = fileEl.files && fileEl.files[0];
      if (!f) return;
      prevEl.textContent = 'Reading ' + f.name + '…';
      try {
        const nameNoExt = f.name.replace(/\.[^.]+$/, '');
        if (/\.apkg$/i.test(f.name)) {
          const buf = new Uint8Array(await f.arrayBuffer());
          const res = await D.importApkgBytes(buf, f.name);
          syncPreview(res);
        } else {
          const txt = await f.text();
          const res = /\.json$/i.test(f.name) ? D.importJson(txt, nameNoExt) : D.parseCsvOrTsv(txt, nameNoExt);
          syncPreview(res);
        }
      } catch (err) {
        prevEl.textContent = 'Import error: ' + (err && err.message ? err.message : 'Invalid file');
        saveEl.disabled = true;
      }
    });

    saveEl.addEventListener('click', function () {
      if (!parsedDeck || !parsedDeck.cards.length) return;
      const chosenKind = kindEl ? kindEl.value : 'language';
      const created = D.createDeck(state, {
        title: titleEl.value.trim() || parsedDeck.title,
        kind: chosenKind,
        langId: chosenKind === 'language' ? langEl.value : '',
        cards: parsedDeck.cards
      });
      state.activeDeckId = created.id;
      drillSoonMode = false;
      ankiIdx = 0;
      ankiRevealed = false;
      F.saveState(state);
      closeSheet();
      showToast('Imported ' + created.cards.length + ' cards');
      refreshCurrentMode();
    });
  }

  function openDeckEditorSheet(deckId, presetLangId) {
    let deck = deckId ? D.getDeck(state, deckId) : null;
    const isNew = !deck;
    const allowGen = Boolean(D && D.ENABLE_GENERAL_DECKS);
    const fallbackLang = presetLangId || (sheetSelectedLangId !== 'ko' ? sheetSelectedLangId : 'es');
    const draft = deck
      ? JSON.parse(JSON.stringify(deck))
      : {
          id: '',
          title: presetLangId && L && L.getLanguage(presetLangId)
            ? (L.getLanguage(presetLangId).english + ' Deck')
            : '',
          kind: (allowGen && !presetLangId) ? 'general' : 'language',
          langId: fallbackLang,
          cards: []
        };

    const langOptsHtml = (L ? L.LANGUAGES : []).map(function (l) {
      return '<option value="' + escapeHtml(l.id) + '" ' + (draft.langId === l.id ? 'selected' : '') + '>' + escapeHtml(L.formatLanguageLabel(l)) + '</option>';
    }).join('');

    function renderEditor() {
      const cardsHtml = draft.cards.map(function (c, i) {
        return (
          '<div class="deck-card-mini">' +
            '<div class="deck-card-mini-text"><strong>' + escapeHtml(c.front) + '</strong><span>' + escapeHtml(c.back) + (c.hint ? ' · ' + escapeHtml(c.hint) : '') + '</span></div>' +
            '<button type="button" class="btn-secondary" style="padding:4px 9px;font-size:11px" data-del-card="' + i + '">✕</button>' +
          '</div>'
        );
      }).join('');

      openSheet(
        '<div class="modal-head">' +
          '<h3 class="modal-title">' + (isNew ? 'New Deck' : 'Edit Deck') + '</h3>' +
          '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="ed-back">Back</button>' +
        '</div>' +
        '<div class="deck-form">' +
          '<input type="text" id="ed-title" class="deck-input" placeholder="Deck title (e.g. Spanish Cafe or JLPT N4)" value="' + escapeHtml(draft.title) + '" />' +
          (allowGen
            ? '<div class="deck-row-inline">' +
                '<select id="ed-kind" class="deck-select"><option value="general" ' + (draft.kind === 'general' ? 'selected' : '') + '>General Subject</option><option value="language" ' + (draft.kind === 'language' ? 'selected' : '') + '>Language Deck</option></select>' +
                '<select id="ed-lang" class="deck-select ' + (draft.kind === 'language' ? '' : 'hidden') + '">' + langOptsHtml + '</select>' +
              '</div>'
            : '<select id="ed-lang" class="deck-select">' + langOptsHtml + '</select>') +
          '<div class="deck-add-box">' +
            '<input type="text" id="ed-front" class="deck-input" placeholder="Front (word, phrase, or {{c1::cloze}})" />' +
            '<div class="deck-row-inline">' +
              '<input type="text" id="ed-back-txt" class="deck-input" placeholder="Back (meaning)" />' +
              '<input type="text" id="ed-hint" class="deck-input" placeholder="Reading / hint (opt)" />' +
            '</div>' +
            '<button type="button" class="btn-secondary" id="ed-add-card" style="padding:8px 12px;font-size:12.5px">+ Add Card (' + draft.cards.length + ')</button>' +
          '</div>' +
          '<div class="deck-cards-list">' + (cardsHtml || '<div class="modal-sub">Add at least 1 card to study.</div>') + '</div>' +
        '</div>' +
        '<div class="cta-row">' +
          (!isNew ? '<button type="button" class="btn-secondary" id="ed-delete-deck" style="color:var(--again)">Delete</button>' : '') +
          '<button type="button" class="btn-primary" id="ed-save-study">Save &amp; Study</button>' +
        '</div>'
      );

      const titleEl = els.sheetRoot.querySelector('#ed-title');
      const kindEl = els.sheetRoot.querySelector('#ed-kind');
      const langEl = els.sheetRoot.querySelector('#ed-lang');

      els.sheetRoot.querySelector('#ed-back').addEventListener('click', function () { openStageSheet('decks'); });
      if (kindEl) {
        kindEl.addEventListener('change', function () {
          draft.kind = kindEl.value;
          langEl.classList.toggle('hidden', draft.kind !== 'language');
        });
      }
      langEl.addEventListener('change', function () { draft.langId = langEl.value; });
      titleEl.addEventListener('input', function () { draft.title = titleEl.value; });

      els.sheetRoot.querySelector('#ed-add-card').addEventListener('click', function () {
        const f = els.sheetRoot.querySelector('#ed-front').value.trim();
        const b = els.sheetRoot.querySelector('#ed-back-txt').value.trim();
        const h = els.sheetRoot.querySelector('#ed-hint').value.trim();
        if (!f || !b) { showToast('Enter both Front and Back'); return; }
        draft.title = titleEl.value;
        draft.kind = kindEl ? kindEl.value : 'language';
        draft.langId = langEl.value;
        draft.cards.push({ front: f, back: b, hint: h, example: '', notes: '', tags: [] });
        renderEditor();
      });

      els.sheetRoot.querySelectorAll('[data-del-card]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          draft.cards.splice(Number(btn.getAttribute('data-del-card')), 1);
          renderEditor();
        });
      });

      const delDeckBtn = els.sheetRoot.querySelector('#ed-delete-deck');
      if (delDeckBtn) {
        delDeckBtn.addEventListener('click', function () {
          D.deleteDeck(state, deck.id);
          F.saveState(state);
          openStageSheet('decks');
          refreshCurrentMode();
        });
      }

      els.sheetRoot.querySelector('#ed-save-study').addEventListener('click', function () {
        draft.title = titleEl.value.trim() || 'Custom Deck';
        draft.kind = kindEl ? kindEl.value : 'language';
        draft.langId = draft.kind === 'language' ? langEl.value : '';
        // Include pending typed card if user didn't tap "+ Add Card" yet
        const pf = els.sheetRoot.querySelector('#ed-front').value.trim();
        const pb = els.sheetRoot.querySelector('#ed-back-txt').value.trim();
        const ph = els.sheetRoot.querySelector('#ed-hint').value.trim();
        if (pf && pb) draft.cards.push({ front: pf, back: pb, hint: ph, example: '', notes: '', tags: [] });

        if (!draft.cards.length) { showToast('Add at least 1 card first'); return; }

        let targetId = deck ? deck.id : '';
        if (deck) {
          D.updateDeck(state, deck.id, { title: draft.title, kind: draft.kind, langId: draft.langId });
          deck.cards = [];
          draft.cards.forEach(function (c) { D.addCard(state, deck.id, c); });
        } else {
          const created = D.createDeck(state, draft);
          targetId = created.id;
        }
        state.activeDeckId = targetId;
        drillSoonMode = false;
        ankiIdx = 0;
        ankiRevealed = false;
        F.saveState(state);
        closeSheet();
        refreshCurrentMode();
      });
    }

    renderEditor();
  }

  function openStageSheet(sectionOrTier, subTab) {
    const knownTiers = { complete_beginner: 1, beginner: 1, medium: 1, advanced: 1 };
    let section = 'languages';
    let tierId = subTab || '';
    if (sectionOrTier === 'decks' || sectionOrTier === 'languages') {
      section = sectionOrTier;
    } else if (knownTiers[sectionOrTier]) {
      section = 'languages';
      sheetSelectedLangId = 'ko';
      tierId = sectionOrTier;
    } else if (!sectionOrTier && getActiveCustomDeck()) {
      section = 'decks';
    } else if (!sectionOrTier) {
      section = 'languages';
      sheetSelectedLangId = 'ko';
    }

    const sectionTabs = [
      { id: 'languages', label: 'Languages' },
      { id: 'decks', label: 'My Decks' }
    ];
    const sectionTabsHtml = '<div class="section-switch">' + sectionTabs.map(function (st) {
      return '<button type="button" class="theme-tab ' + (section === st.id ? 'active' : '') + '" data-sheet-sec="' + st.id + '">' + st.label + '</button>';
    }).join('') + '</div>';

    let bodyHtml = '';
    if (section === 'languages') {
      const selLang = (L && L.getLanguage(sheetSelectedLangId)) || (L && L.LANGUAGES[0]);
      const langBarHtml =
        '<div class="lang-bar">' +
          '<div class="lang-bar-info">' +
            '<strong>' + escapeHtml(L.formatLanguageLabel(selLang)) + '</strong>' +
            '<span>' + (selLang.id === 'ko' ? 'Default · 11-stage curriculum' : '3-level drills &amp; custom decks') + '</span>' +
          '</div>' +
          '<button type="button" class="btn-secondary" style="padding:6px 11px;font-size:12px" id="toggle-lang-picker">' +
            (sheetLangPickerOpen ? 'Close ▴' : 'Switch (18) ▾') +
          '</button>' +
        '</div>';

      if (sheetLangPickerOpen) {
        const langRowsHtml = (L ? L.LANGUAGES : []).map(function (lang) {
          const isSel = lang.id === selLang.id;
          return (
            '<button type="button" class="lang-row ' + (isSel ? 'active' : '') + '" data-pick-lang="' + escapeHtml(lang.id) + '">' +
              '<div class="lang-row-main">' +
                '<div class="lang-title-line"><strong>' + escapeHtml(lang.english) + '</strong> <span class="lang-native">' + escapeHtml(lang.native) + '</span></div>' +
                '<div class="lang-feature">' + (lang.id === 'ko' ? 'Default · Full curriculum + 3-level drills' : escapeHtml(lang.levels.beginner.featureName + ' · ' + lang.levels.intermediate.featureName)) + '</div>' +
              '</div>' +
              '<span class="stage-row-check">' + (isSel ? '✓' : '') + '</span>' +
            '</button>'
          );
        }).join('');
        bodyHtml = langBarHtml + '<div class="lang-list">' + langRowsHtml + '</div>';
      } else if (selLang.id === 'ko') {
        const curStageObj = C.getStage(state.stageId);
        const activeTier = tierId || (curStageObj && curStageObj.tier) || 'complete_beginner';
        const tierTabs = [
          { id: 'complete_beginner', label: 'Hangul' },
          { id: 'beginner', label: 'Basics' },
          { id: 'medium', label: 'Medium' },
          { id: 'advanced', label: 'Advanced' }
        ];
        const tabsHtml = tierTabs.map(function (t) {
          return '<button type="button" class="theme-tab ' + (activeTier === t.id ? 'active' : '') + '" data-stage-tier="' + t.id + '">' + t.label + '</button>';
        }).join('');
        const rowsHtml = C.STAGES.filter(function (s) { return s.tier === activeTier; }).map(function (s) {
          const count = C.getCardsForStage(s.id).length;
          const cp = F.getStageCheckpoint(state, s.id);
          const isCur = !drillSoonMode && !state.activeDeckId && s.id === state.stageId;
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

        const koDrillStrip =
          '<div class="ko-drill-strip">' +
            '<span class="ko-drill-label">Level Drills</span>' +
            '<div class="ko-drill-pills">' +
              (L.LEVEL_META || []).map(function (m) {
                return '<button type="button" class="btn-secondary" style="padding:5px 10px;font-size:11.5px" data-try-lang="ko" data-try-lvl="' + m.id + '">' + m.label + '</button>';
              }).join('') +
            '</div>' +
          '</div>';

        bodyHtml =
          langBarHtml +
          '<div class="theme-tabs">' + tabsHtml + '</div>' +
          '<div class="stage-list">' + rowsHtml + '</div>' +
          koDrillStrip +
          '<button type="button" class="btn-secondary" id="retake-quiz-btn">Find my level</button>';
      } else {
        const lvTabsHtml = '<div class="section-switch" style="grid-template-columns:repeat(3,1fr)">' +
          (L.LEVEL_META || []).map(function (m) {
            return '<button type="button" class="theme-tab ' + (sheetSelectedLevel === m.id ? 'active' : '') + '" data-sel-lvl="' + m.id + '">' + m.label + '</button>';
          }).join('') +
        '</div>';
        const lvObj = L.getLevelFeature(selLang.id, sheetSelectedLevel);
        const langDecks = (D ? D.getDecks(state) : []).filter(function (d) { return d.langId === selLang.id; });
        const langDecksHtml = langDecks.map(function (d) {
          return (
            '<div class="deck-row">' +
              '<button type="button" class="deck-row-main" data-study-deck="' + escapeHtml(d.id) + '">' +
                '<strong>' + escapeHtml(d.title) + '</strong>' +
                '<span>' + d.cards.length + ' cards</span>' +
              '</button>' +
              '<div class="deck-row-btns">' +
                '<button type="button" class="btn-secondary" style="padding:5px 9px;font-size:11.5px" data-edit-deck="' + escapeHtml(d.id) + '">Edit</button>' +
              '</div>' +
            '</div>'
          );
        }).join('');

        bodyHtml =
          langBarHtml +
          lvTabsHtml +
          '<div class="level-feature-card">' +
            '<div class="notes-label">' + escapeHtml(lvObj.badge) + ' Feature</div>' +
            '<strong>' + escapeHtml(lvObj.featureName) + '</strong>' +
            '<p>' + escapeHtml(lvObj.featureShort) + '</p>' +
            '<button type="button" class="btn-primary" style="padding:9px 12px;font-size:13px" data-try-lang="' + escapeHtml(selLang.id) + '" data-try-lvl="' + escapeHtml(sheetSelectedLevel) + '">Try ' + escapeHtml(lvObj.badge) + ' Drill</button>' +
          '</div>' +
          '<div class="deck-actions-row">' +
            '<button type="button" class="btn-secondary" style="padding:9px 12px;font-size:12.5px" data-new-lang-deck="' + escapeHtml(selLang.id) + '">+ ' + escapeHtml(selLang.english) + ' Deck</button>' +
            '<button type="button" class="btn-secondary" style="padding:9px 12px;font-size:12.5px" id="lang-import-btn">Import .apkg / CSV</button>' +
          '</div>' +
          (langDecksHtml ? '<div class="stage-list">' + langDecksHtml + '</div>' : '');
      }
    } else {
      const allowGen = Boolean(D && D.ENABLE_GENERAL_DECKS);
      const decks = (D ? D.getDecks(state) : []).filter(function (d) {
        return allowGen || d.kind === 'language';
      });
      const deckRowsHtml = decks.map(function (d) {
        const lang = (d.langId && L) ? L.getLanguage(d.langId) : null;
        const sub = (lang ? L.formatLanguageLabel(lang) : 'Language Deck') + ' · ' + d.cards.length + ' cards';
        const isActive = !drillSoonMode && state.activeDeckId === d.id;
        return (
          '<div class="deck-row ' + (isActive ? 'active' : '') + '">' +
            '<button type="button" class="deck-row-main" data-study-deck="' + escapeHtml(d.id) + '">' +
              '<strong>' + escapeHtml(d.title) + (isActive ? ' ✓' : '') + '</strong>' +
              '<span>' + escapeHtml(sub) + '</span>' +
            '</button>' +
            '<div class="deck-row-btns">' +
              '<button type="button" class="btn-secondary" style="padding:5px 9px;font-size:11.5px" data-edit-deck="' + escapeHtml(d.id) + '">Edit</button>' +
              '<button type="button" class="btn-secondary" style="padding:5px 9px;font-size:11.5px" data-export-deck="' + escapeHtml(d.id) + '">Export</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      bodyHtml =
        '<div class="deck-actions-row">' +
          '<button type="button" class="btn-primary" id="new-deck-btn" style="padding:9px 12px;font-size:13px">+ New Deck</button>' +
          '<button type="button" class="btn-secondary" id="import-deck-btn" style="padding:9px 12px;font-size:13px">Import .apkg / CSV</button>' +
        '</div>' +
        '<div class="stage-list">' +
          (deckRowsHtml ||
            '<div class="modal-sub" style="padding:6px 2px">Create a custom deck for any language or import an Anki <code>.apkg</code> / CSV file.</div>' +
            '<button type="button" class="btn-secondary" id="sample-deck-btn">Try Sample Spanish Deck (5 cards)</button>'
          ) +
        '</div>';
    }

    openSheet(
      '<div class="modal-head">' +
        '<h3 class="modal-title">' + (section === 'languages' ? 'Languages' : 'My Decks') + '</h3>' +
        '<button type="button" class="btn-secondary" style="padding:5px 11px;font-size:12px" id="sheet-close">Done</button>' +
      '</div>' +
      sectionTabsHtml +
      bodyHtml
    );

    els.sheetRoot.querySelector('#sheet-close').addEventListener('click', function () {
      sheetLangPickerOpen = false;
      closeSheet();
    });
    els.sheetRoot.querySelectorAll('[data-sheet-sec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sheetLangPickerOpen = false;
        openStageSheet(btn.getAttribute('data-sheet-sec'));
      });
    });

    if (section === 'languages') {
      const togglePickerBtn = els.sheetRoot.querySelector('#toggle-lang-picker');
      if (togglePickerBtn) {
        togglePickerBtn.addEventListener('click', function () {
          sheetLangPickerOpen = !sheetLangPickerOpen;
          openStageSheet('languages');
        });
      }
      els.sheetRoot.querySelectorAll('[data-pick-lang]').forEach(function (b) {
        b.addEventListener('click', function () {
          sheetSelectedLangId = b.getAttribute('data-pick-lang');
          sheetLangPickerOpen = false;
          openStageSheet('languages');
        });
      });
      els.sheetRoot.querySelectorAll('[data-sel-lvl]').forEach(function (b) {
        b.addEventListener('click', function () {
          sheetSelectedLevel = b.getAttribute('data-sel-lvl');
          openStageSheet('languages');
        });
      });
      els.sheetRoot.querySelectorAll('[data-stage-tier]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openStageSheet('languages', btn.getAttribute('data-stage-tier'));
        });
      });
      const retakeBtn = els.sheetRoot.querySelector('#retake-quiz-btn');
      if (retakeBtn) {
        retakeBtn.addEventListener('click', function () {
          closeSheet();
          launchOnboarding();
        });
      }
      els.sheetRoot.querySelectorAll('[data-pick-stage]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          drillSoonMode = false;
          state.activeDeckId = '';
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
      els.sheetRoot.querySelectorAll('[data-try-lang]').forEach(function (b) {
        b.addEventListener('click', function () {
          openLanguageDrillDemo(b.getAttribute('data-try-lang'), b.getAttribute('data-try-lvl') || 'beginner');
        });
      });
      els.sheetRoot.querySelectorAll('[data-new-lang-deck]').forEach(function (b) {
        b.addEventListener('click', function () { openDeckEditorSheet('', b.getAttribute('data-new-lang-deck')); });
      });
      const langImpBtn = els.sheetRoot.querySelector('#lang-import-btn');
      if (langImpBtn) {
        langImpBtn.addEventListener('click', function () { openImportDeckSheet(sheetSelectedLangId); });
      }
      els.sheetRoot.querySelectorAll('[data-study-deck]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.activeDeckId = b.getAttribute('data-study-deck');
          drillSoonMode = false;
          ankiIdx = 0;
          ankiRevealed = false;
          F.saveState(state);
          closeSheet();
          refreshCurrentMode();
        });
      });
      els.sheetRoot.querySelectorAll('[data-edit-deck]').forEach(function (b) {
        b.addEventListener('click', function () { openDeckEditorSheet(b.getAttribute('data-edit-deck')); });
      });
    } else {
      els.sheetRoot.querySelector('#new-deck-btn').addEventListener('click', function () { openDeckEditorSheet(''); });
      els.sheetRoot.querySelector('#import-deck-btn').addEventListener('click', function () { openImportDeckSheet(''); });
      const sampleBtn = els.sheetRoot.querySelector('#sample-deck-btn');
      if (sampleBtn) {
        sampleBtn.addEventListener('click', function () {
          const sample = (D && D.ENABLE_GENERAL_DECKS) ? D.SAMPLE_GENERAL_DECK : D.SAMPLE_LANGUAGE_DECK;
          const created = D.createDeck(state, sample);
          state.activeDeckId = created.id;
          drillSoonMode = false;
          ankiIdx = 0;
          ankiRevealed = false;
          F.saveState(state);
          closeSheet();
          showToast('Added ' + created.title);
          refreshCurrentMode();
        });
      }
      els.sheetRoot.querySelectorAll('[data-study-deck]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.activeDeckId = b.getAttribute('data-study-deck');
          drillSoonMode = false;
          ankiIdx = 0;
          ankiRevealed = false;
          F.saveState(state);
          closeSheet();
          refreshCurrentMode();
        });
      });
      els.sheetRoot.querySelectorAll('[data-edit-deck]').forEach(function (b) {
        b.addEventListener('click', function () { openDeckEditorSheet(b.getAttribute('data-edit-deck')); });
      });
      els.sheetRoot.querySelectorAll('[data-export-deck]').forEach(function (b) {
        b.addEventListener('click', function () { openExportDeckSheet(b.getAttribute('data-export-deck')); });
      });
    }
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

    if (els.railDrill) {
      els.railDrill.addEventListener('click', function () {
        const customDeck = getActiveCustomDeck();
        const activeLangId = (customDeck && customDeck.langId) ? customDeck.langId : 'ko';
        let activeLevel = 'beginner';
        if (activeLangId === 'ko') {
          const st = C.getStage(state.stageId);
          const tier = st ? st.tier : state.tier;
          if (tier === 'beginner' || tier === 'medium') activeLevel = 'intermediate';
          else if (tier === 'advanced') activeLevel = 'advanced';
        } else {
          activeLevel = sheetSelectedLevel || 'beginner';
        }
        openLanguageDrillDemo(activeLangId, activeLevel);
      });
    }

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
              if (!getActiveCustomDeck()) {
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
              }
            } else {
              const autoRating = (confident && (prevRec.reps || 0) >= 2 && !prevRec.tricky) ? 'easy' : 'good';
              comboCount += 1;
              state.cards[cId] = Object.assign({}, prevRec, F.gradeCardFSRS6(prevRec, autoRating, Date.now()));
              logReview(prevItem.card, autoRating);
              F.playChime('combo', state.muted, comboCount);
              if (global.SseukScenes) global.SseukScenes.pulse('good', confident ? 0.65 : 0.35);

              if (!getActiveCustomDeck()) {
                // Short-Term Memory Callback -> Wild Read unlock
                const wild = C.getWildSignForCards(recentCardIds, usedWildIds, state.stageId);
                if (wild && (comboCount % 4 === 0 || recentCardIds.length >= 3)) {
                  usedWildIds[wild.id] = true;
                  insertUpcomingSlide(2, { type: 'wild', sign: wild, revealed: false });
                }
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

    document.addEventListener('keydown', function (e) {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'Escape') {
        if (!els.sheetRoot.classList.contains('hidden')) {
          closeSheet();
          return;
        }
        if (!els.modalRoot.classList.contains('hidden') && state.onboarded) {
          els.modalRoot.classList.add('hidden');
          els.modalRoot.innerHTML = '';
        }
        return;
      }
      if (!els.sheetRoot.classList.contains('hidden') || !els.modalRoot.classList.contains('hidden')) return;

      if (e.key === 'r' || e.key === 'R') {
        const c = currentCard();
        if (c) playCardAudio(c, 1);
        return;
      }

      if (state.mode === 'scroll') {
        if (e.key === 'ArrowDown' || e.key === 'j') {
          e.preventDefault();
          els.feed.scrollBy({ top: els.feed.clientHeight, behavior: 'smooth' });
        } else if (e.key === 'ArrowUp' || e.key === 'k') {
          e.preventDefault();
          els.feed.scrollBy({ top: -els.feed.clientHeight, behavior: 'smooth' });
        } else if (e.key === ' ' || e.key === 'Enter') {
          const activeSlide = els.feed.querySelector('[data-slide-idx="' + activeSlideIdx + '"] .card-stage');
          if (activeSlide) {
            e.preventDefault();
            activeSlide.click();
          }
        }
      } else if (state.mode === 'anki') {
        if (e.key === ' ' || e.key === 'Enter') {
          const showBtn = document.getElementById('anki-show-btn');
          if (showBtn) {
            e.preventDefault();
            showBtn.click();
          }
        } else if (e.key >= '1' && e.key <= '4') {
          const ratings = ['again', 'hard', 'good', 'easy'];
          const btn = document.querySelector('.anki-btn[data-rating="' + ratings[Number(e.key) - 1] + '"]');
          if (btn) btn.click();
        }
      }
    });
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
