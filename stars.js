// Starfield canvas animation
(function () {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, stars = [], shooting = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function randBetween(a, b) { return a + Math.random() * (b - a); }

  function initStars(count) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: randBetween(0.2, 1.6),
        alpha: randBetween(0.3, 1),
        speed: randBetween(0.01, 0.04),
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: randBetween(0.005, 0.03),
        color: Math.random() < 0.15
          ? `hsl(${randBetween(200, 280)}, 80%, 80%)`
          : '#ffffff'
      });
    }
  }

  function spawnShooting() {
    if (Math.random() > 0.004) return;
    const sx = Math.random() * W;
    const sy = Math.random() * H * 0.4;
    shooting.push({
      x: sx, y: sy,
      vx: randBetween(4, 9),
      vy: randBetween(1.5, 4),
      len: randBetween(80, 160),
      alpha: 1,
      life: 0
    });
  }

  function drawStars() {
    ctx.clearRect(0, 0, W, H);

    // Draw stars
    for (const s of stars) {
      s.twinkle += s.twinkleSpeed;
      const a = s.alpha * (0.6 + 0.4 * Math.sin(s.twinkle));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color.replace(')', `, ${a})`).replace('hsl', 'hsla').replace('rgb', 'rgba');
      // simpler approach:
      ctx.globalAlpha = a;
      ctx.fillStyle = s.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Nebula patches
    const grad1 = ctx.createRadialGradient(W * 0.8, H * 0.2, 0, W * 0.8, H * 0.2, W * 0.25);
    grad1.addColorStop(0, 'rgba(107,47,255,0.04)');
    grad1.addColorStop(1, 'rgba(107,47,255,0)');
    ctx.fillStyle = grad1;
    ctx.fillRect(0, 0, W, H);

    const grad2 = ctx.createRadialGradient(W * 0.15, H * 0.7, 0, W * 0.15, H * 0.7, W * 0.2);
    grad2.addColorStop(0, 'rgba(0,120,255,0.04)');
    grad2.addColorStop(1, 'rgba(0,120,255,0)');
    ctx.fillStyle = grad2;
    ctx.fillRect(0, 0, W, H);

    // Shooting stars
    spawnShooting();
    for (let i = shooting.length - 1; i >= 0; i--) {
      const s = shooting[i];
      s.x += s.vx; s.y += s.vy; s.life += 1;
      s.alpha = Math.max(0, 1 - s.life / 40);
      const tail = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * (s.len / 5), s.y - s.vy * (s.len / 5));
      tail.addColorStop(0, `rgba(255,255,255,${s.alpha})`);
      tail.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x - s.vx * (s.len / 5), s.y - s.vy * (s.len / 5));
      ctx.strokeStyle = tail;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (s.alpha <= 0) shooting.splice(i, 1);
    }

    requestAnimationFrame(drawStars);
  }

  resize();
  initStars(280);
  drawStars();
  window.addEventListener('resize', () => { resize(); initStars(280); });
})();
