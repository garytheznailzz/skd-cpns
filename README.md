# SKD 2027

Aplikasi pendamping belajar SKD CPNS: jatah halaman buku harian, latihan dan simulasi 110 soal, roadmap 24 Desember 2026 – 31 Januari 2027, mode pelatih (konsep, bedah soal, catatan, tanya ulang), pelacak kelemahan, dan strategi 100 menit. Web statis tanpa proses build.

- Kisi-kisi: KepmenPANRB Nomor 674 Tahun 2026.
- Semua soal di aplikasi adalah **prediksi**, bukan soal ujian asli. TIU numerik, silogisme, analitis, dan figural dibuat dan dihitung oleh `js/gen.js` dan `js/gen2.js`. Teks bacaan adalah karangan untuk latihan. TWK, TKP, dan induktif ada di `data/`.
- Bobot TKP adalah penilaian penyusun. Pembagian soal per submateri adalah perkiraan.

## Menjalankan
`python -m http.server 8768`, lalu buka http://localhost:8768.

## Sinkron
Data ada di browser. Agar sinkron berfungsi di alamat publik, tambahkan domain GitHub Pages ke Firebase Console → Authentication → Settings → Authorized domains.

Setiap mengubah berkas, naikkan nomor `?v=` di `index.html` dan `sw.js`.
