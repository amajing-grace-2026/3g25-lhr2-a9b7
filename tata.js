/* Palet warna dan 11 susunan kartu. Satu acara x 11 susunan x 3 ragam = 33 template.
   TATA.buat(acara, i) -> tema yang bisa dipakai mesin kartu (kartu.js). */
(function () {
  'use strict';
  var W = 1080, TAU = Math.PI * 2, MO = window.MOTIF, nada = MO.nada;
  function pl(n, s, g, a, b, e, p, d, t, j) { return { n: n, s: s.split(' '), g: g.split(' '), a: a, b: b, e: e, p: p, d: d, t: t, j: j }; }
  var PALET = {
    zamrud: pl('Zamrud', '#06352c #0c5645 #2a8467', '#17694f #0e4a39 #07302a', '#2fae88', '#f08a4b', '#f3c55f', '#fff4d9', '#04211c', '#fffaeb', '#ffe08c'),
    nila: pl('Nila', '#0c1338 #232f70 #5f62a8', '#2f3a7c #1d2657 #101739', '#ff8a5c', '#6cc3e8', '#ffd166', '#fff3dc', '#0a0f2b', '#fdf7ea', '#ffe08f'),
    senja: pl('Senja', '#3b1f55 #9a3f69 #f3a468', '#80395f #57264f #331638', '#ff6f52', '#3bb0a5', '#ffce6b', '#fff1dc', '#28102e', '#fff8ee', '#ffe6a6'),
    merah: pl('Merah Emas', '#5f0a14 #8d121e #c4302c', '#7c0e1a #580812 #38040b', '#ef4a3c', '#2f9a77', '#f9cb62', '#fff2d8', '#30030a', '#fff6e6', '#ffdf85'),
    ungu: pl('Ungu Malam', '#25123f #4b2a7c #8a5cb8', '#553285 #371f5e #21113c', '#f2709c', '#63c5d6', '#ffd073', '#fbf0ff', '#190c2e', '#fbf5ff', '#ffdf9a'),
    samudra: pl('Samudra', '#05303f #0c5569 #3f9fae', '#14697a #0b4959 #052e3a', '#ff7d5c', '#8ed8c4', '#ffd06a', '#f3fbf7', '#03212b', '#f3fcfb', '#ffe39b'),
    sogan: pl('Sogan', '#2a160d #523018 #94602f', '#6b4021 #472812 #291509', '#c9682f', '#7d9a5a', '#eebb5c', '#fbecd0', '#1d0e07', '#fcf0da', '#f8d181'),
    arang: pl('Arang', '#14171c #2b3139 #5a636d', '#3a424b #252b32 #14181d', '#c23b35', '#8fa3b3', '#e0b45a', '#f3efe6', '#0c0e12', '#f5f2ea', '#f0cf88'),
    rimba: pl('Rimba', '#0f2a1a #29552f #76985a', '#3c6a3c #274b2c #14301c', '#e9724a', '#d9c46a', '#f4c95f', '#fbf6df', '#0a1d12', '#fbf8e8', '#ffe391'),
    fajar: pl('Fajar', '#1b2a52 #4f528a #f2b59a', '#5a5686 #3b3c66 #20234a', '#f47a62', '#7cc0d8', '#ffd685', '#fff4e6', '#121a38', '#fffaf2', '#ffe9b5'),
    krem: pl('Krem', '#fdf7e8 #f9ecd3 #f0d6ab', '#dcb67c #b98748 #7d5228', '#b8382f', '#2e6f5c', '#cf9532', '#fffdf6', '#3a2717', '#46301d', '#9c2a26'),
    mint: pl('Mint', '#f1fbf5 #d6f0e2 #a8dac4', '#7cc0a2 #3f9173 #1d5f49', '#d9534a', '#23805f', '#dca236', '#fffef6', '#123a2c', '#174637', '#0e6a4e'),
    persik: pl('Persik', '#fff4eb #ffe0cd #ffc0a3', '#f39a7b #d56853 #96392f', '#d5433c', '#2f8a84', '#dd9d30', '#fffaf3', '#4a1c18', '#5a2520', '#b23330'),
    langit: pl('Langit Cerah', '#ecf7ff #cbe7fb #94caef', '#8ccb8a #4ea065 #236a43', '#e5483e', '#f29a2e', '#eaa926', '#ffffff', '#12304d', '#17395a', '#0d4f8c'),
    lavender: pl('Lavender', '#f8f3ff #e6d9f9 #c7b0ea', '#a98fd6 #7a5fb3 #4a357c', '#d94f84', '#3f8fa8', '#dba43c', '#fffdff', '#2c1d4f', '#3b2a63', '#6a3fa8'),
    merona: pl('Merona', '#fff2f5 #ffd8e0 #fba9bb', '#ee839b #cc4f6d #8c2844', '#d6304f', '#3c8f86', '#dd9f3b', '#fffaf8', '#4b1526', '#5c1d30', '#b81f42'),
    kunyit: pl('Kunyit', '#fffae3 #ffedab #ffd45e', '#f0ac35 #c77a1e #7f4710', '#d8402f', '#1f7f78', '#d98e14', '#fffdf3', '#432409', '#4b2c0d', '#a8321f'),
    merdeka: pl('Putih Merah', '#fffaf7 #fde8e2 #f7c9bf', '#e2665a #c22a2c #861519', '#d3222a', '#2a5f8f', '#d99a2b', '#ffffff', '#3a0e10', '#4a1c1c', '#b3151d'),
    pasir: pl('Pasir', '#fbf8f0 #ece3d2 #d3c2a4', '#b7a27c #8b7550 #54432b', '#8f4a35', '#4f7561', '#b98a36', '#fffdf7', '#2f2618', '#3b3020', '#6f3d22'),
    kabut: pl('Kabut', '#f4f7f8 #dde7ea #b5c8cf', '#8ea7b0 #5d7a85 #324c57', '#a83e3a', '#3f7d8c', '#c2964a', '#ffffff', '#1d2f37', '#243a43', '#23566a'),
    lumut: pl('Lumut', '#f6f8ea #e1eac8 #bccd93', '#94ac64 #647f3c #3a5221', '#c95a34', '#3e7c6a', '#d3a02f', '#fffef4', '#26351a', '#2c3f1e', '#4c6b1f')
  };
  function terang(h) { var n = parseInt(h.slice(1), 16); return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) / 255; }
  Object.keys(PALET).forEach(function (k) { PALET[k].gelap = terang(PALET[k].s[0]) < .5; });
  // lebar huruf berbeda-beda, jadi ukuran judul disesuaikan
  var BESAR = { 'El Messiri': .92, 'Alfa Slab One': .72, 'Fredoka': .9, 'Abril Fatface': .88, 'Cinzel': .74, 'Kaushan Script': .94, 'Gochi Hand': 1.06, 'Playball': 1.04, 'Great Vibes': 1.16, 'Limelight': .74, 'Yeseva One': .86, 'Pacifico': .84, 'Berkshire Swash': .96, 'Lobster': .98 };

  // ---------- alat ----------
  function acak(b) { return function () { b |= 0; b = b + 0x6D2B79F5 | 0; var t = Math.imul(b ^ b >>> 15, 1 | b); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function kanvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function gl(p, k, f) { return .5 + .5 * Math.sin(TAU * (p * k + f)); }
  function lin(c, y0, y1, w) { var g = c.createLinearGradient(0, y0, 0, y1); w.forEach(function (a, i) { g.addColorStop(i / (w.length - 1), a); }); return g; }
  function rgba(h, a) { var n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function pijar(c, x, y, r, h, a) { var g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(h, a)); g.addColorStop(.35, rgba(h, a * .4)); g.addColorStop(1, rgba(h, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  function bulat(c, x, y, r, w) { c.fillStyle = w; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function kilau(c, x, y, r, a, w) { c.globalAlpha = a; c.fillStyle = w; c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.fill(); c.globalAlpha = 1; }
  function bukit(c, y, amp, f, fase, warna, H) { c.fillStyle = warna; c.beginPath(); c.moveTo(0, H); for (var x = 0; x <= W; x += 15) c.lineTo(x, y + Math.sin(x / W * TAU * f + fase) * amp + Math.sin(x / W * TAU * f * 2.3 + fase * 2) * amp * .3); c.lineTo(W, H); c.fill(); }
  function kotakBulat(c, x, y, l, t, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + l, y, x + l, y + t, r); c.arcTo(x + l, y + t, x, y + t, r); c.arcTo(x, y + t, x, y, r); c.arcTo(x, y, x + l, y, r); c.closePath(); }
  function sinar(c, x, y, r, n, w, putar) { c.fillStyle = w; c.beginPath(); for (var i = 0; i < n; i++) { var a = (i + putar) / n * TAU, b = a + TAU / n / 2; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); c.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r); } c.fill(); }
  function Gudang(w) { // gambar motif yang disiapkan sekali, dipakai untuk semua yang bergerak
    var a = {}; return function (c, nama, x, y, s, rot, sx) { var k = nama + Math.round(s), g = a[k], R = s * 1.22; if (!g) { g = a[k] = kanvas(Math.ceil(R * 2), Math.ceil(R * 2)); MO.gambar(g.getContext('2d'), nama, R, R, s, w); } c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (sx) c.scale(sx, 1); c.drawImage(g, -R, -R); c.restore(); };
  }

  // ---------- butiran yang bergerak: semuanya kembali ke tempat semula di p = 1 ----------
  function Butir(jenis, P, w, taruh, benih, E) {
    var r = acak(benih), a = [], n = { bintang: 60, konfeti: 13, salju: 26, cahaya: 11, kelopak: 6, hati: 5, daun: 6, balon: 2, lampion: 3 }[jenis] || 8, i, petak = { balon: 2, lampion: 2, konfeti: 3, salju: 4, cahaya: 3 }[jenis] || 3;
    for (i = 0; i < n; i++) a.push({ x: r(), y: r(), u: r(), f: r(), k: r() < .5 ? 1 : -1 });
    var naik = /cahaya|hati|balon|lampion/.test(jenis), motif = { kelopak: E.kelopak || 'bunga5', hati: 'hati', daun: 'bodhi', balon: 'balon', lampion: 'lampion' }[jenis], uk = { kelopak: 15, hati: 15, daun: 15, balon: 40, lampion: 34 }[jenis], WK = [P.a, P.b, P.e, P.p];
    function pudar(x, y, H) { var z = f.zona; if (!z) return 1; var a = (z.atas || .065) * H - 30, b = z.porsi[H + 104] * H; if (y < a || y > b) return 1; var d = Math.abs(x - W / 2) / 440; return d >= 1 ? 1 : .12 + .88 * d * d * d; }
    function f(c, H, p, atas, bawah) {
      if (jenis === 'bintang') { a.forEach(function (s) { c.globalAlpha = (.2 + .7 * gl(p, 1 + (s.u * 2 | 0), s.f)) * pudar(s.x * W, s.y * bawah, H); bulat(c, s.x * W, s.y * bawah, 1 + s.u * 2.4, P.gelap ? '#fff' : P.e); }); a.slice(0, 7).forEach(function (s) { kilau(c, s.y * W, s.x * bawah * .9, 10 + s.u * 14, (.15 + .6 * gl(p, 1, s.f)) * pudar(s.y * W, s.x * bawah * .9, H), P.e); }); c.globalAlpha = 1; return; }
      var T = H / petak; for (var j = -1; j <= petak; j++) for (var i = 0; i < a.length; i++) {
        var s = a[i], y = naik ? (1 - (s.y + p) % 1 + j) * T : ((s.y + p) % 1 + j) * T; if (y < atas - 60 || y > bawah + 60) continue;
        var g = i * 7 + j * 31, x = ((s.x + (((j + 1) * .37) % 1)) % 1) * W + Math.sin(TAU * (p + s.f)) * (14 + s.u * 26);
        if (jenis === 'salju') { c.globalAlpha = .7 * pudar(x, y, H); bulat(c, x, y, 2 + s.u * 5, P.gelap ? '#fff' : nada(P.s[2], -.12)); }
        else if (jenis === 'konfeti') { c.save(); c.globalAlpha = .85 * pudar(x, y, H); c.translate(x, y); c.rotate(TAU * (p * s.k + s.f)); c.scale(1, .35 + .65 * Math.abs(Math.cos(TAU * (p + s.u)))); c.fillStyle = WK[g & 3]; if (g % 3) c.fillRect(-8, -5, 16, 10); else { c.beginPath(); c.arc(0, 0, 7, 0, TAU); c.fill(); } c.restore(); }
        else if (jenis === 'cahaya') { var z = 5 + s.u * 9, al = (.25 + .5 * gl(p, 1 + i % 2, s.f)) * pudar(x, y, H); pijar(c, x, y, z * 3.4, P.e, al * .8); c.globalAlpha = al; bulat(c, x, y, z * .32, P.gelap ? '#fff6d8' : P.e); }
        else { c.globalAlpha = .82 * pudar(x, y, H); taruh(c, motif, x, y, uk * (.7 + s.u * .6 | 0 || 1), /balon|lampion/.test(jenis) ? Math.sin(TAU * (p + s.f)) * .08 : TAU * (p * s.k + s.f)); }
      } c.globalAlpha = 1;
    }
    return f;
  }

  // ---------- pemandangan: A = {l: langit, t: tanah, b: [[motif, x 0..1, dasar 0..1, tinggi 0..1], ...]} ----------
  function pemandangan(c, A, P, w, v, y0, L, H) {
    var balik = v === 1, X = function (x) { return (balik ? 1 - x : x) * W; }, r = acak(7 + v * 13), i, k = L < 520 ? 1.16 : 1;
    var mx = X([.74, .72, .5][v]), my = y0 + L * .2, R = L * .27;
    if (A.l !== 'awan') { pijar(c, mx, my, R * 2.6, A.l === 'bulan' && P.gelap ? P.p : P.e, .42); bulat(c, mx, my, R, P.gelap ? nada(P.e, A.l === 'bulan' ? .55 : .12) : nada(P.e, .3)); if (A.l === 'bulan') { c.fillStyle = 'rgba(120,90,60,.1)'; [[-.3, -.2, .2], [.25, .1, .26], [-.1, .4, .14], [.3, -.42, .1]].forEach(function (b) { c.beginPath(); c.arc(mx + b[0] * R, my + b[1] * R, b[2] * R, 0, TAU); c.fill(); }); } }
    else [[.16, .1, .13], [.82, .02, .16], [.52, .22, .1]].forEach(function (a) { c.globalAlpha = P.gelap ? .35 : .95; MO.gambar(c, 'awan', X(a[0]), y0 + L * a[1], L * a[2] * k, MO.warna({ a: P.a, b: P.b, e: P.e, p: P.gelap ? P.p : '#ffffff', d: P.d })); c.globalAlpha = 1; });
    var urut = A.b.slice().sort(function (a, b) { return a[2] - b[2]; });
    function benda(dari, ke) { urut.forEach(function (b) { if (b[2] >= dari && b[2] < ke) { var s = b[3] * L * k / 2; MO.gambar(c, b[0], X(b[1]), y0 + b[2] * L - s * .97, s, w); } }); }
    function semak(y, warna, n) { for (i = 0; i < n; i++) bulat(c, r() * W, y0 + L * y + r() * L * .02, L * (.02 + r() * .035), warna); }
    bukit(c, y0 + L * .36, L * .06, 1.2, .8 + v, P.g[0], H); semak(.38, nada(P.g[0], -.08), 16);
    if (A.t === 'air') {
      benda(0, .56); c.fillStyle = lin(c, y0 + L * .54, H, [nada(P.s[2], -.06), P.g[1], P.g[2]]); c.fillRect(0, y0 + L * .54, W, H);
      for (i = 0; i < 60; i++) { c.globalAlpha = .1 + r() * .3; c.fillStyle = r() < .6 ? P.e : P.p; var lb = 20 + r() * 90; c.fillRect(r() * W, y0 + L * (.57 + r() * .4), lb, 3); } c.globalAlpha = 1; benda(.56, 2);
    } else {
      benda(0, .5); bukit(c, y0 + L * .52, L * .035, .9, 3 + v, P.g[1], H);
      if (A.t === 'sawah') for (i = 0; i < 7; i++) { bukit(c, y0 + L * (.56 + i * .062), L * .022, .8 + i * .05, 2 + v + i * .5, i % 2 ? nada(P.g[1], .1 - i * .01) : nada(P.g[0], .06 - i * .05), H); }
      if (A.t === 'lantai') { c.fillStyle = lin(c, y0 + L * .56, H, [P.g[1], P.g[2]]); c.fillRect(0, y0 + L * .56, W, H); c.strokeStyle = rgba(P.e, .22); c.lineWidth = 3; for (i = -12; i < 24; i++) { c.beginPath(); c.moveTo(W / 2 + (i - 6) * 60, y0 + L * .56); c.lineTo(W / 2 + (i - 6) * 190, H); c.stroke(); } c.fillStyle = P.e; c.fillRect(0, y0 + L * .56 - 5, W, 7); }
      benda(.5, .8); if (A.t !== 'lantai') { bukit(c, y0 + L * .82, L * .025, 1.1, 5 + v, P.g[2], H); semak(.83, nada(P.g[2], .07), 14); } benda(.8, 2);
    }
    c.fillStyle = lin(c, y0 + L * .9, y0 + L, [rgba(P.pita, 0), P.pita]); c.fillRect(0, y0 + L * .9, W, H);
  }
  function lunak(c, H, P, bawah) { c.fillStyle = lin(c, 0, H, bawah ? [P.s[0], P.s[1], P.gelap ? nada(P.s[2], -.24) : P.s[2]] : [P.s[0], P.gelap ? P.s[1] : nada(P.s[1], .25)]); c.fillRect(0, 0, W, H); }
  function deret(c, E, P, w, y, s, n, alfa) { c.globalAlpha = alfa || 1; for (var i = 0; i < n; i++) MO.gambar(c, E.hias[i % E.hias.length], (i + .5) / n * W, y, s, w); c.globalAlpha = 1; }
  function helai(c, x, y, s, rot, a, b) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s / 100, s / 100); c.fillStyle = a; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-34, -30, -28, -78, 0, -100); c.bezierCurveTo(28, -78, 34, -30, 0, 0); c.fill(); c.fillStyle = b; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(30, -30, 28, -78, 0, -100); c.fill(); c.restore(); }
  function dekor(H) { return H > 1500 ? 1.22 : H > 1100 ? 1 : .86; }

  // ---------- 11 susunan ----------
  // Tiap fungsi mengembalikan bagian tema: porsi (batas bawah tulisan), atas (batas atas), diam, gerak, depan
  function dasarPemandangan(n) { return function (E, P, w, v, taruh, butir) {
    return { porsi: { 1920: .54, 1350: .55, 1080: .57 }, jarak: .11,
      diam: function (c, H, y0) { lunak(c, H, P, true); pemandangan(c, E.adegan[n], P, w, v, y0, H - y0, H); },
      gerak: function (c, H, y0, p) { var L = H - y0; pijar(c, ([.74, .28, .5][v]) * W, y0 + L * .2, L * .5, P.e, .1 + .14 * gl(p, 1, 0)); butir(c, H, p, 0, E.partikel === 'bintang' ? y0 * .98 : H); } };
  }; }
  var SUSUN = [
    ['Panorama', dasarPemandangan(0)],
    ['Medali', function (E, P, w, v, taruh, butir) {
      function letak(H) { return [H * .205, H * .118]; }
      var hero = E.utama[v % E.utama.length], cakram = P.gelap ? P.g[0] : nada(P.s[1], .35);
      return { porsi: { 1920: .9, 1350: .92, 1080: .93 }, atas: .4, jarak: .1, geser: 0, foto: function (H) { var q = letak(H); return { x: W / 2, y: q[0], D: q[1] * 2.42 }; },
        diam: function (c, H) { lunak(c, H, P); var q = letak(H); pijar(c, W / 2, q[0], q[1] * 3.4, P.e, .34); bukit(c, H * .955, H * .012, 1.3, v, P.g[1], H); bukit(c, H * .975, H * .008, 1.7, 2 + v, P.pita, H); },
        gerak: function (c, H, y0, p) {
          var q = letak(H), R = q[1], i; c.globalAlpha = P.gelap ? .13 : .22; sinar(c, W / 2, q[0], R * 3.1, 20, P.e, p); c.globalAlpha = 1;
          bulat(c, W / 2, q[0], R * 1.32, P.e); bulat(c, W / 2, q[0], R * 1.26, cakram); c.strokeStyle = P.e; c.lineWidth = 3; c.beginPath(); c.arc(W / 2, q[0], R * 1.17, 0, TAU); c.stroke();
          for (i = 0; i < 24; i++) { var a = i / 24 * TAU + p * TAU / 24 * 2; bulat(c, W / 2 + Math.cos(a) * R * 1.44, q[0] + Math.sin(a) * R * 1.44, i % 2 ? 4 : 7, i % 2 ? P.gelap ? P.p : P.a : P.e); }
          if (!this.berfoto) taruh(c, hero, W / 2, q[0] + Math.sin(TAU * p) * R * .025, R * .86, Math.sin(TAU * p) * .025); butir(c, H, p, 0, H * .97);
        } };
    }],
    ['Gantungan', function (E, P, w, v, taruh, butir) {
      var X = [.1, .26, .42, .58, .74, .9], Y = [[.2, .115, .165, .1, .18, .13], [.1, .18, .12, .2, .11, .17], [.21, .14, .09, .095, .15, .2]][v];
      return { porsi: { 1920: .87, 1350: .87, 1080: .88 }, atas: .315, jarak: .1, geser: 0,
        diam: function (c, H) { lunak(c, H, P); pijar(c, W / 2, 0, H * .5, P.e, P.gelap ? .22 : .3); c.fillStyle = P.g[1]; c.fillRect(0, 0, W, 16); c.fillStyle = P.e; c.fillRect(0, 16, W, 4); bukit(c, H * .95, H * .014, 1.1, v * 2, P.g[1], H); deret(c, E, P, w, H * .945, 30 * dekor(H), 9); bukit(c, H * .982, H * .004, 1.4, v, P.pita, H); },
        gerak: function (c, H, y0, p) {
          butir(c, H, p, 20, H * .94); var k = dekor(H); X.forEach(function (x, i) {
            var l = Y[i] * H, s = (i % 2 ? 66 : 84) * k, a = Math.sin(TAU * (p + i * .17)) * .055, n = E.gantung[(i + v) % E.gantung.length]; c.save(); c.translate(x * W, 18); c.rotate(a); c.strokeStyle = P.e; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, l - s * .9); c.stroke(); if (l > H * .13) bulat(c, 0, l * .36, 6, P.a); taruh(c, n, 0, l, s); c.restore();
          });
        } };
    }],
    ['Bingkai', function (E, P, w, v, taruh, butir) {
      var kertas = P.gelap ? P.s[0] : nada(P.s[0], .3), hero = E.utama[(v + 1) % E.utama.length], sudut = E.hias[v % E.hias.length];
      return { porsi: { 1920: .76, 1350: .75, 1080: .74 }, atas: .12, jarak: 0, maks: 760, geser: 0, pita: kertas, kaki: P.t,
        diam: function (c, H) {
          var k = dekor(H), i; c.fillStyle = kertas; c.fillRect(0, 0, W, H); var r = acak(3 + v); c.fillStyle = rgba(P.e, .07); for (i = 0; i < 700; i++) c.fillRect(r() * W, r() * H, 2 + r() * 5, 1.5);
          c.strokeStyle = P.e; c.lineWidth = 5; if (v === 1) { kotakBulat(c, 40, 40, W - 80, H - 60, 70); c.stroke(); c.lineWidth = 2; kotakBulat(c, 56, 56, W - 112, H - 92, 58); c.stroke(); } else { c.strokeRect(40, 40, W - 80, H - 60); c.lineWidth = 2; c.strokeRect(56, 56, W - 112, H - 92); }
          if (v === 2) for (i = 0; i < 2; i++) { var n = Math.floor((H - 260) / 46); for (var j = 0; j < n; j++) { c.save(); c.translate(i ? W - 48 : 48, 150 + (j + .5) * (H - 270) / n); c.rotate(Math.PI / 4); c.fillStyle = j % 2 ? P.a : P.e; c.fillRect(-7, -7, 14, 14); c.restore(); } }
          [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (q) { var x = q[0] ? W - 74 : 74, y = q[1] ? H - 54 : 74, sx = q[0] ? -1 : 1, sy = q[1] ? -1 : 1, d; for (d = 0; d < 5; d++) helai(c, x + sx * 14, y + sy * 14, (120 - d % 2 * 26) * k, Math.atan2(sx, -sy) + (d - 2) * .5, P.gelap ? P.b : nada(P.b, .12), P.gelap ? nada(P.b, -.24) : nada(P.b, -.2)); bulat(c, x, y, 50 * k, kertas); MO.gambar(c, sudut, x, y, 46 * k, w); });
        },
        gerak: function (c, H, y0, p) { var k = dekor(H), y = H * .855, s = H * .083; taruh(c, hero, W / 2, y, s, Math.sin(TAU * p) * .04); [-1, 1].forEach(function (d) { c.fillStyle = P.e; c.fillRect(W / 2 + d * (s * 1.3 + 70 * k) - 70 * k, y - 1.5, 140 * k, 3); kilau(c, W / 2 + d * (s * 1.3 + 10), y, 13 + 5 * gl(p, 1, .2), 1, P.e); }); for (var i = 0; i < 12; i++) { var a = gl(p, 1 + i % 2, i * .23); kilau(c, 100 + (i * 397 % 880), H * .1 + (i * 613 % 1000) / 1000 * H * .64, 7 + (i * 5 % 9) + a * 5, a * .5, P.e); } } };
    }],
    ['Lapis Kertas', function (E, P, w, v, taruh, butir) {
      var A = E.utama[(v + 2) % E.utama.length], B = E.utama[(v + 3) % E.utama.length];
      return { porsi: { 1920: .51, 1350: .51, 1080: .53 }, jarak: .1, foto: function (H, y0) { return { x: W / 2, y: y0 + (H - y0) * .5, D: (H - y0) * .7 }; },
        diam: function (c, H, y0) {
          var L = H - y0, W4 = P.gelap ? [nada(P.s[2], -.1), P.g[0], P.g[1], P.pita] : [nada(P.s[2], .12), P.s[2], P.g[0], P.g[1], P.pita].slice(1), k = L < 520 ? 1.1 : 1; lunak(c, H, P, false);
          c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 26; c.shadowOffsetY = -6; bulat(c, W / 2, y0 + L * .5, L * .56, P.gelap ? P.s[1] : nada(P.s[1], .1)); bulat(c, W / 2, y0 + L * .54, L * .46, P.gelap ? nada(P.s[2], -.15) : nada(P.e, .55));
          bukit(c, y0 + L * .46, L * .06, 1.1, v * 2.1, W4[0], H); c.shadowColor = 'transparent';
          var s = L * .33 * k; MO.gambar(c, B, W * .2, y0 + L * .62 - s * .3, s * .6, w); MO.gambar(c, B, W * .8, y0 + L * .62 - s * .3, s * .6, w); c.shadowColor = 'rgba(0,0,0,.35)'; bukit(c, y0 + L * .66, L * .045, 1.3, 2 + v, W4[1], H);
          c.shadowBlur = 18; c.shadowOffsetY = 4; if (!this.berfoto) MO.gambar(c, A, W / 2, y0 + L * .5, s, w); c.shadowBlur = 26; c.shadowOffsetY = -6; bukit(c, y0 + L * .82, L * .03, 1, 4 + v, W4[2], H); c.shadowColor = 'transparent';
          for (var i = 0; i < 5; i++) MO.gambar(c, E.hias[i % E.hias.length], W * (.1 + i * .2), y0 + L * (.88 + (i % 2) * .03), L * .06, w); bukit(c, y0 + L * .95, L * .012, 1.2, v, W4[3], H); c.restore();
        },
        gerak: function (c, H, y0, p) { butir(c, H, p, 0, H); for (var i = 0; i < 9; i++) kilau(c, W * (.14 + (i * 37 % 73) / 100), y0 + (H - y0) * (.02 + (i * 29 % 40) / 100), 12, gl(p, 1 + i % 2, i * .31) * .8, P.e); } };
    }],
    ['Gapura', function (E, P, w, v, taruh, butir) {
      function lengkung(H, m) { // lubang gapura, m = jarak ke tepi
        var x0 = 92 + m, x1 = W - 92 - m, y0 = H * .05 + m * 1.1, yb = H * .93, t = Math.min(H * .2, 330) - m * .3, d;
        if (E.bentuk === 'kubah') d = 'M' + x0 + ' ' + yb + 'V' + (y0 + t) + 'C' + x0 + ' ' + (y0 + t * .35) + ' ' + (W / 2 - 110) + ' ' + (y0 + t * .42) + ' ' + W / 2 + ' ' + y0 + 'C' + (W / 2 + 110) + ' ' + (y0 + t * .42) + ' ' + x1 + ' ' + (y0 + t * .35) + ' ' + x1 + ' ' + (y0 + t) + 'V' + yb + 'Z';
        else if (E.bentuk === 'jenjang') { d = 'M' + x0 + ' ' + yb + 'V' + (y0 + t); var n = 4, i; for (i = 1; i <= n; i++) d += 'H' + (x0 + (W / 2 - x0 - 90) * i / n) + 'V' + (y0 + t * (1 - i / n)); for (i = n; i >= 1; i--) d += 'H' + (x1 - (x1 - W / 2 - 90) * i / n) + 'V' + (y0 + t * (1 - (i - 1) / n)); d += 'H' + x1 + 'V' + yb + 'Z'; }
        else { var r = (x1 - x0) / 2; d = 'M' + x0 + ' ' + yb + 'V' + (y0 + t) + 'A' + r + ' ' + t + ' 0 0 1 ' + x1 + ' ' + (y0 + t) + 'V' + yb + 'Z'; }
        return new Path2D(d);
      }
      var H1 = E.utama[v % E.utama.length], H2 = E.utama[(v + 1) % E.utama.length];
      return { porsi: { 1920: .79, 1350: .77, 1080: .76 }, atas: E.bentuk === 'jenjang' ? .2 : .155, jarak: 0, maks: 700, geser: 0,
        diam: function (c, H) {
          var tepi = P.gelap ? P.g[0] : P.g[1], i, j; c.fillStyle = tepi; c.fillRect(0, 0, W, H); c.globalAlpha = .34; for (j = 0; j * 120 < H + 60; j++) for (i = 0; i < 10; i++) MO.gambar(c, E.hias[(i + j) % E.hias.length], i * 120 + (j % 2) * 60, j * 120 + 30, 32, w); c.globalAlpha = 1;
          c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 40; c.fillStyle = P.e; c.fill(lengkung(H, 0)); c.restore(); c.fillStyle = P.gelap ? P.g[2] : P.p; c.fill(lengkung(H, 12)); c.fillStyle = P.e; c.fill(lengkung(H, 24)); c.fillStyle = lin(c, 0, H, P.gelap ? [P.s[0], P.s[1]] : [nada(P.s[0], .4), P.s[1]]); c.fill(lengkung(H, 29));
          bukit(c, H * .91, H * .01, 1.2, v, P.g[2], H); bukit(c, H * .95, H * .006, 1.6, 2 + v, P.pita, H);
        },
        gerak: function (c, H, y0, p) { c.save(); c.clip(lengkung(H, 29)); butir(c, H, p, 0, H * .9); c.restore(); var s = H * .083, y = H * .925 - s, a = Math.sin(TAU * p) * .02; taruh(c, H1, 190, y, s, a); taruh(c, H2, W - 190, y, s, -a); MO.gambar && taruh(c, E.hias[0], W / 2, H * .885, s * .42, a); } };
    }],
    ['Panorama Dua', dasarPemandangan(1)],
    ['Pola', function (E, P, w, v, taruh, butir) {
      var lantai = P.gelap ? P.g[1] : P.s[1], N = E.hias.concat(E.utama).slice(0, 5), jr = [150, 170, 135][v];
      function panel(H) { return [100, H * .12, W - 200, H * .74]; }
      function tiap(H, fn) { var q = panel(H), i, j; for (j = -1; j * jr < H + jr; j++) for (i = -1; i * jr < W + jr; i++) { var x = i * jr + (j & 1 ? jr / 2 : 0) + 20, y = j * jr + 40, s = jr * .33, d = x > q[0] - s * 1.35 && x < q[0] + q[2] + s * 1.35 && y > q[1] - s * 1.35 && y < q[1] + q[3] + s * 1.35; fn(N[(i * 2 + j * 3 + 50) % N.length], x, y, s, d, i + j); } }
      return { porsi: { 1920: .8, 1350: .8, 1080: .8 }, atas: .17, jarak: 0, maks: 700, geser: 0,
        diam: function (c, H) {
          c.fillStyle = lantai; c.fillRect(0, 0, W, H); tiap(H, function (n, x, y, s, dalam) { if (dalam) MO.gambar(c, n, x, y, s, w); }); var q = panel(H), rd = [36, 90, 0][v];
          c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 36; c.shadowOffsetY = 8; c.fillStyle = P.gelap ? P.s[0] : nada(P.s[0], .45); if (rd) { kotakBulat(c, q[0], q[1], q[2], q[3], rd); c.fill(); } else c.fillRect(q[0], q[1], q[2], q[3]); c.restore();
          c.strokeStyle = P.e; c.lineWidth = 4; if (rd) { kotakBulat(c, q[0] + 18, q[1] + 18, q[2] - 36, q[3] - 36, rd - 12); c.stroke(); } else { c.strokeRect(q[0] + 18, q[1] + 18, q[2] - 36, q[3] - 36); c.lineWidth = 1.5; c.strokeRect(q[0] + 28, q[1] + 28, q[2] - 56, q[3] - 56); }
        },
        gerak: function (c, H, y0, p) { var q = panel(H); tiap(H, function (n, x, y, s, dalam, u) { if (!dalam) taruh(c, n, x, y, s, Math.sin(TAU * (p + (u & 3) / 4)) * .14); }); var k = 58 * dekor(H); bulat(c, W / 2, q[1], k * 1.22, P.e); bulat(c, W / 2, q[1], k * 1.12, P.gelap ? P.s[0] : P.p); taruh(c, E.utama[v % E.utama.length], W / 2, q[1], k * .86, Math.sin(TAU * p) * .05); for (var i = 0; i < 8; i++) kilau(c, q[0] + 70 + (i * 331 % (q[2] - 140)), q[1] + 90 + (i * 227 % 100) / 100 * (q[3] - 160), 9, gl(p, 1 + i % 2, i * .27) * .45, P.e); } };
    }],
    ['Jendela', function (E, P, w, v, taruh, butir) {
      var A = E.adegan[(v + 1) % 2], BP = Object.assign({}, P, P.gelap ? {} : { s: [nada(P.s[2], .15), P.s[2], nada(P.e, .45)] });
      return { porsi: { 1920: .92, 1350: .93, 1080: .94 }, atas: .505, jarak: .1, geser: 0, foto: function (H) { return { x: W / 2, y: H * .245, D: H * .39 }; },
        diam: function (c, H) {
          lunak(c, H, P); var R = H * .2, cy = H * .245, k; pijar(c, W / 2, cy, R * 2.2, P.e, .3); if (v !== 1) { c.save(); c.globalAlpha = P.gelap ? .1 : .2; sinar(c, W / 2, cy, H * .5, 28, P.e, 0); c.restore(); }
          c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 30; bulat(c, W / 2, cy, R * 1.075, P.e); c.restore(); bulat(c, W / 2, cy, R * 1.05, P.gelap ? P.g[2] : P.p); bulat(c, W / 2, cy, R * 1.018, P.e);
          c.save(); c.beginPath(); c.arc(W / 2, cy, R, 0, TAU); c.clip(); k = R * 2 / W; c.translate(W / 2 - R, cy - R); c.scale(k, k); c.fillStyle = lin(c, 0, W, BP.s); c.fillRect(0, 0, W, W); pemandangan(c, A, BP, w, v, W * .2, W * .8, W); c.restore();
          [-1, 1].forEach(function (d) { for (var i = 0; i < 6; i++) helai(c, W / 2 + d * R * (.12 + i * .15), cy + R * (1.03 - i * i * .018), R * .24, d * (1.25 - i * .14) + (i % 2 ? .5 * d : -.3 * d), i % 2 ? P.b : nada(P.b, .15), nada(P.b, -.22)); }); [[-.42, .97, .1], [.42, .97, .1], [0, 1.05, .15]].forEach(function (b) { MO.gambar(c, E.bunga, W / 2 + b[0] * R, cy + R * b[1], R * b[2], w); });
        },
        gerak: function (c, H, y0, p) { butir(c, H, p, H * .46, H); for (var i = 0; i < 10; i++) { var a = i / 10 * TAU + .3; kilau(c, W / 2 + Math.cos(a) * H * .245, H * .245 + Math.sin(a) * H * .235, 12, gl(p, 1 + i % 2, i * .37) * .85, P.e); } } };
    }],
    ['Karangan', function (E, P, w, v, taruh, butir) {
      function untai(c, x0, y0, x1, y1, turun, n, s, putar) { for (var pass = 0; pass < 2; pass++) for (var i = 0; i <= n; i++) { var t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * turun, sd = Math.atan2(y1 - y0 + Math.cos(t * Math.PI) * Math.PI * turun, x1 - x0); if (!pass) { helai(c, x, y, s * 1.05, sd + .75, P.b, nada(P.b, -.22)); helai(c, x, y, s * .95, sd + 2.35, nada(P.b, .16), nada(P.b, -.12)); } else if (i % 2 === putar % 2) MO.gambar(c, i % 4 === putar ? E.bunga : E.hias[i % E.hias.length], x, y, s * (i % 4 ? .4 : .52), w); } }
      return { porsi: { 1920: .73, 1350: .72, 1080: .71 }, atas: .19, jarak: 0, geser: 0,
        diam: function (c, H) {
          var k = dekor(H); lunak(c, H, P); pijar(c, W / 2, H * .45, H * .5, P.e, P.gelap ? .14 : .2); if (v === 1) { c.strokeStyle = rgba(P.e, .8); c.lineWidth = 3; c.strokeRect(44, 44, W - 88, H - 88); }
          if (v === 2) untai(c, -30, 40, W + 30, 40, H * .1, 18, 92 * k, 0); else { untai(c, -20, H * .02, W / 2, H * .035, H * .085, 9, 84 * k, 0); untai(c, W / 2, H * .035, W + 20, H * .02, H * .085, 9, 84 * k, 1); MO.gambar(c, E.bunga, W / 2, H * .04, 58 * k, w); }
          bukit(c, H * .93, H * .02, .5, 3.6, P.g[1], H); untai(c, -20, H * .9, W * .34, H * .955, -H * .01, 6, 96 * k, 0); untai(c, W + 20, H * .9, W * .66, H * .955, -H * .01, 6, 96 * k, 0); [[.06, .93, .75], [.94, .93, .75], [.2, .95, .55], [.8, .95, .55]].forEach(function (b) { MO.gambar(c, E.bunga, b[0] * W, b[1] * H, 88 * b[2] * k, w); }); c.fillStyle = lin(c, H * .955, H, [rgba(P.pita, 0), P.pita]); c.fillRect(0, H * .955, W, H);
        },
        gerak: function (c, H, y0, p) { butir(c, H, p, H * .1, H * .9); taruh(c, E.utama[(v + 1) % E.utama.length], W / 2, H * .862, H * .105, Math.sin(TAU * p) * .025); } };
    }],
    ['Poster', function (E, P, w, v, taruh, butir) {
      var hero = E.utama[(v + 1) % E.utama.length], sat = E.hias[(v + 1) % E.hias.length];
      return { porsi: { 1920: .5, 1350: .49, 1080: .5 }, atas: .06, jarak: .0, foto: function (H, y0) { return { x: W / 2, y: y0 + (H - y0) * .52, D: (H - y0) * .84 }; },
        diam: function (c, H) { c.fillStyle = lin(c, 0, H, [P.s[0], P.s[1]]); c.fillRect(0, 0, W, H); },
        gerak: function (c, H, y0, p) {
          var L = H - y0, cy = y0 + L * .52, R = L * .4, i; c.globalAlpha = P.gelap ? .5 : .75; sinar(c, W / 2, cy, H * 1.2, [18, 24, 14][v], P.gelap ? nada(P.s[1], .07) : nada(P.s[1], v === 1 ? .4 : -.05), p); c.globalAlpha = 1;
          bulat(c, W / 2, cy, R * 1.16, P.e); bulat(c, W / 2, cy, R * 1.1, P.gelap ? P.g[0] : nada(P.g[0], .25)); for (i = 0; i < 6; i++) { var a = (i + .5) / 6 * TAU + Math.sin(TAU * p) * .05, x = W / 2 + Math.cos(a) * R * 1.66, y = cy + Math.sin(a) * R * 1.02; if (y > y0 + L * .02) taruh(c, sat, x, y, R * .17, Math.sin(TAU * (p + i / 6)) * .2); }
          butir(c, H, p, 0, H); c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 24; c.shadowOffsetY = 10; if (!this.berfoto) taruh(c, hero, W / 2, cy + Math.sin(TAU * p) * L * .008, R * .98, Math.sin(TAU * p) * .02); c.restore();
          c.fillStyle = P.pita; c.beginPath(); c.moveTo(0, H); c.lineTo(0, H - L * .06); c.quadraticCurveTo(W / 2, H + L * .02, W, H - L * .06); c.lineTo(W, H); c.fill();
        } };
    }]
  ];
  var RAGAM = 3, JML = SUSUN.length * RAGAM;
  function buat(E, i) {
    var n = SUSUN.length, l = i % n, v = i / n | 0, P = Object.assign({}, PALET[E.palet[(l + v * 2) % E.palet.length]]); P.pita = nada(P.g[2], P.gelap ? -.15 : -.28);
    var w = MO.warna(P.gelap ? P : Object.assign({}, P, { p: nada(P.s[2], .52) })), taruh = Gudang(w), huruf = E.huruf[(l + v) % E.huruf.length], butir = Butir(E.partikel, P, w, taruh, 11 + i * 7, E), T = SUSUN[l][1](E, P, w, v, taruh, butir); butir.zona = T;
    return Object.assign({ nama: SUSUN[l][0] + ' ' + P.n, huruf: huruf, besar: BESAR[huruf] || .9, tinta: P.t, judul: P.j, kaki: '#fffaf0', pita: P.pita, jarak: .03, bayang: P.gelap ? rgba(P.d, .6) : null, warna: [P.gelap ? P.s[1] : P.g[2], P.a, P.e] }, T);
  }
  window.TATA = { buat: buat, JML: JML, PALET: PALET, SUSUN: SUSUN };
})();
