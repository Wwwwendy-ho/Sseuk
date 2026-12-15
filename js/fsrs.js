// Sseuk (쓱) — FSRS-6 Spaced Repetition Engine, Storage & Audio
(function (global) {
  'use strict';

  const FSRS_W = [
    0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001,
    1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014,
    1.8729, 0.5425, 0.0912, 0.0658, 0.1542
  ];
  const FSRS_DECAY = -FSRS_W[20];
  const FSRS_FACTOR = Math.pow(0.9, 1 / FSRS_DECAY) - 1;
  const FSRS_RETENTION = 0.9;
  const DAY_MS = 86400000;
  const MIN_MS = 60000;
  const STORAGE_KEY = 'sseuk-state-v1';

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function fsrsClampD(d) { return clamp(d, 1, 10); }
  function fsrsInitS(g) { return Math.max(0.1, FSRS_W[clamp(g, 1, 4) - 1]); }
  function fsrsInitD(g) { return fsrsClampD(FSRS_W[4] - Math.exp(FSRS_W[5] * (g - 1)) + 1); }

  function fsrsR(tDays, s) {
    if (!(s > 0)) return 0;
    return Math.pow(1 + FSRS_FACTOR * Math.max(0, tDays) / s, FSRS_DECAY);
  }

  function fsrsInterval(s, retention, maxIvl) {
    const r = retention || FSRS_RETENTION;
    const raw = (s / FSRS_FACTOR) * (Math.pow(r, 1 / FSRS_DECAY) - 1);
    return clamp(Math.round(raw), 1, maxIvl || 36500);
  }

  function fsrsNextD(d, g) {
    const delta = -FSRS_W[6] * (g - 3);
    const dPrime = d + delta * ((10 - d) / 9);
    const d0 = fsrsInitD(4);
    return fsrsClampD(FSRS_W[7] * d0 + (1 - FSRS_W[7]) * dPrime);
  }

  function fsrsRecallS(d, s, r, g) {
    const hardPen = g === 2 ? FSRS_W[15] : 1;
    const easyBon = g === 4 ? FSRS_W[16] : 1;
    const inc = Math.exp(FSRS_W[8]) * (11 - d) * Math.pow(s, -FSRS_W[9]) *
      (Math.exp(FSRS_W[10] * (1 - r)) - 1) * hardPen * easyBon;
    return Math.max(0.1, s * (1 + inc));
  }

  function fsrsForgetS(d, s, r) {
    const raw = FSRS_W[11] * Math.pow(d, -FSRS_W[12]) *
      (Math.pow(s + 1, FSRS_W[13]) - 1) * Math.exp(FSRS_W[14] * (1 - r));
    return clamp(raw, 0.1, s);
  }

  function fsrsShortTermS(s, g) {
    const sinc = Math.exp(FSRS_W[17] * (g - 3 + FSRS_W[18])) * Math.pow(s, -FSRS_W[19]);
    return Math.max(0.1, s * (g >= 3 ? Math.max(1, sinc) : sinc));
  }

  function fsrsReview(mem, g, now, opts) {
    opts = opts || {};
    const retention = opts.retention || FSRS_RETENTION;
    const maxIvl = opts.maxIvl || 36500;
    const tNow = now || Date.now();
    if (!mem || !mem.s || !mem.d) {
      const s0 = fsrsInitS(g);
      const d0 = fsrsInitD(g);
      return { s: s0, d: d0, ivl: fsrsInterval(s0, retention, maxIvl) };
    }
    const elapsedDays = mem.last ? Math.max(0, (tNow - mem.last) / DAY_MS) : 0;
    const s = elapsedDays < 1
      ? fsrsShortTermS(mem.s, g)
      : (g === 1 ? fsrsForgetS(mem.d, mem.s, fsrsR(elapsedDays, mem.s))
        : fsrsRecallS(mem.d, mem.s, fsrsR(elapsedDays, mem.s), g));
    const d = fsrsNextD(mem.d, g);
    return { s: s, d: d, ivl: fsrsInterval(s, retention, maxIvl) };
  }

  const RATING_G = { again: 1, hard: 2, good: 3, easy: 4 };

  function gradeCardFSRS6(card, rating, now, retention) {
    const tNow = now || Date.now();
    const g = RATING_G[rating] || 3;
    const prev = card || { reps: 0, lapses: 0, state: 'new', learningStep: 0 };
    const mem = (prev.fsrsS && prev.fsrsD) ? { s: prev.fsrsS, d: prev.fsrsD, last: prev.fsrsLast } : null;
    const res = fsrsReview(mem, g, tNow, { retention: retention || FSRS_RETENTION });

    let dueMs;
    let state = prev.state || 'new';
    let learningStep = prev.learningStep || 0;
    let lapses = prev.lapses || 0;
    let ivlDays = res.ivl;

    if (rating === 'again') {
      lapses += (prev.reps > 0 ? 1 : 0);
      state = 'learning';
      learningStep = 0;
      dueMs = 10 * MIN_MS;
      ivlDays = 0;
    } else if (rating === 'hard' && (!mem || prev.state === 'new' || prev.state === 'learning')) {
      state = 'learning';
      learningStep = 1;
      dueMs = 12 * 3600000;
      ivlDays = 0.5;
    } else {
      state = 'review';
      learningStep = 0;
      ivlDays = Math.max(1, res.ivl);
      dueMs = ivlDays * DAY_MS;
    }

    return {
      fsrsS: res.s,
      fsrsD: res.d,
      fsrsLast: tNow,
      interval: ivlDays,
      due: tNow + dueMs,
      reps: (prev.reps || 0) + 1,
      lapses: lapses,
      state: state,
      learningStep: learningStep
    };
  }

  function formatInterval(ms) {
    const mins = Math.round(ms / MIN_MS);
    if (mins < 60) return mins + 'm';
    const hrs = Math.round(ms / 3600000);
    if (hrs < 24) return hrs + 'h';
    const days = Math.round(ms / DAY_MS);
    if (days < 14) return days + 'd';
    if (days < 60) return Math.round(days / 7) + 'w';
    if (days < 365) return Math.round(days / 30) + 'mo';
    return Math.round(days / 365) + 'y';
  }

  function previewIntervals(card, now, retention) {
    const tNow = now || Date.now();
    const out = {};
    ['again', 'hard', 'good', 'easy'].forEach(function (r) {
      const next = gradeCardFSRS6(card, r, tNow, retention);
      out[r] = formatInterval(next.due - tNow);
    });
    return out;
  }

  function defaultState() {
    return {
      onboarded: false,
      tier: 'complete_beginner',
      stageId: 'cb-vowels',
      mode: 'scroll', // 'scroll' | 'anki'
      theme: 'obsidian',
      muted: false,
      autoSpeak: false,
      streak: 0,
      bestStreak: 0,
      totalReviewed: 0,
      todayCount: 0,
      todayDate: new Date().toISOString().slice(0, 10),
      cards: {}, // cardId -> FSRS record + tricky
      saved: {}  // cardId -> true
    };
  }

  function loadState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const merged = Object.assign(base, parsed);
      const today = new Date().toISOString().slice(0, 10);
      if (merged.todayDate !== today) {
        merged.todayDate = today;
        merged.todayCount = 0;
      }
      merged.cards = merged.cards || {};
      merged.saved = merged.saved || {};
      return merged;
    } catch (_) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function resetProgress() {
    const fresh = defaultState();
    saveState(fresh);
    return fresh;
  }

  // Korean Speech Synthesis helper
  function speakKo(text, rate) {
    try {
      if (!global.speechSynthesis || !text) return false;
      global.speechSynthesis.cancel();
      const clean = String(text).replace(/[()\-~]/g, ' ').trim();
      if (!clean) return false;
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = 'ko-KR';
      u.rate = rate || 0.95;
      const voices = global.speechSynthesis.getVoices ? global.speechSynthesis.getVoices() : [];
      const koVoice = voices.find(function (v) { return v.lang && v.lang.toLowerCase().startsWith('ko'); });
      if (koVoice) u.voice = koVoice;
      global.speechSynthesis.speak(u);
      return true;
    } catch (_) {
      return false;
    }
  }

  // Subtle Web Audio feedback chimes (no external audio assets needed)
  let audioCtx = null;
  function playChime(kind, muted) {
    if (muted) return;
    try {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const notes = kind === 'streak' ? [523.25, 659.25, 783.99, 1046.5]
        : kind === 'heart' ? [587.33, 880]
        : kind === 'good' ? [523.25, 659.25]
        : [440];
      notes.forEach(function (freq, idx) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.055);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.06, now + idx * 0.055 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.16);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.055);
        osc.stop(now + idx * 0.055 + 0.18);
      });
    } catch (_) {}
  }

  global.SseukFSRS = {
    FSRS_W: FSRS_W,
    fsrsReview: fsrsReview,
    gradeCardFSRS6: gradeCardFSRS6,
    previewIntervals: previewIntervals,
    formatInterval: formatInterval,
    loadState: loadState,
    saveState: saveState,
    resetProgress: resetProgress,
    speakKo: speakKo,
    playChime: playChime
  };
})(window);
