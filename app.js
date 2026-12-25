/* ==========================================================================
   MIDNIGHT SIGNAL / 午夜信号 — interaction layer
   Hand-written vanilla JS, no dependencies. Everything here is progressive:
   with JS disabled, all content is already visible and readable.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fineQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const motion = {
    reduce: reduceQuery.matches,
    fine: fineQuery.matches
  };

  /* ------------------------------------------------------------------------
     Header shrink state + top reading progress
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');
  let scrollRaf = 0;

  function updateScrollUI() {
    scrollRaf = 0;
    const y = window.scrollY || window.pageYOffset || 0;
    const max = Math.max(0, root.scrollHeight - window.innerHeight);
    const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    if (progressBar) {
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }
    if (header) {
      header.classList.toggle('is-scrolled', y > 28);
    }
  }

  function requestScrollUI() {
    if (!scrollRaf) {
      scrollRaf = window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener('scroll', requestScrollUI, { passive: true });
  window.addEventListener('resize', requestScrollUI, { passive: true });

  /* ------------------------------------------------------------------------
     Scroll reveal — elements only get hidden once JS adds .reveal, and the
     hiding rules themselves are gated behind prefers-reduced-motion: no-preference
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  let revealObserver = null;

  function showAllReveal() {
    revealItems.forEach((el) => el.classList.add('reveal', 'is-visible'));
  }

  function setupReveal() {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }

    if (motion.reduce || !('IntersectionObserver' in window)) {
      showAllReveal();
      return;
    }

    revealItems.forEach((el) => el.classList.add('reveal'));
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -6% 0px'
    });

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Hero canvas — restrained electric-blue rain streaks.
     Pauses when the hero leaves the viewport or the tab is hidden.
     Disabled entirely under prefers-reduced-motion (also hidden via CSS).
     ------------------------------------------------------------------------ */
  function createRain(canvas) {
    const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
    if (!ctx) {
      return { start() {}, stop() {} };
    }

    const host = canvas.closest('.hero') || canvas.parentElement;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let drops = [];
    let raf = 0;
    let lastTime = 0;
    let running = false;
    let inView = true;

    function readRainColor() {
      const raw = window.getComputedStyle(canvas).getPropertyValue('--c-ice').trim();
      return raw || '157, 219, 255';
    }

    function buildDrops() {
      const color = readRainColor();
      const count = Math.min(44, Math.max(12, Math.round(width / 33)));
      drops = [];
      for (let i = 0; i < count; i += 1) {
        const speed = 280 + Math.random() * 460;
        const alpha = 0.055 + Math.random() * 0.135;
        drops.push({
          x: Math.random() * (width + 190) - 30,
          y: Math.random() * (height + 140) - 80,
          len: 9 + Math.random() * 27,
          speed,
          vx: -speed * (0.17 + Math.random() * 0.09),
          lineWidth: 0.6 + Math.random() * 0.8,
          style: 'rgba(' + color + ', ' + alpha.toFixed(3) + ')'
        });
      }
    }

    function resize() {
      const rect = host.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      const bw = Math.max(1, Math.round(width * dpr));
      const bh = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDrops();
    }

    function frame(now) {
      if (!running) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000 || 0.016));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = 'round';

      for (let i = 0; i < drops.length; i += 1) {
        const d = drops[i];
        d.x += d.vx * dt;
        d.y += d.speed * dt;

        if (d.y - d.len > height + 24 || d.x + 24 < 0) {
          d.y = -d.len - Math.random() * 120;
          d.x = Math.random() * (width + 160) + 12;
        }

        const tailX = d.x - d.vx * (d.len / d.speed);
        const tailY = d.y - d.len;

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(d.x, d.y);
        ctx.strokeStyle = d.style;
        ctx.lineWidth = d.lineWidth;
        ctx.stroke();
      }

      raf = window.requestAnimationFrame(frame);
    }

    function start() {
      if (running || motion.reduce || !inView || document.hidden) return;
      if (!width || !height) resize();
      if (!width || !height) return;
      running = true;
      lastTime = window.performance.now();
      raf = window.requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
      if (width && height) {
        ctx.clearRect(0, 0, width, height);
      }
    }

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => {
        if (motion.reduce) return;
        resize();
      });
      ro.observe(host);
    } else {
      window.addEventListener('resize', () => {
        if (!motion.reduce) resize();
      }, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        const entry = entries[0];
        inView = Boolean(entry && entry.isIntersecting);
        if (inView) start();
        else stop();
      }, { threshold: 0.02 });
      io.observe(host);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    resize();
    return { start, stop };
  }

  const rain = createRain(document.getElementById('signal-rain'));

  /* ------------------------------------------------------------------------
     Pointer effects — rAF-throttled spotlight + a very small tilt for cards,
     and a subtle magnetic pull for the two hero CTAs. Fine pointers only.
     ------------------------------------------------------------------------ */
  function initPointerEffects() {
    if (motion.reduce || !motion.fine) return () => {};

    const cleanups = [];
    const cards = Array.from(document.querySelectorAll('[data-tilt]'));

    cards.forEach((card) => {
      let raf = 0;
      let px = 0;
      let py = 0;
      let live = false;

      function apply() {
        raf = 0;
        if (!live) return;
        const r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;

        const x = Math.min(Math.max(px - r.left, 0), r.width);
        const y = Math.min(Math.max(py - r.top, 0), r.height);
        const nx = (x / r.width - 0.5) * 2;
        const ny = (y / r.height - 0.5) * 2;

        card.style.setProperty('--mx', x.toFixed(1) + 'px');
        card.style.setProperty('--my', y.toFixed(1) + 'px');
        card.style.setProperty('--rx', (-ny * 1.65).toFixed(2) + 'deg');
        card.style.setProperty('--ry', (nx * 2.1).toFixed(2) + 'deg');
      }

      function enter(e) {
        if (e.pointerType === 'touch') return;
        live = true;
        px = e.clientX;
        py = e.clientY;
        card.classList.add('is-live');
        if (!raf) raf = window.requestAnimationFrame(apply);
      }

      function move(e) {
        if (!live || e.pointerType === 'touch') return;
        px = e.clientX;
        py = e.clientY;
        if (!raf) raf = window.requestAnimationFrame(apply);
      }

      function leave() {
        live = false;
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
        card.classList.remove('is-live');
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
      }

      card.addEventListener('pointerenter', enter);
      card.addEventListener('pointermove', move, { passive: true });
      card.addEventListener('pointerleave', leave);
      card.addEventListener('pointercancel', leave);

      cleanups.push(() => {
        card.removeEventListener('pointerenter', enter);
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', leave);
        card.removeEventListener('pointercancel', leave);
        leave();
      });
    });

    const magnets = Array.from(document.querySelectorAll('.btn--magnet'));

    magnets.forEach((btn) => {
      let raf = 0;
      let px = 0;
      let py = 0;
      let live = false;

      function apply() {
        raf = 0;
        if (!live) return;
        const r = btn.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const tx = Math.max(-5, Math.min(5, (px - cx) * 0.13));
        const ty = Math.max(-3.5, Math.min(3.5, (py - cy) * 0.17));
        btn.style.setProperty('--tx', tx.toFixed(2) + 'px');
        btn.style.setProperty('--ty', ty.toFixed(2) + 'px');
      }

      function enter(e) {
        if (e.pointerType === 'touch') return;
        live = true;
        px = e.clientX;
        py = e.clientY;
        if (!raf) raf = window.requestAnimationFrame(apply);
      }

      function move(e) {
        if (!live || e.pointerType === 'touch') return;
        px = e.clientX;
        py = e.clientY;
        if (!raf) raf = window.requestAnimationFrame(apply);
      }

      function leave() {
        live = false;
        if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
        btn.style.removeProperty('--tx');
        btn.style.removeProperty('--ty');
      }

      btn.addEventListener('pointerenter', enter);
      btn.addEventListener('pointermove', move, { passive: true });
      btn.addEventListener('pointerleave', leave);
      btn.addEventListener('pointercancel', leave);

      cleanups.push(() => {
        btn.removeEventListener('pointerenter', enter);
        btn.removeEventListener('pointermove', move);
        btn.removeEventListener('pointerleave', leave);
        btn.removeEventListener('pointercancel', leave);
        leave();
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }

  /* ------------------------------------------------------------------------
     Boot + react live to system preference changes
     ------------------------------------------------------------------------ */
  let cleanupPointer = initPointerEffects();

  setupReveal();
  updateScrollUI();
  rain.start();

  function onMotionPreferenceChange() {
    const nextReduce = reduceQuery.matches;
    if (nextReduce === motion.reduce) return;
    motion.reduce = nextReduce;

    if (motion.reduce) {
      cleanupPointer();
      cleanupPointer = () => {};
      if (revealObserver) {
        revealObserver.disconnect();
        revealObserver = null;
      }
      showAllReveal();
      rain.stop();
    } else {
      setupReveal();
      cleanupPointer = initPointerEffects();
      rain.start();
    }
  }

  function onPointerPreferenceChange() {
    const nextFine = fineQuery.matches;
    if (nextFine === motion.fine) return;
    motion.fine = nextFine;
    cleanupPointer();
    cleanupPointer = initPointerEffects();
  }

  if (typeof reduceQuery.addEventListener === 'function') {
    reduceQuery.addEventListener('change', onMotionPreferenceChange);
  }
  if (typeof fineQuery.addEventListener === 'function') {
    fineQuery.addEventListener('change', onPointerPreferenceChange);
  }

  window.addEventListener('pageshow', () => {
    updateScrollUI();
    rain.start();
  });
})();
