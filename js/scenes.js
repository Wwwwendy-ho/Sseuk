// Sseuk (쓱) — 60fps HTML5 Canvas 2D Living-Scene Engine
(function (global) {
  'use strict';

  const DYNAMIC_SCENES = [
    'marine-dyn',
    'sakura-dyn',
    'snow-dyn',
    'firefly-dyn',
    'rain-dyn',
    'cosmos-dyn'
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
      rays.push({ x: rand(0.08, 0.92), width: rand(35, 85), speed: rand(0.25, 0.55), phase: rand(0, 6.28) });
    }
    const bubbles = [];
    for (let i = 0; i < 28; i++) {
      bubbles.push({ x: rand(0, w), y: rand(0, h), r: rand(2, 6.5), vy: rand(22, 52), wobble: rand(0, 6.28) });
    }
    const jellies = [];
    for (let i = 0; i < 4; i++) {
      jellies.push({
        x: rand(w * 0.1, w * 0.9),
        y: rand(h * 0.12, h * 0.88),
        scale: rand(0.75, 1.25),
        vy: rand(12, 22),
        phase: rand(0, 6.28),
        hue: i % 2 === 0 ? 'rgba(103, 232, 249,' : 'rgba(244, 114, 182,'
      });
    }
    const mantas = [];
    for (let i = 0; i < 2; i++) {
      const dir = i === 0 ? 1 : -1;
      mantas.push({
        x: rand(0, w),
        y: rand(h * 0.16, h * 0.65),
        dir: dir,
        vx: dir * rand(28, 42),
        scale: rand(0.85, 1.2),
        phase: rand(0, 6.28)
      });
    }
    const turtle = {
      x: rand(0, w),
      y: rand(h * 0.35, h * 0.78),
      vx: 24,
      vy: -5,
      phase: 0
    };
    const fish = [];
    const palette = ['#38bdf8', '#22d3ee', '#fbbf24', '#fb7185', '#34d399'];
    for (let i = 0; i < 16; i++) {
      const dir = i < 9 ? 1 : -1;
      fish.push({
        x: rand(0, w),
        y: rand(h * 0.14, h * 0.85),
        dir: dir,
        vx: dir * rand(38, 72),
        size: rand(7, 13),
        phase: rand(0, 6.28),
        color: palette[i % palette.length]
      });
    }
    state = { rays, bubbles, jellies, mantas, turtle, fish };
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
    // 1. Sunlit underwater caustic shafts
    ctx.save();
    for (const ray of state.rays) {
      const rx = ray.x * w + Math.sin(elapsed * ray.speed + ray.phase) * 28;
      const g = ctx.createLinearGradient(rx, 0, rx + 50, h * 0.78);
      g.addColorStop(0, 'rgba(103, 232, 249, 0.13)');
      g.addColorStop(1, 'rgba(103, 232, 249, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(rx - ray.width * 0.4, 0);
      ctx.lineTo(rx + ray.width * 0.4, 0);
      ctx.lineTo(rx + ray.width * 1.35 + 60, h * 0.8);
      ctx.lineTo(rx - ray.width * 0.2 + 20, h * 0.8);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 2. Manta rays gliding with flapping wings
    for (const m of state.mantas) {
      m.x += m.vx * dt;
      m.phase += dt * 2.6;
      if (m.dir > 0 && m.x > w + 90) m.x = -90;
      if (m.dir < 0 && m.x < -90) m.x = w + 90;
      const flap = Math.sin(m.phase) * 14;
      ctx.save();
      ctx.translate(m.x, m.y + Math.sin(m.phase * 0.6) * 6);
      ctx.scale(m.dir * m.scale, m.scale);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(26, 0);
      ctx.quadraticCurveTo(6, -10, -4, -34 + flap);
      ctx.quadraticCurveTo(-14, -12, -24, 0);
      ctx.lineTo(-44, 2);
      ctx.lineTo(-24, 3);
      ctx.quadraticCurveTo(-12, 12, -4, 32 - flap * 0.8);
      ctx.quadraticCurveTo(8, 10, 26, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 3. Sea turtle paddling steadily
    const t = state.turtle;
    t.x += t.vx * dt;
    t.y += Math.sin(elapsed * 1.2) * 8 * dt;
    t.phase += dt * 3.4;
    if (t.x > w + 70) { t.x = -70; t.y = rand(h * 0.32, h * 0.78); }
    ctx.save();
    ctx.translate(t.x, t.y);
    const flipper = Math.sin(t.phase) * 0.45;
    // Flippers
    ctx.fillStyle = 'rgba(52, 211, 153, 0.45)';
    ctx.save();
    ctx.translate(8, -10);
    ctx.rotate(-0.5 + flipper);
    ctx.beginPath(); ctx.ellipse(0, -8, 5, 12, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(8, 10);
    ctx.rotate(0.5 - flipper);
    ctx.beginPath(); ctx.ellipse(0, 8, 5, 12, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Head
    ctx.beginPath(); ctx.ellipse(22, 0, 7, 5, 0, 0, Math.PI * 2); ctx.fill();
    // Shell
    ctx.fillStyle = 'rgba(16, 185, 129, 0.55)';
    ctx.strokeStyle = 'rgba(167, 243, 208, 0.5)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(0, 0, 18, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 4. Pulsing jellyfish
    for (const j of state.jellies) {
      j.phase += dt * 2.1;
      const pulse = Math.sin(j.phase);
      j.y -= (j.vy + Math.max(0, pulse) * 14) * dt;
      j.x += Math.sin(elapsed * 0.7 + j.phase) * 8 * dt;
      if (j.y < -70) { j.y = h + 60; j.x = rand(w * 0.1, w * 0.9); }

      ctx.save();
      ctx.translate(j.x, j.y);
      ctx.scale(j.scale * (1 + pulse * 0.08), j.scale * (1 - pulse * 0.06));
      // Bell
      ctx.fillStyle = j.hue + '0.32)';
      ctx.strokeStyle = j.hue + '0.68)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, 16, Math.PI, 0);
      ctx.quadraticCurveTo(0, 5, -16, 0);
      ctx.fill();
      ctx.stroke();
      // Waving tentacles
      ctx.strokeStyle = j.hue + '0.45)';
      for (let ti = -1.5; ti <= 1.5; ti += 1) {
        ctx.beginPath();
        ctx.moveTo(ti * 6, 2);
        for (let seg = 1; seg <= 4; seg++) {
          ctx.lineTo(ti * 6 + Math.sin(j.phase * 1.4 + seg + ti) * 4, 2 + seg * 7);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // 5. Reef fish school
    for (const f of state.fish) {
      f.x += f.vx * dt;
      f.phase += dt * 7;
      if (f.dir > 0 && f.x > w + 30) f.x = -30;
      if (f.dir < 0 && f.x < -30) f.x = w + 30;
      const wag = Math.sin(f.phase) * 3;
      ctx.save();
      ctx.translate(f.x, f.y + Math.sin(f.phase * 0.35) * 3);
      ctx.scale(f.dir, 1);
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, f.size, f.size * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-f.size * 0.85, 0);
      ctx.lineTo(-f.size * 1.45, -f.size * 0.45 + wag);
      ctx.lineTo(-f.size * 1.45, f.size * 0.45 + wag);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 6. Rising bubbles
    for (const b of state.bubbles) {
      b.y -= b.vy * dt;
      b.wobble += dt * 2.5;
      b.x += Math.sin(b.wobble) * 10 * dt;
      if (b.y < -12) { b.y = h + 12; b.x = rand(0, w); }
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.42)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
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

  function initSceneData() {
    if (!ensureCanvas()) return;
    if (activeScene === 'marine-dyn') initMarine();
    else if (activeScene === 'sakura-dyn') initSakura();
    else if (activeScene === 'snow-dyn') initSnow();
    else if (activeScene === 'firefly-dyn') initFirefly();
    else if (activeScene === 'rain-dyn') initRain();
    else if (activeScene === 'cosmos-dyn') initCosmos();
  }

  function tick(ts) {
    if (!activeScene || !isDynamic(activeScene) || document.hidden || isReducedMotion()) {
      rafId = 0;
      return;
    }
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    elapsed += dt;

    if (ensureCanvas()) {
      ctx.clearRect(0, 0, w, h);
      if (activeScene === 'marine-dyn') drawMarine(dt);
      else if (activeScene === 'sakura-dyn') drawSakura(dt);
      else if (activeScene === 'snow-dyn') drawSnow(dt);
      else if (activeScene === 'firefly-dyn') drawFirefly(dt);
      else if (activeScene === 'rain-dyn') drawRain(dt);
      else if (activeScene === 'cosmos-dyn') drawCosmos(dt);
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
    if (!isDynamic(themeId)) {
      if (rafId) {
        global.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (ensureCanvas()) ctx.clearRect(0, 0, w, h);
      return;
    }
    initSceneData();
    // Render one immediate frame so screenshots/first paint are never blank
    if (ensureCanvas()) {
      ctx.clearRect(0, 0, w, h);
      if (activeScene === 'marine-dyn') drawMarine(0.016);
      else if (activeScene === 'sakura-dyn') drawSakura(0.016);
      else if (activeScene === 'snow-dyn') drawSnow(0.016);
      else if (activeScene === 'firefly-dyn') drawFirefly(0.016);
      else if (activeScene === 'rain-dyn') drawRain(0.016);
      else if (activeScene === 'cosmos-dyn') drawCosmos(0.016);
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
