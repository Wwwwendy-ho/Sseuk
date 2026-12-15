// Sseuk (쓱) — 60fps HTML5 Canvas 2D Living-Scene Engine
(function (global) {
  'use strict';

  const DYNAMIC_SCENES = [
    'snow-dyn', 'marine-dyn', 'sakura-dyn', 'firefly-dyn', 'rain-dyn', 'cosmos-dyn',
    'autumn-dyn', 'lantern-dyn', 'koi-dyn', 'aurora-dyn', 'clouds-dyn', 'butterfly-dyn',
    'cafe-dyn', 'dandelion-dyn', 'jelly-dyn', 'ember-dyn', 'hanriver-dyn', 'bamboo-dyn'
  ];

  let canvas = null;
  let ctx = null;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let activeScene = null;
  let rafId = 0;
  let lastTs = 0;
  let elapsed = 0;
  let state = {};

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function isReducedMotion() {
    return Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function isDynamic(themeId) {
    return DYNAMIC_SCENES.indexOf(themeId) !== -1;
  }

  function ensureCanvas() {
    if (!canvas) {
      canvas = document.getElementById('scene-canvas');
      if (canvas) ctx = canvas.getContext('2d');
    }
    if (!canvas || !ctx) return false;
    dpr = Math.min(global.devicePixelRatio || 1, 2);
    const cw = global.innerWidth || 375;
    const ch = global.innerHeight || 812;
    if (w !== cw || h !== ch || canvas.width !== Math.round(cw * dpr)) {
      w = cw;
      h = ch;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    return true;
  }

  // ---------------- Scene Initializers ----------------
  function initMarine() {
    const rays = [];
    for (let i = 0; i < 6; i++) {
      rays.push({ x: rand(0.06, 0.94), width: rand(34, 82), speed: rand(0.22, 0.48), phase: rand(0, 6.28) });
    }
    const motes = [];
    for (let i = 0; i < 36; i++) {
      motes.push({ x: rand(0, w), y: rand(0, h), r: rand(0.8, 1.8), vx: rand(-6, 6), vy: rand(-8, 4), phase: rand(0, 6.28) });
    }
    const kelp = [];
    const kelpCount = Math.max(7, Math.ceil(w / 58));
    for (let i = 0; i <= kelpCount; i++) {
      kelp.push({
        x: (i / kelpCount) * w + rand(-14, 14),
        h: rand(h * 0.1, h * 0.22),
        w: rand(7, 13),
        phase: rand(0, 6.28),
        shade: i % 2 === 0 ? 'rgba(4, 34, 42, 0.72)' : 'rgba(6, 48, 56, 0.56)'
      });
    }
    const bubbles = [];
    for (let i = 0; i < 24; i++) {
      bubbles.push({ x: rand(0, w), y: rand(0, h), r: rand(2, 5.8), vy: rand(20, 48), wobble: rand(0, 6.28) });
    }
    const jellies = [];
    for (let i = 0; i < 4; i++) {
      jellies.push({
        x: rand(w * 0.12, w * 0.88),
        y: rand(h * 0.15, h * 0.86),
        scale: rand(0.8, 1.25),
        vy: rand(10, 19),
        phase: rand(0, 6.28),
        tint: i % 2 === 0 ? '147, 232, 249' : '232, 165, 224'
      });
    }
    const mantas = [];
    for (let i = 0; i < 2; i++) {
      const dir = i === 0 ? 1 : -1;
      mantas.push({
        x: rand(0, w),
        y: rand(h * 0.18, h * 0.62),
        dir: dir,
        vx: dir * rand(24, 36),
        scale: rand(0.88, 1.18),
        phase: rand(0, 6.28)
      });
    }
    const turtle = {
      x: rand(0, w),
      y: rand(h * 0.34, h * 0.74),
      vx: 21,
      phase: 0
    };
    const fish = [];
    const palette = [
      { body: '#38bdf8', fin: '#0284c7', stripe: 'rgba(12,74,110,0.45)' },
      { body: '#fbbf24', fin: '#d97706', stripe: 'rgba(120,53,15,0.42)' },
      { body: '#fb7185', fin: '#e11d48', stripe: 'rgba(136,19,55,0.4)' },
      { body: '#2dd4bf', fin: '#0d9488', stripe: 'rgba(19,78,74,0.42)' }
    ];
    for (let i = 0; i < 18; i++) {
      const dir = i < 10 ? 1 : -1;
      const far = i % 3 === 0;
      fish.push({
        x: rand(0, w),
        y: rand(h * 0.14, h * 0.84),
        dir: dir,
        vx: dir * (far ? rand(24, 40) : rand(42, 68)),
        size: far ? rand(5.5, 8) : rand(9, 13.5),
        phase: rand(0, 6.28),
        alpha: far ? 0.28 : 0.62,
        pal: palette[i % palette.length]
      });
    }
    state = { rays, motes, kelp, bubbles, jellies, mantas, turtle, fish };
  }

  function initSakura() {
    const petals = [];
    for (let i = 0; i < 46; i++) {
      petals.push({
        x: rand(-40, w + 40),
        y: rand(-40, h + 40),
        size: rand(6, 13),
        vx: rand(22, 56),
        vy: rand(26, 62),
        rot: rand(0, 6.28),
        vRot: rand(-2.2, 2.2),
        sway: rand(0, 6.28),
        tint: i % 3 === 0 ? '#fbcfe8' : (i % 3 === 1 ? '#f9a8d4' : '#ffe4e6'),
        alpha: rand(0.55, 0.92)
      });
    }
    state = { petals };
  }

  function initSnow() {
    const stars = [];
    for (let i = 0; i < 28; i++) {
      stars.push({ x: rand(0, w), y: rand(0, h * 0.55), r: rand(0.8, 1.8), phase: rand(0, 6.28) });
    }
    const flakes = [];
    for (let i = 0; i < 72; i++) {
      const layer = i < 36 ? 0 : (i < 60 ? 1 : 2);
      flakes.push({
        layer: layer,
        x: rand(0, w),
        y: rand(0, h),
        r: layer === 0 ? rand(1.2, 2.2) : (layer === 1 ? rand(3.5, 6) : rand(6, 10)),
        vy: layer === 0 ? rand(22, 36) : (layer === 1 ? rand(38, 58) : rand(55, 85)),
        drift: rand(0.6, 1.8),
        phase: rand(0, 6.28),
        rot: rand(0, 6.28),
        alpha: layer === 0 ? rand(0.35, 0.65) : (layer === 1 ? rand(0.65, 0.9) : rand(0.22, 0.38))
      });
    }
    state = { stars, flakes };
  }

  function initFirefly() {
    const trees = [];
    const count = Math.max(8, Math.ceil(w / 52));
    for (let i = 0; i <= count; i++) {
      trees.push({
        x: (i / count) * w + rand(-18, 18),
        h: rand(h * 0.1, h * 0.24),
        w: rand(36, 68),
        shade: i % 2 === 0 ? 'rgba(6, 22, 16, 0.85)' : 'rgba(10, 32, 22, 0.72)'
      });
    }
    const flies = [];
    for (let i = 0; i < 32; i++) {
      flies.push({
        x: rand(0, w),
        y: rand(h * 0.12, h * 0.92),
        vx: rand(-18, 18),
        vy: rand(-14, 14),
        r: rand(2, 3.8),
        phase: rand(0, 6.28),
        hue: i % 3 === 0 ? '163, 230, 53' : '250, 204, 21'
      });
    }
    state = { trees, flies };
  }

  function initRain() {
    const drops = [];
    for (let i = 0; i < 95; i++) {
      drops.push({
        x: rand(-60, w + 60),
        y: rand(0, h),
        len: rand(16, 34),
        vy: rand(420, 680),
        vx: -85,
        alpha: rand(0.18, 0.48),
        cyan: i % 4 === 0
      });
    }
    const ripples = [];
    for (let i = 0; i < 10; i++) {
      ripples.push({
        x: rand(w * 0.08, w * 0.92),
        y: rand(h * 0.76, h * 0.96),
        r: rand(2, 18),
        maxR: rand(18, 34),
        cyan: i % 2 === 0
      });
    }
    state = { drops, ripples };
  }

  function initCosmos() {
    const stars = [];
    for (let i = 0; i < 85; i++) {
      stars.push({
        x: rand(0, w),
        y: rand(0, h),
        r: rand(0.7, 2.1),
        phase: rand(0, 6.28),
        speed: rand(1.2, 3.2)
      });
    }
    const meteors = [];
    for (let i = 0; i < 3; i++) {
      meteors.push(spawnMeteor(i * 1.4));
    }
    state = { stars, meteors };
  }

  function spawnMeteor(delay) {
    return {
      x: rand(w * 0.15, w * 1.05),
      y: rand(-40, h * 0.4),
      vx: -rand(340, 520),
      vy: rand(190, 310),
      len: rand(80, 145),
      life: -delay,
      maxLife: rand(0.75, 1.25)
    };
  }

  // ---------------- Scene Renderers ----------------
  function drawMarine(dt) {
    // 1. Shimmering surface light & volumetric caustic shafts
    ctx.save();
    const surfGrad = ctx.createLinearGradient(0, 0, 0, h * 0.14);
    surfGrad.addColorStop(0, 'rgba(125, 211, 252, 0.20)');
    surfGrad.addColorStop(1, 'rgba(125, 211, 252, 0)');
    ctx.fillStyle = surfGrad;
    ctx.fillRect(0, 0, w, h * 0.14);

    for (const ray of state.rays) {
      const rx = ray.x * w + Math.sin(elapsed * ray.speed + ray.phase) * 26;
      const g = ctx.createLinearGradient(rx, 0, rx + 50, h * 0.82);
      g.addColorStop(0, 'rgba(125, 211, 252, 0.11)');
      g.addColorStop(1, 'rgba(125, 211, 252, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(rx - ray.width * 0.35, 0);
      ctx.lineTo(rx + ray.width * 0.35, 0);
      ctx.lineTo(rx + ray.width * 1.35 + 55, h * 0.82);
      ctx.lineTo(rx - ray.width * 0.15 + 20, h * 0.82);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 2. Drifting marine plankton motes
    for (const m of state.motes) {
      m.phase += dt * 1.4;
      m.x += (m.vx + Math.sin(m.phase) * 4) * dt;
      m.y += m.vy * dt;
      if (m.y < 0) m.y = h;
      if (m.y > h) m.y = 0;
      if (m.x < 0) m.x = w;
      if (m.x > w) m.x = 0;
      ctx.fillStyle = 'rgba(186, 230, 253, 0.18)';
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Swaying bottom kelp silhouettes
    for (const k of state.kelp) {
      const sway = Math.sin(elapsed * 1.15 + k.phase) * 14;
      ctx.fillStyle = k.shade;
      ctx.beginPath();
      ctx.moveTo(k.x - k.w * 0.5, h);
      ctx.quadraticCurveTo(k.x - k.w * 0.35 + sway * 0.5, h - k.h * 0.5, k.x + sway, h - k.h);
      ctx.quadraticCurveTo(k.x + k.w * 0.35 + sway * 0.5, h - k.h * 0.5, k.x + k.w * 0.5, h);
      ctx.closePath();
      ctx.fill();
    }

    // 4. Counter-shaded crescent manta rays
    for (const m of state.mantas) {
      m.x += m.vx * dt;
      m.phase += dt * 2.3;
      if (m.dir > 0 && m.x > w + 100) m.x = -100;
      if (m.dir < 0 && m.x < -100) m.x = w + 100;
      const flap = Math.sin(m.phase) * 15;
      const tipLag = Math.sin(m.phase - 0.7) * 8;
      ctx.save();
      ctx.translate(m.x, m.y + Math.sin(m.phase * 0.6) * 5);
      ctx.scale(m.dir * m.scale, m.scale);

      const mg = ctx.createLinearGradient(0, -34, 0, 34);
      mg.addColorStop(0, 'rgba(14, 116, 144, 0.52)');
      mg.addColorStop(0.5, 'rgba(30, 58, 138, 0.62)');
      mg.addColorStop(1, 'rgba(125, 211, 252, 0.36)');
      ctx.fillStyle = mg;
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.42)';
      ctx.lineWidth = 1.1;

      ctx.beginPath();
      // Cephalic lobes & crescent wing silhouette
      ctx.moveTo(28, -4);
      ctx.quadraticCurveTo(18, -8, 10, -14);
      ctx.bezierCurveTo(2, -26, -6, -38 + flap, -12, -36 + flap + tipLag);
      ctx.quadraticCurveTo(-18, -16, -24, -3);
      // Whip tail
      ctx.lineTo(-56, 0);
      ctx.lineTo(-24, 3);
      ctx.quadraticCurveTo(-16, 16, -10, 34 - flap * 0.85 - tipLag * 0.5);
      ctx.bezierCurveTo(-4, 36 - flap * 0.85, 6, 22, 12, 12);
      ctx.quadraticCurveTo(20, 7, 28, 4);
      ctx.quadraticCurveTo(22, 0, 28, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 5. Sculpted sea turtle with scute carapace & sweeping flippers
    const t = state.turtle;
    t.x += t.vx * dt;
    t.y += Math.sin(elapsed * 1.05) * 6 * dt;
    t.phase += dt * 2.9;
    if (t.x > w + 75) { t.x = -75; t.y = rand(h * 0.32, h * 0.74); }
    ctx.save();
    ctx.translate(t.x, t.y);
    const strokeAngle = Math.sin(t.phase) * 0.55;

    // Sweeping curved front flippers
    ctx.fillStyle = 'rgba(20, 140, 110, 0.62)';
    ctx.save();
    ctx.translate(7, -10);
    ctx.rotate(-0.45 + strokeAngle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(8, -12, -2, -20);
    ctx.quadraticCurveTo(-9, -12, -4, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(7, 10);
    ctx.rotate(0.45 - strokeAngle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(8, 12, -2, 20);
    ctx.quadraticCurveTo(-9, 12, -4, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Hind flippers
    ctx.beginPath(); ctx.ellipse(-16, -7, 6, 3.2, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-16, 7, 6, 3.2, 0.4, 0, Math.PI * 2); ctx.fill();
    // Head
    ctx.beginPath(); ctx.ellipse(21, 0, 7.5, 5.2, 0, 0, Math.PI * 2); ctx.fill();

    // Carapace shell with scute shading
    const sg = ctx.createRadialGradient(-2, -3, 2, 0, 0, 20);
    sg.addColorStop(0, 'rgba(52, 211, 153, 0.65)');
    sg.addColorStop(1, 'rgba(6, 95, 70, 0.72)');
    ctx.fillStyle = sg;
    ctx.strokeStyle = 'rgba(167, 243, 208, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(0, 0, 18, 12.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(6, 78, 59, 0.45)';
    ctx.beginPath(); ctx.ellipse(0, 0, 10, 6.5, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    // 6. Translucent moon jellyfish
    for (const j of state.jellies) {
      j.phase += dt * 2.0;
      const pulse = Math.sin(j.phase);
      j.y -= (j.vy + Math.max(0, pulse) * 14) * dt;
      j.x += Math.sin(elapsed * 0.65 + j.phase) * 7 * dt;
      if (j.y < -75) { j.y = h + 65; j.x = rand(w * 0.12, w * 0.88); }

      ctx.save();
      ctx.translate(j.x, j.y);
      ctx.scale(j.scale * (1 + pulse * 0.09), j.scale * (1 - pulse * 0.07));

      const jg = ctx.createRadialGradient(0, -6, 2, 0, -4, 18);
      jg.addColorStop(0, 'rgba(' + j.tint + ', 0.42)');
      jg.addColorStop(1, 'rgba(' + j.tint + ', 0.14)');
      ctx.fillStyle = jg;
      ctx.strokeStyle = 'rgba(' + j.tint + ', 0.62)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, 0, 16, Math.PI, 0);
      ctx.quadraticCurveTo(0, 5, -16, 0);
      ctx.fill();
      ctx.stroke();

      // Inner 4-lobe moon-jelly ring
      ctx.strokeStyle = 'rgba(' + j.tint + ', 0.48)';
      ctx.beginPath(); ctx.arc(-4, -6, 3, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(4, -6, 3, 0, Math.PI * 2); ctx.stroke();

      // Trailing tentacles
      ctx.strokeStyle = 'rgba(' + j.tint + ', 0.36)';
      for (let ti = -1.5; ti <= 1.5; ti += 1) {
        ctx.beginPath();
        ctx.moveTo(ti * 5.5, 2);
        for (let seg = 1; seg <= 5; seg++) {
          ctx.lineTo(ti * 5.5 + Math.sin(j.phase * 1.4 - seg * 0.55 + ti) * 4.2, 2 + seg * 6.5);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // 7. Streamlined reef fish shoals (2 depth layers)
    for (const f of state.fish) {
      f.x += f.vx * dt;
      f.phase += dt * 7.2;
      if (f.dir > 0 && f.x > w + 35) f.x = -35;
      if (f.dir < 0 && f.x < -35) f.x = w + 35;
      const wag = Math.sin(f.phase) * 3.2;
      const s = f.size;
      ctx.save();
      ctx.translate(f.x, f.y + Math.sin(f.phase * 0.35) * 3);
      ctx.scale(f.dir, 1);
      ctx.globalAlpha = f.alpha;

      // Dorsal fin
      ctx.fillStyle = f.pal.fin;
      ctx.beginPath();
      ctx.moveTo(-s * 0.2, -s * 0.38);
      ctx.quadraticCurveTo(-s * 0.55, -s * 0.85, -s * 0.78, -s * 0.25);
      ctx.closePath();
      ctx.fill();

      // Streamlined fish body
      ctx.fillStyle = f.pal.body;
      ctx.beginPath();
      ctx.moveTo(s, 0);
      ctx.quadraticCurveTo(s * 0.35, -s * 0.52, -s * 0.75, -s * 0.18);
      ctx.lineTo(-s * 0.75, s * 0.18);
      ctx.quadraticCurveTo(s * 0.35, s * 0.52, s, 0);
      ctx.closePath();
      ctx.fill();

      // Forked tail fin
      ctx.fillStyle = f.pal.fin;
      ctx.beginPath();
      ctx.moveTo(-s * 0.7, 0);
      ctx.lineTo(-s * 1.38, -s * 0.48 + wag);
      ctx.lineTo(-s * 1.12, wag * 0.4);
      ctx.lineTo(-s * 1.38, s * 0.48 + wag);
      ctx.closePath();
      ctx.fill();

      // Subtle stripe & eye
      ctx.fillStyle = f.pal.stripe;
      ctx.fillRect(s * 0.05, -s * 0.28, s * 0.16, s * 0.56);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath(); ctx.arc(s * 0.58, -s * 0.08, s * 0.11, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // 8. Specular bubbles
    for (const b of state.bubbles) {
      b.y -= b.vy * dt;
      b.wobble += dt * 2.4;
      b.x += Math.sin(b.wobble) * 9 * dt;
      if (b.y < -12) { b.y = h + 12; b.x = rand(0, w); }
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.38)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r * 0.65, -2.4, -1.3);
      ctx.stroke();
    }
  }

  function drawSakura(dt) {
    // Subtle top-left & top-right branch silhouettes
    ctx.save();
    ctx.strokeStyle = 'rgba(42, 16, 36, 0.72)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, h * 0.14);
    ctx.quadraticCurveTo(w * 0.14, h * 0.18, w * 0.28, h * 0.12);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.12, h * 0.16);
    ctx.quadraticCurveTo(w * 0.18, h * 0.22, w * 0.25, h * 0.24);
    ctx.stroke();
    ctx.restore();

    const gust = Math.sin(elapsed * 0.7) * 28 + 30;
    for (const p of state.petals) {
      p.sway += dt * 2.2;
      p.x += (p.vx + gust + Math.sin(p.sway) * 18) * dt;
      p.y += p.vy * dt;
      p.rot += p.vRot * dt;
      if (p.y > h + 24 || p.x > w + 40) {
        if (Math.random() < 0.5) {
          p.x = rand(-30, w * 0.85);
          p.y = -20;
        } else {
          p.x = -24;
          p.y = rand(0, h * 0.8);
        }
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.65 + Math.sin(p.sway) * 0.25);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.tint;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.5, p.size * 0.85, p.size * 0.6, 0, p.size * 0.85);
      ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.6, -p.size * 0.85, -p.size * 0.5, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawSnow(dt) {
    // Twinkling winter stars
    for (const s of state.stars) {
      s.phase += dt * 2;
      ctx.fillStyle = 'rgba(224, 242, 254, ' + (0.25 + 0.4 * Math.abs(Math.sin(s.phase))) + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    const wind = Math.sin(elapsed * 0.45) * 16;
    for (const f of state.flakes) {
      f.phase += dt * f.drift;
      f.y += f.vy * dt;
      f.x += (wind + Math.sin(f.phase) * 18) * dt;
      f.rot += dt * 0.6;
      if (f.y > h + 16) { f.y = -16; f.x = rand(0, w); }
      if (f.x > w + 16) f.x = -16;
      if (f.x < -16) f.x = w + 16;

      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.globalAlpha = f.alpha;
      if (f.layer === 1) {
        // 6-pointed crystal snowflake
        ctx.rotate(f.rot);
        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 1.2;
        for (let k = 0; k < 3; k++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(-f.r, 0);
          ctx.lineTo(f.r, 0);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = '#f0f9ff';
        ctx.beginPath();
        ctx.arc(0, 0, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawFirefly(dt) {
    // Bottom forest silhouettes
    for (const tr of state.trees) {
      ctx.fillStyle = tr.shade;
      ctx.beginPath();
      ctx.moveTo(tr.x, h - tr.h);
      ctx.lineTo(tr.x - tr.w * 0.5, h);
      ctx.lineTo(tr.x + tr.w * 0.5, h);
      ctx.closePath();
      ctx.fill();
    }

    // Wandering glowing fireflies
    for (const f of state.flies) {
      f.phase += dt * 2.8;
      f.vx += rand(-18, 18) * dt;
      f.vy += rand(-16, 16) * dt;
      f.vx = Math.max(-28, Math.min(28, f.vx));
      f.vy = Math.max(-24, Math.min(24, f.vy));
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      if (f.x < -10) f.x = w + 10;
      if (f.x > w + 10) f.x = -10;
      if (f.y < h * 0.08) f.vy = Math.abs(f.vy);
      if (f.y > h * 0.94) f.vy = -Math.abs(f.vy);

      const glow = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(f.phase));
      const rad = f.r * (3.5 + glow * 2.5);
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, rad);
      g.addColorStop(0, 'rgba(' + f.hue + ', ' + glow + ')');
      g.addColorStop(0.35, 'rgba(' + f.hue + ', ' + (glow * 0.45) + ')');
      g.addColorStop(1, 'rgba(' + f.hue + ', 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(f.x, f.y, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawRain(dt) {
    // Bottom neon city glow reflections
    const g = ctx.createLinearGradient(0, h * 0.72, 0, h);
    g.addColorStop(0, 'rgba(254, 44, 85, 0)');
    g.addColorStop(1, 'rgba(254, 44, 85, 0.16)');
    ctx.fillStyle = g;
    ctx.fillRect(0, h * 0.72, w, h * 0.28);

    for (const d of state.drops) {
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      if (d.y > h + 20) { d.y = -30; d.x = rand(-40, w + 80); }
      ctx.strokeStyle = d.cyan
        ? 'rgba(37, 244, 238, ' + d.alpha + ')'
        : 'rgba(226, 232, 240, ' + d.alpha + ')';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + d.vx * 0.032, d.y + d.len);
      ctx.stroke();
    }

    for (const r of state.ripples) {
      r.r += dt * 24;
      if (r.r > r.maxR) {
        r.r = 2;
        r.x = rand(w * 0.08, w * 0.92);
        r.y = rand(h * 0.76, h * 0.96);
      }
      const alpha = (1 - r.r / r.maxR) * 0.42;
      ctx.strokeStyle = r.cyan ? 'rgba(37, 244, 238, ' + alpha + ')' : 'rgba(254, 44, 85, ' + alpha + ')';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, r.r, r.r * 0.34, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function drawCosmos(dt) {
    for (const s of state.stars) {
      s.phase += dt * s.speed;
      const a = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.fillStyle = 'rgba(241, 245, 249, ' + a + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < state.meteors.length; i++) {
      const m = state.meteors[i];
      m.life += dt;
      if (m.life < 0) continue;
      if (m.life > m.maxLife) {
        state.meteors[i] = spawnMeteor(rand(0.4, 2.2));
        continue;
      }
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      const fade = Math.sin((m.life / m.maxLife) * Math.PI);
      const norm = Math.hypot(m.vx, m.vy) || 1;
      const tx = m.x - (m.vx / norm) * m.len;
      const ty = m.y - (m.vy / norm) * m.len;

      const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
      grad.addColorStop(0, 'rgba(255, 255, 255, ' + (0.95 * fade) + ')');
      grad.addColorStop(0.35, 'rgba(56, 189, 248, ' + (0.55 * fade) + ')');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    }
  }

  // ---------------- 12 Additional Living Scenes ----------------
  function initAutumn() {
    const leaves = [];
    const colors = ['#f59e0b', '#fbbf24', '#ea580c', '#dc2626', '#d97706'];
    for (let i = 0; i < 40; i++) {
      leaves.push({
        x: rand(-30, w + 30), y: rand(-30, h + 30),
        size: rand(8, 15), vx: rand(18, 48), vy: rand(24, 52),
        rot: rand(0, 6.28), vRot: rand(-2, 2), sway: rand(0, 6.28),
        ginkgo: i % 2 === 0, color: colors[i % colors.length], alpha: rand(0.5, 0.88)
      });
    }
    state = { leaves };
  }

  function drawAutumn(dt) {
    const gust = Math.sin(elapsed * 0.6) * 24 + 22;
    for (const l of state.leaves) {
      l.sway += dt * 2;
      l.x += (l.vx + gust + Math.sin(l.sway) * 16) * dt;
      l.y += l.vy * dt;
      l.rot += l.vRot * dt;
      if (l.y > h + 24 || l.x > w + 35) { l.x = rand(-20, w * 0.8); l.y = -20; }
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.globalAlpha = l.alpha;
      ctx.fillStyle = l.color;
      ctx.beginPath();
      if (l.ginkgo) {
        ctx.moveTo(0, l.size * 0.7);
        ctx.lineTo(-l.size * 0.8, -l.size * 0.3);
        ctx.quadraticCurveTo(0, -l.size * 0.9, l.size * 0.8, -l.size * 0.3);
      } else {
        ctx.moveTo(0, -l.size);
        ctx.lineTo(l.size * 0.55, -l.size * 0.2);
        ctx.lineTo(l.size * 0.85, l.size * 0.2);
        ctx.lineTo(0, l.size * 0.65);
        ctx.lineTo(-l.size * 0.85, l.size * 0.2);
        ctx.lineTo(-l.size * 0.55, -l.size * 0.2);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  function initLantern() {
    const lanterns = [];
    for (let i = 0; i < 18; i++) {
      lanterns.push({
        x: rand(w * 0.08, w * 0.92), y: rand(0, h),
        scale: rand(0.55, 1.25), vy: rand(14, 28),
        sway: rand(0, 6.28), flicker: rand(0, 6.28)
      });
    }
    state = { lanterns };
  }

  function drawLantern(dt) {
    for (const l of state.lanterns) {
      l.y -= l.vy * dt;
      l.sway += dt * 1.1;
      l.flicker += dt * 6;
      l.x += Math.sin(l.sway) * 9 * dt;
      if (l.y < -60) { l.y = h + 50; l.x = rand(w * 0.08, w * 0.92); }
      const glow = 0.75 + 0.25 * Math.sin(l.flicker);
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.scale(l.scale, l.scale);
      const rg = ctx.createRadialGradient(0, 4, 2, 0, 4, 34);
      rg.addColorStop(0, 'rgba(253, 224, 71, ' + (0.45 * glow) + ')');
      rg.addColorStop(0.5, 'rgba(251, 146, 60, ' + (0.22 * glow) + ')');
      rg.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(0, 4, 34, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = 'rgba(249, 115, 22, 0.78)';
      ctx.strokeStyle = 'rgba(254, 215, 170, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(-10, -14, 20, 24, 5);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.9)';
      ctx.beginPath(); ctx.arc(0, 6, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  function initKoi() {
    const pads = [];
    for (let i = 0; i < 6; i++) {
      pads.push({ x: rand(w * 0.1, w * 0.9), y: rand(h * 0.12, h * 0.88), r: rand(16, 28), rot: rand(0, 6.28) });
    }
    const koi = [];
    const cols = ['#fb923c', '#f8fafc', '#f97316', '#fca5a5'];
    for (let i = 0; i < 7; i++) {
      const ang = rand(0, 6.28);
      const spd = rand(24, 42);
      koi.push({
        x: rand(0, w), y: rand(0, h),
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        size: rand(14, 22), phase: rand(0, 6.28), color: cols[i % cols.length]
      });
    }
    const ripples = [];
    for (let i = 0; i < 5; i++) ripples.push({ x: rand(0, w), y: rand(0, h), r: rand(4, 36), maxR: rand(35, 58) });
    state = { pads, koi, ripples };
  }

  function drawKoi(dt) {
    for (const r of state.ripples) {
      r.r += dt * 14;
      if (r.r > r.maxR) { r.r = 2; r.x = rand(w * 0.1, w * 0.9); r.y = rand(h * 0.1, h * 0.9); }
      ctx.strokeStyle = 'rgba(167, 243, 208, ' + ((1 - r.r / r.maxR) * 0.25) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
    }
    for (const k of state.koi) {
      k.x += k.vx * dt; k.y += k.vy * dt; k.phase += dt * 5.2;
      if (k.x < -40) k.x = w + 40; if (k.x > w + 40) k.x = -40;
      if (k.y < -40) k.y = h + 40; if (k.y > h + 40) k.y = -40;
      const ang = Math.atan2(k.vy, k.vx);
      const wag = Math.sin(k.phase) * 5;
      ctx.save();
      ctx.translate(k.x, k.y);
      ctx.rotate(ang);
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = k.color;
      ctx.beginPath();
      ctx.moveTo(k.size, 0);
      ctx.quadraticCurveTo(k.size * 0.3, -k.size * 0.38, -k.size * 0.9, wag * 0.35);
      ctx.lineTo(-k.size * 1.45, -k.size * 0.38 + wag);
      ctx.lineTo(-k.size * 1.45, k.size * 0.38 + wag);
      ctx.lineTo(-k.size * 0.9, wag * 0.35);
      ctx.quadraticCurveTo(k.size * 0.3, k.size * 0.38, k.size, 0);
      ctx.fill();
      ctx.restore();
    }
    for (const p of state.pads) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = 'rgba(16, 185, 129, 0.24)';
      ctx.strokeStyle = 'rgba(110, 231, 183, 0.32)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, p.r, 0.25, Math.PI * 2 - 0.25);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }

  function initAurora() {
    const stars = [];
    for (let i = 0; i < 45; i++) stars.push({ x: rand(0, w), y: rand(0, h * 0.7), r: rand(0.7, 1.7), phase: rand(0, 6.28) });
    state = { stars };
  }

  function drawAurora(dt) {
    for (const s of state.stars) {
      s.phase += dt * 1.8;
      ctx.fillStyle = 'rgba(226, 232, 240, ' + (0.25 + 0.55 * Math.abs(Math.sin(s.phase))) + ')';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    const bands = [
      { y: h * 0.26, amp: 28, c1: 'rgba(34, 211, 238, 0.22)', c2: 'rgba(16, 185, 129, 0)' },
      { y: h * 0.36, amp: 36, c1: 'rgba(52, 211, 153, 0.24)', c2: 'rgba(139, 92, 246, 0)' },
      { y: h * 0.44, amp: 24, c1: 'rgba(168, 85, 247, 0.18)', c2: 'rgba(56, 189, 248, 0)' }
    ];
    for (let b = 0; b < bands.length; b++) {
      const bd = bands[b];
      const grad = ctx.createLinearGradient(0, bd.y - 70, 0, bd.y + 90);
      grad.addColorStop(0, bd.c2);
      grad.addColorStop(0.5, bd.c1);
      grad.addColorStop(1, bd.c2);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, bd.y + 90);
      for (let x = 0; x <= w; x += 24) {
        const y = bd.y + Math.sin(x * 0.012 + elapsed * 0.7 + b * 1.7) * bd.amp;
        ctx.lineTo(x, y - 55);
      }
      ctx.lineTo(w, bd.y + 90);
      ctx.closePath();
      ctx.fill();
    }
  }

  function initClouds() {
    const clouds = [];
    for (let i = 0; i < 8; i++) {
      clouds.push({ x: rand(-80, w + 80), y: rand(h * 0.1, h * 0.75), scale: rand(0.7, 1.45), vx: rand(10, 22), alpha: rand(0.45, 0.78) });
    }
    state = { clouds };
  }

  function drawClouds(dt) {
    for (const c of state.clouds) {
      c.x += c.vx * dt;
      if (c.x > w + 120) c.x = -120;
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.scale(c.scale, c.scale);
      ctx.fillStyle = 'rgba(255, 255, 255, ' + c.alpha + ')';
      ctx.beginPath();
      ctx.arc(-26, 6, 18, 0, Math.PI * 2);
      ctx.arc(0, -4, 24, 0, Math.PI * 2);
      ctx.arc(28, 6, 18, 0, Math.PI * 2);
      ctx.arc(0, 10, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function initButterfly() {
    const flies = [];
    const cols = ['#f472b6', '#fbbf24', '#38bdf8', '#c084fc'];
    for (let i = 0; i < 12; i++) {
      flies.push({
        x: rand(0, w), y: rand(h * 0.15, h * 0.85),
        vx: rand(-22, 22), vy: rand(-16, 16),
        flap: rand(0, 6.28), color: cols[i % cols.length], scale: rand(0.7, 1.15)
      });
    }
    state = { flies };
  }

  function drawButterfly(dt) {
    for (const f of state.flies) {
      f.flap += dt * 11;
      f.vx += rand(-20, 20) * dt; f.vy += rand(-18, 18) * dt;
      f.vx = Math.max(-36, Math.min(36, f.vx));
      f.vy = Math.max(-28, Math.min(28, f.vy));
      f.x += f.vx * dt; f.y += f.vy * dt;
      if (f.x < -20) f.x = w + 20; if (f.x > w + 20) f.x = -20;
      if (f.y < h * 0.1) f.vy = Math.abs(f.vy); if (f.y > h * 0.9) f.vy = -Math.abs(f.vy);
      const wing = Math.abs(Math.sin(f.flap));
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(Math.atan2(f.vy, f.vx) + Math.PI / 2);
      ctx.scale(f.scale, f.scale);
      ctx.globalAlpha = 0.65;
      ctx.fillStyle = f.color;
      ctx.beginPath(); ctx.ellipse(-7 * wing, -3, 7 * wing + 1.5, 5, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(7 * wing, -3, 7 * wing + 1.5, 5, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-5 * wing, 5, 5 * wing + 1, 4, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(5 * wing, 5, 5 * wing + 1, 4, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  function initCafe() {
    const bokeh = [];
    for (let i = 0; i < 14; i++) bokeh.push({ x: rand(0, w), y: rand(h * 0.25, h * 0.95), r: rand(16, 44), warm: i % 3 !== 0, phase: rand(0, 6.28) });
    const drips = [];
    for (let i = 0; i < 24; i++) drips.push({ x: rand(0, w), y: rand(0, h), r: rand(1.8, 3.8), vy: rand(22, 68), wobble: rand(0, 6.28) });
    state = { bokeh, drips };
  }

  function drawCafe(dt) {
    for (const b of state.bokeh) {
      b.phase += dt * 0.9;
      const a = 0.08 + 0.06 * Math.sin(b.phase);
      ctx.fillStyle = b.warm ? 'rgba(251, 191, 36, ' + a + ')' : 'rgba(251, 113, 133, ' + a + ')';
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
    }
    for (const d of state.drips) {
      d.y += d.vy * dt; d.wobble += dt * 3;
      d.x += Math.sin(d.wobble) * 4 * dt;
      if (d.y > h + 16) { d.y = -12; d.x = rand(0, w); }
      ctx.fillStyle = 'rgba(226, 232, 240, 0.26)';
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.beginPath(); ctx.arc(d.x - d.r * 0.3, d.y - d.r * 0.3, d.r * 0.35, 0, Math.PI * 2); ctx.fill();
    }
  }

  function initDandelion() {
    const seeds = [];
    for (let i = 0; i < 26; i++) {
      seeds.push({ x: rand(0, w), y: rand(0, h), vx: rand(14, 30), vy: rand(-14, 12), rot: rand(-0.3, 0.3), phase: rand(0, 6.28), scale: rand(0.7, 1.2) });
    }
    state = { seeds };
  }

  function drawDandelion(dt) {
    for (const s of state.seeds) {
      s.phase += dt * 1.8;
      s.x += (s.vx + Math.sin(s.phase) * 8) * dt;
      s.y += (s.vy + Math.cos(s.phase) * 10) * dt;
      if (s.x > w + 30) { s.x = -24; s.y = rand(0, h); }
      if (s.y < -25) s.y = h + 20; if (s.y > h + 25) s.y = -20;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot + Math.sin(s.phase) * 0.15);
      ctx.scale(s.scale, s.scale);
      ctx.strokeStyle = 'rgba(241, 245, 249, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 12); ctx.stroke();
      for (let a = -0.8; a <= 0.8; a += 0.4) {
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * 9, -Math.cos(a) * 8); ctx.stroke();
      }
      ctx.restore();
    }
  }

  function initJelly() {
    const jellies = [];
    for (let i = 0; i < 7; i++) {
      jellies.push({
        x: rand(w * 0.08, w * 0.92), y: rand(0, h),
        scale: rand(0.65, 1.3), vy: rand(12, 24), phase: rand(0, 6.28),
        tint: i % 2 === 0 ? '34, 211, 238' : '168, 85, 247'
      });
    }
    const sparks = [];
    for (let i = 0; i < 30; i++) sparks.push({ x: rand(0, w), y: rand(0, h), r: rand(1, 2.5), phase: rand(0, 6.28) });
    state = { jellies, sparks };
  }

  function drawJelly(dt) {
    for (const sp of state.sparks) {
      sp.phase += dt * 3;
      ctx.fillStyle = 'rgba(56, 189, 248, ' + (0.15 + 0.55 * Math.abs(Math.sin(sp.phase))) + ')';
      ctx.beginPath(); ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2); ctx.fill();
    }
    for (const j of state.jellies) {
      j.phase += dt * 2.2;
      const pulse = Math.sin(j.phase);
      j.y -= (j.vy + Math.max(0, pulse) * 14) * dt;
      if (j.y < -70) { j.y = h + 60; j.x = rand(w * 0.08, w * 0.92); }
      ctx.save();
      ctx.translate(j.x, j.y);
      ctx.scale(j.scale * (1 + pulse * 0.09), j.scale * (1 - pulse * 0.07));
      const jg = ctx.createRadialGradient(0, -4, 2, 0, -4, 22);
      jg.addColorStop(0, 'rgba(' + j.tint + ', 0.55)');
      jg.addColorStop(1, 'rgba(' + j.tint + ', 0.1)');
      ctx.fillStyle = jg;
      ctx.strokeStyle = 'rgba(' + j.tint + ', 0.8)';
      ctx.beginPath(); ctx.arc(0, 0, 16, Math.PI, 0); ctx.quadraticCurveTo(0, 5, -16, 0); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(' + j.tint + ', 0.45)';
      for (let ti = -1.5; ti <= 1.5; ti += 1) {
        ctx.beginPath(); ctx.moveTo(ti * 5.5, 2);
        for (let seg = 1; seg <= 5; seg++) ctx.lineTo(ti * 5.5 + Math.sin(j.phase * 1.4 - seg * 0.5 + ti) * 4, 2 + seg * 6.5);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function initEmber() {
    const embers = [];
    for (let i = 0; i < 42; i++) {
      embers.push({ x: rand(0, w), y: rand(0, h), r: rand(1.4, 3.6), vy: rand(26, 65), phase: rand(0, 6.28), gold: i % 3 === 0 });
    }
    state = { embers };
  }

  function drawEmber(dt) {
    for (const e of state.embers) {
      e.phase += dt * 3;
      e.y -= e.vy * dt;
      e.x += Math.sin(e.phase) * 14 * dt;
      if (e.y < -16) { e.y = h + 16; e.x = rand(0, w); }
      const glow = 0.4 + 0.6 * Math.abs(Math.sin(e.phase));
      ctx.fillStyle = e.gold ? 'rgba(250, 204, 21, ' + glow + ')' : 'rgba(249, 115, 22, ' + glow + ')';
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function initHanRiver() {
    const lights = [];
    for (let i = 0; i < 28; i++) {
      lights.push({ x: rand(0.05, 0.95), y: rand(0.58, 0.94), w: rand(14, 48), phase: rand(0, 6.28), warm: i % 2 === 0 });
    }
    state = { lights };
  }

  function drawHanRiver(dt) {
    // Distant Seoul bridge/skyline horizon glow
    ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
    ctx.fillRect(0, h * 0.56, w, h * 0.44);
    for (const l of state.lights) {
      l.phase += dt * 2.2;
      const sx = l.x * w + Math.sin(l.phase) * 6;
      const sy = l.y * h;
      const a = 0.25 + 0.35 * Math.abs(Math.sin(l.phase));
      ctx.fillStyle = l.warm ? 'rgba(251, 191, 36, ' + a + ')' : 'rgba(56, 189, 248, ' + a + ')';
      ctx.fillRect(sx - l.w * 0.5, sy, l.w, 2.2);
    }
  }

  function initBamboo() {
    const stalks = [];
    const count = Math.max(5, Math.ceil(w / 82));
    for (let i = 0; i < count; i++) {
      stalks.push({ x: (i + 0.5) * (w / count) + rand(-16, 16), w: rand(6, 11), phase: rand(0, 6.28), alpha: rand(0.14, 0.28) });
    }
    const leaves = [];
    for (let i = 0; i < 22; i++) {
      leaves.push({ x: rand(0, w), y: rand(0, h), vx: rand(12, 26), vy: rand(18, 36), rot: rand(0, 6.28), vRot: rand(-1.5, 1.5) });
    }
    state = { stalks, leaves };
  }

  function drawBamboo(dt) {
    for (const s of state.stalks) {
      const sway = Math.sin(elapsed * 0.8 + s.phase) * 10;
      ctx.strokeStyle = 'rgba(134, 239, 172, ' + s.alpha + ')';
      ctx.lineWidth = s.w;
      ctx.beginPath();
      ctx.moveTo(s.x, h);
      ctx.quadraticCurveTo(s.x + sway * 0.5, h * 0.5, s.x + sway, 0);
      ctx.stroke();
    }
    for (const l of state.leaves) {
      l.x += l.vx * dt; l.y += l.vy * dt; l.rot += l.vRot * dt;
      if (l.y > h + 20 || l.x > w + 20) { l.y = -16; l.x = rand(-20, w); }
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.fillStyle = 'rgba(134, 239, 172, 0.48)';
      ctx.beginPath(); ctx.ellipse(0, 0, 9, 2.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  const SCENE_REGISTRY = {
    'marine-dyn': [initMarine, drawMarine],
    'sakura-dyn': [initSakura, drawSakura],
    'snow-dyn': [initSnow, drawSnow],
    'firefly-dyn': [initFirefly, drawFirefly],
    'rain-dyn': [initRain, drawRain],
    'cosmos-dyn': [initCosmos, drawCosmos],
    'autumn-dyn': [initAutumn, drawAutumn],
    'lantern-dyn': [initLantern, drawLantern],
    'koi-dyn': [initKoi, drawKoi],
    'aurora-dyn': [initAurora, drawAurora],
    'clouds-dyn': [initClouds, drawClouds],
    'butterfly-dyn': [initButterfly, drawButterfly],
    'cafe-dyn': [initCafe, drawCafe],
    'dandelion-dyn': [initDandelion, drawDandelion],
    'jelly-dyn': [initJelly, drawJelly],
    'ember-dyn': [initEmber, drawEmber],
    'hanriver-dyn': [initHanRiver, drawHanRiver],
    'bamboo-dyn': [initBamboo, drawBamboo]
  };

  function initSceneData() {
    if (!ensureCanvas()) return;
    const entry = SCENE_REGISTRY[activeScene];
    if (entry) entry[0]();
  }

  function tick(ts) {
    const entry = SCENE_REGISTRY[activeScene];
    if (!entry || document.hidden || isReducedMotion()) {
      rafId = 0;
      return;
    }
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    elapsed += dt;

    if (ensureCanvas()) {
      ctx.clearRect(0, 0, w, h);
      entry[1](dt);
    }
    rafId = global.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId) global.cancelAnimationFrame(rafId);
    lastTs = 0;
    if (activeScene && isDynamic(activeScene) && !isReducedMotion()) {
      rafId = global.requestAnimationFrame(tick);
    }
  }

  function setTheme(themeId) {
    activeScene = themeId;
    const entry = SCENE_REGISTRY[activeScene];
    if (!entry) {
      if (rafId) {
        global.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (ensureCanvas()) ctx.clearRect(0, 0, w, h);
      return;
    }
    initSceneData();
    if (ensureCanvas()) {
      ctx.clearRect(0, 0, w, h);
      entry[1](0.016);
    }
    startLoop();
  }

  global.addEventListener('resize', function () {
    if (activeScene && isDynamic(activeScene)) initSceneData();
  });

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && activeScene && isDynamic(activeScene) && !rafId) {
      startLoop();
    }
  });

  global.SseukScenes = {
    DYNAMIC_SCENES: DYNAMIC_SCENES,
    isDynamic: isDynamic,
    setTheme: setTheme,
    getActiveScene: function () { return activeScene; }
  };
})(window);
