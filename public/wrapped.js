(function () {
  var cards = [].slice.call(document.querySelectorAll('.card')), bars = [].slice.call(document.querySelectorAll('.prog i'));
  var reduce = false; // animazioni sempre attive: e' il cuore dell'esperienza (se il sistema ha 'riduci movimento' le avremmo spente per errore)
  var G = window.gsap && !reduce ? window.gsap : null;
  var NB = String.fromCharCode(160);
  if (!cards.length) return;
  if (G) [].slice.call(document.querySelectorAll('h1 .w')).forEach(function (w) {
    var t = w.textContent.split(NB).join(''); w.textContent = '';
    t.split('').forEach(function (ch) { var c = document.createElement('span'); c.className = 'c'; c.style.display = 'inline-block'; c.textContent = ch; w.appendChild(c); });
    w.appendChild(document.createTextNode(NB));
  });
  var cur = -1, tl = null, prog = null, paused = false, DUR = 6.5;
  function q(c, s) { return c.querySelectorAll(s); }
  function boom(big) {
    if (!window.confetti || reduce) return;
    var col = ['#c40054', '#ff5a8a', '#ffffff', '#c9f26b'];
    if (!big) { confetti({ particleCount: 36, spread: 70, startVelocity: 26, origin: { y: .6 }, colors: col }); return; }
    var e = Date.now() + 1800;
    (function f() { confetti({ particleCount: 6, angle: 60, spread: 70, origin: { x: 0, y: .75 }, colors: col }); confetti({ particleCount: 6, angle: 120, spread: 70, origin: { x: 1, y: .75 }, colors: col }); if (Date.now() < e) requestAnimationFrame(f); })();
  }
  function play(c) {
    var n = c.querySelector('.num'), to = n ? (parseInt(n.getAttribute('data-v'), 10) || 0) : 0;
    if (!G) { if (n) n.textContent = to; return; }
    if (tl) tl.kill();
    var t = G.timeline(); tl = t;
    var ch = q(c, 'h1 .c');
    G.set(q(c, '.chip, .txt, .week, .bar, .liv, #cond, .lk, .hint, .num'), { clearProps: 'all' });
    t.fromTo(c.querySelector('.art'), { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out', clearProps: 'opacity,scale' }, 0);
    t.from(q(c, '.chip'), { opacity: 0, y: -14, duration: .5, ease: 'power2.out' }, .1);
    t.from(ch, { y: 70, rotationX: -90, opacity: 0, transformPerspective: 600, transformOrigin: '50% 100%', duration: .7, ease: 'back.out(1.7)', stagger: .022, force3D: true }, .2);
    if (n) {
      var o = { v: 0 };
      t.from(n, { scale: .4, opacity: 0, duration: 1, ease: 'elastic.out(1,.55)' }, .55);
      t.to(o, { v: to, duration: 1.4, ease: 'power3.out', onUpdate: function () { n.textContent = Math.round(o.v); }, onComplete: function () { boom(false); if (navigator.vibrate) navigator.vibrate(15); } }, .55);
    }
    t.from(q(c, '.week span'), { scale: 0, y: 24, duration: .55, ease: 'back.out(3)', stagger: .07 }, .6);
    t.from(q(c, '.bar'), { opacity: 0, duration: .3 }, .6);
    q(c, '.bar b').forEach(function (b) { t.from(b, { width: '0%', duration: 1.5, ease: 'power3.inOut' }, .8); });
    t.from(q(c, '.liv span'), { y: 36, opacity: 0, duration: .55, ease: 'back.out(2)', stagger: .12 }, .6);
    q(c, '.liv i').forEach(function (b) { t.from(b, { height: 28, duration: .9, ease: 'elastic.out(1,.5)' }, 1.2); });
    t.from(q(c, '.txt'), { opacity: 0, y: 24, duration: .7, ease: 'power3.out' }, 1);
    t.from(q(c, '#cond'), { opacity: 0, y: 36, scale: .85, duration: .7, ease: 'back.out(2.5)' }, 1.3);
    t.from(q(c, '.lk, .hint'), { opacity: 0, duration: .5 }, 1.6);
  }
  function show(i, dir) {
    i = Math.max(0, Math.min(cards.length - 1, i));
    var prev = cards[cur], c = cards[i];
    if (i === cur) return;
    cur = i;
    bars.forEach(function (b, k) { b.classList.toggle('f', k < i); b.firstChild.style.transform = k < i ? '' : (k === i ? '' : 'scaleX(0)'); });
    if (prev) { prev.classList.remove('act'); }
    c.classList.add('act');
    nx.hidden = i >= cards.length - 1;
    play(c);
    startProg(i);
    setTimeout(function () { if (cur === i) prepara(i); }, 1200);
    if (c.classList.contains('fine')) boom(true);
    if (navigator.vibrate) navigator.vibrate(8);
  }
  function startProg(i) {
    if (prog) prog.kill();
    var b = bars[i] && bars[i].firstChild;
    if (!b) return;
    var last = cards[i].classList.contains('fine');
    if (!G) { b.style.transform = 'scaleX(1)'; return; }
    G.set(b, { scaleX: 0, clearProps: 'transform' }); G.set(b, { scaleX: 0 });
    if (last) { G.to(b, { scaleX: 1, duration: .4 }); return; }
    prog = G.to(b, { scaleX: 1, duration: DUR, ease: 'none', onComplete: function () { show(cur + 1, 1); } });
    if (paused) prog.pause();
  }
  var go = function (d) { show(cur + d, d); };
  // pulsante «Avanti»: non dipende dai gesti (su alcuni telefoni il tocco sullo schermo non basta)
  var nx = document.createElement('button'); nx.type = 'button'; nx.className = 'nx'; nx.textContent = 'Avanti'; nx.setAttribute('aria-label', 'Schermata successiva');
  nx.addEventListener('click', function () { go(1); });
  if (cards.length > 1) document.body.appendChild(nx);
  document.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); go(-1); } });
  var t0 = 0, x0 = 0, y0 = 0;
  document.addEventListener('pointerdown', function (e) { t0 = Date.now(); x0 = e.clientX; y0 = e.clientY; paused = true; if (prog) prog.pause(); });
  function rel() { paused = false; if (prog) prog.resume(); }
  document.addEventListener('pointercancel', rel);
  document.addEventListener('pointerup', function (e) {
    rel();
    if (e.target.closest('button,a')) return;
    var dx = e.clientX - x0, dy = e.clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { go(dx < 0 ? 1 : -1); return; }
    if (Date.now() - t0 > 300 || Math.abs(dx) > 10 || Math.abs(dy) > 10) return;
    go(e.clientX < innerWidth * 0.3 ? -1 : 1);
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { paused = true; if (prog) prog.pause(); } else rel(); });
  var b = document.getElementById('cond');
  if (b) b.addEventListener('click', function () {
    var primo = cards.filter(function (c) { return c.querySelector('.num'); })[0]; if (primo && window.lumeStoriaPrepara) { storia(primo, cards.indexOf(primo)); return; }
    boom(false); var d = { title: 'Il mio 2026 in Lume', text: 'Ho fatto due conti sul mio anno in Lume Fitness Club', url: 'https://www.lumefitness.it/' };
    if (navigator.share) navigator.share(d).catch(function () {}); else if (navigator.clipboard) { navigator.clipboard.writeText(d.url); b.textContent = 'Link copiato'; }
  });
  var sh = document.getElementById('sh');
  function datiCard(c) {
    var h = c.querySelector('h1'), n = c.querySelector('.num'), t = c.querySelector('.txt'), ch = c.querySelector('.chip');
    return { chip: ch && ch.textContent, titolo: h && h.textContent.split(NB).join(' ').replace(/\s+/g, ' ').trim(), numero: n ? n.getAttribute('data-v') : null, testo: t && t.textContent, tono: (c.className.match(/t-([abc])/) || [])[1] || 'a' };
  }
  var pre = {};
  function opz(c) { var o = datiCard(c); o.nome = 'il-mio-2026-in-lume.png'; o.condividi = 'Il mio 2026 in Lume Fitness Club. Scopri il tuo: https://www.lumefitness.it/'; return o; }
  function prepara(i) { if (!window.lumeStoriaPrepara || pre[i]) return; pre[i] = window.lumeStoriaPrepara(opz(cards[i])); }
  async function storia(c, i) {
    if (!window.lumeStoriaPrepara) return;
    prepara(i);
    var file = await pre[i];
    var r = await window.lumeStoriaInvia(file, opz(c).condividi);
    if (r === 'scaricato' && sh) { sh.textContent = 'Immagine salvata: caricala nelle storie'; setTimeout(function () { sh.textContent = 'Condividi ↗'; }, 3500); }
  }
  if (sh) sh.addEventListener('click', function () { storia(cards[cur], cur); });
  var rv = document.getElementById('riv'); if (rv) rv.addEventListener('click', function () { show(0, -1); });
  if (cards.length === 1) cards[0].classList.add('act'); else show(0, 1);
  // coriandoli e condivisione si scaricano a pagina gia' mostrata, non bloccano l'avvio
  function carica(src) { var s = document.createElement('script'); s.src = src; s.async = true; document.head.appendChild(s); }
  var idle = window.requestIdleCallback || function (f) { setTimeout(f, 800); };
  idle(function () { carica('/vendor/confetti.min.js'); carica('/condividi.js?v=5'); });
})();
