(function () {
  var secs = [].slice.call(document.querySelectorAll('.sl')), bars = [].slice.call(document.querySelectorAll('.prog i'));
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count(el) {
    var to = parseInt(el.getAttribute('data-v'), 10) || 0; if (reduce) { el.textContent = to; return; }
    var t0 = performance.now(), dur = 1100;
    (function f(t) { var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(f); })(t0);
  }
  var G = window.gsap && !reduce ? window.gsap : null;
  if (G) document.documentElement.classList.add('g');
  var NB = String.fromCharCode(160);
  if (G) [].slice.call(document.querySelectorAll('h1 .w')).forEach(function (w) {
    var t = w.textContent.split(NB).join(''); w.textContent = '';
    t.split('').forEach(function (ch) { var c = document.createElement('span'); c.className = 'c'; c.textContent = ch; w.appendChild(c); });
    w.appendChild(document.createTextNode(NB));
  });
  var tl = {};
  function enter(s, i) {
    if (tl[i]) tl[i].kill();
    var q = function (x) { return s.querySelectorAll(x); }, t = G.timeline();
    tl[i] = t;
    G.set(q('.r'), { clearProps: 'all' }); G.set(q('.r'), { opacity: 0 });
    t.fromTo(q('.chip'), { scale: 0, rotate: -20, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: .7, ease: 'back.out(3)' }, 0);
    t.fromTo(q('h1 .w'), { opacity: 1 }, { opacity: 1, duration: 0 }, 0);
    t.fromTo(q('h1 .c'), { y: 90, rotationX: -100, rotationZ: function () { return G.utils.random(-14, 14); }, opacity: 0, transformPerspective: 600, transformOrigin: '50% 100%' }, { y: 0, rotationX: 0, rotationZ: 0, opacity: 1, duration: .8, ease: 'back.out(1.8)', stagger: .028 }, .15);
    var n = s.querySelector('.num');
    if (n) {
      var to = parseInt(n.getAttribute('data-v'), 10) || 0, o = { v: 0 };
      t.set(n, { opacity: 1 }, .5).fromTo(n, { scale: .3, rotate: -8 }, { scale: 1, rotate: 0, duration: 1.1, ease: 'elastic.out(1,.5)' }, .5);
      t.to(o, { v: to, duration: 1.4, ease: 'power3.out', onUpdate: function () { n.textContent = Math.round(o.v); }, onComplete: function () {
        G.fromTo(n, { scale: 1.12 }, { scale: 1, duration: .5, ease: 'elastic.out(1,.4)' });
        if (window.confetti && !s.classList.contains('fine')) confetti({ particleCount: 40, spread: 70, startVelocity: 28, origin: { y: .55 }, colors: ['#c40054', '#ff5a8a', '#ffffff'], disableForReducedMotion: true });
        if (navigator.vibrate) navigator.vibrate(15);
      } }, .5);
    }
    t.fromTo(q('.week'), { opacity: 0 }, { opacity: 1, duration: .3 }, .6);
    t.fromTo(q('.week span'), { scale: 0, y: 30 }, { scale: 1, y: 0, duration: .6, ease: 'back.out(3)', stagger: .07 }, .6);
    t.to(q('.week span.on2'), { scale: 1.35, background: '#c40054', boxShadow: '0 0 30px #ff5a8a', duration: .6, ease: 'elastic.out(1,.4)' }, 1.5);
    t.fromTo(q('.bar'), { opacity: 0 }, { opacity: 1, duration: .3 }, .6);
    q('.bar b').forEach(function (b) { t.fromTo(b, { width: '0%' }, { width: getComputedStyle(b).getPropertyValue('--p') || '50%', duration: 1.6, ease: 'power3.inOut' }, .9); });
    t.fromTo(q('.liv'), { opacity: 0 }, { opacity: 1, duration: .3 }, .6);
    t.fromTo(q('.liv span'), { y: 40, opacity: 0 }, { y: 0, opacity: function (k, el) { return el.classList.contains('on2') ? 1 : .5; }, duration: .6, ease: 'back.out(2)', stagger: .12 }, .6);
    q('.liv span.on2 i').forEach(function (b) { t.fromTo(b, { height: 28 }, { height: getComputedStyle(b).getPropertyValue('--h'), background: '#c40054', boxShadow: '0 0 22px #ff5a8a99', duration: .9, ease: 'elastic.out(1,.5)' }, 1.3); });
    t.fromTo(q('.txt'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, 1);
    t.fromTo(q('#cond'), { opacity: 0, y: 40, scale: .8 }, { opacity: 1, y: 0, scale: 1, duration: .8, ease: 'back.out(2.5)' }, 1.4);
    t.fromTo(q('.lk, .hint'), { opacity: 0 }, { opacity: .7, duration: .6 }, 1.8);
    var mq = s.querySelector('.mq span');
    if (mq && !mq._t) mq._t = G.fromTo(mq, { x: 0 }, { x: '-50%', duration: 40, ease: 'none', repeat: -1 });
    if (s.classList.contains('fine')) G.to('#cond', { scale: 1.05, repeat: -1, yoyo: true, duration: .9, ease: 'sine.inOut', delay: 2.4 });
  }
  function leave(s, i) { if (tl[i]) { tl[i].kill(); delete tl[i]; } }
  if (G) {
    var px = G.quickTo('.o1', 'x', { duration: 1.2 }), py = G.quickTo('.o1', 'y', { duration: 1.2 }), qx = G.quickTo('.o2', 'x', { duration: 1.6 }), qy = G.quickTo('.o2', 'y', { duration: 1.6 });
    var mv = function (a, b) { px(a * 60); py(b * 60); qx(-a * 90); qy(-b * 90); };
    addEventListener('pointermove', function (e) { mv(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5); });
    addEventListener('deviceorientation', function (e) { if (e.gamma != null) mv((e.gamma || 0) / 45, ((e.beta || 45) - 45) / 45); });
    addEventListener('scroll', function () { G.to('.bg', { y: -scrollY * .08, duration: .6, overwrite: true }); }, { passive: true });
  }
  var cur = -1;
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) {
    var s = x.target, i = +s.getAttribute('data-i');
    if (x.isIntersecting) {
      s.classList.add('on'); cur = i;
      if (G) enter(s, i); var n = G ? null : s.querySelector('.num'); if (n && !n.getAttribute('done')) { n.setAttribute('done', 1); setTimeout(function () { count(n); }, 350); }
      bars.forEach(function (b, k) { b.classList.toggle('f', k <= i); });
      document.body.setAttribute('data-t', (s.className.match(/t-([abc])/) || [])[1] || 'a');
      if (s.classList.contains('fine')) boom();
      if (navigator.vibrate) navigator.vibrate(8);
    } else if (!s.classList.contains('fine')) { if (G) leave(s, i); s.classList.remove('on'); var n2 = s.querySelector('.num'); if (n2) n2.removeAttribute('done'); }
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
    if (window.confetti && !reduce) { var e = Date.now() + 1800; (function f() { confetti({ particleCount: 6, angle: 60, spread: 70, origin: { x: 0, y: .7 }, colors: ['#c40054', '#ff5a8a', '#fff'] }); confetti({ particleCount: 6, angle: 120, spread: 70, origin: { x: 1, y: .7 }, colors: ['#c40054', '#ff5a8a', '#fff'] }); if (Date.now() < e) requestAnimationFrame(f); })(); return; }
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
