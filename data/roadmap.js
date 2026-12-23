// Roadmap harian SKD. File yang sama dipakai di Bloom Board (data/skd.js).
// Senin-Sabtu: blok 1 buku 60 menit, blok 2 soal 45 menit, blok 3 catatan salah 20 menit. Minggu: simulasi 100 menit + bedah.
window.SKD = window.SKD || {};
SKD.phases = [['2026-12-24', '2027-01-09', 'Fase 1 · Kenal semua materi', 'Setiap submateri disentuh sekali. Belum perlu cepat.'], ['2027-01-10', '2027-01-23', 'Fase 2 · Kuatkan', 'Putaran kedua dengan waktu dibatasi, titik lemah didahulukan.'], ['2027-01-24', '2027-01-31', 'Fase 3 · Tuntaskan buku', 'Buku selesai 28 Januari. Tiga hari sisanya cadangan.']];
// [tanggal, judul, submateri, tipe]. tipe: h = hari biasa, s = simulasi, c = cadangan
SKD.roadmap = [
  ['2026-12-24', 'Mulai: isi data buku, lalu silogisme', ['sil'], 'h'], ['2026-12-25', 'Pancasila dan UUD 1945', ['kon'], 'h'], ['2026-12-26', 'Berhitung cepat', ['hit'], 'h'],
  ['2026-12-27', 'Simulasi 1: ukur titik awal', [], 's', 'app'],
  ['2026-12-28', 'NKRI, Bhinneka, dan deret angka', ['kon', 'der'], 'h'], ['2026-12-29', 'Nasionalisme dan perbandingan kuantitatif', ['nas', 'ban'], 'h'], ['2026-12-30', 'Integritas dan soal cerita', ['int', 'cer'], 'h'], ['2026-12-31', 'Bela negara dan soal cerita', ['bel', 'cer'], 'h'], ['2027-01-01', 'Bahasa Indonesia dan penalaran induktif', ['bin', 'ind'], 'h'], ['2027-01-02', 'Bahasa Indonesia dan analitis', ['bin', 'ana'], 'h'],
  ['2027-01-03', 'Simulasi 2: CAT resmi BKN', [], 's', 'bkn'],
  ['2027-01-04', 'Pelayanan publik dan figural serial', ['yan', 'ser'], 'h'], ['2027-01-05', 'Jejaring kerja dan analogi gambar', ['jej', 'anl'], 'h'], ['2027-01-06', 'Sosial budaya dan matriks', ['sos', 'mat'], 'h'], ['2027-01-07', 'Adaptasi teknologi dan analitis', ['tik', 'ana'], 'h'], ['2027-01-08', 'Profesionalisme dan induktif', ['pro', 'ind'], 'h'], ['2027-01-09', 'Anti radikalisme dan silogisme', ['rad', 'sil'], 'h'],
  ['2027-01-10', 'Simulasi 3: paket dari buku', [], 's', 'buku'],
  ['2027-01-11', 'Konsensus kebangsaan dan soal cerita', ['kon', 'cer'], 'h'], ['2027-01-12', 'Integritas dan berhitung', ['int', 'hit'], 'h'], ['2027-01-13', 'Nasionalisme dan deret', ['nas', 'der'], 'h'], ['2027-01-14', 'Bela negara dan perbandingan', ['bel', 'ban'], 'h'], ['2027-01-15', 'Bahasa Indonesia dan matriks', ['bin', 'mat'], 'h'], ['2027-01-16', 'Pelayanan, jejaring, dan serial', ['yan', 'jej', 'ser'], 'h'],
  ['2027-01-17', 'Simulasi 4: aplikasi', [], 's', 'app'],
  ['2027-01-18', 'Sosial budaya, teknologi, dan analogi', ['sos', 'tik', 'anl'], 'h'], ['2027-01-19', 'Profesionalisme, anti radikalisme, dan induktif', ['pro', 'rad', 'ind'], 'h'], ['2027-01-20', 'Titik lemah pertama', 'weak', 'h'], ['2027-01-21', 'Titik lemah kedua', 'weak', 'h'], ['2027-01-22', 'Kecepatan numerik', ['hit', 'der', 'ban', 'cer'], 'h'], ['2027-01-23', 'Kecepatan verbal dan figural', ['sil', 'ana', 'ser', 'mat'], 'h'],
  ['2027-01-24', 'Simulasi 5: paket dari buku', [], 's', 'buku'],
  ['2027-01-25', 'Tuntaskan buku dan titik lemah', 'weak', 'h'], ['2027-01-26', 'Tuntaskan buku dan TWK campuran', ['kon', 'nas', 'int', 'bel', 'bin'], 'h'], ['2027-01-27', 'Tuntaskan buku dan TKP campuran', ['yan', 'jej', 'sos', 'tik', 'pro', 'rad'], 'h'], ['2027-01-28', 'Hari terakhir buku', 'weak', 'h'],
  ['2027-01-29', 'Cadangan: selesaikan halaman tertinggal', 'weak', 'c'], ['2027-01-30', 'Simulasi 6: CAT resmi BKN', [], 's', 'bkn'], ['2027-01-31', 'Cadangan ringan: baca catatan salah', 'weak', 'c']
];
