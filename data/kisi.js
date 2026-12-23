// Kisi-kisi resmi: KepmenPANRB Nomor 674 Tahun 2026, Lampiran I huruf F (hlm. 15-19) dan Lampiran II (hlm. 23-24).
window.SKD = window.SKD || {};
SKD.decree = 'https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf';
SKD.tests = { twk: { name: 'Tes Wawasan Kebangsaan', short: 'TWK', n: 30, max: 150, min: 65 }, tiu: { name: 'Tes Intelegensia Umum', short: 'TIU', n: 35, max: 175, min: 80 }, tkp: { name: 'Tes Karakteristik Pribadi', short: 'TKP', n: 45, max: 225, min: 166 } };
// kode: [tes, nama, inti kisi-kisi, cara mengerjakan, perubahan, jumlah soal per simulasi (pembagian aplikasi, BUKAN ketentuan resmi)]
SKD.sub = {
  kon: ['twk', 'Empat konsensus kebangsaan', 'Memahami, menganalisis, dan menerapkan nilai Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika.', 'Cari kata kunci kasusnya, tentukan konsensus yang dilanggar atau diterapkan, lalu cocokkan dengan pasal atau silanya.', 'Dulu bernama pilar negara', 10],
  nas: ['twk', 'Nasionalisme', 'Cinta tanah air, sadar berbangsa, menghargai keberagaman, dan menjaga persatuan dengan tetap mempertahankan identitas nasional.', 'Pilih tindakan yang membangun. Coret pilihan yang merendahkan bangsa lain, pasif, atau memaksa.', '', 5],
  int: ['twk', 'Integritas', 'Keselarasan pikiran, perkataan, sikap, dan tindakan: jujur, bertanggung jawab, konsisten, teguh.', 'Jawaban terbaik biasanya jujur sekaligus memakai jalur yang benar. Hati-hati dengan pilihan “diam demi kebaikan”.', '', 5],
  bel: ['twk', 'Bela negara', 'Nilai dasar bela negara serta kemampuan awal sesuai peran, tanggung jawab, dan peraturan.', 'Hafalkan lima nilai dasar. Bela negara tidak hanya militer dan tidak pernah main hakim sendiri.', '', 5],
  bin: ['twk', 'Bahasa Indonesia', 'Pengetahuan kebahasaan dan kemampuan memahami, menggunakan, mengevaluasi, dan merefleksi informasi.', 'Baca pertanyaannya dulu, baru teksnya. Untuk kalimat efektif: cari subjek dan predikat, lalu coret kata mubazir.', 'Dulu bernama bahasa negara', 3],
  bac: ['twk', 'Bacaan panjang', 'Bagian dari Bahasa Indonesia: memahami, mengevaluasi, dan merefleksi informasi dalam teks.', 'Baca pertanyaannya dulu. Setelah satu paragraf, tulis cap maksimal 5 kata.', 'Latihan khusus, bukan nama submateri resmi', 2],
  sil: ['tiu', 'Silogisme', 'Bernalar deduktif: menarik satu simpulan yang pasti benar tanpa menambah asumsi.', 'Gambar lingkaran atau tulis panah. “Sebagian” + “semua” menghasilkan “sebagian”. Jangan pakai pengetahuan luar.', '', 2],
  jik: ['tiu', 'Jika–maka', 'Bagian dari silogisme: penalaran deduktif dengan kalimat bersyarat.', 'Tulis P → Q. Maju bila P terjadi. Mundur hanya bila Q tidak terjadi.', 'Latihan khusus, bukan nama submateri resmi', 2],
  ind: ['tiu', 'Penalaran induktif', 'Mengenali pola dari informasi terpisah untuk membuat generalisasi atau perkiraan yang paling berpeluang benar.', 'Curigai kata pasti, semua, selalu. Pilih simpulan yang mencakup semua data dengan asumsi paling sedikit.', 'BARU di 2026', 4],
  ana: ['tiu', 'Analitis', 'Mengurai informasi kompleks dan menyusun kombinasi yang valid menurut syarat.', 'Buat kotak kosong. Isi syarat yang paling mengikat dulu, lalu coret kemungkinan.', '', 4],
  hit: ['tiu', 'Berhitung', 'Kemampuan hitung sederhana.', 'Kali-bagi sebelum tambah-kurang. Ubah persen ke pecahan mudah: 12,5% = 1/8, 25% = 1/4, 75% = 3/4.', '', 4],
  der: ['tiu', 'Deret angka', 'Melihat pola hubungan angka.', 'Tulis selisihnya. Bila acak, cek deret berselang, lalu pola kali, lalu kuadrat.', '', 4],
  ban: ['tiu', 'Perbandingan kuantitatif', 'Menarik kesimpulan berdasarkan dua atau tiga data kuantitatif.', 'Sederhanakan kedua sisi sebelum menghitung. Ingat akar bisa negatif.', 'Kini bisa memakai tiga data', 3],
  kec: ['tiu', 'Kecukupan data', 'Memutuskan apakah pernyataan (1), (2), atau keduanya cukup untuk menjawab.', 'Jangan mencari nilainya. Uji (1), tutup, uji (2), baru gabungkan.', 'Tidak disebut di kisi-kisi 2026. Dilatih karena muncul di latihanmu', 1],
  cer: ['tiu', 'Soal cerita', 'Analisis kuantitatif dari informasi yang diberikan.', 'Tulis: diketahui, ditanya, rumus. Lewati bila lebih dari 90 detik.', '', 4],
  tab: ['tiu', 'Membaca tabel', 'Analisis kuantitatif dari informasi yang disajikan dalam tabel.', 'Baca soal, tunjuk baris dan kolom, salin angkanya, lalu taksir.', 'Tidak disebut di kisi-kisi 2026. Dilatih karena muncul di latihanmu', 1],
  ser: ['tiu', 'Figural: serial', 'Melihat pola hubungan dalam bentuk gambar.', 'Periksa satu ciri setiap kali: putaran, isi, lalu jumlah.', '', 2],
  anl: ['tiu', 'Figural: analogi gambar', 'Memakai hubungan dua gambar untuk situasi lain.', 'Sebutkan perubahan gambar 1 ke 2 dengan kata-kata, lalu terapkan persis.', '', 2],
  mat: ['tiu', 'Figural: penalaran matriks', 'Memahami pola dari berbagai perspektif untuk menyelesaikan masalah.', 'Baca per baris, lalu per kolom. Setiap ciri biasanya punya aturan sendiri.', 'BARU di 2026, menggantikan ketidaksamaan', 2],
  yan: ['tkp', 'Pelayanan publik', 'Ramah, cekatan, tanpa pamrih, dan terus memperbaiki mutu layanan.', 'Utamakan tindakan yang menuntaskan kebutuhan warga saat itu dan tetap sesuai aturan.', '', 8],
  jej: ['tkp', 'Jejaring kerja', 'Membangun dan memelihara kolaborasi yang mendorong peran aktif berbagai pihak.', 'Pilih yang berinisiatif, melibatkan pihak lain, dan menguntungkan tujuan bersama.', '', 8],
  sos: ['tkp', 'Sosial budaya', 'Hubungan sosial positif dengan menghargai keragaman latar belakang.', 'Pilih yang aktif menjembatani, bukan sekadar toleran atau diam.', '', 7],
  tik: ['tkp', 'Adaptasi teknologi informasi', 'Menerima dan memanfaatkan TIK secara bijak dan etis untuk mempermudah tugas.', 'Jawaban terbaik memakai teknologi dan sekaligus menjaga data serta etika.', 'Dulu bernama TIK', 7],
  pro: ['tkp', 'Profesionalisme', 'Keahlian, akuntabilitas, integritas, dan komitmen dalam bekerja.', 'Pilih yang bertanggung jawab dan memberi solusi lebih dulu, bukan menunggu perintah.', '', 8],
  rad: ['tkp', 'Anti radikalisme', 'Menolak kekerasan dan pemaksaan kehendak, serta menerima perbedaan yang tidak bertentangan dengan ideologi bangsa.', 'Tolak dengan tegas, lakukan dengan santun, dan gunakan jalur yang sah.', '', 7]
};
SKD.refs = {
  UUD: ['UUD 1945', 'https://peraturan.bpk.go.id/Details/101646/uud-no--'], K674: ['KepmenPANRB 674/2026', SKD.decree],
  UU24: ['UU 24/2009', 'https://peraturan.bpk.go.id/Details/38661/uu-no-24-tahun-2009'], PSDN: ['UU 23/2019', 'https://peraturan.bpk.go.id/Details/123685/uu-no-23-tahun-2019'],
  UU28: ['UU 28/1999', 'https://peraturan.bpk.go.id/Details/45345/uu-no-28-tahun-1999'], TIPIKOR: ['UU 20/2001', 'https://peraturan.bpk.go.id/Details/44900/uu-no-20-tahun-2001'],
  UU25: ['UU 25/2009', 'https://peraturan.bpk.go.id/Details/38748/uu-no-25-tahun-2009'], UU27: ['UU 27/2022', 'https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022'], UU5: ['UU 5/2018', 'https://peraturan.bpk.go.id/Details/82689/uu-no-5-tahun-2018'],
  UU12: ['UU 12/2011', 'https://peraturan.bpk.go.id/Details/39188/uu-no-12-tahun-2011'], UU23: ['UU 23/2014', 'https://peraturan.bpk.go.id/Details/38685/uu-no-23-tahun-2014'], UU20: ['UU 20/2023', 'https://peraturan.bpk.go.id/Details/269470/uu-no-20-tahun-2023'],
  KPK1: ['Peraturan KPK 1/2026', 'https://peraturan.go.id/files/peraturan-kpk-no-1-tahun-2026.pdf'], ACLC: ['ACLC KPK', 'https://aclc.kpk.go.id/aksi-informasi/Eksplorasi/20230801-mengenal-korupsi-kolusi-dan-nepotisme-serta-contoh-contohnya'],
  ACLC9: ['ACLC KPK', 'https://aclc.kpk.go.id/aksi-informasi/Eksplorasi/20230815-memelihara-integritas-di-lingkup-korporasi-swasta'],
  EYD: ['EYD Edisi V', 'https://ejaan.kemendikdasmen.go.id/'], KBBI: ['KBBI VI Daring', 'https://kbbi.kemendikdasmen.go.id/']
};
// Jadwal: pendaftaran dari BKN; tanggal lain dari pemberitaan Berita Satu 22 Des 2026 (merujuk surat BKN).
SKD.dates = [
  ['2026-12-27', '2026-12-27', 'Batas akhir pendaftaran di SSCASN (23.59 WIB)', 'BKN'], ['2027-01-05', '2027-01-08', 'Pengumuman hasil seleksi administrasi', 'media'], ['2027-01-09', '2027-01-11', 'Masa sanggah administrasi', 'media'],
  ['2027-01-14', '2027-01-16', 'Pengumuman pascasanggah', 'media'], ['2027-01-27', '2027-02-01', 'Pengumuman peserta, waktu, dan tempat SKD', 'media'], ['2027-02-02', '2027-02-21', 'Pelaksanaan SKD', 'media'], ['2027-03-01', '2027-03-07', 'Pengumuman hasil SKD', 'media']
];
SKD.dateSrc = [['BKN: perpanjangan pendaftaran', 'https://www.bkn.go.id/prof-zudan-bkn-bersama-panselnas-perpanjang-pendaftaran-seleksi-cpns-hingga-27-desember-2026-tampung-animo-pelamar-dan-kebutuhan-instansi/'], ['Berita Satu: jadwal lengkap', 'https://www.beritasatu.com/nasional/3050386/resmi-diperpanjang-cek-jadwal-skd-dan-skb-cpns-2026-terbaru'], ['Portal SSCASN', 'https://sscasn.bkn.go.id/']];
