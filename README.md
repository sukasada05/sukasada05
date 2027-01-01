# DUKOPS BABINSA

**Versi aplikasi: 2.1.1**

Sistem pelaporan digital untuk Babinsa Koramil 05 Sukasada. Aplikasi ini digunakan untuk membuat laporan kegiatan, mengunggah foto, menandai koordinat wilayah, serta menghasilkan arsip ZIP yang dapat didownload dan dikirim ke Google Drive.

## Fitur utama

- Pilih desa/kelurahan dari daftar wilayah
- Tampilkan koordinat wilayah secara acak dari data JSON
- Input tanggal dan waktu kegiatan
- Unggah foto kegiatan dengan validasi orientasi landscape
- Isi narasi kegiatan secara otomatis dengan format yang konsisten
- Generate preview foto dengan watermark desa, koordinat, dan tanggal
- Ekspor laporan menjadi file ZIP berisi:
  - foto kegiatan (`.png`)
  - narasi (`.txt`)
- Upload laporan ke Google Drive
- Tampilkan log file laporan terkirim per desa
- Tampilan aplikasi versi PWA yang dapat diinstall
- Service worker menyimpan aplikasi dan data wilayah agar dapat dibuka kembali saat offline
- Menu absensi dan dashboard laporan pendukung
- Tab **LAPORAN** yang menggabungkan aplikasi dokumentasi 9 foto dalam satu tampilan
- Sinkronisasi lokal otomatis: setiap laporan DUKOPS yang dikirim masuk ke slot foto dan narasi sesuai tanggal, lalu tersimpan sebagai draf pada browser/perangkat yang sama

## Struktur repo

- `index.html` — halaman utama aplikasi
- `app.js` — logika aplikasi, validasi, upload, dan integrasi laporan
- `js/license-config.js` — konfigurasi key aktivasi opsional
- `css/` — stylesheet aplikasi
- `js/` — script tambahan JS
- `data/` — data wilayah dan koordinat desa/kelurahan
- `logo/`, `header/`, `icons/`, `cursor/` — aset UI
- `running-txt/` — teks berjalan yang tampil di splash screen
- `sw.js` — service worker untuk PWA
- `site.webmanifest` — manifest aplikasi

## Teknologi yang digunakan

- HTML5
- CSS3
- JavaScript
- JSZip
- Supabase JS
- html2canvas
- Font Awesome
- Google Apps Script / Google Drive integration

## Cara menjalankan

Karena ini adalah aplikasi web statis, cukup buka file `index.html` di browser.

Untuk server lokal, jalankan:

```bash
python -m http.server 8000
```

Lalu buka:

```text
http://localhost:8000/
```

## Build dengan Turborepo

Repo ini menggunakan Turborepo untuk menjalankan build aplikasi statis:

```bash
npm install
npm run dev
npm run build
npm run preview
```

Hasil build tersedia di folder `dist/`. Workflow GitHub Pages juga membangun dan menerbitkan folder `dist/` secara otomatis.

## PWA dan GitHub Pages

Aplikasi tersedia di [https://babinsa05.github.io/tombolkd/](https://babinsa05.github.io/tombolkd/) dan dipublikasikan otomatis dari folder root branch `main` melalui GitHub Pages.

Gunakan tombol **Install App** bila browser menampilkan pilihan instalasi. Jika pilihan otomatis tidak tersedia di Android, gunakan menu browser **Install app** atau **Tambahkan ke layar utama**; di iPhone/iPad, buka menu Bagikan Safari lalu pilih **Tambahkan ke Layar Utama**. Proyek ini menyediakan PWA yang dapat dipasang dari browser, bukan file APK.

Saat versi baru tersedia dan selesai diunduh, service worker mengaktifkannya lalu aplikasi memuat ulang otomatis tanpa konfirmasi. Pemeriksaan berlangsung saat aplikasi dibuka atau kembali aktif dengan koneksi internet. Simpan pekerjaan yang sedang diisi sebelum memperbarui karena halaman akan dimuat ulang.

Setelah aplikasi berhasil dibuka saat online, halaman utama, stylesheet, skrip, ikon, dan data wilayah yang dipaketkan dapat dimuat kembali secara offline. Sinkronisasi laporan, Google Drive, kalender, dan halaman eksternal tetap memerlukan koneksi internet.

## Catatan penting

- Aplikasi memerlukan file `data/desa-list.json` dan file koordinat wilayah di folder `data/coordinates/` agar fitur pemilihan desa dan koordinat dapat berjalan.
- Untuk fungsi upload ke Google Drive dan laporan absensi, aplikasi menggunakan endpoint Google Apps Script yang sudah dikonfigurasi dalam file JavaScript.
- Key aktivasi diatur pada `js/license-config.js`. Key kosong melewati aktivasi; key yang diisi mengharuskan pengguna mengaktifkan aplikasi satu kali pada browser/perangkat tersebut. Karena aplikasi berjalan di sisi klien, key ini dapat dilihat dan bukan mekanisme perlindungan lisensi yang aman.
- Aplikasi ini dirancang untuk penggunaan internal/operasional Babinsa dan mungkin memerlukan penyesuaian konfigurasi sesuai lingkungan masing-masing.
- Sinkronisasi ke aplikasi dokumentasi menggunakan penyimpanan browser, bukan sinkronisasi cloud. Laporan dalam satu dokumen harus berasal dari desa/kelurahan dan bulan yang sama; maksimal 9 laporan. Jika antrean tidak dapat dimasukkan, cetak/simpan dokumen lalu gunakan tombol **Draf Baru**; antrean akan dicoba kembali dan laporan tetap tersimpan.
- Untuk sinkronisasi lokal, jalankan aplikasi melalui server HTTP/HTTPS (misalnya `python -m http.server 8000`); membuka berkas langsung dengan `file://` tidak menjamin dukungan penyimpanan browser yang diperlukan.

## Lisensi

Repo ini dibuat untuk kebutuhan internal dan tidak dilengkapi lisensi publik yang eksplisit.

## Pengembang

- sukasada05

## Status

Proyek masih dalam pengembangan berkelanjutan untuk kebutuhan pelaporan digital wilayah Sukasada.
