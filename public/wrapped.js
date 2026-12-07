(function () {
  var secs = [].slice.call(document.querySelectorAll('.sl')), bars = [].slice.call(document.querySelectorAll('.prog i'));
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count(el) {
    var to = parseInt(el.getAttribute('data-v'), 10) || 0; if (reduce) { el.textContent = to; return; }
    var t0 = performance.now(), dur = 1100;
    (function f(t) { var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(f); })(t0);
  }
  var cur = -1;
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) {
    var s = x.target, i = +s.getAttribute('data-i');
    if (x.isIntersecting) {
      s.classList.add('on'); cur = i;
      var n = s.querySelector('.num'); if (n && !n.getAttribute('done')) { n.setAttribute('done', 1); setTimeout(function () { count(n); }, 350); }
      bars.forEach(function (b, k) { b.classList.toggle('f', k <= i); });
      document.body.setAttribute('data-t', (s.className.match(/t-([abc])/) || [])[1] || 'a');
      if (s.classList.contains('fine')) boom();
      if (navigator.vibrate) navigator.vibrate(8);
    } else if (!s.classList.contains('fine')) { s.classList.remove('on'); var n2 = s.querySelector('.num'); if (n2) n2.removeAttribute('done'); }
  }); }, { threshold: 0.6 });
  secs.forEach(function (s) { io.observe(s); });
  var go = function (d) { var t = secs[Math.max(0, Math.min(secs.length - 1, cur + d))]; if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
  document.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); go(1); } if (e.key === 'ArrowUp') { e.preventDefault(); go(-1); } });
  var x0 = 0, y0 = 0;
  document.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
  document.addEventListener('pointerup', function (e) {
    if (Math.abs(e.clientX - x0) > 8 || Math.abs(e.clientY - y0) > 8 || e.target.closest('button,a')) return;
    go(e.clientY > innerHeight * 0.6 ? 1 : e.clientY < innerHeight * 0.25 ? -1 : 0);
  });
  var cv = document.getElementById('fx'), ctx = cv && cv.getContext('2d'), parts = [], run = false;
  function boom() {
    if (!ctx || reduce) return; cv.width = innerWidth; cv.height = innerHeight; parts = [];
    var col = ['#c40054', '#ff5a8a', '#ffffff', '#ffb3cc'];
    for (var k = 0; k < 140; k++) parts.push({ x: innerWidth / 2, y: innerHeight * 0.55, vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 18 - 4, r: Math.random() * 6 + 3, c: col[k % 4], a: 1, rot: Math.random() * 6 });
    if (!run) { run = true; requestAnimationFrame(tick); }
  }
  function tick() {
    ctx.clearRect(0, 0, cv.width, cv.height); parts = parts.filter(function (p) { return p.a > 0.02; });
    parts.forEach(function (p) { p.x += p.vx; p.y += p.vy; p.vy += 0.45; p.vx *= 0.99; p.a -= 0.008; p.rot += 0.2; ctx.globalAlpha = p.a; ctx.fillStyle = p.c; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore(); });
    if (parts.length) requestAnimationFrame(tick); else { run = false; ctx.clearRect(0, 0, cv.width, cv.height); }
  }
  var b = document.getElementById('cond');
  if (b) b.addEventListener('click', function () {
    boom(); var d = { title: 'Il mio 2026 a Lume', text: 'Ho fatto due conti sul mio anno a Lume Fitness Club', url: 'https://www.lumefitness.it/' };
    if (navigator.share) navigator.share(d).catch(function () {}); else if (navigator.clipboard) { navigator.clipboard.writeText(d.url); b.textContent = 'Link copiato'; }
  });
})();
