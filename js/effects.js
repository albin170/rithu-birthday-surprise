(function () {
  'use strict';

  const canvas = document.getElementById('celebration-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const COLORS = ['#ff6da8', '#ffb3d3', '#ffd966', '#c59bff', '#8ee6d8', '#ff8da1', '#ffffff'];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener('resize', resizeCanvas, { passive: true });
  resizeCanvas();

  function startLoop() {
    if (rafId !== null || !ctx) return;
    rafId = requestAnimationFrame(tick);
  }

  function tick() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    const next = [];
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.life += 1;
      if (p.life >= p.maxLife || p.y > height + 40) {
        continue;
      }

      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;

      const alpha = Math.max(0, 1 - p.life / p.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === 'confetti') {
        ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
      } else if (p.shape === 'heart') {
        const s = p.size * 0.55;
        ctx.beginPath();
        ctx.moveTo(0, s);
        ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.7, -s * 1.4, 0, -s * 0.45);
        ctx.bezierCurveTo(s * 0.7, -s * 1.4, s * 1.4, -s * 0.2, 0, s);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      next.push(p);
    }

    particles = next;
    if (particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, width, height);
      rafId = null;
    }
  }

  function launchFirework(x, y) {
    if (!ctx || prefersReducedMotion()) return;
    const cx = typeof x === 'number' ? x : width * (0.2 + Math.random() * 0.6);
    const cy = typeof y === 'number' ? y : height * (0.16 + Math.random() * 0.36);
    const count = window.innerWidth < 640 ? 28 : 42;
    const paletteChoice = COLORS[Math.floor(Math.random() * COLORS.length)];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = 2.2 + Math.random() * 4.5;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        drag: 0.96,
        gravity: 0.06,
        size: 2.4 + Math.random() * 2.5,
        color: i % 3 === 0 ? '#ffffff' : (i % 2 === 0 ? paletteChoice : COLORS[Math.floor(Math.random() * COLORS.length)]),
        shape: i % 5 === 0 ? 'heart' : 'spark',
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.12,
        life: 0,
        maxLife: 50 + Math.floor(Math.random() * 26)
      });
    }
    startLoop();
  }

  function launchFireworkShow(count) {
    if (prefersReducedMotion()) return;
    const total = count || 5;
    for (let i = 0; i < total; i++) {
      setTimeout(function () {
        launchFirework();
      }, i * 260);
    }
  }

  function launchConfetti(count, originX, originY) {
    if (!ctx || prefersReducedMotion()) return;
    const total = Math.min(count || 75, window.innerWidth < 640 ? 55 : 110);
    const hasOrigin = typeof originX === 'number' && typeof originY === 'number';

    for (let i = 0; i < total; i++) {
      const x = hasOrigin ? originX + (Math.random() - 0.5) * 60 : Math.random() * width;
      const y = hasOrigin ? originY + (Math.random() - 0.5) * 30 : -20 - Math.random() * 90;
      particles.push({
        x: x,
        y: y,
        vx: hasOrigin ? (Math.random() - 0.5) * 8 : (Math.random() - 0.5) * 3.2,
        vy: hasOrigin ? -4 - Math.random() * 5 : 2 + Math.random() * 3.6,
        drag: 0.985,
        gravity: 0.11,
        size: 6 + Math.random() * 5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: i % 6 === 0 ? 'heart' : 'confetti',
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        life: 0,
        maxLife: 130 + Math.floor(Math.random() * 60)
      });
    }
    startLoop();
  }

  function celebrateGrand() {
    launchFireworkShow(6);
    launchConfetti(95);
  }

  function initAmbientLayer(mode) {
    const layer = document.getElementById('ambient-layer');
    if (!layer) return;
    layer.innerHTML = '';
    if (prefersReducedMotion()) return;

    const isMobile = window.innerWidth < 640;

    if (mode === 'locked') {
      const icons = ['✨', '⭐', '🐾', '🎀', '💫'];
      const count = isMobile ? 12 : 20;
      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'ambient-twinkle';
        el.textContent = icons[i % icons.length];
        el.style.left = Math.round(Math.random() * 96) + '%';
        el.style.top = Math.round(Math.random() * 94) + '%';
        el.style.animationDuration = (2.8 + Math.random() * 3.2).toFixed(2) + 's';
        el.style.animationDelay = (Math.random() * 3).toFixed(2) + 's';
        layer.appendChild(el);
      }
      return;
    }

    const icons = ['💗', '🐾', '✨', '🌸', '⭐', '🎀'];
    const count = isMobile ? 12 : 22;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'ambient-floater';
      el.textContent = icons[i % icons.length];
      el.style.left = Math.round(Math.random() * 96) + '%';
      el.style.animationDuration = (9 + Math.random() * 8).toFixed(2) + 's';
      el.style.animationDelay = (-Math.random() * 12).toFixed(2) + 's';
      el.style.setProperty('--drift-x', Math.round((Math.random() - 0.5) * 70) + 'px');
      el.style.setProperty('--drift-rot', Math.round((Math.random() - 0.5) * 40) + 'deg');
      layer.appendChild(el);
    }
  }

  function spawnClickBurst(x, y, symbols) {
    if (prefersReducedMotion()) return;
    const pool = symbols && symbols.length ? symbols : ['💗', '🐾', '✨'];
    for (let i = 0; i < 4; i++) {
      const item = document.createElement('span');
      item.className = 'click-burst-item';
      item.textContent = pool[i % pool.length];
      item.style.left = x + 'px';
      item.style.top = y + 'px';
      item.style.setProperty('--bx', Math.round((Math.random() - 0.5) * 70) + 'px');
      item.style.setProperty('--by', Math.round(-30 - Math.random() * 44) + 'px');
      document.body.appendChild(item);
      setTimeout(function () {
        item.remove();
      }, 880);
    }
  }

  window.RithuEffects = {
    launchFirework: launchFirework,
    launchFireworkShow: launchFireworkShow,
    launchConfetti: launchConfetti,
    celebrateGrand: celebrateGrand,
    initAmbientLayer: initAmbientLayer,
    spawnClickBurst: spawnClickBurst
  };
})();
