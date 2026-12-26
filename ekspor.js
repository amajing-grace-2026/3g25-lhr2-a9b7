/* Ekspor JPEG, GIF, MP4, dan ZIP banyak nama. Semua dikerjakan di perangkat pengguna. */
(function () {
  'use strict';
  var PUTARAN = 6, FPS = 30; // satu putaran gerak = 6 detik; video = 2 putaran (3 untuk lagu 18 detik)
  function Batal() { var e = new Error('batal'); e.batal = true; return e; }
  function cek(o) { if (o.batal && o.batal()) throw Batal(); }
  function napas() { return new Promise(function (r) { setTimeout(r, 0); }); }
  function lama(musik) { return musik ? MUSIK.LAGU[musik].detik : 12; }

  async function jpeg(d) {
    var k = new KARTU.Kartu(d, 1080), c = KARTU.kanvas(k.lebar, k.tinggi); k.gambar(c.getContext('2d'), k.momen);
    var b = await new Promise(function (r) { c.toBlob(r, 'image/jpeg', .93); }); c.width = c.height = 0;
    if (!b) throw new Error('Gambar gagal dibuat. Tutup aplikasi lain, lalu coba lagi.');
    return { blob: b, akhiran: 'jpeg' };
  }

  async function gif(d, o) {
    var n = 48, k = new KARTU.Kartu(d, d.ukuran === 'tegak' ? 600 : 720), c = KARTU.kanvas(k.lebar, k.tinggi), x = c.getContext('2d', { willReadFrequently: true });
    var w = new Worker('gif-worker.js?v=3');
    function kirim(m, alih) { return new Promise(function (ok, no) { w.onmessage = function (e) { ok(e.data); }; w.onerror = function (e) { no(new Error(e.message || 'GIF')); }; w.postMessage(m, alih || []); }); }
    function ambil(p) { k.gambar(x, p); return x.getImageData(0, 0, c.width, c.height).data; }
    try {
      await kirim({ t: 'mulai', lebar: c.width, tinggi: c.height, jeda: 10, contoh: [ambil(k.momen), ambil(.5), ambil(.82)] });
      for (var i = 0; i < n; i++) { cek(o); var a = ambil((i / n + k.momen) % 1); await kirim({ t: 'bingkai', data: a }, [a.buffer]); o.maju((i + 1) / n); }
      var h = await kirim({ t: 'selesai' });
      return { blob: new Blob([h.data], { type: 'image/gif' }), akhiran: 'gif' };
    } finally { w.terminate(); }
  }

  var MB;
  async function rekam(d, o, lebar, suara) {
    var H = Math.round(KARTU.UKURAN[d.ukuran].h * lebar / 1080 / 2) * 2, laju = lebar === 1080 ? 6e6 : 3.5e6, detik = lama(o.musik);
    if (!await MB.canEncodeVideo('avc', { width: lebar, height: H, bitrate: laju })) return null;
    var k = new KARTU.Kartu(d, lebar), c = KARTU.kanvas(k.lebar, k.tinggi), x = c.getContext('2d');
    var out = new MB.Output({ format: new MB.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new MB.BufferTarget() });
    var v = new MB.CanvasSource(c, { codec: 'avc', bitrate: laju, keyFrameInterval: 2 }), s;
    out.addVideoTrack(v, { frameRate: FPS }); if (suara) { s = new MB.EncodedAudioPacketSource('aac'); out.addAudioTrack(s); }
    try {
      await out.start();
      if (s) { for (var j = 0; j < suara.paket.length; j++) await s.add(suara.paket[j], j ? undefined : { decoderConfig: suara.konfigurasi }); s.close(); }
      var n = detik * FPS, t = performance.now();
      for (var i = 0; i < n; i++) {
        cek(o); k.gambar(x, (i / (PUTARAN * FPS) + k.momen) % 1); await v.add(i / FPS, 1 / FPS);
        if (performance.now() - t > 60) { o.maju((i + 1) / n); await napas(); t = performance.now(); }
      }
      v.close(); await out.finalize(); return out.target.buffer;
    } catch (e) { try { await out.cancel(); } catch (_) {} throw e; }
  }
  async function mp4(d, o) {
    if (!('VideoEncoder' in window)) throw new Error('Browser ini belum bisa membuat MP4. Buka lewat Chrome, Edge, atau Safari versi terbaru, atau pilih Animasi.');
    MB = MB || await import('./vendor/mediabunny.min.mjs');
    var catatan = '', suara = null, isi = null, salah = null;
    if (o.musik) try { suara = await MUSIK.paket(MB, o.musik, lama(o.musik)); } catch (e) { console.warn(e); catatan = 'Musik gagal dimuat, jadi videonya tanpa suara'; }
    // Beberapa HP mengaku sanggup 1080p lalu gagal di tengah jalan: ulangi di 720p
    for (var L = 1080; L >= 720 && !isi; L -= 360) try { isi = await rekam(d, o, L, suara); } catch (e) { if (e.batal) throw e; salah = e; console.warn(e); o.maju(0); }
    if (!isi) { if (salah) throw salah; throw new Error('Perangkat ini tidak punya pembuat video H.264. Coba di Chrome atau Safari terbaru, atau pilih Animasi.'); }
    return { blob: new Blob([isi], { type: 'video/mp4' }), akhiran: 'mp4', catatan: catatan };
  }

  // ---------- ZIP tanpa kompresi (JPEG sudah padat) ----------
  var CRC = new Uint32Array(256).map(function (_, i) { for (var k = 0; k < 8; k++) i = i & 1 ? i >>> 1 ^ 0xEDB88320 : i >>> 1; return i; });
  function crc(a) { var c = -1; for (var i = 0; i < a.length; i++) c = CRC[(c ^ a[i]) & 255] ^ c >>> 8; return (c ^ -1) >>> 0; }
  async function zip(berkas) { // [{nama (ASCII), blob}]
    var bagian = [], pusat = [], letak = 0, w = new Date(), jam = w.getHours() << 11 | w.getMinutes() << 5 | w.getSeconds() >> 1, tgl = w.getFullYear() - 1980 << 9 | w.getMonth() + 1 << 5 | w.getDate();
    for (var i = 0; i < berkas.length; i++) {
      var isi = new Uint8Array(await berkas[i].blob.arrayBuffer()), nm = new TextEncoder().encode(berkas[i].nama), k = crc(isi);
      var kepala = function (sentral) { var b = new DataView(new ArrayBuffer(sentral ? 46 : 30)), p = 0, U2 = function (v) { b.setUint16(p, v, true); p += 2; }, U4 = function (v) { b.setUint32(p, v, true); p += 4; }; U4(sentral ? 0x02014b50 : 0x04034b50); if (sentral) U2(20); U2(20); U2(0x800); U2(0); U2(jam); U2(tgl); U4(k); U4(isi.length); U4(isi.length); U2(nm.length); U2(0); if (sentral) { U2(0); U2(0); U2(0); U4(0); U4(letak); } return b.buffer; };
      bagian.push(kepala(false), nm, berkas[i].blob); pusat.push(kepala(true), nm); letak += 30 + nm.length + isi.length;
    }
    var pj = pusat.reduce(function (a, b) { return a + b.byteLength; }, 0), z = new DataView(new ArrayBuffer(22)); z.setUint32(0, 0x06054b50, true); z.setUint16(8, berkas.length, true); z.setUint16(10, berkas.length, true); z.setUint32(12, pj, true); z.setUint32(16, letak, true);
    return new Blob(bagian.concat(pusat, z.buffer), { type: 'application/zip' });
  }
  async function banyak(d, o) { // o.nama: daftar nama
    var hasil = [];
    for (var i = 0; i < o.nama.length; i++) {
      cek(o); var h = await jpeg(Object.assign({}, d, { untuk: o.nama[i] })), dasar = String(i + 1).padStart(String(o.nama.length).length, '0') + '-' + (slug(o.nama[i]) || 'kartu');
      hasil.push({ nama: dasar + '.jpeg', blob: h.blob }); o.maju((i + 1) / o.nama.length); await napas();
    }
    return { blob: await zip(hasil), akhiran: 'zip', daftar: hasil };
  }
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-$/, ''); }
  window.EKSPOR = { jpeg: jpeg, gif: gif, mp4: mp4, banyak: banyak, zip: zip, slug: slug, lama: lama, PUTARAN: PUTARAN };
})();
