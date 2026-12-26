/* Musik kotak lonceng dari melodi domain publik, sudah direkam ke AAC (folder musik/).
   Karena sudah jadi AAC, video tetap bermusik di browser yang tidak punya pembuat suara (iPhone lama, Firefox). */
(function () {
  'use strict';
  var LAGU = {
    malamkudus: { nama: 'Malam Kudus', detik: 12 }, jingle: { nama: 'Jingle Bells', detik: 12 }, wish: { nama: 'We Wish You', detik: 12 },
    joy: { nama: 'Hai Dunia', detik: 12 }, auld: { nama: 'Auld Lang Syne', detik: 18 }
  };
  var simpan = {};
  function berkas(id) { // -> Promise<ArrayBuffer>, selalu salinan
    simpan[id] = simpan[id] || fetch('musik/' + id + '.m4a').then(function (r) { if (!r.ok) throw new Error('musik ' + r.status); return r.arrayBuffer(); }).catch(function (e) { delete simpan[id]; throw e; });
    return simpan[id].then(function (b) { return b.slice(0); });
  }
  function dekode(ac, id) { return berkas(id).then(function (b) { return new Promise(function (ok, no) { var r = ac.decodeAudioData(b, ok, no); if (r && r.catch) r.catch(no); }); }); }
  async function paket(MB, id, batas) { // paket AAC siap tempel ke MP4
    var masuk = new MB.Input({ source: new MB.BufferSource(await berkas(id)), formats: [MB.MP4] }), t = await masuk.getPrimaryAudioTrack(), hasil = [], awal = null;
    for await (var p of new MB.EncodedPacketSink(t).packets()) { if (awal === null) awal = p.timestamp; if (p.timestamp - awal + p.duration > batas + .001) break; hasil.push(p.clone({ timestamp: p.timestamp - awal })); }
    return { paket: hasil, konfigurasi: await t.getDecoderConfig() };
  }
  window.MUSIK = { LAGU: LAGU, berkas: berkas, dekode: dekode, paket: paket };
})();
