// Penilaian sumber soal. Diperiksa 23 Desember 2026.
window.SKD = window.SKD || {};
SKD.labels = { resmi: ['Contoh resmi BKN', 'Soal contoh yang disediakan BKN di simulasi CAT. Resmi, tetapi bukan soal ujian.'], klaim: ['Klaim real, belum terbukti', 'Penjual atau penyusun menyebutnya soal asli atau FR. Tidak ada bukti yang bisa diperiksa.'], prediksi: ['Prediksi', 'Dibuat penyusun berdasarkan kisi-kisi. Bukan soal ujian.'] };
// Tautan berkas pribadi sengaja tidak ditulis karena situs ini publik; aplikasi membuka pencarian di Drive milik pengguna.
// [judul, label, catatan, tautan, prioritas 1-3, status periksa]
SKD.sources = [
  ['Simulasi CAT BKN', 'resmi', 'Laman resmi. Buat akun sendiri, lalu pilih simulasi SKD CPNS. Dipakai pada 3 dan 30 Januari.', 'https://cat.bkn.go.id/simulasi', 1, 'Laman terbuka'],
  ['3. CAT CPNS 2024-2025-2026', 'klaim', 'Sampulnya menulis “FR soal asli” dan sekaligus “prediksi soal 2025”. Disusun sebelum kisi-kisi 2026. Cocok untuk latihan TWK dan TKP.', '', 1, 'Isi diperiksa'],
  ['31. Soal CPNS Sekdin 2022', 'klaim', 'Penyusunnya menulis bahwa soal dibuat dari pengalaman peserta dan memperingatkan agar tidak percaya pada pihak yang mengaku punya soal asli.', '', 2, 'Isi diperiksa'],
  ['2. E-book Big Drilling CPNS 2024', 'klaim', 'Tiga paket dengan tulisan “soal asli” di sampul. Memakai kisi-kisi 2024.', '', 2, 'Isi diperiksa'],
  ['14. Soal 2019-2020 CPNS-BUMN', 'klaim', 'Nama berkas tidak sesuai isi: judul di dalamnya buku tes CPNS 2018/2019. Hanya untuk latihan hitung.', '', 3, 'Judul diperiksa; halaman berupa gambar'],
  ['33. Soal yang sering muncul', 'klaim', 'Tidak ada bukti dasar “sering muncul”. Halamannya berupa gambar.', '', 3, 'Teks tidak terbaca'],
  ['35. Simulasi TWK 2024-2025', 'prediksi', 'Latihan TWK tambahan.', '', 2, 'Dari judul saja'],
  ['36. Simulasi TWK 2024-2025', 'prediksi', 'Latihan TWK tambahan.', '', 2, 'Dari judul saja'],
  ['15. Materi TIU SKD 2024', 'prediksi', 'Untuk rumus dasar. Lewati analogi kata dan ketidaksamaan gambar.', '', 2, 'Dari judul saja'],
  ['34. TO Premium 10 + pembahasan', 'prediksi', 'Pilihan cadangan bila paket buku habis.', '', 2, 'Dari judul saja'],
  ['Folder 1: 37 berkas materi dan soal', 'prediksi', 'Tidak ada berkas berjudul kisi-kisi 674/2026. Pakai hanya bila buku sudah selesai.', '', 3, 'Daftar berkas diperiksa'],
  ['Folder 2: 6 modul CPNS', 'prediksi', 'Modul tebal tanpa tahun pada judul. Jangan dibuka selama buku utama belum selesai.', '', 3, 'Daftar berkas diperiksa']
];
