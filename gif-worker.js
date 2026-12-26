/* Pembuat GIF: palet median cut, dither halus yang diam, hanya titik yang berubah yang ditulis. */
'use strict';
var L, T, palet, lut, lalu, keluar, tabel = new Int32Array(4096 * 256), gen = 0, jeda;
var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(function (v) { return (v - 7.5) * .62; });
function Tulis() { this.a = new Uint8Array(1 << 20); this.n = 0; }
Tulis.prototype.b = function (v) { if (this.n === this.a.length) { var x = new Uint8Array(this.n * 2); x.set(this.a); this.a = x; } this.a[this.n++] = v; };
Tulis.prototype.s = function (v) { this.b(v & 255); this.b(v >> 8 & 255); };
Tulis.prototype.t = function (s) { for (var i = 0; i < s.length; i++) this.b(s.charCodeAt(i)); };
function buatPalet(bingkai) {
  var h = new Float64Array(32768), sr = new Float64Array(32768), sg = new Float64Array(32768), sb = new Float64Array(32768);
  bingkai.forEach(function (d) { for (var i = 0; i < d.length; i += 4) { var k = d[i] >> 3 << 10 | d[i + 1] >> 3 << 5 | d[i + 2] >> 3; h[k]++; sr[k] += d[i]; sg[k] += d[i + 1]; sb[k] += d[i + 2]; } });
  var w = []; for (var k = 0; k < 32768; k++) if (h[k]) w.push({ n: Math.pow(h[k], .6), c: [sr[k] / h[k], sg[k] / h[k], sb[k] / h[k]] });
  function kotak(a) { var mn = [255, 255, 255], mx = [0, 0, 0], n = 0; a.forEach(function (q) { n += q.n; for (var i = 0; i < 3; i++) { if (q.c[i] < mn[i]) mn[i] = q.c[i]; if (q.c[i] > mx[i]) mx[i] = q.c[i]; } }); var r = [(mx[0] - mn[0]) * .9, (mx[1] - mn[1]) * 1.15, (mx[2] - mn[2]) * .7], s = r.indexOf(Math.max.apply(null, r)); return { a: a, n: n, s: s, nilai: a.length > 1 ? r[s] * Math.pow(n, .45) : -1 }; }
  var q = [kotak(w)];
  while (q.length < 255) {
    var m = 0; for (var i = 1; i < q.length; i++) if (q[i].nilai > q[m].nilai) m = i;
    var o = q[m]; if (o.nilai < 0) break;
    o.a.sort(function (x, y) { return x.c[o.s] - y.c[o.s]; });
    var j = 0, akum = 0; while (j < o.a.length - 1 && (akum += o.a[j].n) < o.n / 2) j++; j = Math.max(1, Math.min(j, o.a.length - 1));
    q.splice(m, 1, kotak(o.a.slice(0, j)), kotak(o.a.slice(j)));
  }
  return q.map(function (o) { var c = [0, 0, 0]; o.a.forEach(function (x) { for (var i = 0; i < 3; i++) c[i] += x.c[i] * x.n; }); return c.map(function (v) { return Math.round(v / o.n); }); });
}
function dekat(r, g, b) { var k = r >> 2 << 12 | g >> 2 << 6 | b >> 2, v = lut[k]; if (v !== 65535) return v; var bs = 1e9; for (var i = 0; i < palet.length; i++) { var p = palet[i], dr = p[0] - r, dg = p[1] - g, db = p[2] - b, d = dr * dr * 2 + dg * dg * 4 + db * db * 3; if (d < bs) { bs = d; v = i; } } return lut[k] = v; }
function lzw(px, o) {
  var bit = 0, sisa = 0, blok = new Uint8Array(255), nb = 0, uk = 9, baru = 258;
  function keluarkan(k) { bit |= k << sisa; sisa += uk; while (sisa >= 8) { blok[nb++] = bit & 255; bit >>>= 8; sisa -= 8; if (nb === 255) { o.b(255); for (var i = 0; i < 255; i++) o.b(blok[i]); nb = 0; } } }
  o.b(8); gen++; keluarkan(256); var pre = px[0];
  for (var i = 1; i < px.length; i++) {
    var k = px[i], idx = pre << 8 | k, v = tabel[idx];
    if ((v >> 12) === gen) { pre = v & 4095; continue; }
    keluarkan(pre);
    if (baru < 4096) { tabel[idx] = gen << 12 | baru; if (baru === 1 << uk && uk < 12) uk++; baru++; } else { keluarkan(256); gen++; uk = 9; baru = 258; }
    pre = k;
  }
  keluarkan(pre); keluarkan(257); if (sisa) { blok[nb++] = bit & 255; if (nb === 255) { o.b(255); for (var z = 0; z < 255; z++) o.b(blok[z]); nb = 0; } }
  if (nb) { o.b(nb); for (i = 0; i < nb; i++) o.b(blok[i]); } o.b(0);
}
onmessage = function (e) {
  var m = e.data;
  if (m.t === 'mulai') {
    L = m.lebar; T = m.tinggi; jeda = m.jeda; palet = buatPalet(m.contoh); lut = new Uint16Array(262144).fill(65535); lalu = null; keluar = new Tulis();
    keluar.t('GIF89a'); keluar.s(L); keluar.s(T); keluar.b(0xF7); keluar.b(0); keluar.b(0);
    for (var i = 0; i < 256; i++) { var p = palet[i] || [0, 0, 0]; keluar.b(p[0]); keluar.b(p[1]); keluar.b(p[2]); }
    keluar.b(0x21); keluar.b(0xFF); keluar.b(11); keluar.t('NETSCAPE2.0'); keluar.b(3); keluar.b(1); keluar.s(0); keluar.b(0);
    postMessage({ t: 'siap' });
  } else if (m.t === 'bingkai') {
    var d = m.data, n = L * T, kini = new Uint8Array(n), px = new Uint8Array(n);
    for (var y = 0, q = 0; y < T; y++) for (var x = 0; x < L; x++, q++) {
      var b = BAYER[(y & 3) << 2 | x & 3], r = d[q * 4] + b, g = d[q * 4 + 1] + b, u = d[q * 4 + 2] + b;
      kini[q] = dekat(r < 0 ? 0 : r > 255 ? 255 : r | 0, g < 0 ? 0 : g > 255 ? 255 : g | 0, u < 0 ? 0 : u > 255 ? 255 : u | 0);
      px[q] = lalu && lalu[q] === kini[q] ? 255 : kini[q];
    }
    lalu = kini;
    keluar.b(0x21); keluar.b(0xF9); keluar.b(4); keluar.b(1 << 2 | 1); keluar.s(jeda); keluar.b(255); keluar.b(0);
    keluar.b(0x2C); keluar.s(0); keluar.s(0); keluar.s(L); keluar.s(T); keluar.b(0); lzw(px, keluar);
    postMessage({ t: 'ok' });
  } else if (m.t === 'selesai') { keluar.b(0x3B); var h = keluar.a.slice(0, keluar.n); postMessage({ t: 'hasil', data: h.buffer }, [h.buffer]); }
};
