(function () {
  function righe(x, t, maxW) {
    var w = t.split(' '), out = [], r = '';
    w.forEach(function (p) { var s = r ? r + ' ' + p : p; if (x.measureText(s).width > maxW && r) { out.push(r); r = p; } else r = s; });
    if (r) out.push(r); return out;
  }
  function arco(x, cx, cy, rx, ry, stops) {
    x.save(); x.translate(cx, cy); x.scale(1, ry / rx);
    var g = x.createRadialGradient(0, 0, 0, 0, 0, rx);
    stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    x.fillStyle = g; x.fillRect(-rx * 2, -rx * 2, rx * 4, rx * 4); x.restore();
  }
  var D = '#0b0b0d', Z = 'rgba(11,11,13,0)';
  var BEAT = [[0, 62], [70, 62], [82, 42], [94, 70], [108, 6], [122, 94], [140, 28], [158, 72], [176, 20], [194, 80], [206, 46], [218, 62], [400, 62]];
  function logo() { return new Promise(function (r) { var i = new Image(); i.onload = function () { r(i); }; i.onerror = function () { r(null); }; i.src = '/logo-lume.png'; }); }
  // 1) prepara il file (lento: font, logo, canvas)  2) invia (immediato, dentro il gesto dell'utente)
  window.lumeStoriaPrepara = async function (o) {
    var W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d'), f = o.font || 'Unbounded', tono = o.tono || 'a';
    var lg = await logo();
    try { await document.fonts.load('900 60px "' + f + '"'); await document.fonts.load('700 30px Inter'); } catch (e) {}
    x.fillStyle = D; x.fillRect(0, 0, W, H);
    var ink = { a: '#ffffff', b: '#ffb3cc', c: '#ffffff' }[tono];
    if (tono === 'a') {
      var st = [[0, D], [.05, D], [.1, '#7a0a3e'], [.13, '#ff5a8a'], [.17, '#c40054'], [.21, D], [.27, '#7a0a3e'], [.3, '#ff5a8a'], [.34, '#c40054'], [.39, D], [.45, '#7a0a3e'], [.48, '#ff5a8a'], [.55, D], [.57, Z]];
      arco(x, W / 2, 0, W * .95, 520, st); arco(x, W / 2, H, W * .95, 520, st);
    } else if (tono === 'b') {
      var sb = [[0, D], [.12, D], [.16, '#5b1a3a'], [.19, '#c40054'], [.22, '#ff5a8a'], [.26, '#ffa0be'], [.29, '#ffd6e3'], [.34, D], [.36, Z]];
      arco(x, W, 0, 1500, 1500, sb); arco(x, 0, H, 1500, 1500, sb);
    } else {
      arco(x, W / 2, H / 2, W * 1.1, H * .85, [[0, '#c40054'], [.45, '#c40054'], [1, '#7a0a3e']]);
      arco(x, W / 2, H / 2, W * .5, H * .36, [[0, D], [.92, D], [.95, '#ffd6e3'], [.98, '#ff5a8a'], [1, Z]]);
    }
    // battito
    x.save(); x.globalAlpha = .22; x.strokeStyle = '#fff'; x.lineWidth = 7; x.lineJoin = 'round'; x.lineCap = 'round'; x.beginPath();
    BEAT.forEach(function (p, i) { var px = p[0] / 400 * W, py = H * .5 + (p[1] - 50) * 3.2; if (i) x.lineTo(px, py); else x.moveTo(px, py); }); x.stroke(); x.restore();
    // logo in alto
    if (lg) { x.drawImage(lg, 70, 96, 84, 84); }
    x.textAlign = 'left'; x.fillStyle = '#fff'; x.font = '900 44px "' + f + '", Inter, sans-serif'; x.fillText('LUME', 172, 154);
    x.textAlign = 'center'; x.fillStyle = ink;
    var y = H * .36;
    if (o.chip) { x.font = '700 30px Inter, sans-serif'; var t = String(o.chip).toUpperCase(), tw = x.measureText(t).width + 56; x.fillStyle = 'rgba(196,0,84,.75)'; x.beginPath(); x.roundRect ? x.roundRect(W / 2 - tw / 2, y - 44, tw, 66, 33) : x.rect(W / 2 - tw / 2, y - 44, tw, 66); x.fill(); x.fillStyle = '#fff'; x.fillText(t, W / 2, y); y += 100; x.fillStyle = ink; }
    var fs = o.numero != null ? 64 : 84; x.font = '900 ' + fs + 'px "' + f + '", Inter, sans-serif';
    righe(x, o.titolo || '', W - 200).forEach(function (l) { x.fillText(l, W / 2, y); y += fs * 1.2; });
    if (o.numero != null) { y += 40; x.font = '900 380px "' + f + '", Inter, sans-serif'; x.fillText(String(o.numero), W / 2, y + 300); y += 380; }
    if (o.testo) { y += 50; x.font = '700 44px Inter, sans-serif'; righe(x, o.testo, W - 240).forEach(function (l) { x.fillText(l, W / 2, y); y += 62; }); }
    x.globalAlpha = .85; x.fillStyle = '#fff'; x.font = '700 34px Inter, sans-serif'; x.fillText('lumefitness.it', W / 2, H - 110); x.globalAlpha = 1;
    var blob = await new Promise(function (r) { c.toBlob(r, 'image/png'); });
    return new File([blob], o.nome || 'lume.png', { type: 'image/png' });
  };
  window.lumeStoriaInvia = function (file, testo) {
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      return navigator.share({ files: [file], text: testo || '' }).then(function () { return 'condiviso'; }, function (e) { return e && e.name === 'AbortError' ? 'annullato' : scarica(file); });
    }
    return Promise.resolve(scarica(file));
  };
  function scarica(file) { var a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); return 'scaricato'; }
  window.lumeStoria = async function (o) { var f = await window.lumeStoriaPrepara(o); return window.lumeStoriaInvia(f, o.condividi); };
})();
