/* Musik kotak lonceng dari melodi domain publik dan karangan sendiri (Mars, Gambus, Gamelan, Teduh, Ceria), sudah direkam ke AAC (folder musik/).
   Karena sudah jadi AAC, video tetap bermusik di browser yang tidak punya pembuat suara (iPhone lama, Firefox). */
(function () {
  'use strict';
  var LAGU = {
    malamkudus: { nama: 'Malam Kudus', detik: 12 }, jingle: { nama: 'Jingle Bells', detik: 12 }, wish: { nama: 'We Wish You', detik: 12 },
    joy: { nama: 'Hai Dunia', detik: 12 }, auld: { nama: 'Auld Lang Syne', detik: 18 },
    molihua: { nama: 'Mo Li Hua', detik: 18 }, kartini: { nama: 'Ibu Kita Kartini', detik: 18 }, canon: { nama: 'Canon', detik: 18 }, brahms: { nama: 'Nina Bobo Brahms', detik: 18 },
    ode: { nama: 'Ode Sukacita', detik: 12 }, grace: { nama: 'Amazing Grace', detik: 18 }, kejora: { nama: 'Bintang Kecil Berkelip', detik: 12 },
    mars: { nama: 'Mars', detik: 18 }, timur: { nama: 'Gambus', detik: 18 }, bali: { nama: 'Gamelan Bali', detik: 12 }, jawa: { nama: 'Gamelan Jawa', detik: 18 }, teduh: { nama: 'Teduh', detik: 18 }, ceria: { nama: 'Ceria', detik: 12 }
  };
  var simpan = {};
  function berkas(id) { // -> Promise<ArrayBuffer>, selalu salinan
    simpan[id] = simpan[id] || fetch('musik/' + id + '.m4a').then(function (r) { if (!r.ok) throw new Error('musik ' + r.status); return r.arrayBuffer(); }).catch(function (e) { delete simpan[id]; throw e.name === 'TypeError' ? new Error('Perangkat ini sedang offline dan lagu itu belum tersimpan. Sambungkan internet, atau pilih Tanpa musik.') : e; });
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
