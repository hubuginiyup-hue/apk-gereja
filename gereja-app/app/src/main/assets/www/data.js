/*
 * ============================================================
 *  KONFIGURASI GEREJA — edit file ini untuk mengganti isi app.
 *  Tidak perlu menyentuh app.js. Setelah diubah, build ulang APK.
 * ============================================================
 */
window.GEREJA = {
  namaApp: "GEREJA",
  namaGereja: "GBI Jakarta",
  lokasiUtama: "Main Hall",
  alamat: "Jl. Letjen S. Parman No.28, Jakarta",
  cabang: "GBI Jakarta - Central Park",

  // Link yang dibuka di browser/YouTube saat tombol ditekan (CONTOH — ganti dengan link asli gereja)
  linkLiveStreaming: "https://www.youtube.com/@gbijakarta/live",
  linkSemuaSiaran: "https://www.youtube.com/@gbijakarta/streams",
  linkAlkitab: "https://alkitab.sabda.org/bible.php?book=Mzm&chapter=23",

  // Gambar QRIS gereja: taruh file di  www/img/qris.png
  // (kalau file belum ada, app menampilkan petunjuk)
  gambarQris: "img/qris.png",
  namaPenerimaQris: "GBI Jakarta",

  // Ibadah utama (kartu besar di atas)
  ibadahUtama: {
    judul: "Ibadah Minggu",
    hari: 0,            // 0=Minggu, 1=Senin, ... 6=Sabtu
    jam: "09:00",
    tema: "Tetap Setia",
    pembicara: "Pdt. Samuel Hartanto",
    worship: "Team Elohim",
    catatan: "Parkir P2-P3 tersedia",
  },

  // Live streaming
  live: {
    aktif: true,
    judul: "Khotbah Minggu",
    subjudul: "Pdt. Samuel Hartanto • Tetap Setia di Tengah Badai",
    channel: "GBI Jakarta Live",
    mulai: "08:45",
  },

  // Jadwal mingguan (tanggal dihitung otomatis dari hari)
  jadwal: [
    { hari: 5, jam: "19:00", judul: "Doa Malam",    tempat: "Menara Doa • Lt. 3",     tag: "Rutin",  ikon: "flame",
      deskripsi: "Doa bersama setiap Jumat malam. Terbuka untuk seluruh jemaat." },
    { hari: 6, jam: "18:00", judul: "Youth Service", tempat: "Hall B • Pr. Kevin",     tag: "Remaja", ikon: "users",
      deskripsi: "Ibadah anak muda dengan worship, sharing, dan komsel." },
    { hari: 0, jam: "09:00", judul: "Ibadah Raya",   tempat: "Main Hall • Pdt. Samuel", tag: "Umum",   ikon: "sun", utama: true,
      deskripsi: "Ibadah raya Minggu. Tema: Tetap Setia." },
  ],

  // Renungan (diputar per hari; tambah sebanyak yang diperlukan)
  renungan: [
    {
      judul: "Tuhan Adalah Gembalaku, Takkan Kekurangan Aku",
      ayat: "Mazmur 23:1",
      isi: [
        "Ketika Daud menulis mazmur ini, ia bukan sedang berada di istana yang megah, melainkan dalam pergumulan. Namun ia memilih untuk melihat Tuhan sebagai gembala yang memimpin, menjaga, dan mencukupkan.",
        "Gembala tidak hanya memberi makan domba. Ia tahu di mana air yang tenang, kapan domba harus beristirahat, dan jalan mana yang aman. Domba tidak perlu tahu seluruh peta; cukup mengikuti suara gembalanya.",
        "Minggu ini, apa pun yang terasa kurang dalam hidupmu, bawa itu kepada Sang Gembala. Ia tidak menjanjikan jalan tanpa lembah, tetapi Ia berjanji menyertai di dalamnya.",
      ],
      doa: "Tuhan, ajar aku mempercayai pimpinan-Mu hari ini, juga di bagian hidup yang belum kumengerti. Amin.",
    },
    {
      judul: "Kekuatan yang Diperbarui",
      ayat: "Yesaya 40:31",
      isi: [
        "Ada musim ketika kita merasa lelah, bukan hanya di tubuh tetapi juga di hati. Yesaya menulis kepada umat yang sedang letih menunggu.",
        "Menanti-nantikan Tuhan bukan berarti diam tanpa harapan. Itu adalah sikap percaya bahwa Tuhan sedang bekerja, bahkan ketika kita belum melihat hasilnya.",
        "Hari ini, ambil waktu sejenak untuk berhenti, berdoa, dan menyerahkan rasa lelahmu kepada Dia yang tidak pernah lelah.",
      ],
      doa: "Tuhan, perbarui kekuatanku. Aku mau menanti-nantikan Engkau. Amin.",
    },
  ],

  // Warta jemaat
  warta: [
    { judul: "Retreat Youth 2027", tanggal: "9–11 Jan", isi: "Pendaftaran retreat youth dibuka di meja informasi dan melalui ketua komsel. Kuota terbatas." },
    { judul: "Bakti Sosial Natal",  tanggal: "20 Des",  isi: "Mari ambil bagian dalam baksos Natal. Donasi sembako dapat diserahkan ke tim diakonia sebelum 18 Desember." },
    { judul: "Ibadah Natal",        tanggal: "25 Des",  isi: "Ibadah Natal pukul 08.00 dan 11.00 WIB di Main Hall. Ajak keluarga dan sahabat." },
  ],

  // Pengumuman / notifikasi di ikon lonceng
  notifikasi: [
    { judul: "Doa Malam hari Jumat 19:00", isi: "Menara Doa Lt. 3. Mari berdoa bersama." },
    { judul: "Retreat Youth dibuka", isi: "Daftar sebelum 31 Desember." },
  ],

  // Jenis persembahan
  persembahan: [
    { id: "Persembahan", label: "Persembahan", desc: "Mingguan • Umum" },
    { id: "Perpuluhan",  label: "Perpuluhan",  desc: "Maleakhi 3:10" },
    { id: "Diakonia",    label: "Diakonia",    desc: "Kasih & Sosial" },
  ],

  // Contoh pokok doa jemaat (tampil di Ruang Doa)
  contohDoa: [
    { nama: "Sari W.",   waktu: "2 jam lalu", isi: "Mohon doa untuk pemulihan mama di RS.", jumlah: 24 },
    { nama: "Youth GBI", waktu: "5 jam lalu", isi: "Doakan retreat youth bulan depan agar banyak jiwa dijamah Tuhan.", jumlah: 61 },
    { nama: "Anonim",    waktu: "1 hari lalu", isi: "Pergumulan pekerjaan, mohon hikmat Tuhan.", jumlah: 18 },
  ],

  // Rencana baca Alkitab
  rencanaBaca: { nama: "90 Hari Perjanjian Baru", totalHari: 90 },
};
