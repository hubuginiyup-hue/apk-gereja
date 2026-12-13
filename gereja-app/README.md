# Gereja App (Android)

Aplikasi jemaat: jadwal ibadah, daftar hadir, live streaming, renungan harian, Alkitab,
persembahan QRIS, permohonan doa, dan profil. Tampilan dibuat dengan HTML/CSS/JS di
`app/src/main/assets/www/` lalu dibungkus WebView native Android (tanpa library tambahan).

## Ganti isi app
Semua konten (nama gereja, jadwal, renungan, warta, link YouTube, dll.) ada di
**`app/src/main/assets/www/data.js`**. Edit file itu saja, lalu build ulang.

- **QRIS:** taruh gambar QRIS gereja di `app/src/main/assets/www/img/qris.png`.
- **Nama app di HP:** `app/src/main/res/values/strings.xml`.
- **ID aplikasi** (wajib unik kalau mau ke Play Store): `applicationId` di `app/build.gradle`.

Cek tampilan cepat tanpa build: buka `app/src/main/assets/www/index.html` di Chrome,
tekan F12 → mode HP (Ctrl+Shift+M).

## Build APK

### Cara 1 — Android Studio
1. Buka folder ini lewat **File → Open**. Tunggu Gradle sync selesai.
2. **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.
3. APK ada di `app/build/outputs/apk/`. Kirim ke HP dan install.

### Cara 2 — Tanpa install apa pun (GitHub Actions)
1. Upload folder ini ke repo GitHub baru.
2. Buka tab **Actions** → workflow **Build APK** jalan otomatis (±5 menit).
3. Download APK dari bagian **Artifacts** di hasil run.

### Cara 3 — Terminal (perlu Android SDK)
```
./gradlew assembleRelease        # Windows: gradlew.bat assembleRelease
```

## Tanda tangan rilis (untuk Play Store)
Tanpa langkah ini, APK ditandatangani kunci debug: bisa dipasang dan dibagikan langsung,
tapi tidak bisa diupload ke Play Store.

```
keytool -genkey -v -keystore gereja.jks -keyalg RSA -keysize 2048 -validity 10000 -alias gereja
```
Lalu buat file `keystore.properties` di folder utama:
```
storeFile=gereja.jks
storePassword=PASSWORD_KAMU
keyAlias=gereja
keyPassword=PASSWORD_KAMU
```
Simpan `gereja.jks` baik-baik — kalau hilang, app tidak bisa di-update di Play Store.

## Batasan versi ini
Data jemaat (daftar hadir, pokok doa, favorit, profil) tersimpan **di HP masing-masing**.
Pokok doa belum terkirim ke tim doa dan kode hadir belum tercatat di server.
Untuk itu perlu backend (mis. Firebase/Supabase) — langkah berikutnya.
