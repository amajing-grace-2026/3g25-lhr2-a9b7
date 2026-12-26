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
  var SITUS = alamat(), TAUTAN = SITUS ? SITUS + '/natal' : '';
  var kini = new Date(), BL = kini.getMonth(), THN_NATAL = BL >= 6 ? kini.getFullYear() : kini.getFullYear() - 1, THN_BARU = THN_NATAL + 1;
  var MUSIM_BARU = BL === 0 || (BL === 11 && kini.getDate() >= 27);

  var CONTOH = {
    'Keluarga': ['Semoga sukacita Natal memenuhi rumah kita, dan kasih-Nya menjaga setiap langkah kita sepanjang tahun yang baru.', 'Jauh di mata, tetap dekat dalam doa. Semoga damai Natal menghangatkan kita semua, di mana pun kita berkumpul.', 'Terima kasih sudah menjadi tempat pulang yang paling hangat. Semoga Natal ini membawa sehat dan tawa untuk kita semua.'],
    'Sahabat': ['Terima kasih sudah menemani tahun yang panjang ini. Semoga Natalmu hangat, dan kuenya masih sisa saat aku datang.', 'Semoga Natal ini memberimu istirahat yang cukup, kabar baik, dan alasan untuk tersenyum lebih lama.', 'Kado terbaik tahun ini: punya sahabat sepertimu. Selamat merayakan dengan orang-orang tersayang.'],
    'Rekan kerja': ['Terima kasih atas kerja sama sepanjang tahun ini. Semoga Natal membawa damai dan semangat baru untuk kita semua.', 'Selamat menikmati libur bersama keluarga. Semoga tahun depan penuh kesempatan dan pencapaian baik.'],
    'Pelanggan': ['Terima kasih atas kepercayaan Anda sepanjang tahun ini. Semoga Natal membawa damai dan kebahagiaan bagi Anda sekeluarga.', 'Merupakan kehormatan bagi kami dapat melayani Anda. Semoga sukacita Natal menyertai Anda dan keluarga.'],
    'Rohani': ['Sebab seorang anak telah lahir untuk kita. Kiranya kasih Kristus tinggal di hati dan rumahmu, hari ini dan seterusnya.', 'Kemuliaan bagi Allah di tempat yang mahatinggi, dan damai sejahtera di bumi. Tuhan memberkatimu sekeluarga.', 'Terang itu telah datang. Kiranya Natal ini menguatkan iman, pengharapan, dan kasih di tengah keluargamu.'],
    'Pasangan': ['Natal terasa lebih hangat karena ada kamu. Semoga kita merayakannya bersama untuk tahun-tahun yang panjang.', 'Dari semua lampu yang menyala malam ini, senyummu tetap yang paling terang.'],
    'Tahun baru': ['Terima kasih untuk setiap cerita di tahun ini. Semoga tahun yang baru membawa sehat, rezeki, dan banyak alasan untuk bersyukur.', 'Yang berat sudah lewat, yang baik sedang menunggu. Selamat melangkah ke tahun yang baru.', 'Terima kasih atas kepercayaan dan kebersamaan sepanjang tahun ini. Semoga tahun depan kita tumbuh lebih baik bersama.']
  };
  var J_NATAL = ['Selamat Natal', 'Selamat Natal dan Tahun Baru ' + THN_BARU, 'Selamat Hari Natal ' + THN_NATAL, 'Merry Christmas', 'Damai Natal'], J_BARU = 'Selamat Tahun Baru ' + THN_BARU;
  J_NATAL.concat(J_BARU, 'Happy New Year ' + THN_BARU).forEach(function (j) { var o = document.createElement('option'); o.value = j; $('daftarJudul').append(o); });
  var SEMUA = [].concat.apply([], Object.keys(CONTOH).map(function (k) { return CONTOH[k]; }));

  var d = MUSIM_BARU ? { untuk: '', dari: '', judul: J_BARU, pesan: CONTOH['Tahun baru'][0], tema: 'kembang', ukuran: 'tegak', musik: 'auld' }
    : { untuk: '', dari: '', judul: 'Selamat Natal', pesan: CONTOH.Keluarga[0], tema: 'desa', ukuran: 'tegak', musik: 'malamkudus' };
  try { var s = JSON.parse(localStorage.getItem('amj_natal_v1') || '{}'); Object.keys(d).forEach(function (k) { if (typeof s[k] === 'string') d[k] = s[k]; }); } catch (e) {}
  var punya = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  function sahkan(o) { if (!punya(KARTU.TEMA, o.tema)) o.tema = 'desa'; if (!punya(KARTU.UKURAN, o.ukuran)) o.ukuran = 'tegak'; if (o.musik && !punya(MUSIK.LAGU, o.musik)) o.musik = ''; return o; }
  sahkan(d);
  var foto = null; // hanya di memori, tidak disimpan
  function simpan() { try { localStorage.setItem('amj_natal_v1', JSON.stringify(d)); } catch (e) {} }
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
  Object.keys(CONTOH).forEach(function (n) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.setAttribute('aria-pressed', 'false');
    b.onclick = function () {
      var a = CONTOH[n]; if (d.pesan.trim() && SEMUA.indexOf(d.pesan) < 0 && !confirm('Ganti ucapan yang sudah kamu tulis?')) return;
      isi('pesan', a[(a.indexOf(d.pesan) + 1) % a.length]);
      if (n === 'Tahun baru' && J_NATAL.indexOf(d.judul) > -1) isi('judul', J_BARU); else if (n !== 'Tahun baru' && d.judul === J_BARU) isi('judul', J_NATAL[0]);
      tandai(n); ubah();
    };
    $('contoh').append(b);
  });
  function radio(ke, nama, nilai, buatIsi, saat) {
    var l = document.createElement('label'), i = document.createElement('input'); i.type = 'radio'; i.name = nama; i.value = nilai; i.checked = d[nama] === nilai;
    i.onchange = function () { var dulu = d[nama]; d[nama] = nilai; segarkan(nama); if (saat) saat(dulu); ubah(); }; l.append(i); buatIsi(l); ke.append(l);
  }
  function segarkan(nama) { Array.prototype.forEach.call(document.getElementsByName(nama), function (i) { i.checked = i.value === d[nama]; i.parentNode.classList.toggle('terpilih', i.checked); }); }
  function warnai() { var w = KARTU.TEMA[d.tema].warna, k = d.tema === 'kertas' ? '#2a5c41' : w[0], g = document.documentElement.style; g.setProperty('--kado', k); document.querySelector('meta[name=theme-color]').content = k; g.setProperty('--rasio', 1080 / KARTU.UKURAN[d.ukuran].h); $('ketVideo').textContent = '.mp4 ' + EKSPOR.lama(d.musik) + ' dtk'; }
  function gantiTema() { // Malam Tahun Baru: ikut mengganti judul, ucapan, dan musik yang masih bawaan
    if (d.tema === 'kembang') { if (J_NATAL.indexOf(d.judul) > -1) isi('judul', J_BARU); if (SEMUA.indexOf(d.pesan) > -1 && CONTOH['Tahun baru'].indexOf(d.pesan) < 0) { isi('pesan', CONTOH['Tahun baru'][0]); tandai('Tahun baru'); } if (d.musik === 'malamkudus') { d.musik = 'auld'; segarkan('musik'); gantiMusik(); } }
    warnai();
  }
  var mini = {};
  Object.keys(KARTU.TEMA).sort(function (a, b) { return MUSIM_BARU ? (b === 'kembang') - (a === 'kembang') : 0; }).forEach(function (t) { radio($('tema'), 'tema', t, function (l) { var c = document.createElement('canvas'); c.width = 212; c.height = 264; mini[t] = c; l.append(c, KARTU.TEMA[t].nama); }, gantiTema); });
  Object.keys(KARTU.UKURAN).forEach(function (u) { radio($('ukuran'), 'ukuran', u, function (l) { var s = document.createElement('small'); s.textContent = KARTU.UKURAN[u].ket; l.append(KARTU.UKURAN[u].nama, s); }, warnai); });
  Object.keys(MUSIK.LAGU).concat('').forEach(function (m) { radio($('musik'), 'musik', m, function (l) { l.append(m ? MUSIK.LAGU[m].nama : 'Tanpa musik'); }, gantiMusik); });
  ['tema', 'ukuran', 'musik'].forEach(segarkan);
  function buatMini() {
    var a = Object.keys(mini); (function satu() { var t = a.shift(); if (!t) return; var k = new KARTU.Kartu({ tema: t, ukuran: 'potret', untuk: '', judul: t === 'kembang' ? 'Selamat Tahun Baru' : 'Selamat Natal', pesan: '', dari: '', mini: true }, 212), c = KARTU.kanvas(k.lebar, k.tinggi); k.gambar(c.getContext('2d'), k.momen); mini[t].getContext('2d').drawImage(c, 0, 0, 212, 264); setTimeout(satu, 20); })();
  }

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
  $('putar').hidden = !d.musik; $('putar').onclick = function () { sumber ? diam() : bunyi(d.musik); };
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
  var KUNCI = ['untuk', 'dari', 'judul', 'pesan', 'tema', 'ukuran', 'musik'], BATAS = [60, 60, 50, 320, 12, 12, 12];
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
    var g = document.documentElement.style; g.setProperty('--kado', kiriman.tema === 'kertas' ? '#2a5c41' : KARTU.TEMA[kiriman.tema].warna[0]); g.setProperty('--rasio2', 1080 / KARTU.UKURAN[kiriman.ukuran].h);
    $('sapa').textContent = kiriman.untuk ? 'Untuk ' + kiriman.untuk : 'Ada kartu untukmu'; $('terima').hidden = false; $('terima').classList.remove('buka'); $('tata').inert = $('kirim').inert = true; $('bisu').hidden = !kiriman.musik; document.body.classList.add('penerima');
    if (!besar) besar = Layar($('hidup'), $('bingkaiBesar'), function () { return kiriman; }); besar.kotor = true; besar.jalan = false; $('amplop').focus(); return true;
  }
  $('amplop').onclick = function () { $('terima').classList.add('buka'); besar.kotor = true; besar.jalan = true; if (kiriman.musik) bunyi(kiriman.musik); setTimeout(function () { $('buatSendiri').focus({ preventScroll: true }); }, 900); };
  $('bisu').onclick = function () { sumber ? diam() : bunyi(kiriman.musik); };
  $('buatSendiri').onclick = function () { diam(); besar.jalan = false; history.replaceState(null, '', location.pathname + location.search); $('terima').hidden = true; $('tata').inert = $('kirim').inert = false; document.body.classList.remove('penerima'); warnai(); utama.jalan = true; utama.kotor = true; scrollTo(0, 0); };
  addEventListener('hashchange', terima);

  // ---------- instal ----------
  var pasang; addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); pasang = e; $('instal').hidden = false; });
  $('instal').onclick = function () { if (pasang) { pasang.prompt(); pasang = null; $('instal').hidden = true; } };
  if ('serviceWorker' in navigator && !UNTAIAN.has('tanpasw')) navigator.serviceWorker.register('sw.js').catch(function () {});

  hitung(); warnai();
  KARTU.siapkanHuruf().catch(function () {}).then(function () { if (!terima()) utama.jalan = true; setTimeout(buatMini, 60); });
  window.NATAL = { d: d, data: data, sandi: sandi, baca: baca, utama: utama };
})();
