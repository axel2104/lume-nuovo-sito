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
  var D = '#141414', Z = 'rgba(20,20,20,0)';
  window.lumeStoria = async function (o) {
    var W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d'), f = o.font || 'Unbounded', tono = o.tono || 'a';
    try { await document.fonts.load('900 60px "' + f + '"'); await document.fonts.load('700 30px Inter'); } catch (e) {}
    x.fillStyle = D; x.fillRect(0, 0, W, H);
    var ink = { a: '#a8a2f5', b: '#f59a96', c: '#c9f26b' }[tono];
    if (tono === 'a') {
      var st = [[0, D], [.05, D], [.1, '#5448e0'], [.13, '#79b9f6'], [.17, '#52751a'], [.21, D], [.27, '#5448e0'], [.3, '#79b9f6'], [.34, '#52751a'], [.39, D], [.45, '#5448e0'], [.48, '#79b9f6'], [.55, D], [.57, Z]];
      arco(x, W / 2, 0, W * .95, 520, st); arco(x, W / 2, H, W * .95, 520, st);
    } else if (tono === 'b') {
      var sb = [[0, D], [.12, D], [.16, '#8a2a1e'], [.19, '#e5533a'], [.22, '#1fb957'], [.26, '#3b82f6'], [.29, '#8fb5ff'], [.34, D], [.36, Z]];
      arco(x, W, 0, 1500, 1500, sb); arco(x, 0, H, 1500, 1500, sb);
    } else {
      arco(x, W / 2, H / 2, W * 1.1, H * .85, [[0, D], [.4, D], [.58, '#3a7a1e'], [.72, '#e5533a'], [.86, '#c40054'], [1, D]]);
      arco(x, W / 2, H / 2, W * .5, H * .36, [[0, D], [.9, D], [.94, '#6d5cff'], [.97, '#ff5a4a'], [1, Z]]);
    }
    x.textAlign = 'center'; x.fillStyle = ink;
    var y = H * .36;
    if (o.chip) { x.font = '700 30px Inter, sans-serif'; x.globalAlpha = .75; x.fillText(String(o.chip).toUpperCase().split('').join(String.fromCharCode(8202)), W / 2, y); x.globalAlpha = 1; y += 90; }
    var fs = o.numero != null ? 64 : 84; x.font = '900 ' + fs + 'px "' + f + '", Inter, sans-serif';
    righe(x, o.titolo || '', W - 200).forEach(function (l) { x.fillText(l, W / 2, y); y += fs * 1.2; });
    if (o.numero != null) { y += 40; x.font = '900 380px "' + f + '", Inter, sans-serif'; x.fillText(String(o.numero), W / 2, y + 300); y += 380; }
    if (o.testo) { y += 50; x.font = '700 44px Inter, sans-serif'; righe(x, o.testo, W - 240).forEach(function (l) { x.fillText(l, W / 2, y); y += 62; }); }
    x.globalAlpha = .8; x.font = '700 34px Inter, sans-serif'; x.fillText('lumefitness.it', W / 2, H - 120); x.globalAlpha = 1;
    var blob = await new Promise(function (r) { c.toBlob(r, 'image/png'); });
    var file = new File([blob], o.nome || 'lume.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text: o.condividi || '' }); return 'condiviso'; } catch (e) { if (e && e.name === 'AbortError') return 'annullato'; }
    }
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.appendChild(a); a.click(); a.remove();
    return 'scaricato';
  };
})();
