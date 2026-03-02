/* ============================================================
   index.js — Birthday Interactive Animations
   Pink-Yellow Theme for "Ultah Papa 2026"
   ============================================================ */

(() => {

  // ── 1. DOM SETUP ───────────────────────────────────────────

  // Background gradient layer
  const bgGradient = document.createElement('div');
  bgGradient.className = 'bg-gradient';
  document.body.prepend(bgGradient);

  // Particle canvas
  const canvas = document.createElement('canvas');
  canvas.id = 'particle-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Custom cursors
  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  document.body.appendChild(cursor);

  const follower = document.createElement('div');
  follower.className = 'cursor-follower';
  document.body.appendChild(follower);

  // Divider between h1 & h2
  const titleDiv = document.querySelector('.title');
  if (titleDiv) {
    const divider = document.createElement('div');
    divider.className = 'divider';
    divider.innerHTML = `
      <div class="divider-line"></div>
      <span class="divider-star">✦</span>
      <div class="divider-line"></div>
    `;
    titleDiv.insertBefore(divider, titleDiv.querySelector('h2'));
  }

  // CTA Button
  const leftSide = document.querySelector('.left-side');
  if (leftSide) {
    const btn = document.createElement('button');
    btn.className = 'cta-btn';
    btn.innerHTML = `<span>🎊 Rayakan!</span>`;
    btn.addEventListener('click', triggerCelebration);
    leftSide.appendChild(btn);
  }

  // Floating badges on right side animation wrapper
  const animDiv = document.querySelector('.animation');
  if (animDiv) {
    const b1 = document.createElement('div');
    b1.className = 'badge badge-1';
    b1.textContent = '🎂 Happy Birthday!';

    const b2 = document.createElement('div');
    b2.className = 'badge badge-2';
    b2.textContent = '❤️ Love You, Papa';

    animDiv.appendChild(b1);
    animDiv.appendChild(b2);
  }


  // ── 2. RESIZE CANVAS ──────────────────────────────────────

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);


  // ── 3. CUSTOM CURSOR ──────────────────────────────────────

  let mouseX = -200, mouseY = -200;
  let followerX = -200, followerY = -200;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower
  (function animateCursor() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateCursor);
  })();

  // Cursor grows on hover over interactive elements
  document.querySelectorAll('button, a, img').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '28px';
      cursor.style.height = '28px';
      cursor.style.background = '#ffd166';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '16px';
      cursor.style.height = '16px';
      cursor.style.background = '#ff6b9d';
    });
  });


  // ── 4. PARTICLES ─────────────────────────────────────────

  const COLORS = ['#ff6b9d', '#ffd166', '#ffb3c6', '#f4a800', '#e91e8c', '#fff3b0'];

  class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x  = Math.random() * canvas.width;
      this.y  = initial ? Math.random() * canvas.height : canvas.height + 10;
      this.r  = Math.random() * 2.5 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = -(Math.random() * 0.8 + 0.2);
      this.alpha = Math.random() * 0.6 + 0.2;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.twinkleSpeed = Math.random() * 0.02 + 0.01;
      this.twinkleOffset = Math.random() * Math.PI * 2;
    }

    update(t) {
      this.x += this.vx;
      this.y += this.vy;
      const twinkle = Math.sin(t * this.twinkleSpeed + this.twinkleOffset) * 0.3 + 0.7;
      this.currentAlpha = this.alpha * twinkle;
      if (this.y < -10) this.reset();
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.currentAlpha;
      ctx.fillStyle   = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur  = 6;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const particles = Array.from({ length: 120 }, () => new Particle());

  let tick = 0;
  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    tick++;
    particles.forEach(p => { p.update(tick); p.draw(); });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();


  // ── 5. CELEBRATION BURST (button click) ──────────────────

  function triggerCelebration() {
    launchConfetti(200);
    floatHearts(20);
    shakeScreen();
  }

  function launchConfetti(count) {
    const shapes = ['circle', 'square', 'triangle'];
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'confetti-piece';

        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const size  = Math.random() * 12 + 6;
        const startX = Math.random() * window.innerWidth;
        const duration = Math.random() * 2500 + 1500;
        const drift = (Math.random() - 0.5) * 200;

        Object.assign(el.style, {
          left: startX + 'px',
          top:  '-20px',
          width:  size + 'px',
          height: size + 'px',
          background: color,
          borderRadius: shape === 'circle' ? '50%'
                      : shape === 'triangle' ? '0' : '3px',
          animationDuration: duration + 'ms',
          animationTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        });

        // Apply drift via keyframe override
        el.style.setProperty('--drift', drift + 'px');
        el.style.transform = `translateX(${drift}px)`;

        document.body.appendChild(el);
        setTimeout(() => el.remove(), duration + 100);
      }, i * 12);
    }
  }

  function floatHearts(count) {
    const emojis = ['❤️', '💛', '🌸', '✨', '🎂', '🎉'];
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'heart';
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        Object.assign(el.style, {
          left: (Math.random() * window.innerWidth) + 'px',
          bottom: '80px',
          fontSize: (Math.random() * 1.5 + 1) + 'rem',
          animationDuration: (Math.random() * 1500 + 1000) + 'ms',
        });

        document.body.appendChild(el);
        setTimeout(() => el.remove(), 2600);
      }, i * 80);
    }
  }

  function shakeScreen() {
    document.querySelector('.Container').style.animation = 'none';
    let start = null;
    function shake(ts) {
      if (!start) start = ts;
      const elapsed = ts - start;
      const intensity = Math.max(0, 8 - elapsed * 0.04);
      const dx = (Math.random() - 0.5) * intensity;
      const dy = (Math.random() - 0.5) * intensity;
      document.querySelector('.Container').style.transform = `translate(${dx}px, ${dy}px)`;
      if (elapsed < 400) requestAnimationFrame(shake);
      else document.querySelector('.Container').style.transform = '';
    }
    requestAnimationFrame(shake);
  }


  // ── 6. CLICK SPARKLE (anywhere on screen) ────────────────

  document.addEventListener('click', e => {
    if (e.target.closest('.cta-btn')) return; // handled by button
    spawnSparkle(e.clientX, e.clientY);
  });

  function spawnSparkle(x, y) {
    const count = 10;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      const angle = (i / count) * Math.PI * 2;
      const dist  = Math.random() * 60 + 20;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const size  = Math.random() * 8 + 4;

      Object.assign(el.style, {
        position: 'fixed',
        left: x + 'px',
        top:  y + 'px',
        width:  size + 'px',
        height: size + 'px',
        background: color,
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9997,
        transform: 'translate(-50%, -50%)',
        transition: `transform ${0.5 + Math.random() * 0.3}s ease-out, opacity 0.6s ease`,
        boxShadow: `0 0 8px ${color}`,
      });

      document.body.appendChild(el);
      requestAnimationFrame(() => {
        el.style.transform = `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px)) scale(0)`;
        el.style.opacity = '0';
      });

      setTimeout(() => el.remove(), 900);
    }
  }


  // ── 7. PARALLAX ON MOUSEMOVE ──────────────────────────────

  document.addEventListener('mousemove', e => {
    const cx = window.innerWidth  / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    const img = document.querySelector('.animation img');
    if (img) {
      img.style.transform = `translateY(calc(-18px * ${(Math.sin(tick * 0.02))})) rotate(${dx * 4}deg) translateX(${dx * 10}px)`;
    }

    const badges = document.querySelectorAll('.badge');
    badges.forEach((b, i) => {
      const factor = i === 0 ? 1 : -1;
      b.style.transform = `translateX(${dx * 12 * factor}px) translateY(${dy * 8}px)`;
    });
  });


  // ── 8. CAKE CLICK — extra candles! ───────────────────────

  const cakeImg = document.querySelector('.animation img');
  if (cakeImg) {
    cakeImg.addEventListener('click', e => {
      e.stopPropagation();
      floatHearts(8);
      spawnSparkle(e.clientX, e.clientY);
    });
    cakeImg.style.cursor = 'none';
  }

})();