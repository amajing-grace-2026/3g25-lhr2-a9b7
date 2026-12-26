/* Mesin gambar kartu Natal. Semua gambar dibuat dengan kode (tanpa foto/aset pihak lain).
   Satuan: lebar selalu 1080, tinggi H mengikuti bentuk kartu. Semua gerak memakai fase p (0..1)
   dan kembali ke posisi awal di p = 1, jadi GIF dan MP4 berputar tanpa patah. */
(function () {
  'use strict';
  var W = 1080, TAU = Math.PI * 2;

  // ---------- alat bantu ----------
  function acak(b) { return function () { b |= 0; b = b + 0x6D2B79F5 | 0; var t = Math.imul(b ^ b >>> 15, 1 | b); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function kanvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function gl(p, k, f) { return .5 + .5 * Math.sin(TAU * (p * k + f)); }
  function lin(c, x0, y0, x1, y1, s) { var g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(function (a) { g.addColorStop(a[0], a[1]); }); return g; }
  function bulat(c, x, y, r, w) { c.fillStyle = w; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  var sinar = {};
  function pijar(c, x, y, r, rgb, a) { // cahaya lembut, memakai gambar yang disiapkan sekali
    var s = sinar[rgb];
    if (!s) { s = sinar[rgb] = kanvas(128, 128); var k = s.getContext('2d'), g = k.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(' + rgb + ',1)'); g.addColorStop(.25, 'rgba(' + rgb + ',.45)'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); k.fillStyle = g; k.fillRect(0, 0, 128, 128); }
    c.globalAlpha = a; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = 1;
  }
  function bukit(c, y, amp, f, fase, warna, H) {
    c.fillStyle = warna; c.beginPath(); c.moveTo(0, H);
    for (var x = 0; x <= W; x += 12) c.lineTo(x, y + Math.sin(x / W * TAU * f + fase) * amp + Math.sin(x / W * TAU * f * 2.3 + fase * 2) * amp * .3);
    c.lineTo(W, H); c.fill();
  }
  function bintang5(c, x, y, r, warna, putar) {
    c.fillStyle = warna; c.beginPath();
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5 + (putar || 0), q = i % 2 ? r * .44 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
    c.closePath(); c.fill();
  }
  function kilau(c, x, y, r, a, warna) { // kilau 4 sudut
    c.globalAlpha = a; c.fillStyle = warna; c.beginPath();
    c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.fill(); c.globalAlpha = 1;
  }
  function langitBintang(n, yMaks, benih) { var r = acak(benih), a = []; for (var i = 0; i < n; i++) a.push({ x: r() * W, y: r() * yMaks, r: .8 + r() * 1.9, k: 1 + (r() * 2 | 0), f: r() }); return a; }
  function gambarBintang(c, a, p, w) { for (var i = 0; i < a.length; i++) { var s = a[i]; c.globalAlpha = .3 + .7 * gl(p, s.k, s.f); bulat(c, s.x, s.y, s.r, w || '#fff'); } c.globalAlpha = 1; }
  // Salju berulang per petak, supaya jatuhnya pelan tetapi tetap menyambung
  function salju(n, petak, rMin, rMaks, benih) { var r = acak(benih), a = []; for (var i = 0; i < n; i++) a.push({ x: r() * W, y: r(), r: rMin + r() * (rMaks - rMin), g: 8 + r() * 22, f: r() }); a.petak = petak; return a; }
  function gambarSalju(c, a, p, H, alfa) {
    var T = H / a.petak; c.fillStyle = '#fff'; c.globalAlpha = alfa; c.beginPath();
    for (var j = -1; j <= a.petak; j++) for (var i = 0; i < a.length; i++) {
      var s = a[i], y = ((s.y + p) % 1 + j) * T, x = s.x + Math.sin(TAU * (p + s.f)) * s.g;
      c.moveTo(x + s.r, y); c.arc(x, y, s.r, 0, TAU);
    }
    c.fill(); c.globalAlpha = 1;
  }
  function cemara(c, x, y, h, warna, saljuA) {
    var w = h * .52, i, t = 4;
    c.fillStyle = '#3b2a22'; c.fillRect(x - h * .03, y - h * .1, h * .06, h * .1);
    for (i = 0; i < t; i++) {
      var ya = y - h * .08 - (i * h * .21), lw = w * (1 - i * .21) / 2, th = h * .36;
      c.fillStyle = warna; c.beginPath(); c.moveTo(x, ya - th); c.quadraticCurveTo(x + lw * .35, ya - th * .3, x + lw, ya); c.quadraticCurveTo(x, ya + h * .035, x - lw, ya); c.quadraticCurveTo(x - lw * .35, ya - th * .3, x, ya - th); c.fill();
      if (saljuA) { c.globalAlpha = saljuA; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, ya - th); c.quadraticCurveTo(x - lw * .35, ya - th * .3, x - lw, ya); c.quadraticCurveTo(x - lw * .45, ya - th * .1, x - lw * .28, ya - th * .22); c.quadraticCurveTo(x - lw * .1, ya - th * .3, x, ya - th); c.fill(); c.globalAlpha = 1; }
    }
  }

  // ---------- 1. Desa bersalju ----------
  var desa = {
    nama: 'Desa Bersalju', huruf: 'Berkshire Swash', tinta: '#fffaf0', judul: '#ffe3a3', kaki: '#16324d', pita: '#ffffff', jarak: .1,
    warna: ['#12294d', '#eaf2f8', '#ffc861'], bayang: 'rgba(6,18,40,.55)', porsi: { 1920: .56, 1350: .56, 1080: .6 },
    diam: function (c, H, y0) {
      c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0a1a38'], [.45, '#1c3f6b'], [.72, '#5f86a6'], [1, '#a9c1cf']]); c.fillRect(0, 0, W, H);
      var L = H - y0;
      bukit(c, y0 + L * .2, L * .07, 1.3, .6, '#7f9fba', H);
      var r = acak(5), i;
      for (i = 0; i < 26; i++) cemara(c, i * 44 + r() * 20, y0 + L * .27 + Math.sin(i) * L * .03, L * (.13 + r() * .09), '#2c506b', .25);
      bukit(c, y0 + L * .34, L * .05, 1, 2.4, '#b9cfdf', H);
      desa.rumah = [];
      function rumah(x, y, w, h, d, a) { // rumah kayu beratap salju
        c.fillStyle = d; c.fillRect(x - w / 2, y - h, w, h);
        c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(x + w * .16, y - h, w * .34, h);
        c.fillStyle = '#6b3a30'; c.fillRect(x + w * .2, y - h - w * .5, w * .13, w * .35);
        c.fillStyle = '#fff'; c.fillRect(x + w * .18, y - h - w * .53, w * .17, w * .06);
        c.fillStyle = '#f5f9fc'; c.beginPath(); c.moveTo(x - w * .64, y - h + w * .05); c.quadraticCurveTo(x - w * .3, y - h - w * .2, x, y - h - w * .52); c.quadraticCurveTo(x + w * .3, y - h - w * .2, x + w * .64, y - h + w * .05); c.quadraticCurveTo(x + w * .55, y - h + w * .13, x + w * .42, y - h + w * .06); c.quadraticCurveTo(x, y - h + w * .13, x - w * .42, y - h + w * .06); c.quadraticCurveTo(x - w * .55, y - h + w * .13, x - w * .64, y - h + w * .05); c.fill();
        a.forEach(function (j) { var jx = x + j[0] * w, jy = y - h * j[1], jw = w * .17, jh = h * .32; c.fillStyle = '#ffd27a'; c.fillRect(jx - jw / 2, jy - jh / 2, jw, jh); c.strokeStyle = '#4a2a20'; c.lineWidth = w * .016; c.strokeRect(jx - jw / 2, jy - jh / 2, jw, jh); c.beginPath(); c.moveTo(jx, jy - jh / 2); c.lineTo(jx, jy + jh / 2); c.moveTo(jx - jw / 2, jy); c.lineTo(jx + jw / 2, jy); c.stroke(); desa.rumah.push([jx, jy, w * .34]); });
        c.fillStyle = '#4a2a20'; c.fillRect(x - w * .07, y - h * .5, w * .14, h * .5);
      }
      var s = L / 840, dy = y0 + L * .5;
      cemara(c, 60, dy + 20 * s, 300 * s, '#1f4a43', .75); cemara(c, 1030, dy + 6 * s, 330 * s, '#1f4a43', .75);
      // gereja
      var gx = 545, gy = dy + 14 * s;
      c.fillStyle = '#8a4b3c'; c.fillRect(gx - 42 * s, gy - 300 * s, 84 * s, 300 * s);
      c.fillStyle = '#f5f9fc'; c.beginPath(); c.moveTo(gx - 58 * s, gy - 292 * s); c.lineTo(gx, gy - 440 * s); c.lineTo(gx + 58 * s, gy - 292 * s); c.fill();
      c.strokeStyle = '#ffd98a'; c.lineWidth = 6 * s; c.beginPath(); c.moveTo(gx, gy - 490 * s); c.lineTo(gx, gy - 436 * s); c.moveTo(gx - 16 * s, gy - 472 * s); c.lineTo(gx + 16 * s, gy - 472 * s); c.stroke();
      c.fillStyle = '#ffd27a'; c.beginPath(); c.arc(gx, gy - 236 * s, 17 * s, Math.PI, 0); c.lineTo(gx + 17 * s, gy - 196 * s); c.lineTo(gx - 17 * s, gy - 196 * s); c.fill(); desa.rumah.push([gx, gy - 220 * s, 62 * s]);
      rumah(gx + 105 * s, gy, 190 * s, 120 * s, '#9c5846', [[-.3, .55], [.3, .55]]);
      rumah(270 * 1, dy + 34 * s, 230 * s, 130 * s, '#7c4a5b', [[-.28, .55], [.28, .55]]);
      rumah(865, dy + 36 * s, 215 * s, 125 * s, '#3f6b6a', [[-.28, .55], [.28, .55]]);
      cemara(c, 425, dy + 40 * s, 190 * s, '#24574c', .8); cemara(c, 748, dy + 44 * s, 170 * s, '#24574c', .8);
      bukit(c, dy + 46 * s, 10 * s, 1.2, 1, '#e3edf4', H);
      // jalan setapak
      c.fillStyle = 'rgba(134,164,189,.38)'; c.beginPath(); c.moveTo(gx - 16 * s, gy + 22 * s); c.bezierCurveTo(gx + 100 * s, gy + 120 * s, gx - 240 * s, gy + 190 * s, 330, H); c.lineTo(640, H); c.bezierCurveTo(gx - 20 * s, gy + 230 * s, gx + 190 * s, gy + 120 * s, gx + 16 * s, gy + 22 * s); c.fill();
      bukit(c, y0 + L * .8, L * .03, .9, 3.6, '#f3f8fb', H);
      cemara(c, 120, y0 + L * .8, L * .28, '#173f3a', .9); cemara(c, 968, y0 + L * .79, L * .25, '#173f3a', .9);
      c.fillStyle = lin(c, 0, y0 + L * .84, 0, H, [[0, 'rgba(243,248,251,0)'], [.4, '#f7fafc'], [1, '#ffffff']]); c.fillRect(0, y0 + L * .84, W, L * .16);
    },
    bintang: langitBintang(90, 1000, 3), s1: salju(34, 4, 1.6, 3.4, 8), s2: salju(16, 3, 3.6, 7, 9),
    gerak: function (c, H, y0, p) {
      c.save(); c.beginPath(); c.rect(0, 0, W, y0); c.clip(); gambarBintang(c, desa.bintang, p); c.restore();
      desa.rumah.forEach(function (j, i) { pijar(c, j[0], j[1], j[2] * 1.5, '255,190,90', .42 + .3 * gl(p, 2 + i % 2, i * .37)); });
      gambarSalju(c, desa.s1, p, H, .7);
    },
    depan: function (c, H, y0, p) { gambarSalju(c, desa.s2, p, H, .5); }
  };

  // ---------- 2. Pohon Natal ----------
  var pohon = {
    nama: 'Pohon Natal', huruf: 'Lobster', tinta: '#fff4e2', judul: '#ffd778', kaki: '#ffe9c9', pita: '#2d130a', jarak: .05,
    warna: ['#7d1622', '#1d5a3c', '#ffd778'], bayang: 'rgba(45,3,10,.5)', porsi: { 1920: .5, 1350: .52, 1080: .555 },
    diam: function (c, H, y0) {
      c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#6a0f1c'], [.6, '#8c1b28'], [1, '#6d1420']]); c.fillRect(0, 0, W, H);
      c.fillStyle = 'rgba(255,215,150,.055)'; for (var x = 0; x < W; x += 90) c.fillRect(x, 0, 45, H);
      var L = H - y0, lantai = H - L * .17;
      c.fillStyle = lin(c, 0, lantai, 0, H, [[0, '#4a2314'], [1, '#2d130a']]); c.fillRect(0, lantai, W, H);
      c.fillStyle = '#efdcc0'; c.fillRect(0, lantai - L * .028, W, L * .028); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, lantai, W, 6);
      var cx = 540, bawah = lantai + L * .02, h = L * .79, r = acak(21), i, k;
      c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(cx, bawah + L * .045, h * .42, L * .035, 0, 0, TAU); c.fill();
      c.fillStyle = '#5a3320'; c.fillRect(cx - h * .035, bawah - h * .12, h * .07, h * .14);
      c.fillStyle = '#c99335'; c.beginPath(); c.moveTo(cx - h * .1, bawah - h * .02); c.lineTo(cx + h * .1, bawah - h * .02); c.lineTo(cx + h * .075, bawah + h * .07); c.lineTo(cx - h * .075, bawah + h * .07); c.fill();
      pohon.lampu = []; pohon.puncak = [cx, bawah - h * 1.0]; pohon.R = h * .055;
      var t = 6;
      for (i = 0; i < t; i++) {
        var ya = bawah - h * .08 - i * h * .142, lw = h * .37 * (1 - i * .148), th = h * .25, gigi = 7;
        c.fillStyle = lin(c, cx - lw, 0, cx + lw, 0, [[0, '#0f3d29'], [.38, '#2a7a4f'], [1, '#0c3323']]);
        c.beginPath(); c.moveTo(cx, ya - th); c.quadraticCurveTo(cx + lw * .3, ya - th * .35, cx + lw, ya);
        for (k = 1; k <= gigi; k++) { var xa = cx + lw - 2 * lw * k / gigi, xm = cx + lw - 2 * lw * (k - .5) / gigi, tur = Math.sin((k - .5) / gigi * Math.PI) * h * .03; c.quadraticCurveTo(xm + lw / gigi * .6, ya + tur + h * .03, xm, ya + tur + h * .004); c.quadraticCurveTo(xm - lw / gigi * .4, ya + tur + h * .03, xa, ya + Math.sin(k / gigi * Math.PI) * h * .03); }
        c.quadraticCurveTo(cx - lw * .3, ya - th * .35, cx, ya - th); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = h * .004;
        for (k = 0; k < 16; k++) { var u = (r() * 2 - 1) * .8, v = r(); c.beginPath(); c.moveTo(cx + u * lw * v, ya - th * (1 - v) * .8); c.lineTo(cx + u * lw * v * 1.1, ya - th * (1 - v) * .8 + h * .03); c.stroke(); }
      }
      var warnaB = ['#d62b3a', '#f2c14e', '#e8eef2', '#3f8fd0', '#d62b3a', '#f2c14e'];
      for (i = 0; i < t; i++) { // rumbai emas, lampu, bola
        var yb = bawah - h * .08 - i * h * .142, w2 = h * .37 * (1 - i * .148), n = 7 - i;
        c.strokeStyle = '#e9b44c'; c.lineWidth = h * .009; c.setLineDash([h * .009, h * .007]); c.beginPath(); c.moveTo(cx - w2 * .74, yb - h * .058); c.quadraticCurveTo(cx + w2 * .05, yb + h * .035, cx + w2 * .74, yb - h * .058); c.stroke(); c.setLineDash([]);
        for (k = 0; k < n; k++) { var q = n === 1 ? 0 : (k / (n - 1) * 2 - 1), bx = cx + q * w2 * .8, by = yb + (1 - q * q) * h * .028 + h * .012; pohon.lampu.push([bx, by - h * .06, (i + k) % 4]);
          if ((k + i) % 2 === 0) { var br = h * .021; bulat(c, bx, by + br * .3, br, warnaB[(i * 2 + k) % 6]); c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.arc(bx, by + br * .3, br, .2, Math.PI * .9); c.fill(); bulat(c, bx - br * .32, by - br * .05, br * .24, 'rgba(255,255,255,.75)'); c.fillStyle = '#d8b25a'; c.fillRect(bx - br * .18, by - br * .95, br * .36, br * .3); } }
      }
      function kado(x, y, w, hh, a, b) {
        c.fillStyle = a; c.fillRect(x, y - hh, w, hh); c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(x + w * .72, y - hh, w * .28, hh);
        c.fillStyle = b; c.fillRect(x + w * .43, y - hh, w * .14, hh); c.fillStyle = a; c.fillRect(x - w * .04, y - hh - hh * .16, w * 1.08, hh * .2); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x - w * .04, y - hh - hh * .16, w * 1.08, hh * .2); c.fillStyle = b; c.fillRect(x + w * .43, y - hh - hh * .16, w * .14, hh * .2);
        c.strokeStyle = b; c.lineWidth = w * .055; c.beginPath(); c.ellipse(x + w * .38, y - hh * 1.26, w * .13, w * .07, .5, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(x + w * .62, y - hh * 1.26, w * .13, w * .07, -.5, 0, TAU); c.stroke();
      }
      var g = h / 780, ky = bawah + L * .055;
      kado(cx - 372 * g, ky - 8 * g, 150 * g, 118 * g, '#e9dcc4', '#b3202c'); kado(cx + 226 * g, ky - 10 * g, 160 * g, 100 * g, '#1f6b54', '#f2c14e');
      kado(cx - 250 * g, ky + 12 * g, 120 * g, 84 * g, '#2f6fa8', '#f4ead6'); kado(cx + 130 * g, ky + 14 * g, 118 * g, 92 * g, '#f2c14e', '#8c1b28');
    },
    titik: salju(12, 3, 1.4, 3, 33),
    gerak: function (c, H, y0, p) {
      var P = pohon.puncak, R = pohon.R, w = ['255,214,120', '255,120,110', '150,220,255', '170,255,180'];
      pijar(c, P[0], P[1], R * (5.2 + gl(p, 1, 0) * 1.1), '255,205,110', .6); bintang5(c, P[0], P[1], R, '#ffd766'); bintang5(c, P[0], P[1], R * .55, '#fff3c4');
      pohon.lampu.forEach(function (l, i) { var a = gl(p, 3, l[2] / 4 + (i % 3) * .06); pijar(c, l[0], l[1], R * 1.05, w[l[2]], .25 + a * .75); bulat(c, l[0], l[1], R * .13, 'rgba(255,255,255,' + (.35 + .65 * a) + ')'); });
    },
    depan: function (c, H, y0, p) { c.save(); c.scale(1, -1); c.translate(0, -H); gambarSalju(c, pohon.titik, p, H, .28); c.restore(); }
  };

  // ---------- 3. Malam Betlehem ----------
  var betlehem = {
    nama: 'Malam Betlehem', huruf: 'Yeseva One', tinta: '#fdf3dc', judul: '#ffdf94', kaki: '#f8e3b8', pita: '#1e1230', besar: .9,
    warna: ['#1a1b4b', '#d9824a', '#ffe9ad'], bayang: 'rgba(12,8,40,.55)', porsi: { 1920: .6, 1350: .64, 1080: .64 }, atas: .15,
    diam: function (c, H, y0) {
      c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#0d0f33'], [.4, '#2a2560'], [.64, '#7a3f6a'], [.78, '#d47a4c'], [.86, '#f1b36a']]); c.fillRect(0, 0, W, H);
      var L = H - y0, s = L / 768, r = acak(12), i;
      // kota di kejauhan
      var yk = y0 + L * .36;
      c.fillStyle = '#5b3157'; for (i = 0; i < 19; i++) { var w = 34 + r() * 46, h = (26 + r() * 58) * s; var x = 20 + i * 56; c.fillRect(x, yk - h, w, h + 40 * s); if (i % 4 === 1) { c.beginPath(); c.arc(x + w / 2, yk - h, w / 2.2, Math.PI, 0); c.fill(); } }
      c.fillStyle = '#ffcf80'; for (i = 0; i < 24; i++) c.fillRect(30 + r() * 1010, yk - r() * 20 * s, 5, 8);
      bukit(c, y0 + L * .39, L * .035, 1.1, 1.8, '#4a2850', H); bukit(c, y0 + L * .56, L * .05, .8, 4.2, '#331d40', H); bukit(c, y0 + L * .76, L * .025, 1, .4, '#1e1230', H);
      function palem(x, y, h, a) { c.strokeStyle = a; c.lineWidth = h * .035; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + h * .1, y - h * .5, x + h * .03, y - h); c.stroke(); c.lineWidth = h * .028; [-2.9, -2.45, -1.95, -1.2, -.7, -.2, .15].forEach(function (d) { c.beginPath(); c.moveTo(x + h * .03, y - h); c.quadraticCurveTo(x + h * .03 + Math.cos(d) * h * .28, y - h + Math.sin(d) * h * .3 - h * .05, x + h * .03 + Math.cos(d) * h * .42, y - h + Math.sin(d) * h * .16 + h * .12); c.stroke(); }); c.lineCap = 'butt'; }
      palem(948, y0 + L * .56, 330 * s, '#291738'); palem(1020, y0 + L * .59, 240 * s, '#291738');
      // orang majus berjalan membawa persembahan
      function majus(x, y, u) {
        c.fillStyle = '#22132f'; c.beginPath(); c.moveTo(x - 6 * u, y - 74 * u); c.quadraticCurveTo(x - 30 * u, y - 40 * u, x - 34 * u, y); c.lineTo(x + 20 * u, y); c.quadraticCurveTo(x + 18 * u, y - 44 * u, x + 8 * u, y - 74 * u); c.fill();
        bulat(c, x + 2 * u, y - 82 * u, 11 * u, '#22132f'); c.fillStyle = '#ffd98a'; c.beginPath(); c.moveTo(x - 9 * u, y - 90 * u); c.lineTo(x - 11 * u, y - 105 * u); c.lineTo(x - 4 * u, y - 98 * u); c.lineTo(x + 2 * u, y - 108 * u); c.lineTo(x + 8 * u, y - 98 * u); c.lineTo(x + 15 * u, y - 105 * u); c.lineTo(x + 13 * u, y - 90 * u); c.fill();
        c.strokeStyle = '#22132f'; c.lineWidth = 9 * u; c.beginPath(); c.moveTo(x + 2 * u, y - 60 * u); c.lineTo(x + 28 * u, y - 54 * u); c.stroke(); c.fillStyle = '#ffd98a'; c.fillRect(x + 24 * u, y - 70 * u, 14 * u, 14 * u);
      }
      majus(110, y0 + L * .535, 1.25 * s); majus(200, y0 + L * .555, 1.25 * s); majus(290, y0 + L * .585, 1.25 * s);
      // kandang
      var kx = 640, ky = y0 + L * .77; betlehem.k = [kx, ky, s];
      c.fillStyle = lin(c, 0, ky - 260 * s, 0, ky, [[0, '#c9702f'], [1, '#ffcf7d']]); c.fillRect(kx - 195 * s, ky - 210 * s, 390 * s, 210 * s);
      pijar(c, kx, ky - 60 * s, 230 * s, '255,236,170', .9);
      c.fillStyle = '#180d22'; [-205, 185].forEach(function (d) { c.fillRect(kx + d * s, ky - 225 * s, 20 * s, 235 * s); });
      c.beginPath(); c.moveTo(kx - 262 * s, ky - 196 * s); c.lineTo(kx, ky - 330 * s); c.lineTo(kx + 262 * s, ky - 196 * s); c.lineTo(kx + 250 * s, ky - 172 * s); c.lineTo(kx, ky - 292 * s); c.lineTo(kx - 250 * s, ky - 172 * s); c.fill();
      c.beginPath(); c.moveTo(kx - 205 * s, ky - 200 * s); c.lineTo(kx, ky - 300 * s); c.lineTo(kx + 205 * s, ky - 200 * s); c.fill(); c.fillRect(kx - 205 * s, ky - 212 * s, 410 * s, 16 * s);
      var g = '#24112a';
      // Maria berlutut
      c.fillStyle = g; c.beginPath(); c.moveTo(kx - 92 * s, ky - 120 * s); c.quadraticCurveTo(kx - 140 * s, ky - 100 * s, kx - 150 * s, ky); c.lineTo(kx - 58 * s, ky); c.quadraticCurveTo(kx - 56 * s, ky - 50 * s, kx - 74 * s, ky - 78 * s); c.quadraticCurveTo(kx - 58 * s, ky - 100 * s, kx - 68 * s, ky - 118 * s); c.quadraticCurveTo(kx - 78 * s, ky - 134 * s, kx - 92 * s, ky - 120 * s); c.fill();
      // Yusuf berdiri bertongkat
      c.beginPath(); c.moveTo(kx + 72 * s, ky - 140 * s); c.quadraticCurveTo(kx + 52 * s, ky - 90 * s, kx + 56 * s, ky); c.lineTo(kx + 132 * s, ky); c.quadraticCurveTo(kx + 130 * s, ky - 100 * s, kx + 100 * s, ky - 142 * s); c.fill(); bulat(c, kx + 85 * s, ky - 156 * s, 18 * s, g); c.fillRect(kx + 74 * s, ky - 150 * s, 18 * s, 20 * s);
      c.strokeStyle = g; c.lineWidth = 6 * s; c.beginPath(); c.moveTo(kx + 46 * s, ky); c.lineTo(kx + 46 * s, ky - 168 * s); c.arc(kx + 54 * s, ky - 168 * s, 8 * s, Math.PI, 0); c.stroke(); c.lineWidth = 12 * s; c.beginPath(); c.moveTo(kx + 84 * s, ky - 108 * s); c.lineTo(kx + 48 * s, ky - 96 * s); c.stroke();
      // palungan
      c.fillStyle = '#3d1f22'; c.beginPath(); c.moveTo(kx - 48 * s, ky - 46 * s); c.lineTo(kx + 34 * s, ky - 46 * s); c.lineTo(kx + 20 * s, ky - 14 * s); c.lineTo(kx - 34 * s, ky - 14 * s); c.fill(); c.lineWidth = 6 * s; c.strokeStyle = '#3d1f22'; c.beginPath(); c.moveTo(kx - 34 * s, ky - 18 * s); c.lineTo(kx - 44 * s, ky); c.moveTo(kx + 20 * s, ky - 18 * s); c.lineTo(kx + 30 * s, ky); c.stroke();
      c.fillStyle = '#fff2cf'; c.beginPath(); c.ellipse(kx - 4 * s, ky - 51 * s, 32 * s, 12 * s, 0, 0, TAU); c.fill(); bulat(c, kx - 32 * s, ky - 56 * s, 11 * s, '#f0c493');
      // domba
      function domba(x, y, u, b) { c.save(); c.translate(x, y); c.scale(b ? -u : u, u); c.fillStyle = '#e9d5bb'; [[0, -30, 17], [-17, -28, 14], [16, -28, 14], [-8, -38, 13], [9, -38, 13]].forEach(function (q) { c.beginPath(); c.arc(q[0], q[1], q[2], 0, TAU); c.fill(); }); c.fillStyle = '#3b2430'; c.beginPath(); c.ellipse(32, -34, 10, 8, .5, 0, TAU); c.fill(); [-14, -6, 8, 16].forEach(function (k) { c.fillRect(k, -16, 4, 16); }); c.restore(); }
      domba(kx - 262 * s, ky + 26 * s, 1.15 * s); domba(kx - 340 * s, ky + 8 * s, .95 * s); domba(kx + 268 * s, ky + 22 * s, 1.1 * s, 1);
    },
    bintang: langitBintang(130, 1150, 44),
    gerak: function (c, H, y0, p) {
      c.save(); c.beginPath(); c.rect(0, 0, W, y0 + (H - y0) * .2); c.clip(); gambarBintang(c, betlehem.bintang, p, '#fff4d8'); c.restore();
      var x = betlehem.k[0], y = H * .085, a = gl(p, 1, 0), r = H * .036;
      var g = c.createLinearGradient(0, y, 0, y0 + (H - y0) * .4); g.addColorStop(0, 'rgba(255,236,180,' + (.34 + a * .12) + ')'); g.addColorStop(1, 'rgba(255,220,150,0)');
      c.fillStyle = g; c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x + 5, y); c.lineTo(x + 70, y0 + (H - y0) * .4); c.lineTo(x - 70, y0 + (H - y0) * .4); c.fill();
      pijar(c, x, y, r * (4 + a), '255,226,150', .75);
      kilau(c, x, y, r * (1.7 + a * .25), 1, '#fff6d5'); c.save(); c.translate(x, y); c.rotate(Math.PI / 4); kilau(c, 0, 0, r * (.95 + (1 - a) * .2), .9, '#ffe39a'); c.restore();
      var k = betlehem.k; pijar(c, k[0], k[1] - 60 * k[2], 210 * k[2], '255,214,130', .28 + .22 * gl(p, 2, .3));
    }
  };

  // ---------- 4. Kertas dan cemara ----------
  var kertas = {
    nama: 'Ranting & Lilin', huruf: 'Great Vibes', tinta: '#23402f', judul: '#a01f2b', kaki: '#3c4a37', pita: '#f8f0df', jarak: .11, besar: 1.24,
    warna: ['#f8f0df', '#2f6b48', '#b3202c'], bayang: null, porsi: { 1920: .73, 1350: .72, 1080: .71 }, atas: .165,
    diam: function (c, H, y0) {
      c.fillStyle = '#f8f0df'; c.fillRect(0, 0, W, H);
      var r = acak(77), i; c.fillStyle = 'rgba(150,115,60,.05)'; for (i = 0; i < 900; i++) c.fillRect(r() * W, r() * H, 2 + r() * 5, 1.5);
      c.strokeStyle = '#c79a45'; c.lineWidth = 3; c.strokeRect(38, 38, W - 76, H - 76); c.lineWidth = 1.2; c.strokeRect(50, 50, W - 100, H - 100);
      function ranting(x, y, sudut, pj, warna) {
        c.save(); c.translate(x, y); c.rotate(sudut); c.lineCap = 'round'; c.strokeStyle = '#6b4a2f'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(pj * .5, -pj * .08, pj, 0); c.stroke();
        for (var i = 0; i <= 46; i++) { var t = i / 46, px = pj * t, py = -pj * .16 * t * (1 - t), l = pj * .19 * (1 - t * .62) * (.85 + r() * .3); c.strokeStyle = warna[i % warna.length]; c.lineWidth = 4.4; [1, -1].forEach(function (d) { c.beginPath(); c.moveTo(px, py); c.lineTo(px + l * .72, py + d * l * .7); c.stroke(); }); }
        c.restore(); c.lineCap = 'butt';
      }
      function daun(x, y, sudut, u) { c.save(); c.translate(x, y); c.rotate(sudut); c.scale(u, u); c.fillStyle = '#1f5a3b'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(14, -10, 20, -30); c.quadraticCurveTo(34, -22, 48, -34); c.quadraticCurveTo(58, -22, 76, -28); c.quadraticCurveTo(84, -10, 108, 0); c.quadraticCurveTo(84, 10, 76, 28); c.quadraticCurveTo(58, 22, 48, 34); c.quadraticCurveTo(34, 22, 20, 30); c.quadraticCurveTo(14, 10, 0, 0); c.fill(); c.strokeStyle = '#8fbf9c'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(4, 0); c.lineTo(98, 0); c.stroke(); c.restore(); }
      function beri(x, y, u) { [[0, 0], [30, 8], [12, 28]].forEach(function (b) { bulat(c, x + b[0] * u, y + b[1] * u, 17 * u, '#b3202c'); bulat(c, x + (b[0] - 5) * u, y + (b[1] - 6) * u, 4.4 * u, 'rgba(255,255,255,.75)'); }); }
      var hj = ['#2f6b48', '#3f8159', '#25583b'], hm = ['#4f8f6c', '#3f7d5b', '#5d9c79'], m = H < 1100 ? .82 : 1;
      // sudut atas
      [[1, 0], [-1, W]].forEach(function (q) { c.save(); c.translate(q[1], 0); c.scale(q[0], 1);
        ranting(-20, 30, .16, 430 * m, hm); ranting(10, -10, .62, 330 * m, hj); ranting(-10, 10, 1.32, 330 * m, hj); ranting(40, -20, .02, 380 * m, hj); daun(66, 70, .25, m); daun(74, 84, 1.05, m); beri(62, 60, m); c.restore(); });
      // rangkaian bawah
      var L = H - y0, yb = H - L * .3; kertas.lilin = [];
      ranting(540, yb + 18, Math.PI + .1, 500, hm); ranting(540, yb + 18, -.1, 500, hm); ranting(540, yb + 8, Math.PI - .1, 440, hj); ranting(540, yb + 8, .1, 440, hj);
      [[-92, .5, '#f3dfb8'], [0, .68, '#b3202c'], [92, .42, '#f3dfb8']].forEach(function (l) { var x = 540 + l[0], h = L * l[1], y = yb + 10; c.fillStyle = l[2]; c.fillRect(x - 33, y - h, 66, h); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(x + 11, y - h, 22, h); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x, y - h, 33, 9, 0, 0, TAU); c.fill(); c.strokeStyle = '#3b2a22'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x, y - h - 16); c.stroke(); kertas.lilin.push([x, y - h - 14]); });
      ranting(400, yb + 26, .2, 230, hj); ranting(680, yb + 26, Math.PI - .2, 230, hj);
      daun(470, yb + 34, Math.PI - .2, 1); daun(610, yb + 34, .2, 1); daun(520, yb + 42, Math.PI + .5, .9); daun(560, yb + 42, -.5, .9); beri(522, yb + 24, 1.15);
      beri(258, yb + 22, .8); beri(798, yb + 22, .8);
      kertas.gantung = [[205, H * .115 * m, '#b3202c', .0], [330, H * .075 * m, '#d3a544', .35], [750, H * .075 * m, '#d3a544', .6], [875, H * .115 * m, '#2f6b48', .2]];
      kertas.emas = []; for (i = 0; i < 26; i++) kertas.emas.push([80 + r() * 920, H * .1 + r() * (y0 - H * .05), 7 + r() * 11, r(), 1 + (r() * 2 | 0)]);
    },
    gerak: function (c, H, y0, p) {
      kertas.emas.forEach(function (e) { var a = gl(p, e[4], e[3]); kilau(c, e[0], e[1], e[2] * (.6 + a * .5), a * .6, '#d3a544'); });
      kertas.gantung.forEach(function (g) {
        c.save(); c.translate(g[0], 0); c.rotate(Math.sin(TAU * (p + g[3])) * .045); c.strokeStyle = '#c79a45'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, g[1]); c.stroke();
        c.fillStyle = '#c79a45'; c.fillRect(-9, g[1] - 4, 18, 13); bulat(c, 0, g[1] + 41, 35, g[2]); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, g[1] + 41, 35, 11, 0, 0, Math.PI); c.stroke(); bulat(c, -12, g[1] + 27, 7, 'rgba(255,255,255,.7)'); c.restore();
      });
      kertas.lilin.forEach(function (l, i) { var a = gl(p, 3, i * .31), b = Math.sin(TAU * (p * 2 + i * .4)) * 5, t = 46 + a * 9; pijar(c, l[0], l[1] - 18, 105 + a * 16, '255,190,80', .5);
        c.fillStyle = '#f59b2f'; c.beginPath(); c.moveTo(l[0] + b, l[1] - t); c.quadraticCurveTo(l[0] + 19, l[1] - 12, l[0], l[1]); c.quadraticCurveTo(l[0] - 19, l[1] - 12, l[0] + b, l[1] - t); c.fill();
        c.fillStyle = '#fff0b8'; c.beginPath(); c.moveTo(l[0] + b * .5, l[1] - t * .6); c.quadraticCurveTo(l[0] + 9, l[1] - 8, l[0], l[1] - 1); c.quadraticCurveTo(l[0] - 9, l[1] - 8, l[0] + b * .5, l[1] - t * .6); c.fill(); });
    }
  };

  // ---------- 5. Natal di pantai ----------
  var pantai = {
    nama: 'Natal di Pantai', huruf: 'Pacifico', tinta: '#fff6ea', judul: '#ffe9a8', kaki: '#4a2a35', pita: '#f9ddb6', jarak: .1, besar: .9,
    warna: ['#3b2a66', '#f0805a', '#2b8a91'], bayang: 'rgba(50,14,60,.5)', porsi: { 1920: .6, 1350: .6, 1080: .62 },
    diam: function (c, H, y0) {
      var L = H - y0, s = L / 768, cakrawala = y0 + L * .34, r = acak(9), i;
      c.fillStyle = lin(c, 0, 0, 0, cakrawala, [[0, '#251c54'], [.4, '#6a3577'], [.72, '#d35f68'], [1, '#ffb36b']]); c.fillRect(0, 0, W, cakrawala + 2);
      c.fillStyle = '#ffe2a0'; c.beginPath(); c.arc(560, cakrawala, 88 * s, Math.PI, 0); c.fill(); pijar(c, 560, cakrawala, 330 * s, '255,214,140', .55);
      c.fillStyle = '#7a4270'; c.beginPath(); c.moveTo(0, cakrawala); c.quadraticCurveTo(110, cakrawala - 120 * s, 210, cakrawala - 40 * s); c.quadraticCurveTo(280, cakrawala - 90 * s, 400, cakrawala); c.fill();
      c.fillStyle = lin(c, 0, cakrawala, 0, H, [[0, '#f0906c'], [.16, '#a85f7c'], [.45, '#2f6f86'], [.6, '#2b8a91']]); c.fillRect(0, cakrawala, W, H);
      // pasir
      c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(0, y0 + L * .655); c.bezierCurveTo(300, y0 + L * .73, 640, y0 + L * .6, W, y0 + L * .69); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      c.fillStyle = lin(c, 0, y0 + L * .66, 0, H, [[0, '#f3c79a'], [1, '#f9ddb6']]); c.beginPath(); c.moveTo(0, y0 + L * .672); c.bezierCurveTo(300, y0 + L * .75, 640, y0 + L * .618, W, y0 + L * .708); c.lineTo(W, H); c.lineTo(0, H); c.fill();
      c.fillStyle = 'rgba(170,105,70,.22)'; for (i = 0; i < 130; i++) c.fillRect(r() * W, y0 + L * (.78 + r() * .22), 3 + r() * 5, 2);
      pantai.lampu = []; pantai.laut = cakrawala; pantai.s = s;
      function kelapa(x, y, h, dir) {
        var tx = x + dir * h * .2, ty = y - h, k; c.lineCap = 'round';
        for (k = 0; k < 26; k++) { var t = k / 26, bx = (1 - t) * (1 - t) * x + 2 * t * (1 - t) * (x - dir * h * .06) + t * t * tx, by = (1 - t) * (1 - t) * y + 2 * t * (1 - t) * (y - h * .55) + t * t * ty; c.strokeStyle = k % 2 ? '#5b3a3a' : '#6e4844'; c.lineWidth = h * (.06 - t * .026); c.beginPath(); c.moveTo(bx - 1, by); c.lineTo(bx + 1, by - h * .03); c.stroke(); if (k > 0 && k < 24) pantai.lampu.push([bx + Math.sin(k * 1.25) * h * .03, by, k % 4]); }
        [-3.35, -2.85, -2.3, -1.75, -1.2, -.6, -.05, .35].forEach(function (d, j) {
          var pj = h * (.42 + (j % 2) * .06), ex = tx + Math.cos(d) * pj, ey = ty + Math.sin(d) * pj * .55 + h * .13, mx = tx + Math.cos(d) * pj * .55, my = ty + Math.sin(d) * pj * .75 - h * .05;
          c.fillStyle = j % 2 ? '#17474a' : '#1f5a55'; c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(mx, my - h * .035, ex, ey);
          for (k = 8; k >= 0; k--) { var u = k / 9, qx = (1 - u) * (1 - u) * tx + 2 * u * (1 - u) * mx + u * u * ex, qy = (1 - u) * (1 - u) * ty + 2 * u * (1 - u) * my + u * u * ey; c.lineTo(qx + Math.cos(d) * h * .02, qy + h * .085 * Math.sin((u * .85 + .1) * Math.PI)); c.lineTo(qx, qy + h * .012); }
          c.fill();
        });
        bulat(c, tx - h * .02, ty + h * .03, h * .026, '#8a4a2c'); bulat(c, tx + h * .03, ty + h * .035, h * .026, '#74391f'); c.lineCap = 'butt';
      }
      // pondok
      var px = 250, py = y0 + L * .8;
      c.fillStyle = '#4b2c33'; [-105, -40, 40, 105].forEach(function (d) { c.fillRect(px + (d - 6) * s, py - 70 * s, 12 * s, 78 * s); });
      c.fillStyle = '#8a5240'; c.fillRect(px - 125 * s, py - 82 * s, 250 * s, 16 * s); c.fillStyle = '#a96a4c'; c.fillRect(px - 108 * s, py - 180 * s, 216 * s, 100 * s);
      c.fillStyle = 'rgba(0,0,0,.12)'; for (i = 0; i < 10; i++) c.fillRect(px + (-108 + i * 22) * s, py - 180 * s, 3 * s, 100 * s);
      c.fillStyle = '#ffd98a'; c.fillRect(px - 80 * s, py - 158 * s, 52 * s, 46 * s); c.fillStyle = '#5a3028'; c.fillRect(px + 8 * s, py - 162 * s, 54 * s, 82 * s);
      c.fillStyle = '#c98a4b'; c.beginPath(); c.moveTo(px - 160 * s, py - 166 * s); c.quadraticCurveTo(px - 70 * s, py - 210 * s, px - 22 * s, py - 296 * s); c.lineTo(px + 22 * s, py - 296 * s); c.quadraticCurveTo(px + 70 * s, py - 210 * s, px + 160 * s, py - 166 * s); c.fill();
      c.strokeStyle = 'rgba(90,48,30,.35)'; c.lineWidth = 3 * s; for (i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(px + i * 3.4 * s, py - 294 * s); c.quadraticCurveTo(px + i * 11 * s, py - 210 * s, px + i * 24 * s, py - 168 * s); c.stroke(); }
      pantai.atap = [px, py - 312 * s]; for (i = 0; i <= 8; i++) pantai.lampu.push([px + (-150 + i * 37.5) * s, py - (158 - Math.sin(i / 8 * Math.PI * 4) * 6) * s, i % 4]);
      pantai.jendela = [px - 54 * s, py - 135 * s];
      kelapa(950, y0 + L * .83, 640 * s, -1); kelapa(70, y0 + L * .86, 400 * s, 1);
      // bintang laut dan kado di pasir
      bintang5(c, 545, y0 + L * .83, 22 * s, '#e2603f', .3);
      c.fillStyle = '#b3202c'; c.fillRect(700 , y0 + L * .845 - 74 * s, 88 * s, 74 * s); c.fillStyle = '#ffe2a0'; c.fillRect(700 + 37 * s, y0 + L * .845 - 74 * s, 14 * s, 74 * s); c.strokeStyle = '#ffe2a0'; c.lineWidth = 6 * s; c.beginPath(); c.ellipse(700 + 30 * s, y0 + L * .845 - 84 * s, 15 * s, 9 * s, .5, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(700 + 58 * s, y0 + L * .845 - 84 * s, 15 * s, 9 * s, -.5, 0, TAU); c.stroke();
    },
    bintang: langitBintang(80, 800, 71),
    gerak: function (c, H, y0, p) {
      c.save(); c.beginPath(); c.rect(0, 0, W, y0 * .95); c.clip(); gambarBintang(c, pantai.bintang, p, '#fff1d6'); c.restore();
      var s = pantai.s, y = pantai.laut, r = acak(4), i, w = ['255,214,120', '255,130,120', '150,225,255', '180,255,190'];
      c.fillStyle = '#ffe6b0'; for (i = 0; i < 46; i++) { var u = r(), v = r(), a = gl(p, 1 + (i % 2), v), lb = (40 + 130 * u) * s * (.6 + .4 * a); c.globalAlpha = .12 + .4 * a * (1 - u * .6); c.fillRect(560 + (v - .5) * (180 + u * 620) * s - lb / 2 + Math.sin(TAU * (p + v)) * 8, y + 6 + u * 200 * s, lb, 3 + u * 3); } c.globalAlpha = 1;
      pantai.lampu.forEach(function (l, i) { var a = gl(p, 3, l[2] / 4 + (i % 5) * .04); pijar(c, l[0], l[1], 24 * s, w[l[2]], .3 + .7 * a); bulat(c, l[0], l[1], 3.6 * s, 'rgba(255,255,255,' + (.4 + .6 * a) + ')'); });
      var a = pantai.atap; pijar(c, a[0], a[1], (95 + 16 * gl(p, 1, 0)) * s, '255,214,120', .8); bintang5(c, a[0], a[1], 26 * s, '#ffe07a');
      pijar(c, pantai.jendela[0], pantai.jendela[1], 70 * s, '255,205,120', .4 + .2 * gl(p, 2, .2));
    }
  };

  // ---------- 6. Malam Tahun Baru ----------
  var kembang = {
    nama: 'Malam Tahun Baru', huruf: 'Limelight', tinta: '#fff7e6', judul: '#ffd873', kaki: '#f3dcae', pita: '#0a1122', jarak: .02, besar: .74, momen: .25,
    warna: ['#0c1a38', '#ff7a59', '#ffd873'], bayang: 'rgba(4,8,24,.95)', porsi: { 1920: .58, 1350: .6, 1080: .62 },
    diam: function (c, H, y0) {
      var L = H - y0, air = y0 + L * .72, r = acak(31), i, k, x, w, h;
      c.fillStyle = lin(c, 0, 0, 0, air, [[0, '#070d22'], [.5, '#13264d'], [.85, '#3b3f6d'], [1, '#8a5a70']]); c.fillRect(0, 0, W, air + 2);
      kembang.jendela = [];
      function gedung(warna, lampu, tMin, tMaks, dasar, isi) {
        for (x = -20; x < W; x += w + 6) {
          w = 58 + r() * 74; h = L * (tMin + r() * (tMaks - tMin)); c.fillStyle = warna; c.fillRect(x, dasar - h, w, h + 4);
          var tipe = r(); if (tipe < .25) { c.beginPath(); c.moveTo(x, dasar - h); c.lineTo(x + w / 2, dasar - h - w * .5); c.lineTo(x + w, dasar - h); c.fill(); } else if (tipe < .5) { c.fillRect(x + w * .3, dasar - h - L * .03, w * .4, L * .03); c.fillRect(x + w * .48, dasar - h - L * .1, 4, L * .1); } else if (tipe < .65) { c.beginPath(); c.arc(x + w / 2, dasar - h, w * .4, Math.PI, 0); c.fill(); }
          if (isi) for (k = dasar - h + 16; k < dasar - 14; k += 24) for (i = x + 11; i < x + w - 15; i += 19) { var a = r(); if (a < .46) { c.fillStyle = a < .1 ? '#ffb45e' : lampu; c.globalAlpha = .55 + r() * .45; c.fillRect(i, k, 9, 12); c.globalAlpha = 1; if (a < .035) kembang.jendela.push([i, k, r()]); } }
        }
      }
      gedung('#26315c', '', .3, .52, air, false); gedung('#111c3c', '#ffe0a0', .14, .4, air, true);
      // tugu di tengah kota
      c.fillStyle = '#0c1530'; c.beginPath(); c.moveTo(540 - L * .022, air); c.lineTo(540 - L * .01, air - L * .5); c.lineTo(540 + L * .01, air - L * .5); c.lineTo(540 + L * .022, air); c.fill(); c.fillRect(540 - L * .035, air - L * .53, L * .07, L * .03); c.fillRect(540 - L * .08, air - L * .06, L * .16, L * .06);
      kembang.puncak = [540, air - L * .56, L * .032]; kembang.air = air;
      c.fillStyle = lin(c, 0, air, 0, H, [[0, '#4a3c5e'], [.18, '#1c2b52'], [1, '#0a1122']]); c.fillRect(0, air, W, H - air);
      c.save(); c.beginPath(); c.rect(0, air, W, H - air); c.clip(); for (i = 0; i < 90; i++) { c.fillStyle = r() < .5 ? '#ffd58a' : '#ffa36b'; c.globalAlpha = .1 + r() * .28; w = 14 + r() * 42; c.fillRect(r() * W, air + 6 + Math.pow(r(), 1.6) * (H - air) * .8, w, 3); } c.restore(); c.globalAlpha = 1;
      c.fillStyle = '#ffdf9c'; for (x = 30; x < W; x += 60) { c.globalAlpha = .25; bulat(c, x, air - 3, 10, '#ffdf9c'); c.globalAlpha = 1; bulat(c, x, air - 3, 4, '#fff1cc'); }
    },
    bintang: langitBintang(70, 900, 52),
    // [x, letak tegak (0 = atas kartu, 1 = batas gedung), jari-jari, warna, saat meletus, jumlah sinar]
    api: [[165, 1.12, 225, '255,184,64', .06, 32], [925, 1.1, 235, '255,92,84', .13, 34], [540, 1.16, 200, '110,205,255', .03, 28], [120, .2, 150, '255,140,190', .42, 24], [960, .24, 160, '255,214,120', .56, 26], [330, 1.14, 170, '160,255,190', .5, 26], [760, 1.13, 200, '255,170,80', .66, 30], [560, 1.12, 210, '255,120,150', .8, 30], [215, 1.08, 170, '140,200,255', .74, 26]],
    gerak: function (c, H, y0, p) {
      var L = H - y0, besar = H > 1500 ? 1.15 : H > 1200 ? .92 : .78;
      c.save(); c.beginPath(); c.rect(0, 0, W, y0); c.clip(); gambarBintang(c, kembang.bintang, p, '#dfe8ff'); c.restore();
      c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      kembang.api.forEach(function (b, n) {
        var q = ((p - b[4]) % 1 + 1) % 1 / .4, y = b[1] * y0, R = b[2] * besar, i, a, e;
        if (q >= 1) { var naik = (((p - b[4]) % 1 + 1) % 1 - .88) / .12; if (naik > 0) { var ya = kembang.air - (kembang.air - y) * Math.sin(naik * Math.PI / 2); c.strokeStyle = 'rgba(' + b[3] + ',.7)'; c.lineWidth = 4; c.beginPath(); c.moveTo(b[0], ya); c.lineTo(b[0], Math.min(kembang.air, ya + 46 * (1 - naik) + 8)); c.stroke(); } return; }
        e = 1 - Math.pow(1 - q, 3); a = Math.min(1, Math.pow(1 - q, .9) * 1.25);
        if (q < .35) pijar(c, b[0], y, R * 1.3, b[3], (.35 - q) * 2);
        pijar(c, b[0], y, R * 1.15, b[3], a * .28);
        for (var lap = 0; lap < 2; lap++) {
          var rr = R * e * (lap ? .58 : 1), jm = lap ? b[5] / 2 | 0 : b[5];
          for (i = 0; i < jm; i++) {
            var s = i / jm * TAU + n + lap * .1, gg = rr * (.9 + .1 * Math.sin(i * 7.3)), cx = Math.cos(s), cy = Math.sin(s), jt = q * q * R * .3;
            c.strokeStyle = 'rgba(' + (lap ? '255,240,205' : b[3]) + ',' + a.toFixed(3) + ')'; c.lineWidth = lap ? 3.4 : 5; c.beginPath(); c.moveTo(b[0] + cx * gg * (.52 + q * .34), y + cy * gg * (.52 + q * .34) + jt * .7); c.lineTo(b[0] + cx * gg, y + cy * gg + jt); c.stroke();
            c.globalAlpha = a * (.5 + .5 * Math.sin(i * 5 + q * 40)); if (c.globalAlpha > .02) bulat(c, b[0] + cx * gg, y + cy * gg + jt, lap ? 3.4 : 5.4, '#fff6dd'); c.globalAlpha = 1;
          }
        }
        pijar(c, b[0], kembang.air + L * .1, R * .9, b[3], a * .2); // pantulan di air
      });
      c.globalCompositeOperation = 'source-over'; c.lineCap = 'butt';
      kembang.jendela.forEach(function (j) { c.globalAlpha = gl(p, 1, j[2]); c.fillStyle = '#fff2c8'; c.fillRect(j[0], j[1], 9, 12); }); c.globalAlpha = 1;
      var t = kembang.puncak; pijar(c, t[0], t[1], t[2] * (3.4 + gl(p, 2, 0)), '255,205,110', .7); bintang5(c, t[0], t[1], t[2], '#ffe08a');
    }
  };

  var TEMA = { desa: desa, pohon: pohon, betlehem: betlehem, kertas: kertas, pantai: pantai, kembang: kembang };
  // Template acara (acara.js + tata.js) dibuat saat dibutuhkan; id-nya 'acara-01' dan seterusnya
  function tema(id) { if (Object.prototype.hasOwnProperty.call(TEMA, id)) return TEMA[id]; var a = ACARA.dari(id), t = a && TATA.buat(ACARA.ambil(a), +id.slice(-2) - 1); if (t && siap.push(id) > 40) delete TEMA[siap.shift()]; return t ? TEMA[id] = t : null; }
  var siap = [];
  var UKURAN = { tegak: { h: 1920, nama: 'Tegak 9:16', ket: 'Status WA, Story' }, potret: { h: 1350, nama: 'Potret 4:5', ket: 'Feed Instagram' }, kotak: { h: 1080, nama: 'Kotak 1:1', ket: 'Chat, foto profil' } };
  var ISI = 'Alegreya Sans';

  // ---------- tulisan ----------
  function pecah(c, teks, maks) { // pecah baris; kata yang terlalu panjang ikut dipotong
    var hasil = [];
    teks.split('\n').forEach(function (brs) {
      var kini = '';
      brs.split(/\s+/).filter(Boolean).forEach(function (k) {
        while (c.measureText(k).width > maks) { var hrf = Array.from(k), n = hrf.length; while (n > 1 && c.measureText(hrf.slice(0, n).join('')).width > maks) n--; if (n >= hrf.length) break; if (kini) { hasil.push(kini); kini = ''; } hasil.potong = true; hasil.push(hrf.slice(0, n).join('')); k = hrf.slice(n).join(''); }
        var coba = kini ? kini + ' ' + k : k;
        if (kini && c.measureText(coba).width > maks) { hasil.push(kini); kini = k; } else kini = coba;
      });
      hasil.push(kini);
    });
    while (hasil.length > 1 && !hasil[hasil.length - 1]) hasil.pop();
    return hasil;
  }
  function seimbang(c, teks, maks) { // rapikan supaya baris terakhir tidak tinggal satu kata
    var a = pecah(c, teks, maks); if (a.length < 2 || a.potong || teks.indexOf('\n') > -1) return a;
    for (var m = maks; m > maks * .55; m -= 20) { var b = pecah(c, teks, m); if (b.potong || b.length > a.length) break; a = b; }
    return a;
  }
  // Foto dalam hiasan bola pohon. d.foto = {gambar, lebar, tinggi, x, y, zum}; x/y -1..1
  function gambarFoto(c, f, x, y, D, polos) { // polos: tanpa gantungan, untuk foto di dalam medali
    var r = D / 2, s = D / Math.min(f.lebar, f.tinggi) * f.zum, w = f.lebar * s, h = f.tinggi * s, g;
    c.save(); c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 18; bulat(c, x, y, r + D * .045, '#d9a441'); c.restore();
    if (!polos) { c.fillStyle = '#c08a2e'; c.fillRect(x - D * .07, y - r - D * .12, D * .14, D * .09); c.strokeStyle = '#d9a441'; c.lineWidth = D * .022; c.beginPath(); c.arc(x, y - r - D * .15, D * .042, 0, TAU); c.stroke(); }
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.imageSmoothingQuality = 'high'; c.drawImage(f.gambar, x - w / 2 - f.x * (w - D) / 2, y - h / 2 - f.y * (h - D) / 2, w, h);
    g = c.createRadialGradient(x - r * .35, y - r * .45, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.2)'); c.fillStyle = g; c.fillRect(x - r, y - r, D, D); c.restore();
    c.strokeStyle = lin(c, x - r, y - r, x + r, y + r, [[0, '#fff0bd'], [.45, '#d9a441'], [1, '#9a6a1c']]); c.lineWidth = D * .04; c.beginPath(); c.arc(x, y, r + D * .02, 0, TAU); c.stroke();
  }
  function gambarTulisan(c, T, d, H, y0, ukurSaja) {
    var atas = H * (T.atas || .065), tinggi = y0 - (H - y0) * (T.jarak || .03) - atas, maks = T.maks || W - 190, u = 1, blok, tetap = d.foto && T.foto && T.foto(H, y0), sh = H >= 1800 ? 1.12 : H >= 1200 ? 1 : .92, ukJ = (T.besar || 1) * sh;
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    for (u = 1; u > .2; u -= .03) {
      blok = []; var h = 0, foto = null, jd = null;
      if (tetap) foto = tetap; else if (d.foto) { var D = (H >= 1800 ? 440 : H >= 1200 ? 330 : 260) * Math.min(1, tinggi / (H * .5)) * Math.max(u, .62); foto = { y: D * .7, D: D }; h = D * 1.2 + 34 * u * sh; }
      var add = function (teks, font, uk, jarak, warna, sesudah, imbang) { if (!teks) return; c.font = font.replace('$', Math.round(uk));
        if (imbang) { var pj = Math.max.apply(null, teks.split(/\s+/).map(function (k) { return c.measureText(k).width; })); if (pj > maks) { uk = Math.max(uk * .45, uk * maks / pj * .99); c.font = font.replace('$', Math.floor(uk)); } } /* kata panjang: kecilkan, jangan dipotong */ (imbang ? seimbang : pecah)(c, teks, maks).forEach(function (b) { blok.push({ t: b, f: c.font, y: h + uk * .86, w: warna, uk: uk }); h += uk * jarak; }); h += sesudah; };
      if (d.untuk) add('Untuk ' + d.untuk, '700 $px "' + ISI + '"', 46 * sh * Math.max(u, .62), 1.15, T.tinta, 26 * u * sh, true);
      jd = blok.length; add(d.judul, '$px "' + T.huruf + '"', 124 * ukJ * Math.max(u, .5), 1.14, T.judul, 34 * u * sh, true); jd = blok.slice(jd);
      add(d.pesan, '400 $px "' + ISI + '"', 50 * sh * u, 1.3, T.tinta, 34 * u * sh, true);
      if (d.dari) add(d.dari, '700 $px "' + ISI + '"', 48 * sh * Math.max(u, .62), 1.15, T.tinta, 0, true);
      if (h <= tinggi && !blok.some(function (b) { c.font = b.f; return c.measureText(b.t).width > (T.maks ? T.maks + 40 : W - 120); })) break;
    }
    var mulai = atas + Math.max(0, (tinggi - h) * .42);
    if (ukurSaja) return u;
    if (T.bayang) { c.shadowColor = T.bayang; c.shadowBlur = 16; c.shadowOffsetY = 3; }
    if (foto) { c.save(); c.shadowColor = 'transparent'; if (tetap) gambarFoto(c, d.foto, foto.x, foto.y, foto.D, true); else { foto = { x: W / 2, y: mulai + foto.y, D: foto.D }; gambarFoto(c, d.foto, foto.x, foto.y, foto.D); } c.restore(); }
    blok.forEach(function (b) { c.font = b.f; c.fillStyle = b.w; c.fillText(b.t, W / 2, mulai + b.y); });
    c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0;
    return { tinggi: h, ruang: tinggi, skala: u, judul: jd, baris: blok, mulai: mulai, foto: foto };
  }
  // Catatan kaki wajib, di pita sendiri supaya tidak pernah tertutup gambar.
  // "px" = lebar hasil sebenarnya; di GIF kecil hurufnya dibuat relatif lebih besar.
  var PITA = 104;
  function gambarKaki(c, T, d, H, px) {
    if (d.mini) return; var uk = Math.min(33, Math.max(29, 14 * W / px));
    c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = T.kaki;
    c.font = '700 ' + uk + 'px "' + ISI + '"'; c.fillText('Dibuat oleh Amajing Labs', W / 2, H - PITA + uk * 1.1);
    c.font = '400 ' + uk + 'px "' + ISI + '"'; c.fillText(d.tautan ? 'Buat kartumu di Amajing Portal: ' + d.tautan : 'Kartu ucapan gratis di Amajing Portal', W / 2, H - PITA + uk * 2.25, W - 60);
  }

  // ---------- kartu siap gambar ----------
  // Latar disimpan (paling banyak 2) supaya mengetik hanya menggambar ulang tulisannya
  var latarSimpan = [], ukurKanvas; function penggaris() { return ukurKanvas = ukurKanvas || kanvas(2, 2).getContext('2d'); }
  function ambilLatar(d, T, w, h, H, Hs, y0) {
    T.berfoto = !!d.foto; var kunci = [d.tema, H, w, y0, T.berfoto].join(), ada = latarSimpan.filter(function (l) { return l.kunci === kunci; })[0];
    if (!ada) {
      var k = kanvas(w, h), a = k.getContext('2d'); a.setTransform(w / W, 0, 0, h / H, 0, 0);
      T.diam(a, Hs, y0); a.fillStyle = T.pita; a.fillRect(0, Hs - 1, W, PITA + 1);
      ada = { kunci: kunci, kanvas: k, keadaan: Object.assign({}, T) }; if (!d.mini) { latarSimpan.push(ada); if (latarSimpan.length > 2) latarSimpan.shift(); }
    }
    return ada;
  }
  function Kartu(d, px) { // d: {tema, ukuran, untuk, judul, pesan, dari, tautan, foto}; px: lebar hasil
    var T = tema(d.tema), H = UKURAN[d.ukuran].h, k = px / W, Hs = H - PITA, pr = T.porsi[H] + (d.foto && !T.foto ? T.geser === undefined ? .075 : T.geser : 0), y0 = Math.round(Hs * pr);
    // teks panjang: pemandangan mengalah, supaya hurufnya tidak terlalu kecil
    if (T.geser === undefined) for (var cu = penggaris(), us = gambarTulisan(cu, T, d, Hs, y0, true), coba; us < .7 && pr < .7; us = coba) { pr += .05; coba = gambarTulisan(cu, T, d, Hs, Math.round(Hs * pr), true); y0 = Math.round(Hs * pr); }
    var w = Math.round(W * k / 2) * 2, h = Math.round(H * k / 2) * 2, L = ambilLatar(d, T, w, h, H, Hs, y0);
    var tulisan = kanvas(w, h), b = tulisan.getContext('2d'); b.setTransform(w / W, 0, 0, h / H, 0, 0);
    var info = this.info = gambarTulisan(b, T, d, Hs, y0); gambarKaki(b, T, d, H, px);
    this.lebar = w; this.tinggi = h; this.momen = T.momen || .12;
    // kilau yang menyapu judul: cetakan judul + pita cahaya
    var j = info.judul, cetak = null, olah, atas, tg;
    if (j && j.length && !d.mini) {
      atas = Math.max(0, Math.floor((info.mulai + j[0].y - j[0].uk) * h / H)); tg = Math.min(h - atas, Math.ceil((j[j.length - 1].y - j[0].y + j[0].uk * 1.5) * h / H));
      if (tg > 0) { cetak = kanvas(w, tg); olah = kanvas(w, tg); var e = cetak.getContext('2d'); e.setTransform(w / W, 0, 0, h / H, 0, -atas); e.textAlign = 'center'; e.fillStyle = '#fff'; j.forEach(function (x) { e.font = x.f; e.fillText(x.t, W / 2, info.mulai + x.y); }); }
    }
    this.gambar = function (c, p, polos) { // polos: tanpa tulisan, untuk uji
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.drawImage(L.kanvas, 0, 0);
      c.setTransform(w / W, 0, 0, h / H, 0, 0); Object.assign(T, L.keadaan); T.berfoto = !!d.foto; c.save(); c.beginPath(); c.rect(0, 0, W, Hs); c.clip(); T.gerak(c, Hs, y0, p); if (T.depan) T.depan(c, Hs, y0, p); c.restore();
      if (polos) return; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(tulisan, 0, 0);
      var q = (p - .55) / .28;
      if (cetak && q > 0 && q < 1) {
        var o = olah.getContext('2d'), x = -w * .25 + q * w * 1.5; o.globalCompositeOperation = 'copy'; o.drawImage(cetak, 0, 0); o.globalCompositeOperation = 'source-in';
        var g = o.createLinearGradient(x - w * .14, 0, x + w * .14, tg * .35); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); o.fillStyle = g; o.fillRect(0, 0, w, tg);
        c.drawImage(olah, 0, atas);
      }
    };
  }
  function siapkanHuruf(id) {
    var a = ['400 40px "' + ISI + '"', '700 40px "' + ISI + '"']; a.push('40px "' + tema(id).huruf + '"');
    return Promise.all(a.map(function (f) { return document.fonts.load(f, 'Selamat'); }));
  }
  window.KARTU = { tema: tema, UKURAN: UKURAN, Kartu: Kartu, siapkanHuruf: siapkanHuruf, kanvas: kanvas };
})();
