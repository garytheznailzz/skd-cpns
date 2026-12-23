// Fakta layar CAT dibaca dari Buku Panduan CAT untuk Panitia Instansi (BKN), hlm. cetak 16-19. Tampilan 2026 belum dipublikasikan, jadi cek lagi di simulasi BKN.
window.SKD = window.SKD || {};
SKD.catUrl = 'https://www.bkn.go.id/wp-content/uploads/2020/05/2.-Buku-Panduan-utk-Panitia-Instansi-v2.pdf';
SKD.cat = [
  ['Apakah nomor soal boleh diacak?', 'Boleh. Semua nomor tampil sebagai kotak di navigasi. Klik nomor mana pun, soalnya langsung terbuka.', 'BKN'],
  ['Apakah waktunya dibagi per tes?', 'Panduan hanya menampilkan satu batas waktu dan satu sisa waktu. Keputusan menteri juga menyebut satu durasi, yaitu 100 menit. Jadi kamu sendiri yang membagi waktunya.', 'BKN'],
  ['Kapan waktu mulai dihitung?', 'Setelah tombol “Mulai Ujian” diklik.', 'BKN'],
  ['Bagaimana jawaban disimpan?', 'Pilih jawaban, lalu klik “Simpan dan Lanjutkan”. Panduan menyebut skor tersimpan pada saat tombol itu diklik.', 'BKN'],
  ['Bolehkah mengubah jawaban?', 'Boleh. Buka nomornya, pilih jawaban baru, lalu klik “Simpan dan Lanjutkan” lagi.', 'BKN'],
  ['Kalau ingin melewati soal?', 'Klik “Lewatkan soal ini”. Kotaknya tetap merah.', 'BKN'],
  ['Arti warna kotak?', 'Merah belum dijawab, hijau sudah dijawab. Tidak ada tanda ragu-ragu di panduan. Tulis nomor yang ragu di kertas coretan.', 'BKN'],
  ['Kapan “Selesai Ujian” aktif?', 'Setelah semua soal terjawab. Ada konfirmasi sebelum ujian benar-benar berakhir.', 'BKN'],
  ['Apakah ada kertas coretan?', 'FAQ BKN hanya mengizinkan pensil kayu sebagai alat tulis. Kertas coretan disebut disediakan panitia oleh situs pihak ketiga, jadi tanyakan di lokasi.', 'cek']
];
SKD.strat = {
  A: { n: 'Rencana A: TWK → TKP → TIU', why: 'Pakai ini dulu. TWK dan TKP diamankan saat kamu masih segar. TIU yang paling menyita waktu tidak bisa memakan jatah tes lain.', p: [['twk', 20], ['tkp', 30], ['tiu', 42], ['cek', 8]] },
  B: { n: 'Rencana B: TIU mudah → TKP → TWK → TIU sisa', why: 'Coba pada satu simulasi. Cocok bila hitunganmu melemah setelah banyak membaca.', p: [['tiu', 25], ['tkp', 30], ['twk', 20], ['tiu', 17], ['cek', 8]] }
};
SKD.aturan = [
  ['Aturan 20 detik', 'Setelah 20 detik, tanyakan: “Apakah aku tahu langkah pertamanya?” Kalau tidak, klik Lewatkan.'],
  ['Aturan 90 detik', 'Tidak ada soal yang boleh memakan lebih dari 90 detik pada putaran pertama. Semua soal TIU bernilai sama, yaitu 5.'],
  ['Putaran 1, 2, 3', 'Putaran 1: kerjakan yang langsung terlihat caranya. Putaran 2: kembali ke kotak merah. Putaran 3: tebak semua sisa.'],
  ['Tidak ada yang kosong', 'Jawaban salah tidak mengurangi nilai. TWK dan TIU yang kosong pasti 0. TKP yang kosong juga 0, padahal pilihan apa pun bernilai minimal 1.'],
  ['TKP jangan dibaca berulang', 'Baca satu kali, coret pilihan yang pasif, pilih yang aktif dan menyelesaikan masalah. Kunci dalam 35–40 detik.'],
  ['Kertas coretan dibagi tiga', 'Kiri: nomor yang dilewati. Tengah: hitungan. Kanan: cap bacaan maksimal 5 kata.']
];
SKD.urutTiu = ['Deret, berhitung, dan perbandingan', 'Jika–maka dan silogisme', 'Figural', 'Tabel dan kecukupan data', 'Soal cerita', 'Analitis'];
SKD.mental = [
  ['Saat pikiran melayang', 'Tekan ujung jari ke meja, buang napas panjang satu kali, lalu baca ulang HANYA kalimat tanya. Jangan mengulang dari awal teks.'],
  ['Saat blank', 'Klik Lewatkan. Kerjakan dua soal yang mudah. Otakmu perlu bukti bahwa kamu masih bisa.'],
  ['Saat panik karena waktu', 'Taruh pensil. Tarik napas 4 hitungan, buang 6 hitungan, tiga kali. Biayanya sekitar 30 detik.'],
  ['Saat melihat peserta lain selesai', 'Katakan dalam hati: “Waktuku masih ada. Satu soal lagi.” Nilai mereka tidak menambah atau mengurangi nilaimu.'],
  ['Saat hasil simulasi jelek', 'Cari satu penyebab terbesar, bukan sepuluh. Latih itu besok. Simulasi dibuat supaya salahnya terjadi sekarang.']
];
SKD.kebiasaan = [
  ['24 Des – 9 Jan', 'Bangun kebiasaan', 'Belajar di kursi dan jam yang sama. Fokus 12 menit, istirahat 2 menit. Belum mengejar cepat.'],
  ['10 – 23 Jan', 'Tahan lebih lama', 'Fokus 20–25 menit tanpa HP. Semua latihan memakai waktu. Simulasi dimulai pukul 08.30.'],
  ['24 – 31 Jan', 'Mirip hari ujian', 'Pakaian rapi, tanpa minum di meja, dan tanpa jeda 100 menit. Pemandu waktu dimatikan.'],
  ['1 Feb – hari ujian', 'Jaga, jangan menambah', 'Hanya kartu tanya ulang, soal salah, dan satu simulasi per minggu. Tidur cukup.']
];
SKD.hariH = ['Sehari sebelumnya: cek lokasi dan jam, siapkan KTP, kartu peserta, dan pensil kayu. Berhenti belajar pukul 19.00.', 'Pagi: sarapan seperti biasa. Jangan mencoba makanan baru.', 'Datang paling lambat 60 menit sebelum jadwal. Terlambat berarti gugur.', 'Sebelum klik Mulai Ujian: buang napas panjang, lalu tulis batas menit 20 – 50 – 92 di kertas coretan.', 'Lima menit terakhir: isi semua kotak merah. Jangan mengubah jawaban tanpa alasan yang jelas.'];
// Sasaran perbaikan: kode, judul, gejala, obat
SKD.target = [
  ['jik', 'Soal jika A, maka B', 'Bingung kapan boleh menarik simpulan.', 'Tulis P → Q. Hanya dua langkah yang sah: maju, dan mundur dengan “tidak”.'],
  ['sil', 'Silogisme semua dan sebagian', 'Simpulan terasa benar semua.', 'Coret kelompok tengah. “Sebagian” dan “tidak” selalu terbawa ke simpulan.'],
  ['kec', '“Pernyataan (1) saja cukup”', 'Sibuk menghitung jawabannya.', 'Jangan dihitung. Beri tanda ✓ atau ✗ pada (1), lalu (2), baru gabungan.'],
  ['tab', 'Soal tabel', 'Menebak karena angkanya banyak.', 'Baca soal, tunjuk baris dan kolom, salin dua angka, pakai patokan 10%.'],
  ['bac', 'Bacaan panjang', 'Lupa kalimat awal lalu membaca berulang.', 'Pertanyaan dulu. Satu paragraf, satu cap maksimal 5 kata.']
];
