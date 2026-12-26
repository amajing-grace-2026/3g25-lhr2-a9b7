(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, UNTAIAN = new URLSearchParams(location.search);
  // Alamat di kartu mengikuti alamat situs ini sendiri. Alamat uji tidak pernah dicetak.
  function alamat() {
    var h = location.hostname;
    if (/^(localhost|127\.0\.0\.1)$/.test(h)) h = UNTAIAN.get('situs') || ''; else if (/github\.io$|^\d+\.|^$/.test(h)) h = '';
    if (/\.pages\.dev$/.test(h)) h = h.split('.').slice(-3).join('.');
    return h.replace(/^www\./, '');
  }
  var SITUS = alamat(), TAUTAN = SITUS ? SITUS + '/kartu' : '', kini = new Date();
  var URUT = ACARA.urut(kini), AWAL = URUT[0].a.id;
  // Semua judul dan ucapan bawaan, untuk tahu mana yang sudah diubah sendiri oleh pemakai
  var JUDUL_SEMUA = [], PESAN_SEMUA = [];
  ACARA.semua.forEach(function (a) { JUDUL_SEMUA = JUDUL_SEMUA.concat(ACARA.judul(a, kini)); Object.keys(a.pesan).forEach(function (k) { PESAN_SEMUA = PESAN_SEMUA.concat(a.pesan[k]); }); });
  function isiAwal(id) { var a = ACARA.ambil(id), k = Object.keys(a.pesan)[0]; return { judul: ACARA.judul(a, kini)[0], pesan: a.pesan[k][0], tema: ACARA.template(a)[0], musik: a.musik[0] }; }

  var d = Object.assign({ untuk: '', dari: '', ukuran: 'tegak' }, isiAwal(AWAL));
  try {
    var s = JSON.parse(localStorage.getItem('amj_natal_v1') || '{}'); Object.keys(d).forEach(function (k) { if (typeof s[k] === 'string') d[k] = s[k]; });
    // Kartu lama yang acaranya sudah lewat: pindah ke acara terdekat, nama tetap
    var ac0 = ACARA.dari(d.tema), jd0 = ac0 && ACARA.jadwal(ACARA.ambil(ac0), kini); if (!ac0 || (!(Date.now() - s.pada < 4 * 864e5) && !(jd0 && jd0.sisa < 45) && s.tema)) Object.assign(d, isiAwal(AWAL));
  } catch (e) {}
  var punya = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  function sahkan(o) { if (!ACARA.dari(o.tema)) o.tema = isiAwal(AWAL).tema; if (!punya(KARTU.UKURAN, o.ukuran)) o.ukuran = 'tegak'; if (o.musik && !punya(MUSIK.LAGU, o.musik)) o.musik = ''; return o; }
  sahkan(d); var acara = ACARA.ambil(ACARA.dari(d.tema));
  var foto = null; // hanya di memori, tidak disimpan
  function simpan() { try { localStorage.setItem('amj_natal_v1', JSON.stringify(Object.assign({ pada: Date.now() }, d))); } catch (e) {} }
  function rapikan(t) { var b = t.replace(/\r/g, '').trim().replace(/[^\S\n]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').split('\n'); return b.length > 9 ? b.slice(0, 8).join('\n') + '\n' + b.slice(8).filter(Boolean).join(' ') : b.join('\n'); }
  function data() { return { untuk: d.untuk.trim(), dari: d.dari.trim(), judul: d.judul.trim(), pesan: rapikan(d.pesan), tema: d.tema, ukuran: d.ukuran, tautan: TAUTAN, foto: foto }; }

  // ---------- pratinjau ----------
  var tenang = matchMedia('(prefers-reduced-motion: reduce)');
  function Layar(kanvas, wadah, ambil) { // satu kanvas yang mengikuti ukuran wadahnya
    var x = kanvas.getContext('2d'), kartu = null, akhir = 0, mulai = performance.now(), L = { kotor: true, jalan: false };
    function susun() {
      var r = wadah.getBoundingClientRect(); if (r.width < 10) return false;
      var i = ambil(), px = Math.max(320, Math.min(1080, Math.round(r.width * Math.min(devicePixelRatio || 1, 2) / 20) * 20));
      kartu = new KARTU.Kartu(i, px); if (kanvas.width !== kartu.lebar || kanvas.height !== kartu.tinggi) { kanvas.width = kartu.lebar; kanvas.height = kartu.tinggi; }
      kanvas.setAttribute('aria-label', 'Kartu: ' + [i.untuk && 'untuk ' + i.untuk, i.judul, i.pesan, i.dari && 'dari ' + i.dari].filter(Boolean).join('. ')); L.info = kartu.info; return true;
    }
    function bingkai(t) {
      requestAnimationFrame(bingkai); if (!L.jalan || document.hidden || t - akhir < 30) return; akhir = t;
      var ganti = L.kotor; if (ganti) { if (!susun()) return; L.kotor = false; }
      if (kartu && (!tenang.matches || ganti)) kartu.gambar(x, tenang.matches ? kartu.momen : ((t - mulai) / 1000 / EKSPOR.PUTARAN + kartu.momen) % 1);
    }
    requestAnimationFrame(bingkai);
    if ('ResizeObserver' in window) new ResizeObserver(function () { L.kotor = true; }).observe(wadah); else addEventListener('resize', function () { L.kotor = true; });
    return L;
  }
  var utama = Layar($('lihat'), $('bingkai'), data);
  function ubah() { utama.kotor = true; simpan(); }

  // Saat mengetik di HP, panggung mengecil supaya kolom isian tidak tertutup papan ketik
  var jedaKetik; $('borang').addEventListener('focusin', function (e) { if (e.target.matches('input:not([type=radio]):not([type=file]):not([type=range]),textarea')) { clearTimeout(jedaKetik); document.body.classList.add('ketik'); } });
  $('borang').addEventListener('focusout', function () { clearTimeout(jedaKetik); jedaKetik = setTimeout(function () { document.body.classList.remove('ketik'); }, 400); });

  // ---------- isian ----------
  function hitung() { var n = 320 - $('pesan').value.length; $('sisa').textContent = n < 80 ? 'Sisa ' + n + ' huruf' : ''; }
  function isi(k, v) { d[k] = v; $(k).value = v; if (k === 'pesan') hitung(); }
  ['untuk', 'dari', 'judul', 'pesan'].forEach(function (k) { $(k).value = d[k]; $(k).addEventListener('input', function () { d[k] = this.value; if (k === 'pesan') { hitung(); tandai(''); } ubah(); }); });
  $('borang').addEventListener('submit', function (e) { e.preventDefault(); });
  $('borang').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'file') e.target.blur(); });
  function tandai(n) { Array.prototype.forEach.call($('contoh').children, function (b) { b.setAttribute('aria-pressed', String(b.textContent === n)); }); }
  function susunContoh() {
    $('contoh').textContent = ''; Object.keys(acara.pesan).forEach(function (n) {
      var b = document.createElement('button'), a = acara.pesan[n]; b.type = 'button'; b.textContent = n; b.setAttribute('aria-pressed', String(a.indexOf(d.pesan) > -1));
      b.onclick = function () { if (d.pesan.trim() && PESAN_SEMUA.indexOf(d.pesan) < 0 && !confirm('Ganti ucapan yang sudah kamu tulis?')) return; isi('pesan', a[(a.indexOf(d.pesan) + 1) % a.length]); tandai(n); ubah(); };
      $('contoh').append(b);
    });
    $('daftarJudul').textContent = ''; ACARA.judul(acara, kini).forEach(function (j) { var o = document.createElement('option'); o.value = j; $('daftarJudul').append(o); });
  }
  $('judulLain').onclick = function () { var j = ACARA.judul(acara, kini); isi('judul', j[(j.indexOf(d.judul) + 1) % j.length]); ubah(); };
  function radio(ke, nama, nilai, buatIsi, saat) {
    var l = document.createElement('label'), i = document.createElement('input'); i.type = 'radio'; i.name = nama; i.value = nilai; i.checked = d[nama] === nilai;
    i.onchange = function () { var dulu = d[nama]; d[nama] = nilai; segarkan(nama); if (saat) saat(dulu); ubah(); }; l.append(i); buatIsi(l); ke.append(l);
  }
  function segarkan(nama) { Array.prototype.forEach.call(document.getElementsByName(nama), function (i) { i.checked = i.value === d[nama]; i.parentNode.classList.toggle('terpilih', i.checked); }); }
  function kado(t) { return t === 'kertas' ? '#2a5c41' : KARTU.tema(t).warna[0]; }
  function warnai() { var k = kado(d.tema), g = document.documentElement.style; g.setProperty('--kado', k); document.querySelector('meta[name=theme-color]').content = k; g.setProperty('--rasio', 1080 / KARTU.UKURAN[d.ukuran].h); $('ketVideo').textContent = '.mp4 ' + EKSPOR.lama(d.musik) + ' dtk'; }

  // ---------- acara ----------
  function sisa(j) { return !j ? '' : j.sisa === 0 ? 'hari ini' : j.sisa === 1 ? 'besok' : j.sisa < 0 ? 'baru lewat' : j.sisa + ' hari lagi'; }
  function lengkap(a, j) { return j ? j.hari + ', ' + j.teks + (a.kira ? ' (perkiraan)' : '') : 'Tanggal berikutnya menyusul'; }
  function tampilAcara() {
    var j = ACARA.jadwal(acara, kini); $('acaraNama').textContent = acara.nama; $('acaraTgl').textContent = lengkap(acara, j) + (j ? ', ' + sisa(j) : ''); $('acaraHari').textContent = j ? j.d.getDate() : '?'; $('acaraBulan').textContent = j ? j.bulan.slice(0, 3) : '';
    $('dekat').textContent = ''; URUT.filter(function (u) { return u.a !== acara && u.j; }).slice(0, 4).forEach(function (u) { var b = document.createElement('button'); b.type = 'button'; b.textContent = u.a.nama; b.onclick = function () { pilihAcara(u.a.id); }; $('dekat').append(b); });
  }
  function pilihAcara(id, tema) {
    var a = ACARA.ambil(id), n = isiAwal(id), kustom = d.pesan.trim() && PESAN_SEMUA.indexOf(d.pesan) < 0; acara = a; d.tema = tema || n.tema;
    if (!d.judul.trim() || JUDUL_SEMUA.indexOf(d.judul) > -1) isi('judul', n.judul); if (!kustom) isi('pesan', n.pesan); else kabar('Ucapan yang kamu tulis sendiri tidak diubah.');
    d.musik = n.musik; var main = !!sumber; diam(); tampilAcara(); susunContoh(); susunMusik(); susunTema(); gantiTema(); if (main && d.musik) bunyi(d.musik);
  }
  function bukaAcara() {
    var w = $('isiAcara'), bulan = ''; w.textContent = ''; URUT.forEach(function (u) {
      var nb = u.j ? u.j.bulan : 'Tanggal berikutnya menyusul'; if (nb !== bulan) { var h = document.createElement('h3'); h.textContent = bulan = nb; w.append(h); }
      var b = document.createElement('button'), t = document.createElement('span'), i = document.createElement('span'), n = document.createElement('b'), k = document.createElement('small'); b.type = 'button'; t.className = 'sobek'; t.textContent = u.j ? u.j.d.getDate() : '?'; n.textContent = u.a.nama; k.textContent = u.j ? [u.j.hari, sisa(u.j), u.a.kira && 'menunggu sidang isbat'].filter(Boolean).join(', ') : ACARA.template(u.a).length + ' gambar'; i.append(n, k); b.append(t, i); if (u.a === acara) b.setAttribute('aria-current', 'true');
      b.onclick = function () { $('daftarAcara').close(); pilihAcara(u.a.id); scrollTo(0, 0); }; w.append(b);
    });
    $('daftarAcara').showModal(); w.scrollTop = 0;
  }
  $('gantiAcara').onclick = $('semuaAcara').onclick = bukaAcara; $('tutupAcara').onclick = function () { $('daftarAcara').close(); };
  $('daftarAcara').addEventListener('click', function (e) { if (e.target === this) this.close(); });

  // ---------- template ----------
  var RINGKAS = 6, terbuka = false, giliran = 0, noTema = 0;
  function gantiTema() { var no = ++noTema; warnai(); segarkan('tema'); KARTU.siapkanHuruf(d.tema).catch(function () {}).then(function () { if (no === noTema) ubah(); }); var i = ACARA.template(acara).indexOf(d.tema); $('temaKe').textContent = (i + 1) + ' dari ' + ACARA.template(acara).length; if (i >= RINGKAS && !terbuka) bukaTema(); }
  function bukaTema() { terbuka = true; $('tema').classList.add('semua'); $('lihatSemua').hidden = true; antreMini(); }
  $('lihatSemua').onclick = bukaTema;
  function geserTema(n) { var t = ACARA.template(acara); d.tema = t[(t.indexOf(d.tema) + n + t.length) % t.length]; gantiTema(); }
  $('lalu').onclick = function () { geserTema(-1); }; $('lanjut').onclick = function () { geserTema(1); };
  $('acak').onclick = function () { geserTema(1 + Math.floor(Math.random() * (ACARA.template(acara).length - 1))); };
  function susunTema() {
    var t = ACARA.template(acara); terbuka = false; giliran++; $('tema').textContent = ''; $('tema').classList.remove('semua'); $('lihatSemua').hidden = false; $('lihatSemua').textContent = 'Lihat semua ' + t.length + ' gambar';
    t.forEach(function (id) { radio($('tema'), 'tema', id, function (l) { var c = document.createElement('canvas'); c.width = 212; c.height = 264; c.dataset.id = id; l.append(c, KARTU.tema(id).nama); }, gantiTema); }); antreMini();
  }
  function antreMini() { // gambar kecil dibuat bergantian supaya layar tetap lancar
    var no = ++giliran, a = Array.prototype.filter.call($('tema').querySelectorAll('canvas'), function (c, i) { return !c.dataset.jadi && (terbuka || i < RINGKAS); }), J = ACARA.judul(acara, kini)[0];
    (function satu() { var c = a.shift(); if (!c || no !== giliran) return; KARTU.siapkanHuruf(c.dataset.id).catch(function () {}).then(function () { if (no !== giliran) return; var k = new KARTU.Kartu({ tema: c.dataset.id, ukuran: 'potret', untuk: '', judul: J, pesan: '', dari: '', mini: true }, 212), g = KARTU.kanvas(k.lebar, k.tinggi); k.gambar(g.getContext('2d'), k.momen); c.getContext('2d').drawImage(g, 0, 0, 212, 264); c.dataset.jadi = '1'; setTimeout(satu, 12); }); })();
  }
  Object.keys(KARTU.UKURAN).forEach(function (u) { radio($('ukuran'), 'ukuran', u, function (l) { var s = document.createElement('small'); s.textContent = KARTU.UKURAN[u].ket; l.append(KARTU.UKURAN[u].nama, s); }, warnai); });
  var semuaLagu = false;
  function susunMusik() {
    var m = semuaLagu ? Object.keys(MUSIK.LAGU) : acara.musik.filter(Boolean); if (d.musik && m.indexOf(d.musik) < 0) m.push(d.musik); $('musik').textContent = '';
    m.concat('').forEach(function (x) { radio($('musik'), 'musik', x, function (l) { l.append(x ? MUSIK.LAGU[x].nama : 'Tanpa musik'); }, gantiMusik); }); segarkan('musik'); $('laguLain').hidden = semuaLagu; $('putar').hidden = !d.musik;
  }
  $('laguLain').onclick = function () { semuaLagu = true; susunMusik(); };

  // ---------- foto ----------
  $('pilihFoto').onchange = function () {
    var f = this.files[0]; this.value = ''; if (!f) return; var u = URL.createObjectURL(f), g = new Image();
    g.onload = function () {
      var s = Math.min(1, 1400 / Math.max(g.naturalWidth, g.naturalHeight)), c = KARTU.kanvas(Math.max(1, Math.round(g.naturalWidth * s)), Math.max(1, Math.round(g.naturalHeight * s))), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(g, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      foto = { gambar: c, lebar: c.width, tinggi: c.height, x: 0, y: c.height > c.width ? -.35 : 0, zum: 1 }; $('zum').value = 1; tampilFoto();
    };
    g.onerror = function () { URL.revokeObjectURL(u); kabar('Foto ini tidak bisa dibuka. Pakai foto JPG atau PNG.'); }; g.src = u;
  };
  function tampilFoto() { $('aturFoto').hidden = $('buangFoto').hidden = !foto; $('lblFoto').textContent = foto ? 'Ganti foto' : 'Tambah foto'; $('lihat').classList.toggle('geser', !!foto); utama.kotor = true; }
  $('buangFoto').onclick = function () { foto = null; tampilFoto(); };
  $('zum').oninput = function () { if (foto) { foto.zum = Number(this.value); utama.kotor = true; } };
  var tarik = null;
  $('lihat').addEventListener('pointerdown', function (e) { if (!foto) return; tarik = { x: e.clientX, y: e.clientY, fx: foto.x, fy: foto.y }; try { this.setPointerCapture(e.pointerId); } catch (_) {} });
  $('lihat').addEventListener('pointermove', function (e) {
    if (!tarik || !foto || !utama.info || !utama.info.foto) return;
    var k = 1080 / this.getBoundingClientRect().width, D = utama.info.foto.D, s = D / Math.min(foto.lebar, foto.tinggi) * foto.zum, sx = (foto.lebar * s - D) / 2, sy = (foto.tinggi * s - D) / 2, jepit = function (v) { return Math.max(-1, Math.min(1, v)); };
    if (sx > .5) foto.x = jepit(tarik.fx - (e.clientX - tarik.x) * k / sx); if (sy > .5) foto.y = jepit(tarik.fy - (e.clientY - tarik.y) * k / sy); utama.kotor = true;
  });
  ['pointerup', 'pointercancel'].forEach(function (n) { $('lihat').addEventListener(n, function () { tarik = null; }); });

  // ---------- musik ----------
  var ac, sumber = null, nomor = 0;
  function diam() { nomor++; if (sumber) { try { sumber.stop(); } catch (e) {} sumber = null; } $('putar').textContent = 'Dengarkan musik'; $('putar').setAttribute('aria-pressed', 'false'); $('bisu').textContent = 'Nyalakan musik'; $('bisu').setAttribute('aria-pressed', 'true'); }
  function bunyi(id) {
    diam(); var no = nomor;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) { return; }
    MUSIK.dekode(ac, id).then(function (b) { if (no !== nomor) return; sumber = ac.createBufferSource(); sumber.buffer = b; sumber.loop = true; sumber.connect(ac.destination); sumber.start(); $('putar').textContent = 'Matikan musik'; $('putar').setAttribute('aria-pressed', 'true'); $('bisu').textContent = 'Matikan musik'; $('bisu').setAttribute('aria-pressed', 'false'); }).catch(function () { if (no === nomor) kabar('Musik belum bisa diputar. Periksa sambungan internetmu.'); });
  }
  function gantiMusik() { var main = !!sumber; diam(); $('putar').hidden = !d.musik; if (main && d.musik) bunyi(d.musik); warnai(); }
  $('putar').onclick = function () { sumber ? diam() : bunyi(d.musik); };
  document.addEventListener('visibilitychange', function () { if (document.hidden) diam(); });

  // ---------- simpan & bagikan ----------
  var JUDUL = { jpeg: 'Membuat gambar', gif: 'Membuat animasi', mp4: 'Membuat video', banyak: 'Membuat semua kartu' }, minta = 0, url = '', berkas = [];
  var DALAM_APP = /Instagram|FBA[NV]|FB_IAB|\bLine\/|musical_ly|BytedanceWebview|; wv\)/i.test(navigator.userAgent); $('dalamApp').hidden = !DALAM_APP;
  function kabar(t) { $('kabar').textContent = t; clearTimeout(kabar.t); kabar.t = setTimeout(function () { $('kabar').textContent = ''; }, 4000); }
  function tampil(m) { $('proses').hidden = m !== 'proses'; $('hasil').hidden = m !== 'hasil'; $('unduh').hidden = m !== 'hasil'; $('salin').hidden = m !== 'hasil' || !TAUTAN; $('bagi').hidden = true; $('tutup').textContent = m === 'proses' ? 'Batalkan' : 'Tutup'; $('salah').textContent = ''; }
  function maju(v) { $('maju').value = v; $('persen').textContent = Math.round(v * 100) + '%'; }
  function ajakan() { return TAUTAN ? 'Buat kartu ucapanmu sendiri, gratis: https://' + TAUTAN + '/' : 'Kartu ini dibuat dengan Amajing Labs.'; }
  function mb(n) { return n < 1e6 ? Math.round(n / 1e3) + ' KB' : (n / 1e6).toFixed(1).replace('.', ',') + ' MB'; }
  function bisaBagi(b) { try { return !!(navigator.canShare && navigator.canShare({ files: b })); } catch (e) { return false; } }
  async function buat(jenis, nama) {
    var no = ++minta; diam(); utama.jalan = false; $('kjudul').textContent = JUDUL[jenis]; maju(0); tampil('proses'); $('media').textContent = ''; if (!$('kotak').open) $('kotak').showModal();
    try {
      await KARTU.siapkanHuruf(d.tema).catch(function () {}); await new Promise(function (r) { setTimeout(r, 30); });
      var h = await EKSPOR[jenis](data(), { musik: d.musik, nama: nama, maju: function (v) { if (no === minta) maju(v); }, batal: function () { return no !== minta; } });
      if (no !== minta) return;
      var s = jenis === 'banyak' ? nama.length + '-nama' : EKSPOR.slug(d.untuk), nf = 'kartu-ucapan' + (s ? '-' + s : '') + '.' + h.akhiran;
      if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(h.blob); berkas = [new File([h.blob], nf, { type: h.blob.type })];
      if (jenis === 'mp4') { var v = document.createElement('video'); v.controls = v.loop = v.playsInline = true; v.src = url; $('media').append(v); }
      else if (jenis === 'banyak') { var w = document.createElement('div'); w.className = 'jejer'; h.daftar.slice(0, 3).forEach(function (x) { var i = document.createElement('img'), u = URL.createObjectURL(x.blob); i.onload = function () { URL.revokeObjectURL(u); }; i.alt = ''; i.src = u; w.append(i); }); $('media').append(w); }
      else { var g = document.createElement('img'); g.src = url; g.alt = 'Hasil kartu'; $('media').append(g); }
      if (jenis === 'banyak' && h.daftar.length <= 10) { var satuan = h.daftar.map(function (x) { return new File([x.blob], x.nama, { type: 'image/jpeg' }); }); if (bisaBagi(satuan)) berkas = satuan; }
      $('kjudul').textContent = jenis === 'banyak' ? nama.length + ' kartu siap' : 'Kartumu siap'; $('unduh').href = url; $('unduh').download = nf;
      $('rincian').textContent = [mb(h.blob.size), h.catatan, DALAM_APP && /jpeg|gif/.test(jenis) && 'Kalau Simpan tidak jalan, tekan lama gambarnya'].filter(Boolean).join('. '); tampil('hasil');
      $('bagi').hidden = !bisaBagi(berkas); ($('bagi').hidden ? $('unduh') : $('bagi')).focus();
    } catch (e) {
      if (no !== minta || e.batal) return; console.error(e); $('kjudul').textContent = 'Kartu belum jadi'; tampil('salah'); $('salah').textContent = /^(Browser|Perangkat|Gambar)/.test(e.message) ? e.message : 'Ada kendala saat membuat berkas. Tutup aplikasi lain, lalu coba lagi.';
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.kirim [data-jenis]'), function (b) { b.onclick = function () { buat(b.dataset.jenis); }; });
  $('buatBanyak').onclick = function () {
    var n = $('nama').value.split(/\r?\n/).map(function (x) { return x.replace(/\s+/g, ' ').trim().slice(0, 60); }).filter(Boolean);
    if (!n.length) { kabar('Tulis dulu namanya, satu per baris.'); $('nama').focus(); return; }
    if (n.length > 100) { kabar('Ada ' + n.length + ' nama. Kurangi jadi paling banyak 100.'); return; } buat('banyak', n);
  };
  $('kotak').addEventListener('close', function () { if (this.open) return; minta++; utama.jalan = $('terima').hidden; utama.kotor = true; $('media').textContent = ''; if (url) { var u = url; url = ''; setTimeout(function () { URL.revokeObjectURL(u); }, 60000); } });
  $('tutup').onclick = function () { minta++; $('kotak').close(); };
  function salin(t, b, asli) { var ok = function () { b.textContent = 'Tersalin'; setTimeout(function () { b.textContent = asli; }, 2000); }; if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, function () { prompt('Salin teks ini:', t); }); else prompt('Salin teks ini:', t); }
  $('bagi').onclick = function () { navigator.share({ files: berkas, text: ajakan() }).catch(function (e) { if (e.name !== 'AbortError') $('salah').textContent = 'Belum bisa dibagikan dari sini. Pilih Simpan, lalu kirim dari galeri.'; }); };
  $('salin').onclick = function () { salin(ajakan(), this, 'Salin ajakan'); };

  // ---------- kartu lewat tautan: isi kartu ada di belakang tanda #, tidak pernah terkirim ke server ----------
  var KUNCI = ['untuk', 'dari', 'judul', 'pesan', 'tema', 'ukuran', 'musik'], BATAS = [60, 60, 50, 320, 16, 12, 12];
  function sandi(o) { var b = new TextEncoder().encode(JSON.stringify(KUNCI.map(function (k) { return o[k]; }))), s = ''; b.forEach(function (x) { s += String.fromCharCode(x); }); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function baca(t) { try { var s = atob(t.replace(/-/g, '+').replace(/_/g, '/')), a = JSON.parse(new TextDecoder().decode(Uint8Array.from(s, function (x) { return x.charCodeAt(0); }))), o = {}; if (!Array.isArray(a) || a.length !== KUNCI.length) return null; for (var i = 0; i < KUNCI.length; i++) { if (typeof a[i] !== 'string') return null; o[KUNCI[i]] = a[i].slice(0, BATAS[i]); } return sahkan(o); } catch (e) { return null; } }
  $('kirimTautan').hidden = !TAUTAN; $('kirim').classList.toggle('empat', !!TAUTAN);
  $('kirimTautan').onclick = function () {
    var o = data(); o.musik = d.musik; var u = 'https://' + TAUTAN + '/#k=' + sandi(o), t = (o.untuk ? 'Untuk ' + o.untuk + ', ada' : 'Ada') + ' kartu ucapan untukmu' + (o.dari ? ' dari ' + o.dari : '') + '. Buka di sini:';
    if (foto) kabar('Foto tidak ikut di kartu tautan. Untuk mengirim foto, pilih Gambar atau Video.');
    var b = this.querySelector('b'); if (navigator.share) navigator.share({ text: t + ' ' + u }).catch(function (e) { if (e.name !== 'AbortError') salin(t + ' ' + u, b, 'Tautan'); }); else salin(t + ' ' + u, b, 'Tautan');
  };
  var kiriman = null, besar = null;
  function terima() {
    var m = /^#k=([\w-]+)$/.exec(location.hash); if (!m) return false; kiriman = baca(m[1]);
    if (!kiriman) { history.replaceState(null, '', location.pathname + location.search); kabar('Tautan kartunya tidak lengkap. Minta pengirim menyalin ulang.'); return false; }
    kiriman.tautan = TAUTAN; kiriman.pesan = rapikan(kiriman.pesan); utama.jalan = false; if ($('kotak').open) $('kotak').close(); diam();
    var g = document.documentElement.style; g.setProperty('--kado', kado(kiriman.tema)); g.setProperty('--rasio2', 1080 / KARTU.UKURAN[kiriman.ukuran].h);
    $('sapa').textContent = kiriman.untuk ? 'Untuk ' + kiriman.untuk : 'Ada kartu untukmu'; $('terima').hidden = false; $('terima').classList.remove('buka'); $('tata').inert = $('kirim').inert = true; $('bisu').hidden = !kiriman.musik; document.body.classList.add('penerima');
    if (!besar) besar = Layar($('hidup'), $('bingkaiBesar'), function () { return kiriman; }); KARTU.siapkanHuruf(kiriman.tema).catch(function () {}).then(function () { besar.kotor = true; }); besar.kotor = true; besar.jalan = false; $('amplop').focus(); return true;
  }
  $('amplop').onclick = function () { $('terima').classList.add('buka'); besar.kotor = true; besar.jalan = true; if (kiriman.musik) bunyi(kiriman.musik); setTimeout(function () { $('buatSendiri').focus({ preventScroll: true }); }, 900); };
  $('bisu').onclick = function () { sumber ? diam() : bunyi(kiriman.musik); };
  $('buatSendiri').onclick = function () { diam(); var ak = ACARA.dari(kiriman.tema); if (ak !== acara.id && !d.untuk && !d.dari && PESAN_SEMUA.indexOf(d.pesan) > -1) pilihAcara(ak, kiriman.tema); /* langsung ke acara yang sama dengan kartu yang diterima */ besar.jalan = false; history.replaceState(null, '', location.pathname + location.search); $('terima').hidden = true; $('tata').inert = $('kirim').inert = false; document.body.classList.remove('penerima'); warnai(); utama.jalan = true; utama.kotor = true; scrollTo(0, 0); };
  addEventListener('hashchange', terima);

  // ---------- instal ----------
  var pasang; addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); pasang = e; $('instal').hidden = false; });
  $('instal').onclick = function () { if (pasang) { pasang.prompt(); pasang = null; $('instal').hidden = true; } };
  if ('serviceWorker' in navigator && !UNTAIAN.has('tanpasw')) navigator.serviceWorker.register('sw.js').catch(function () {});

  hitung(); tampilAcara(); susunContoh(); susunMusik(); segarkan('ukuran'); warnai();
  KARTU.siapkanHuruf(d.tema).catch(function () {}).then(function () { if (!terima()) utama.jalan = true; setTimeout(function () { susunTema(); segarkan('tema'); var i = ACARA.template(acara).indexOf(d.tema); $('temaKe').textContent = (i + 1) + ' dari ' + ACARA.template(acara).length; if (i >= RINGKAS) bukaTema(); }, 60); });
  addEventListener('load', function () { setTimeout(function () { if (d.musik && navigator.serviceWorker && navigator.serviceWorker.controller) MUSIK.berkas(d.musik).catch(function () {}); }, 3000); }); // supaya lagunya ada saat offline
  window.NATAL = { d: d, data: data, sandi: sandi, baca: baca, utama: utama, pilihAcara: pilihAcara, gantiTema: gantiTema };
})();
