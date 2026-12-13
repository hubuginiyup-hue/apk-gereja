/* Gereja App — logika aplikasi (vanilla JS, tanpa library). Isi konten ada di data.js */
(function () {
  "use strict";
  var C = window.GEREJA;

  /* ---------- Ikon (Lucide, lisensi ISC) ---------- */
  var P = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    mapPin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    bookOpen: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
    news: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    arrowUR: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    coins: '<path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17"/><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 16 6 6"/><circle cx="16" cy="9" r="2.9"/><circle cx="6" cy="5" r="3"/>',
    qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    handHeart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/><path d="m18 15-2-2"/><path d="m15 18-2-2"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  };
  function ic(name, size, extra) {
    size = size || 18;
    var fill = extra && extra.fill ? extra.fill : "none";
    var sw = extra && extra.sw ? extra.sw : 2;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="' + fill + '" stroke="currentColor" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"' + (extra && extra.style ? ' style="' + extra.style + '"' : "") + ">" + P[name] + "</svg>";
  }

  /* ---------- Util ---------- */
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("gereja." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("gereja." + k, JSON.stringify(v)); } catch (e) {} },
  };
  var HARI = ["MIN", "SEN", "SEL", "RAB", "KAM", "JUM", "SAB"];
  var HARI_PANJANG = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  var BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function nextDate(dow, jam) { // tanggal terdekat (hari ini kalau jamnya belum lewat)
    var now = new Date(), d = startOfDay(now);
    var diff = (dow - d.getDay() + 7) % 7;
    d.setDate(d.getDate() + diff);
    var hm = jam.split(":");
    var end = new Date(d); end.setHours(+hm[0] + 2, +hm[1]);
    if (diff === 0 && now > end) d.setDate(d.getDate() + 7);
    return d;
  }
  function dayOfYear() { var n = new Date(); return Math.floor((n - new Date(n.getFullYear(), 0, 0)) / 864e5); }
  function relTime(t) {
    var m = Math.floor((Date.now() - t) / 60000);
    if (m < 1) return "baru saja";
    if (m < 60) return m + " menit lalu";
    if (m < 1440) return Math.floor(m / 60) + " jam lalu";
    return Math.floor(m / 1440) + " hari lalu";
  }
  function initials(n) { return (n || "?").trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase(); }

  /* Buka link di browser/YouTube (Android) atau tab baru (browser) */
  function openExternal(url) {
    if (window.AndroidBridge && AndroidBridge.openExternal) AndroidBridge.openExternal(url);
    else window.open(url, "_blank", "noopener");
  }

  /* ---------- State ---------- */
  var S = {
    tab: "beranda",
    detail: false,
    offering: C.persembahan[0].id,
    anon: false,
    profile: store.get("profile", { nama: "Andreas Wijaya", komsel: "Komsel Senayan", pelayanan: "Pelayan Musik", sejak: "2019" }),
    reg: store.get("registrasi", null),            // {tanggal, kode}
    favs: store.get("favorit", []),
    myPrayers: store.get("doaSaya", []),
    prayed: store.get("sudahDidoakan", {}),
    plan: store.get("rencanaBaca", { selesai: 0, terakhir: null }),
    notifOn: store.get("notifOn", true),
    notifSeen: store.get("notifSeen", false),
  };

  function renungan() { return C.renungan[dayOfYear() % C.renungan.length]; }
  function nextService() { return nextDate(C.ibadahUtama.hari, C.ibadahUtama.jam); }
  function serviceKey() { var d = nextService(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function isRegistered() { return S.reg && S.reg.tanggal === serviceKey(); }

  /* ---------- Toast ---------- */
  var toastT;
  function toast(msg) {
    var t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ---------- Sheet (bottom sheet) ---------- */
  function openSheet(html, onMount) {
    $("#sheet-body").innerHTML = html;
    $("#sheet").classList.add("show"); $("#sheet-backdrop").classList.add("show");
    $("#sheet").scrollTop = 0;
    if (onMount) onMount($("#sheet-body"));
  }
  function closeSheet() { $("#sheet").classList.remove("show"); $("#sheet-backdrop").classList.remove("show"); }
  function sheetOpen() { return $("#sheet").classList.contains("show"); }

  /* ---------- Header ---------- */
  function renderHeader() {
    $("#nama-app").textContent = C.namaApp;
    $("#logo-huruf").textContent = C.namaApp[0];
    $("#sapaan").textContent = "Shalom, " + S.profile.nama.split(" ")[0] + " 👋";
    $("#btn-cari").innerHTML = ic("search");
    $("#btn-notif").innerHTML = ic("bell") + (S.notifSeen ? "" : '<span class="badge-dot"></span>');
  }

  /* ---------- Hero ---------- */
  function renderHero() {
    if (S.tab !== "beranda") { $("#hero-wrap").innerHTML = ""; return; }
    var u = C.ibadahUtama, d = nextService(), reg = isRegistered();
    var today = startOfDay(new Date()).getTime() === d.getTime();
    $("#hero-wrap").innerHTML =
      '<div class="hero">' +
        '<span class="pill-glass"><span class="live-dot"></span>' + (today ? "Hari Ini" : HARI_PANJANG[d.getDay()] + ", " + d.getDate() + " " + BULAN[d.getMonth()]) + "</span>" +
        '<h2 class="serif">' + esc(u.judul) + '<br><span>' + esc(u.jam) + " WIB</span></h2>" +
        '<div class="loc">' + ic("mapPin", 13, { sw: 2.5 }) + esc(C.namaGereja + " — " + C.lokasiUtama) + "</div>" +
        '<div class="row" style="margin-top:16px">' +
          '<button class="btn ' + (reg ? "btn-gold" : "btn-white") + '" data-act="daftar">' + ic(reg ? "check" : "calendar", 14) + (reg ? "Terdaftar" : "Daftar Hadir") + "</button>" +
          '<button class="btn btn-ghost" data-act="detail">' + (S.detail ? "Tutup" : "Detail") + "</button>" +
        "</div>" +
        (S.detail ? '<div class="glass-box"><p class="label-sm" style="color:rgba(255,255,255,.6)">Rincian Ibadah</p>' +
          '<p style="font-size:12.5px;line-height:1.55;margin-top:4px;color:rgba(255,255,255,.9)">Tema: ' + esc(u.tema) + " • " + esc(u.pembicara) + " • Worship: " + esc(u.worship) + " • " + esc(u.catatan) + "</p></div>" : "") +
      "</div>";
  }

  function showRegistration() {
    var d = nextService();
    openSheet(
      '<h3 class="serif">Kode Hadir</h3>' +
      '<p class="body-text" style="margin-top:4px">' + esc(C.ibadahUtama.judul) + " • " + HARI_PANJANG[d.getDay()] + ", " + d.getDate() + " " + BULAN[d.getMonth()] + " • " + esc(C.ibadahUtama.jam) + " WIB</p>" +
      '<div class="qr-big" style="aspect-ratio:auto;padding:28px 16px"><div><p class="label-sm" style="color:var(--brown)">Tunjukkan ke petugas</p>' +
      '<p class="code" style="margin-top:10px">' + esc(S.reg.kode) + '</p><p class="sub" style="justify-content:center;margin-top:8px">a.n. ' + esc(S.profile.nama) + "</p></div></div>" +
      '<button class="btn btn-outline btn-block" style="margin-top:20px" data-act="batal-daftar">Batalkan pendaftaran</button>'
    );
  }

  /* ---------- Beranda ---------- */
  function viewBeranda() {
    var r = renungan(), now = new Date(), fav = S.favs.indexOf(r.judul) >= 0;
    var quick = [
      { i: "calendar", l: "Jadwal\nIbadah", bg: "#F6F1E8", fg: "#121E35", dot: "#D9A679", act: "go-jadwal" },
      { i: "video", l: "Live\nStreaming", bg: "#121E35", fg: "#fff", dot: "#FF6B6B", act: "go-live" },
      { i: "bookOpen", l: "Renungan\nHarian", bg: "#EDE7D8", fg: "#5A4A32", dot: "#C8A96A", act: "go-renungan" },
      { i: "news", l: "Warta\nJemaat", bg: "#F1EEE8", fg: "#121E35", dot: "#8EA8C3", act: "warta" },
    ];
    var colors = {
      flame: "background:#FFF1E6;color:#C46A2A;border-color:#F5D6B8",
      users: "background:#EAF2FF;color:#3A6BC0;border-color:#C9DBF5",
      sun: "background:#F6F1E8;color:#121E35;border-color:#E8DFCB",
    };
    var jadwal = C.jadwal.map(function (j, i) { return { j: j, i: i, d: nextDate(j.hari, j.jam) }; })
      .sort(function (a, b) { return a.d - b.d; });

    return '<div class="px">' +
      '<div class="quick">' + quick.map(function (q) {
        return '<button data-act="' + q.act + '"><div class="ic" style="background:' + q.bg + ";color:" + q.fg + '">' + ic(q.i, 24, { sw: 1.8 }) + '<i style="background:' + q.dot + '"></i></div><span>' + q.l + "</span></button>";
      }).join("") + "</div>" +

      (C.live.aktif ?
      '<div class="sec" id="sec-live"><div class="sec-head"><h3>Sedang Berlangsung</h3><button class="link-sm" data-act="semua-siaran">Semua ' + ic("chevron", 12) + "</button></div>" +
        '<div class="live" data-act="tonton">' +
          '<div class="live-media"><div class="play">' + ic("play", 28, { fill: "white", style: "color:#fff;margin-left:4px" }) + "</div>" +
            '<div class="live-badge"><span class="live-dot"></span>LIVE</div>' +
            '<div class="live-cap"><b>Sedang Live - ' + esc(C.live.judul) + "</b><small>" + esc(C.live.subjudul) + "</small></div></div>" +
          '<div class="live-foot"><div class="row" style="gap:10px"><div class="avatar">' + initials(C.ibadahUtama.pembicara.replace(/^\S+\.\s*/, "")) + '</div><div><p style="font-size:12px;font-weight:600">' + esc(C.live.channel) + '</p><p style="font-size:10.5px;color:rgba(255,255,255,.6);margin-top:3px">Mulai ' + esc(C.live.mulai) + " WIB</p></div></div>" +
          '<button class="btn btn-white" data-act="tonton">Tonton ' + ic("arrowUR", 14) + "</button></div>" +
        "</div></div>" : "") +

      '<div class="sec" id="sec-renungan"><div class="card-cream">' +
        '<div class="sec-head"><div class="row"><div class="round" style="width:28px;height:28px;color:var(--brown)">' + ic("sparkles", 14) + '</div><span class="label-sm" style="color:var(--brown);letter-spacing:.12em">Renungan Hari Ini</span></div>' +
        '<span class="chip">' + now.getDate() + " " + BULAN[now.getMonth()] + " • " + HARI_PANJANG[now.getDay()] + "</span></div>" +
        '<h4 class="serif reflect-title">' + esc(r.judul) + "</h4>" +
        '<div class="chip-navy" style="margin-top:12px">' + ic("bookmark", 12, { fill: "#E9D5A8", style: "color:#E9D5A8" }) + esc(r.ayat) + "</div>" +
        '<p class="body-text" style="margin-top:14px">“' + esc(r.isi[0].slice(0, 150)) + '...”</p>' +
        '<div class="row" style="margin-top:16px"><button class="btn btn-navy" data-act="baca-renungan">' + ic("bookOpen", 15) + "Baca Selengkapnya</button>" +
        '<button class="round' + (fav ? " on" : "") + '" data-act="fav" aria-label="Simpan">' + ic("heart", 16, fav ? { fill: "currentColor" } : null) + "</button></div>" +
      "</div></div>" +

      '<div class="sec" id="sec-jadwal"><div class="sec-head"><h3>Jadwal Minggu Ini</h3></div><div class="list">' +
        jadwal.map(function (x) {
          var j = x.j;
          return '<button data-act="jadwal" data-i="' + x.i + '" class="' + (j.utama ? "hl" : "") + '">' +
            '<div class="date-box" style="' + (colors[j.ikon] || colors.sun) + '"><small>' + HARI[x.d.getDay()] + '</small><b class="serif">' + x.d.getDate() + "</b></div>" +
            '<div class="grow"><div class="row"><span class="t14">' + esc(j.judul) + '</span><span class="tag' + (j.utama ? " dark" : "") + '">' + esc(j.tag.toUpperCase()) + "</span></div>" +
            '<p class="sub">' + ic("clock", 11) + esc(j.jam) + " • " + esc(j.tempat) + "</p></div>" +
            '<div class="round" style="width:36px;height:36px;' + (j.utama ? "" : "color:#A8A0A0;border-color:#EEE9DE") + '">' + ic(j.ikon, 16, { sw: 1.8 }) + "</div></button>";
        }).join("") +
      "</div></div>" +

      '<div class="sec"><div class="card-white">' +
        '<div class="sec-head" style="align-items:flex-start;margin-bottom:16px"><div><h3 class="serif" style="font-size:18px;text-transform:none;letter-spacing:-.01em;font-weight:600;display:flex;gap:8px;align-items:center"><span style="color:var(--gold)">' + ic("coins", 18) + "</span>Persembahan & Kolekte</h3>" +
        '<p style="font-size:11px;color:#8A8180;margin-top:4px">Dukung pelayanan dengan sukacita. Tuhan memberkati.</p></div><span class="chip" style="background:var(--cream)">2 Kor 9:7</span></div>' +
        '<div class="row" style="align-items:stretch;gap:12px"><div class="qr-mini">' + ic("qr", 28) + '<span class="label-sm" style="font-size:9px;color:var(--brown)">QRIS</span></div>' +
        '<div class="grow" style="display:flex;flex-direction:column;gap:8px"><p style="font-size:11px;color:#6B6B74;font-weight:500;padding-left:4px">Pilih jenis persembahan:</p>' +
          C.persembahan.map(function (o) {
            return '<button class="offer-opt' + (S.offering === o.id ? " on" : "") + '" data-act="pilih-pers" data-id="' + esc(o.id) + '"><span>' + esc(o.label) + "</span><small>" + esc(o.desc) + "</small></button>";
          }).join("") +
        "</div></div>" +
        '<button class="btn btn-navy btn-block" style="margin-top:16px" data-act="qris">' + ic("qr", 16) + "Beri Persembahan</button>" +
      "</div></div>" +

      '<div class="sec" id="sec-doa">' + prayerComposer() + "</div>" +
    "</div>";
  }

  function prayerComposer() {
    return '<div class="card-navy"><div class="sec-head" style="margin-bottom:16px"><h3 class="serif" style="font-size:18px;text-transform:none;letter-spacing:0;font-weight:600;display:flex;gap:8px;align-items:center"><span style="color:var(--gold-l)">' + ic("handHeart", 18) + '</span>Permohonan Doa</h3><span class="chip" style="background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.15);color:rgba(255,255,255,.7)">Private & Aman</span></div>' +
      '<div class="prayer-box"><div class="avatar" style="margin-top:2px">' + (S.anon ? "?" : initials(S.profile.nama)) + '</div><div class="grow">' +
        '<textarea id="doa-input" maxlength="500" placeholder="Tulis pokok doa..."></textarea>' +
        '<div class="row" style="gap:6px;margin-top:8px"><span class="live-dot"></span><span style="font-size:10.5px;color:rgba(255,255,255,.6)">Tim doa siap mendoakan 24 jam</span></div></div></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn btn-white grow" data-act="kirim-doa">' + ic("send", 14) + 'Kirim Doa</button>' +
        '<button class="btn btn-ghost toggle-anon' + (S.anon ? " on" : "") + '" data-act="anon">' + (S.anon ? "✓ Anonim" : "Anonim") + "</button></div>" +
      '<p style="margin-top:12px;font-size:10.5px;line-height:1.4;color:rgba(255,255,255,.5);text-align:center">“Doa orang yang benar, bila dengan yakin didoakan, sangat besar kuasanya.” — Yak 5:16</p></div>';
  }

  /* ---------- Alkitab ---------- */
  function viewAlkitab() {
    var rb = C.rencanaBaca, pct = Math.min(100, Math.round(S.plan.selesai / rb.totalHari * 100));
    var todayKey = new Date().toDateString(), doneToday = S.plan.terakhir === todayKey;
    return '<div class="px sec" style="margin-top:20px"><div class="card-cream">' +
      '<div class="row" style="margin-bottom:16px"><div class="round" style="background:var(--navy);color:#fff;border:0;width:32px;height:32px">' + ic("book", 16) + '</div><h3 class="serif" style="font-size:18px;font-weight:600">Alkitab Harian</h3></div>' +
      '<div style="background:#fff;border-radius:16px;border:1px solid var(--line);padding:16px">' +
        '<p class="label-sm" style="color:var(--brown);margin-bottom:8px">Mazmur 23 • TB</p>' +
        '<p class="serif verse"><b>1</b> Mazmur Daud. TUHAN adalah gembalaku, takkan kekurangan aku. <b>2</b> Ia membaringkan aku di padang yang berumput hijau...</p>' +
        '<div class="row" style="margin-top:16px"><button class="btn btn-navy" style="height:34px;font-size:12px" data-act="buka-alkitab">Lanjut Baca ' + ic("arrowUR", 13) + "</button></div>" +
      "</div>" +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px">' +
        '<button class="mini" data-act="tandai-baca"><p class="label-sm" style="color:var(--brown);font-size:10.5px">Rencana Baca</p><p class="t14" style="font-size:13px;margin-top:4px">' + esc(rb.nama) + '</p>' +
        '<div class="progress"><div style="width:' + pct + '%"></div></div><p class="sub" style="margin-top:6px">Hari ' + S.plan.selesai + "/" + rb.totalHari + (doneToday ? " • ✓ hari ini" : " • ketuk = selesai") + "</p></button>" +
        '<button class="mini dark" data-act="audio"><p class="label-sm" style="color:rgba(255,255,255,.6);font-size:10.5px">Audio</p><p class="t14" style="font-size:13px;margin-top:4px;color:#fff;display:flex;gap:6px;align-items:center">' + ic("headphones", 14) + 'Dengarkan</p><p style="font-size:10.5px;color:rgba(255,255,255,.6);margin-top:6px">Alkitab audio</p></button>' +
      "</div></div>" +
      (S.favs.length ? '<div class="sec"><div class="sec-head"><h3>Renungan Favorit</h3></div><div class="list">' +
        S.favs.map(function (f) { return '<button data-act="buka-fav" data-judul="' + esc(f) + '"><div class="grow"><span class="t14">' + esc(f) + '</span></div>' + ic("chevron", 16) + "</button>"; }).join("") + "</div></div>" : "") +
      "</div>";
  }

  /* ---------- Doa ---------- */
  function allPrayers() {
    var mine = S.myPrayers.map(function (p) { return { id: p.id, nama: p.anon ? "Anonim" : S.profile.nama, waktu: relTime(p.t), isi: p.isi, jumlah: 0, saya: true }; });
    var sample = C.contohDoa.map(function (p, i) { return { id: "c" + i, nama: p.nama, waktu: p.waktu, isi: p.isi, jumlah: p.jumlah }; });
    return mine.concat(sample);
  }
  function viewDoa() {
    return '<div class="px" style="margin-top:20px"><h3 class="serif" style="font-size:22px;font-weight:600;letter-spacing:-.02em">Ruang Doa</h3>' +
      '<p style="font-size:13px;color:var(--muted);margin-top:4px">Saling mendoakan, saling menguatkan.</p>' +
      '<div class="sec" style="margin-top:16px">' + prayerComposer() + "</div>" +
      allPrayers().map(function (p) {
        var on = !!S.prayed[p.id];
        return '<div class="feed-card"><div class="sec-head" style="margin:0"><div class="row" style="gap:10px"><div class="avatar" style="background:var(--cream)">' + esc(p.nama[0]) + '</div><div><p class="t14" style="font-size:13px">' + esc(p.nama) + (p.saya ? ' <span class="tag">SAYA</span>' : "") + '</p><p style="font-size:11px;color:#9A9AA3;margin-top:3px">' + esc(p.waktu) + "</p></div></div>" +
          '<span class="pray-btn">' + ic("heart", 12, on ? { fill: "currentColor" } : null) + (p.jumlah + (on ? 1 : 0)) + "</span></div>" +
          '<p style="font-size:13.5px;line-height:1.5;color:#4A4A56;margin-top:12px">' + esc(p.isi) + "</p>" +
          '<div class="row" style="margin-top:12px;justify-content:space-between"><button class="pray-btn' + (on ? " on" : "") + '" data-act="doakan" data-id="' + esc(p.id) + '">🙏 ' + (on ? "Sudah Didoakan" : "Saya Doakan") + "</button>" +
          (p.saya ? '<button class="link-sm" data-act="hapus-doa" data-id="' + esc(p.id) + '">Hapus</button>' : "") + "</div></div>";
      }).join("") + "</div>";
  }

  /* ---------- Profil ---------- */
  function viewProfil() {
    var p = S.profile;
    return '<div class="px" style="margin-top:20px"><div style="display:flex;flex-direction:column;align-items:center">' +
      '<div class="logo serif" style="width:72px;height:72px;border-radius:22px;font-size:28px">' + esc(initials(p.nama)[0]) + "</div>" +
      '<h3 class="serif" style="font-size:20px;font-weight:600;margin-top:12px">' + esc(p.nama) + "</h3>" +
      '<p style="font-size:12px;color:#8A8180;margin-top:4px">Jemaat • ' + esc(C.namaGereja) + " • Sejak " + esc(p.sejak) + "</p>" +
      '<div class="row" style="margin-top:16px">' + (p.pelayanan ? '<span class="chip" style="background:var(--cream);font-size:11px;color:var(--ink2)">' + esc(p.pelayanan) + "</span>" : "") +
      (p.komsel ? '<span class="chip" style="background:var(--navy);border-color:var(--navy);color:#fff;font-size:11px">' + esc(p.komsel) + "</span>" : "") + "</div></div>" +
      '<div class="list" style="margin-top:24px">' +
        '<button class="menu-row" data-act="edit-profil"><div class="ic-round">' + ic("user", 16) + '</div><div class="grow"><p class="t14" style="font-size:13px">Edit Profil</p><p class="sub" style="margin-top:2px">Nama, komsel, pelayanan</p></div>' + ic("chevron", 16, { style: "color:#CFC8B8" }) + "</button>" +
        '<button class="menu-row" data-act="notif-toggle"><div class="ic-round">' + ic("bell", 16) + '</div><div class="grow"><p class="t14" style="font-size:13px">Pengingat Ibadah</p><p class="sub" style="margin-top:2px">' + (S.notifOn ? "Aktif" : "Nonaktif") + '</p></div><span class="switch' + (S.notifOn ? " on" : "") + '"></span></button>' +
        '<button class="menu-row" data-act="doa-saya"><div class="ic-round">' + ic("handHeart", 16) + '</div><div class="grow"><p class="t14" style="font-size:13px">Pokok Doa Saya</p><p class="sub" style="margin-top:2px">' + S.myPrayers.length + " permohonan</p></div>" + ic("chevron", 16, { style: "color:#CFC8B8" }) + "</button>" +
        '<button class="menu-row" data-act="qris"><div class="ic-round">' + ic("coins", 16) + '</div><div class="grow"><p class="t14" style="font-size:13px">Persembahan</p><p class="sub" style="margin-top:2px">Tampilkan QRIS gereja</p></div>' + ic("chevron", 16, { style: "color:#CFC8B8" }) + "</button>" +
      "</div>" +
      '<div class="card-cream row" style="margin-top:24px;padding:16px;border-radius:18px;gap:12px"><div class="round" style="width:40px;height:40px;color:var(--gold)">' + ic("mapPin", 18) + '</div><div><p style="font-size:12.5px;font-weight:600">' + esc(C.cabang) + '</p><p style="font-size:11px;color:#7A6E58;margin-top:2px">' + esc(C.alamat) + "</p></div></div>" +
      '<p style="text-align:center;font-size:10.5px;color:#B5AE9F;margin-top:24px">Gereja App v1.0</p></div>';
  }

  /* ---------- Nav & render ---------- */
  var TABS = [
    { id: "beranda", label: "Beranda", icon: "home", view: viewBeranda },
    { id: "alkitab", label: "Alkitab", icon: "book", view: viewAlkitab },
    { id: "doa", label: "Doa", icon: "handHeart", view: viewDoa },
    { id: "profil", label: "Profil", icon: "user", view: viewProfil },
  ];
  function renderNav() {
    $("#nav").innerHTML = TABS.map(function (t) {
      var on = S.tab === t.id;
      return '<button class="' + (on ? "on" : "") + '" data-tab="' + t.id + '">' + ic(t.icon, 19, { sw: on ? 2.4 : 1.8 }) + "<span>" + t.label + "</span></button>";
    }).join("");
  }
  function render(keepScroll) {
    var sc = $("#scroll"), y = sc.scrollTop, draft = $("#doa-input") ? $("#doa-input").value : "";
    renderHeader(); renderHero(); renderNav();
    $("#view").innerHTML = TABS.filter(function (t) { return t.id === S.tab; })[0].view();
    if ($("#doa-input")) $("#doa-input").value = draft;
    if (keepScroll) { sc.style.scrollBehavior = "auto"; sc.scrollTop = y; sc.style.scrollBehavior = ""; }
  }
  function goTab(id) { S.tab = id; render(); $("#scroll").style.scrollBehavior = "auto"; $("#scroll").scrollTop = 0; $("#scroll").style.scrollBehavior = ""; }
  function scrollToId(id) { var el = document.getElementById(id); if (el) $("#scroll").scrollTo({ top: el.offsetTop - 12, behavior: "smooth" }); }

  /* ---------- Sheets ---------- */
  function readRenungan(r) {
    var fav = S.favs.indexOf(r.judul) >= 0;
    openSheet('<span class="chip-navy">' + ic("bookmark", 12, { fill: "#E9D5A8", style: "color:#E9D5A8" }) + esc(r.ayat) + "</span>" +
      '<h3 class="serif reflect-title" style="margin-top:14px;font-size:22px">' + esc(r.judul) + "</h3>" +
      r.isi.map(function (p) { return '<p class="body-text" style="margin-top:14px;font-size:14.5px">' + esc(p) + "</p>"; }).join("") +
      '<div class="card-cream" style="margin-top:18px;padding:14px;border-radius:16px"><p class="label-sm" style="color:var(--brown)">Doa</p><p class="body-text" style="margin-top:6px;font-style:italic">' + esc(r.doa) + "</p></div>" +
      '<div class="row" style="margin-top:18px"><button class="btn btn-navy grow" data-act="tutup">Amin</button><button class="round' + (fav ? " on" : "") + '" data-act="fav" data-judul="' + esc(r.judul) + '">' + ic("heart", 16, fav ? { fill: "currentColor" } : null) + "</button></div>");
  }
  function showQris() {
    var o = C.persembahan.filter(function (x) { return x.id === S.offering; })[0] || C.persembahan[0];
    openSheet('<h3 class="serif">' + esc(o.label) + '</h3><p class="body-text" style="margin-top:4px">Scan dengan m-banking / e-wallet. Penerima: <b>' + esc(C.namaPenerimaQris) + "</b></p>" +
      '<div class="row" style="margin-top:14px;flex-wrap:wrap">' + C.persembahan.map(function (x) {
        return '<button class="tag' + (x.id === o.id ? " dark" : "") + '" style="font-size:11px;padding:6px 12px" data-act="pilih-pers-sheet" data-id="' + esc(x.id) + '">' + esc(x.label) + "</button>";
      }).join("") + "</div>" +
      '<div class="qr-big"><img id="qris-img" alt="QRIS" src="' + esc(C.gambarQris) + '"></div>' +
      '<p class="sub" style="justify-content:center;margin-top:12px;text-align:center">Tulis keterangan "' + esc(o.label) + '" saat transfer agar tercatat dengan benar.</p>' +
      '<button class="btn btn-navy btn-block" style="margin-top:18px" data-act="tutup">Selesai</button>',
      function (root) {
        var img = root.querySelector("#qris-img");
        img.onerror = function () {
          img.parentNode.innerHTML = '<div><div style="color:rgba(18,30,53,.35);display:flex;justify-content:center">' + ic("qr", 64, { sw: 1.4 }) + '</div><p class="label-sm" style="color:var(--brown);margin-top:12px">QRIS belum dipasang</p><p style="font-size:11.5px;color:var(--muted);line-height:1.5;margin-top:6px">Admin: taruh gambar QRIS gereja di <b>www/img/qris.png</b> lalu build ulang.</p></div>';
        };
      });
  }
  function showJadwal(i) {
    var j = C.jadwal[i], d = nextDate(j.hari, j.jam);
    openSheet('<span class="tag' + (j.utama ? " dark" : "") + '">' + esc(j.tag.toUpperCase()) + '</span><h3 class="serif" style="margin-top:10px">' + esc(j.judul) + "</h3>" +
      '<p class="sub" style="font-size:13px;margin-top:10px">' + ic("calendar", 14) + HARI_PANJANG[d.getDay()] + ", " + d.getDate() + " " + BULAN[d.getMonth()] + " " + d.getFullYear() + "</p>" +
      '<p class="sub" style="font-size:13px">' + ic("clock", 14) + esc(j.jam) + " WIB</p>" +
      '<p class="sub" style="font-size:13px">' + ic("mapPin", 14) + esc(j.tempat) + "</p>" +
      '<p class="body-text" style="margin-top:14px">' + esc(j.deskripsi || "") + "</p>" +
      '<button class="btn btn-navy btn-block" style="margin-top:20px" data-act="tutup">Oke</button>');
  }
  function showWarta() {
    openSheet('<h3 class="serif">Warta Jemaat</h3>' + C.warta.map(function (w) {
      return '<div class="feed-card"><div class="sec-head" style="margin:0"><span class="t14">' + esc(w.judul) + '</span><span class="chip">' + esc(w.tanggal) + '</span></div><p class="body-text" style="margin-top:8px">' + esc(w.isi) + "</p></div>";
    }).join(""));
  }
  function showNotif() {
    S.notifSeen = true; store.set("notifSeen", true); renderHeader();
    openSheet('<h3 class="serif">Notifikasi</h3>' + (C.notifikasi.length ? C.notifikasi.map(function (n) {
      return '<div class="feed-card row" style="gap:12px;align-items:flex-start"><div class="ic-round">' + ic("bell", 16) + '</div><div><p class="t14" style="font-size:13px">' + esc(n.judul) + '</p><p class="sub">' + esc(n.isi) + "</p></div></div>";
    }).join("") : '<p class="empty">Belum ada notifikasi.</p>'));
  }
  function showSearch() {
    openSheet('<h3 class="serif">Cari</h3><input id="q" class="input" style="margin-top:14px" placeholder="Ibadah, renungan, warta..." autocomplete="off"><div id="hasil"></div>',
      function (root) {
        var q = root.querySelector("#q"), out = root.querySelector("#hasil");
        var items = [];
        C.jadwal.forEach(function (j, i) { items.push({ t: j.judul, s: "Jadwal • " + HARI_PANJANG[j.hari] + " " + j.jam, txt: j.judul + " " + j.tempat + " " + (j.deskripsi || ""), act: "jadwal", i: i }); });
        C.renungan.forEach(function (r, i) { items.push({ t: r.judul, s: "Renungan • " + r.ayat, txt: r.judul + " " + r.ayat + " " + r.isi.join(" "), act: "renungan-i", i: i }); });
        C.warta.forEach(function (w) { items.push({ t: w.judul, s: "Warta • " + w.tanggal, txt: w.judul + " " + w.isi, act: "warta" }); });
        function draw() {
          var v = q.value.trim().toLowerCase();
          var res = v ? items.filter(function (x) { return x.txt.toLowerCase().indexOf(v) >= 0; }) : items;
          out.innerHTML = res.length ? '<div class="list" style="margin-top:14px">' + res.map(function (x) {
            return '<button data-act="' + x.act + '" data-i="' + (x.i == null ? "" : x.i) + '"><div class="grow"><p class="t14" style="font-size:13px">' + esc(x.t) + '</p><p class="sub">' + esc(x.s) + "</p></div>" + ic("chevron", 16) + "</button>";
          }).join("") + "</div>" : '<p class="empty">Tidak ada hasil untuk “' + esc(q.value) + "”.</p>";
        }
        q.addEventListener("input", draw); draw();
        setTimeout(function () { q.focus(); }, 300);
      });
  }
  function editProfil() {
    var p = S.profile;
    function f(id, label, val) { return '<label style="display:block;margin-top:14px"><span class="label-sm" style="color:var(--brown)">' + label + '</span><input id="' + id + '" class="input" style="margin-top:6px" value="' + esc(val) + '"></label>'; }
    openSheet('<h3 class="serif">Edit Profil</h3>' + f("p-nama", "Nama lengkap", p.nama) + f("p-komsel", "Komsel", p.komsel) + f("p-pel", "Pelayanan", p.pelayanan) + f("p-sejak", "Jemaat sejak (tahun)", p.sejak) +
      '<button class="btn btn-navy btn-block" style="margin-top:20px" data-act="simpan-profil">Simpan</button>');
  }

  /* ---------- Aksi ---------- */
  var actions = {
    daftar: function () {
      if (isRegistered()) return showRegistration();
      var abc = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", k = "";
      for (var i = 0; i < 4; i++) k += abc[Math.floor(Math.random() * abc.length)];
      var d = nextService();
      S.reg = { tanggal: serviceKey(), kode: initials(S.profile.nama) + "-" + ("0" + d.getDate()).slice(-2) + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + k };
      store.set("registrasi", S.reg); renderHero(); showRegistration(); toast("Berhasil daftar hadir");
    },
    "batal-daftar": function () { S.reg = null; store.set("registrasi", null); renderHero(); closeSheet(); toast("Pendaftaran dibatalkan"); },
    detail: function () { S.detail = !S.detail; renderHero(); },
    "go-jadwal": function () { scrollToId("sec-jadwal"); },
    "go-live": function () { if (C.live.aktif) scrollToId("sec-live"); else toast("Belum ada siaran langsung"); },
    "go-renungan": function () { scrollToId("sec-renungan"); },
    warta: showWarta,
    tonton: function () { openExternal(C.linkLiveStreaming); },
    "semua-siaran": function () { openExternal(C.linkSemuaSiaran); },
    "baca-renungan": function () { readRenungan(renungan()); },
    "renungan-i": function (el) { readRenungan(C.renungan[+el.dataset.i]); },
    "buka-fav": function (el) { var r = C.renungan.filter(function (x) { return x.judul === el.dataset.judul; })[0]; if (r) readRenungan(r); },
    fav: function (el) {
      var j = el.dataset.judul || renungan().judul, i = S.favs.indexOf(j);
      if (i >= 0) { S.favs.splice(i, 1); toast("Dihapus dari favorit"); } else { S.favs.push(j); toast("Disimpan ke favorit"); }
      store.set("favorit", S.favs);
      if (sheetOpen()) { var r = C.renungan.filter(function (x) { return x.judul === j; })[0]; if (r) readRenungan(r); }
      render(true);
    },
    jadwal: function (el) { showJadwal(+el.dataset.i); },
    "pilih-pers": function (el) { S.offering = el.dataset.id; render(true); },
    "pilih-pers-sheet": function (el) { S.offering = el.dataset.id; showQris(); render(true); },
    qris: showQris,
    anon: function () { S.anon = !S.anon; render(true); },
    "kirim-doa": function () {
      var t = $("#doa-input"), v = t.value.trim();
      if (v.length < 3) { toast("Tulis pokok doa terlebih dahulu"); t.focus(); return; }
      S.myPrayers.unshift({ id: "m" + Date.now(), isi: v, anon: S.anon, t: Date.now() });
      store.set("doaSaya", S.myPrayers); t.value = "";
      toast("Pokok doa terkirim 🙏"); render(true);
    },
    doakan: function (el) {
      var id = el.dataset.id;
      if (S.prayed[id]) delete S.prayed[id]; else { S.prayed[id] = 1; toast("Terima kasih telah mendoakan 🙏"); }
      store.set("sudahDidoakan", S.prayed); render(true);
    },
    "hapus-doa": function (el) {
      S.myPrayers = S.myPrayers.filter(function (p) { return p.id !== el.dataset.id; });
      store.set("doaSaya", S.myPrayers); toast("Pokok doa dihapus"); render(true);
    },
    "buka-alkitab": function () { openExternal(C.linkAlkitab); },
    "tandai-baca": function () {
      var k = new Date().toDateString();
      if (S.plan.terakhir === k) { toast("Bacaan hari ini sudah ditandai ✓"); return; }
      S.plan.selesai = Math.min(C.rencanaBaca.totalHari, S.plan.selesai + 1); S.plan.terakhir = k;
      store.set("rencanaBaca", S.plan); toast("Hari " + S.plan.selesai + " selesai. Tetap semangat!"); render(true);
    },
    audio: function () { toast("Alkitab audio segera hadir"); },
    "edit-profil": editProfil,
    "simpan-profil": function () {
      var n = $("#p-nama").value.trim();
      if (!n) { toast("Nama tidak boleh kosong"); return; }
      S.profile = { nama: n, komsel: $("#p-komsel").value.trim(), pelayanan: $("#p-pel").value.trim(), sejak: $("#p-sejak").value.trim() };
      store.set("profile", S.profile); closeSheet(); render(true); toast("Profil disimpan");
    },
    "notif-toggle": function () { S.notifOn = !S.notifOn; store.set("notifOn", S.notifOn); render(true); },
    "doa-saya": function () { goTab("doa"); },
    tutup: closeSheet,
  };

  document.addEventListener("click", function (e) {
    var tab = e.target.closest("[data-tab]");
    if (tab) { goTab(tab.dataset.tab); return; }
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var a = el.dataset.act;
    if (actions[a]) {
      e.stopPropagation();
      // klik dari hasil pencarian: tutup dulu sheet pencarian
      if (el.closest("#hasil") && (a === "jadwal" || a === "renungan-i" || a === "warta")) closeSheet();
      setTimeout(function () { actions[a](el); }, el.closest("#hasil") ? 260 : 0);
    }
  });
  $("#btn-cari").addEventListener("click", showSearch);
  $("#btn-notif").addEventListener("click", showNotif);
  $("#sheet-backdrop").addEventListener("click", closeSheet);

  /* Dipanggil oleh tombol Back Android. return true = sudah ditangani */
  window.appBack = function () {
    if (sheetOpen()) { closeSheet(); return true; }
    if (S.tab !== "beranda") { goTab("beranda"); return true; }
    return false;
  };

  render();
})();
