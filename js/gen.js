// Pembuat soal TIU. Kunci dihitung oleh program, bukan ditulis tangan. Semua hasilnya berlabel PREDIKSI.
// Satu nomor benih selalu menghasilkan soal yang sama, sehingga soal yang salah bisa diulang persis.
window.SKD = window.SKD || {};
(() => {
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const kit = seed => { const r = rng(seed * 7919 + 13); r(); const int = (a, b) => a + Math.floor(r() * (b - a + 1)), pick = a => a[int(0, a.length - 1)]; const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }; return { r, int, pick, mix }; };
const nf = n => (Math.round(n * 1000) / 1000).toLocaleString('id-ID'), rp = n => 'Rp' + nf(n);
// empat pengecoh angka yang berbeda dari jawaban
function numOpts(k, ans, cand, fmt = nf, step) {
  const out = [ans], seen = new Set([fmt(ans)]); step = step || Math.max(1, Math.round(Math.abs(ans) * .1));
  const add = v => { if (out.length < 5 && Number.isFinite(v) && !(ans >= 0 && v < 0) && !seen.has(fmt(v))) { seen.add(fmt(v)); out.push(v); } };
  k.mix(cand).forEach(add); for (let i = 1; out.length < 5; i++) { add(ans + i * step); add(ans - i * step); }
  return out.map(fmt);
}

/* ---- silogisme: tiap pilihan diperiksa terhadap semua kemungkinan keadaan ---- */
const GROUPS = [['peserta pelatihan', 'pegawai kontrak', 'orang yang memiliki sertifikat'], ['anggota koperasi', 'pedagang pasar', 'warga yang menabung rutin'], ['relawan', 'mahasiswa', 'orang yang pandai berenang'], ['penulis', 'pembaca tekun', 'pencinta museum'], ['petani', 'pengguna pupuk organik', 'anggota kelompok tani'], ['atlet', 'orang yang disiplin', 'orang yang bangun pagi']];
const say = ([t, a, b], G) => ({ all: `Semua ${G[a]} adalah ${G[b]}`, no: `Tidak ada ${G[a]} yang merupakan ${G[b]}`, some: `Sebagian ${G[a]} adalah ${G[b]}`, not: `Sebagian ${G[a]} bukan ${G[b]}` }[t]);
const holds = ([t, a, b], w) => { const A = w.filter(x => x >> a & 1); const n = A.filter(x => x >> b & 1).length; return t === 'all' ? n === A.length : t === 'no' ? n === 0 : t === 'some' ? n > 0 : n < A.length; };
const WORLDS = []; for (let m = 1; m < 256; m++) { const w = [...Array(8).keys()].filter(i => m >> i & 1); if ([0, 1, 2].every(p => w.some(x => x >> p & 1))) WORLDS.push(w); }
const entails = (pr, c) => WORLDS.filter(w => pr.every(p => holds(p, w))).every(w => holds(c, w));
const PRS = [[['all', 0, 1], ['all', 1, 2]], [['all', 0, 1], ['no', 1, 2]], [['all', 1, 2], ['some', 0, 1]], [['no', 1, 2], ['some', 0, 1]], [['all', 0, 1], ['not', 2, 1]], [['all', 1, 0], ['some', 1, 2]]];
function sil(k) {
  if (k.r() < .4) {
    const [p, q, s] = k.pick([[['hujan turun', 'hujan tidak turun'], ['jalan basah', 'jalan tidak basah'], ['pengendara melambat', 'pengendara tidak melambat']], [['anggaran disetujui', 'anggaran tidak disetujui'], ['pelatihan dilaksanakan', 'pelatihan tidak dilaksanakan'], ['peserta mendapat sertifikat', 'peserta tidak mendapat sertifikat']], [['stok habis', 'stok tidak habis'], ['toko memesan barang', 'toko tidak memesan barang'], ['gudang menerima kiriman', 'gudang tidak menerima kiriman']]]);
    const cap = x => x[0].toUpperCase() + x.slice(1), tol = k.r() < .5;
    const pr = `Jika ${p[0]}, maka ${q[0]}. Jika ${q[0]}, maka ${s[0]}. `;
    return tol ? { q: pr + `Ternyata ${s[1]}. Simpulan yang pasti benar adalah …`, o: [cap(p[1]), cap(p[0]), cap(q[0]), cap(`${p[0]}, tetapi ${q[1]}`), 'Tidak dapat disimpulkan'], e: `Rantainya menjadi: jika ${p[0]}, maka ${s[0]}. Karena akibatnya tidak terjadi, sebabnya juga tidak terjadi (modus tollens): ${p[1]}.` }
      : { q: pr + `Ternyata ${p[0]}. Simpulan yang pasti benar adalah …`, o: [cap(s[0]), cap(s[1]), cap(q[1]), cap(`${q[0]}, tetapi ${s[1]}`), 'Tidak dapat disimpulkan'], e: `Rantainya menjadi: jika ${p[0]}, maka ${s[0]}. Sebabnya terjadi, sehingga akibatnya pasti terjadi (modus ponens): ${s[0]}.` };
  }
  const G = k.mix(k.pick(GROUPS)), pr = k.pick(PRS), all = [];
  for (const t of ['all', 'no', 'some', 'not']) for (const [a, b] of [[0, 2], [2, 0]]) all.push([t, a, b]);
  const ok = all.filter(c => entails(pr, c)), rank = { all: 0, no: 0, not: 1, some: 2 }; ok.sort((x, y) => rank[x[0]] - rank[y[0]]);
  const bad = k.mix(all.filter(c => !entails(pr, c)));
  const o = [say(ok[0], G), ...bad.slice(0, 4).map(c => say(c, G))];
  if (o.length < 5) o.push('Tidak dapat ditarik simpulan');
  return { q: `${k.mix(pr).map(p => say(p, G)).join('. ')}. Simpulan yang pasti benar adalah …`, o, e: `“${say(ok[0], G)}” berlaku pada semua keadaan yang memenuhi kedua premis. Pilihan lain masih bisa salah pada setidaknya satu keadaan. Cara cepat: gambar lingkaran Venn dan jangan menambah asumsi. (Setiap kelompok dianggap memiliki anggota.)` };
}

/* ---- analitis: syarat ditambah sampai hanya ada satu susunan ---- */
const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const P5 = perms([0, 1, 2, 3, 4]);
function ana(k) {
  const N = k.mix(['Ani', 'Budi', 'Citra', 'Dedi', 'Eka', 'Fajar', 'Gita', 'Hadi']).slice(0, 5), sol = k.pick(P5), at = (p, x) => p.indexOf(x), C = [];
  const [ctx, urut] = k.pick([['Lima orang mengantre di loket. Urutan 1 paling depan.', 'urutan'], ['Lima orang presentasi bergiliran. Urutan 1 tampil pertama.', 'urutan'], ['Lima orang menempati lantai 1 sampai 5, satu orang per lantai.', 'lantai']]);
  for (let a = 0; a < 5; a++) {
    for (let b = 0; b < 5; b++) if (a !== b) {
      if (at(sol, a) < at(sol, b)) C.push([`Nomor ${urut} ${N[a]} lebih kecil daripada ${N[b]}.`, p => at(p, a) < at(p, b)]);
      if (at(sol, b) - at(sol, a) === 1) C.push([`Nomor ${urut} ${N[b]} tepat satu setelah ${N[a]}.`, p => at(p, b) - at(p, a) === 1]);
      if (Math.abs(at(sol, a) - at(sol, b)) === 2 && a < b) C.push([`Tepat satu orang berada di antara ${N[a]} dan ${N[b]}.`, p => Math.abs(at(p, a) - at(p, b)) === 2]);
    }
    for (let i = 0; i < 5; i++) if (at(sol, a) !== i) C.push([`${N[a]} tidak berada di ${urut} ${i + 1}.`, p => at(p, a) !== i]);
  }
  let left = P5, use = [];
  for (const c of k.mix(C)) { const n = left.filter(c[1]); if (n.length < left.length * .72) { use.push(c); left = n; } if (left.length === 1) break; }
  if (left.length > 1) for (const c of k.mix(C)) { const n = left.filter(c[1]); if (n.length < left.length) { use.push(c); left = n; } if (left.length === 1) break; }
  for (const c of use.slice()) { const rest = use.filter(x => x !== c); if (P5.filter(p => rest.every(x => x[1](p))).length === 1) use = rest; }
  const pos = k.int(0, 4), ans = sol[pos];
  return { q: `${ctx}\n${use.map((c, i) => `(${i + 1}) ${c[0]}`).join('\n')}\nSiapa yang berada di ${urut} ${pos + 1}?`, o: [N[ans], ...sol.filter(x => x !== ans).map(x => N[x])], e: `Hanya satu susunan yang memenuhi semua syarat: ${sol.map((x, i) => `${i + 1} ${N[x]}`).join(', ')}. Buat lima kotak kosong, isi dari syarat yang paling mengikat, lalu coret kemungkinan yang melanggar.`, chk: P5.filter(p => use.every(c => c[1](p))).length };
}

/* ---- numerik ---- */
function hit(k) {
  const t = k.int(0, 4);
  if (t === 0) { const p = k.pick([12.5, 15, 20, 25, 35, 40, 75]), b = k.int(3, 20) * 40, c = k.int(5, 60), v = p * b / 100; return { q: `${nf(p)}% dari ${nf(b)} ditambah ${c} adalah …`, o: numOpts(k, v + c, [v, v - c, v + c + 10, b * p / 1000 + c]), e: `${nf(p)}% × ${nf(b)} = ${nf(v)}. Lalu ${nf(v)} + ${c} = ${nf(v + c)}.` }; }
  if (t === 1) { const a = k.int(12, 60), b = k.int(3, 12), c = k.int(3, 12), d = k.pick([2, 3, 4, 5, 6]), m = d * k.int(3, 12); const v = a + b * c - m / d; return { q: `${a} + ${b} × ${c} − ${m} : ${d} = …`, o: numOpts(k, v, [(a + b) * c - m / d, a + b * c + m / d, (a + b * c - m) / d, v + d]), e: `Kali dan bagi dulu: ${b} × ${c} = ${b * c}; ${m} : ${d} = ${m / d}. Lalu ${a} + ${b * c} − ${m / d} = ${nf(v)}.` }; }
  if (t === 2) { const g = (x, y) => y ? g(y, x % y) : x, fr = (n, d) => { const z = g(Math.abs(n), d); return d / z === 1 ? `${n / z}` : `${n / z}/${d / z}`; }; const b = k.pick([3, 4, 5, 6]), d = k.pick([7, 8, 9]), a = k.int(1, b - 1), c = k.int(1, d - 1); const ans = fr(a * d + c * b, b * d), s = new Set([ans]); for (const x of [fr(a + c, b + d), fr(a * c, b * d), fr(a * d + c * b + b, b * d), fr(a * d + c * b + 1, b * d), fr(a * d + c * b + d, b * d), fr(a * d + c * b + 2, b * d), fr(a * d + c * b + 5, b * d)]) if (s.size < 5) s.add(x); return { q: `${a}/${b} + ${c}/${d} = …`, o: [...s], e: `Samakan penyebut menjadi ${b * d}: ${a * d}/${b * d} + ${c * b}/${b * d} = ${a * d + c * b}/${b * d}${ans === `${a * d + c * b}/${b * d}` ? '' : ' = ' + ans}.` }; }
  if (t === 3) { const a = k.int(21, 79), b = k.int(3, 9), v = a * a - (a - b) * (a - b); return { q: `${a}² − ${a - b}² = …`, o: numOpts(k, v, [b * b, b * (2 * a), v + 2 * b, v - b, (a + b) * b]), e: `Pakai (a + b)(a − b): (${a} + ${a - b}) × (${a} − ${a - b}) = ${2 * a - b} × ${b} = ${nf(v)}.` }; }
  const x = k.pick([.25, .5, .75, 1.25, 1.5]), y = k.int(3, 24) * 4, z = k.pick([.2, .4, .5]), v = x * y / z; return { q: `${nf(x)} × ${y} : ${nf(z)} = …`, o: numOpts(k, v, [x * y * z, x * y, v / 10, v * 2]), e: `${nf(x)} × ${y} = ${nf(x * y)}. Membagi dengan ${nf(z)} sama dengan mengalikan ${nf(1 / z)}: hasilnya ${nf(v)}.` };
}
function der(k) {
  const t = k.int(0, 5), s = []; let e, n = 6;
  if (t === 0) { const a = k.int(2, 20), d = k.int(2, 6), g = k.int(1, 4); let v = a; for (let i = 0; i <= n; i++) { s.push(v); v += d + g * i; } e = `Selisihnya bertambah ${g}: +${d}, +${d + g}, +${d + 2 * g}, dan seterusnya. Selisih berikutnya +${d + g * (n - 1)}.`; }
  else if (t === 1) { const a = k.int(2, 12), b = k.int(30, 60), p = k.int(3, 8), q = k.int(2, 7); for (let i = 0; i <= n; i++) s.push(i % 2 ? b - q * (i - 1) / 2 : a + p * i / 2); e = `Dua deret berselang-seling. Posisi ganjil +${p}, posisi genap −${q}. Yang dicari ada di posisi ganjil: ${s[n - 2]} + ${p}.`; }
  else if (t === 2) { const a = k.int(1, 5), c = k.int(1, 5); let v = a; n = 5; for (let i = 0; i <= n; i++) { s.push(v); v = v * 2 + c; } e = `Setiap suku dikali 2 lalu ditambah ${c}: ${s[n - 1]} × 2 + ${c}.`; }
  else if (t === 3) { s.push(k.int(1, 6), k.int(3, 9)); while (s.length <= n) s.push(s[s.length - 1] + s[s.length - 2]); e = `Setiap suku adalah jumlah dua suku sebelumnya: ${s[n - 2]} + ${s[n - 1]}.`; }
  else if (t === 4) { const a = k.int(2, 6), c = k.int(-3, 8); for (let i = 0; i <= n; i++) s.push((a + i) ** 2 + c); e = `Polanya bilangan kuadrat ${c < 0 ? 'dikurangi ' + -c : 'ditambah ' + c}: ${a}², ${a + 1}², … Berikutnya ${a + n}² ${c < 0 ? '−' : '+'} ${Math.abs(c)}.`; }
  else { const a = k.int(3, 9), p = k.int(2, 5); let v = a; n = 6; for (let i = 0; i <= n; i++) { s.push(v); v = i % 2 ? v * 2 : v + p; } e = `Pola bergantian: +${p}, lalu ×2. Langkah berikutnya ${(n - 1) % 2 ? '×2' : '+' + p}.`; }
  const v = s[n], d = Math.abs(s[n - 1] - s[n - 2]) || 3; return { q: `${s.slice(0, n).join(', ')}, …`, o: numOpts(k, v, [s[n - 1] + d, v + 1, v - 2, v + 3, v - 1], nf, 2), e: e + ` Jawabannya ${nf(v)}.` };
}
function ban(k) {
  const t = k.int(0, 3), rel = (x, y) => x > y ? 0 : x < y ? 1 : 2, T = ['X lebih besar daripada Y', 'X lebih kecil daripada Y', 'X sama dengan Y', 'Hubungan X dan Y tidak dapat ditentukan', 'X + Y = 0'], ans = i => [T[i], ...T.filter((_, j) => j !== i)];
  if (t === 0) { const a = k.pick([15, 20, 25, 30, 40]), b = k.int(4, 16) * 20, c = k.pick([15, 20, 25, 30, 40]), same = k.r() < .3, d = same ? null : k.int(4, 16) * 20, x = a * b / 100, y = same ? b * a / 100 : c * d / 100; return { q: `X = ${a}% dari ${b}\nY = ${same ? b : c}% dari ${same ? a : d}\nPernyataan yang benar adalah …`, o: ans(rel(x, y)), e: `X = ${nf(x)} dan Y = ${nf(y)}.${same ? ' Ingat: a% dari b selalu sama dengan b% dari a.' : ''}` }; }
  if (t === 1) { const r = k.int(4, 12); return k.r() < .5 ? { q: `x² = ${r * r}\nX = x dan Y = ${r}\nPernyataan yang benar adalah …`, o: ans(3), e: `x bisa ${r} atau −${r}. Bila x = ${r}, X = Y; bila x = −${r}, X < Y. Jadi tidak dapat ditentukan.` } : { q: `x² = ${r * r}\nX = x dan Y = ${r + k.int(1, 4)}\nPernyataan yang benar adalah …`, o: ans(1), e: `x bisa ${r} atau −${r}. Keduanya lebih kecil daripada Y, sehingga X < Y.` }; }
  if (t === 2) { const v = [[1, 2], [3, 5], [5, 8], [2, 3], [3, 4], [4, 5], [5, 6], [7, 10], [7, 9]], q = k.mix(v).slice(0, 3), n = ['P', 'Q', 'R'], ord = [0, 1, 2].sort((a, b) => q[b][0] / q[b][1] - q[a][0] / q[a][1]), f = o => o.map(i => n[i]).join(' > '), rest = k.mix(perms([0, 1, 2]).map(f).filter(x => x !== f(ord))).slice(0, 4); return { q: `P = ${q[0].join('/')}\nQ = ${q[1].join('/')}\nR = ${q[2].join('/')}\nUrutan yang benar adalah …`, o: [f(ord), ...rest], e: `Ubah ke desimal: ${n.map((x, i) => `${x} ≈ ${nf(q[i][0] / q[i][1])}`).join('; ')}.` }; }
  const s = k.int(6, 14), l = s + k.int(1, 4), w = s - k.int(1, 4), x = s * s, y = l * w; return { q: `X = luas persegi dengan sisi ${s} cm\nY = luas persegi panjang ${l} cm × ${w} cm\nPernyataan yang benar (dalam cm²) adalah …`, o: ans(rel(x, y)), e: `X = ${s} × ${s} = ${x}. Y = ${l} × ${w} = ${y}.` };
}
function cer(k) {
  const t = k.int(0, 7);
  if (t === 0) { const v1 = k.pick([40, 45, 50, 60]), v2 = k.pick([30, 35, 40, 55]), h = k.int(2, 5), d = (v1 + v2) * h; return { q: `Jarak kota A dan B ${d} km. Rani berangkat dari A dengan kecepatan ${v1} km/jam. Pada saat yang sama, Doni berangkat dari B menuju A dengan kecepatan ${v2} km/jam. Setelah berapa jam mereka berpapasan?`, o: numOpts(k, h, [h + 1, h - 1, h + 2, h + .5, h + 1.5], x => nf(x) + ' jam', 1), e: `Berlawanan arah: jumlahkan kecepatan. ${d} : (${v1} + ${v2}) = ${h} jam.` }; }
  if (t === 1) { const [a, b] = k.pick([[6, 3], [12, 6], [20, 5], [12, 4], [15, 10], [30, 15], [24, 12], [18, 9]]), v = a * b / (a + b); return { q: `Tim A dapat menyelesaikan pengarsipan dalam ${a} hari, sedangkan tim B dalam ${b} hari. Jika bekerja bersama sejak awal, pekerjaan selesai dalam …`, o: numOpts(k, v, [(a + b) / 2, a - b, v + 1, v + 2, b], x => nf(x) + ' hari', 1), e: `Gabungan = (a × b) : (a + b) = ${a * b} : ${a + b} = ${nf(v)} hari.` }; }
  if (t === 2) { const p = k.int(4, 20) * 50000, a = k.pick([20, 25, 30, 40, 50]), b = k.pick([10, 20]), v = p * (100 - a) / 100 * (100 - b) / 100; return { q: `Harga tas ${rp(p)} mendapat diskon ${a}%, lalu diskon tambahan ${b}% dari harga setelah diskon pertama. Harga yang dibayar adalah …`, o: numOpts(k, v, [p * (100 - a - b) / 100, p * (100 - a) / 100, p * (a + b) / 100, v + 10000], rp, 5000), e: `${rp(p)} × ${100 - a}% = ${rp(p * (100 - a) / 100)}. Lalu × ${100 - b}% = ${rp(v)}. Diskon bertingkat tidak boleh dijumlahkan.` }; }
  if (t === 3) { const n = k.int(4, 9), m = k.int(65, 80), up = k.int(1, 3), v = m + up * (n + 1); return { q: `Rata-rata nilai ${n} peserta adalah ${m}. Setelah satu peserta bergabung, rata-ratanya menjadi ${m + up}. Nilai peserta baru itu adalah …`, o: numOpts(k, v, [m + up, m + up * n, v + 2, v - 3, v + 5]), e: `Jumlah baru ${n + 1} × ${m + up} = ${(n + 1) * (m + up)}; jumlah lama ${n} × ${m} = ${n * m}. Selisihnya ${v}.` }; }
  if (t === 4) { const [a, b] = k.pick([[2, 3], [3, 5], [4, 7], [2, 5], [5, 8]]), u = k.int(4, 15), v = (a + b) * u; return { q: `Perbandingan pegawai laki-laki dan perempuan adalah ${a} : ${b}. Selisih jumlahnya ${(b - a) * u} orang. Jumlah seluruh pegawai adalah …`, o: numOpts(k, v, [a * u, b * u, (b - a) * u, v + a + b, v - a - b]), e: `Selisih bagian ${b - a} = ${(b - a) * u} orang, jadi 1 bagian = ${u}. Total ${a + b} bagian = ${v} orang.` }; }
  if (t === 5) { const w = k.int(4, 12), d = k.int(6, 15), nw = k.pick([2, 3, 4]).valueOf() * w, v = d * w / nw; return { q: `Sebuah pekerjaan selesai dalam ${d} hari oleh ${w} orang. Dengan kemampuan yang sama, ${nw} orang menyelesaikannya dalam …`, o: numOpts(k, v, [d * nw / w, d - (nw - w), v + 1, v + 2, d / 2 + 1], x => nf(x) + ' hari', 1), e: `Berbanding terbalik: ${w} × ${d} : ${nw} = ${nf(v)} hari.` }; }
  if (t === 6) { const a = k.int(12, 25), b = k.int(10, 22), c = k.int(3, 9), z = k.int(2, 8), v = a + b - c + z; return { q: `Dalam satu kelas, ${a} orang mengikuti pelatihan komputer, ${b} orang mengikuti pelatihan bahasa, ${c} orang mengikuti keduanya, dan ${z} orang tidak mengikuti keduanya. Jumlah anggota kelas adalah …`, o: numOpts(k, v, [a + b + z, a + b - c, a + b + c + z, v - z + c]), e: `${a} + ${b} − ${c} + ${z} = ${v}. Yang ikut keduanya dikurangi sekali karena terhitung dua kali.` }; }
  const m = k.int(3, 6), f = k.int(2, 5), v = m * (m - 1) / 2 * f; return { q: `Dari ${m} calon laki-laki dan ${f} calon perempuan akan dipilih tim berisi 2 laki-laki dan 1 perempuan. Banyak susunan tim yang mungkin adalah …`, o: numOpts(k, v, [m * (m - 1) * f, m * f, m + f, v + f, v + m], nf, 2), e: `Memilih 2 dari ${m} laki-laki: ${m} × ${m - 1} : 2 = ${m * (m - 1) / 2}. Dikali ${f} pilihan perempuan = ${v}.` };
}

/* ---- figural: tiap gambar dijelaskan oleh bentuk, putaran, isi, jumlah titik ---- */
const fig = f => { const c = 'currentColor', sh = { L: 'M-15 -20H-3V8H16V20H-15Z', panah: 'M0 -23L17 -2H7V21H-7V-2H-17Z', bendera: 'M-14 -23V23H-8V3L17 -10L-8 -23Z', segitiga: 'M0 -20L20 16H-20Z', persegi: 'M-17 -17H17V17H-17Z', lingkaran: 'M-19 0A19 19 0 1 0 19 0A19 19 0 1 0 -19 0Z', wajik: 'M0 -22L18 0L0 22L-18 0Z' }[f.s]; let d = ''; for (let i = 0; i < f.n; i++) d += `<circle cx="${50 - (f.n - 1) * 7 + i * 14}" cy="90" r="4.5" fill="${c}"/>`; return `<svg viewBox="0 0 100 100" role="img" aria-label="${f.s}, putar ${f.r} derajat, ${['kosong', 'penuh', 'bergaris'][f.f]}, ${f.n} titik"><rect x="1.5" y="1.5" width="97" height="97" rx="8" fill="#fff" stroke="${c}" stroke-opacity=".35"/><g transform="translate(50 44) rotate(${f.r})"><path d="${sh}" fill="${f.f === 1 ? c : 'none'}" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>${f.f === 2 ? `<path d="M-9 -4H9M-9 4H9" stroke="${c}" stroke-width="3"/>` : ''}</g>${d}</svg>`; };
const ASYM = ['L', 'panah', 'bendera'], SYM = ['segitiga', 'persegi', 'lingkaran', 'wajik'], fk = f => [f.s, f.r, f.f, f.n].join('|'), qm = '<svg viewBox="0 0 100 100" aria-label="kotak yang dicari"><rect x="1.5" y="1.5" width="97" height="97" rx="8" fill="none" stroke="currentColor" stroke-dasharray="6 5"/><text x="50" y="62" text-anchor="middle" font-size="36" fill="currentColor">?</text></svg>';
function figOpts(k, a, cand) { const s = new Set([fk(a)]), o = [a]; for (const c of cand) if (o.length < 5 && !s.has(fk(c))) { s.add(fk(c)); o.push(c); } return o.map(fig); }
const varr = (k, a, turn) => k.mix([{ ...a, n: a.n === 1 ? 2 : a.n - 1 }, { ...a, n: a.n + 1 }, { ...a, f: (a.f + 1) % 2 }, ...(turn ? [{ ...a, r: (a.r + 90) % 360 }, { ...a, r: (a.r + 180) % 360 }] : [{ ...a, s: k.pick(SYM.filter(x => x !== a.s)) }, { ...a, f: 2 - (a.f === 2 ? 2 : 0) }])]).concat([{ ...a, n: a.n + 1, f: (a.f + 1) % 2 }, { ...a, n: a.n + 2 }]);
function ser(k) { const s = k.pick(ASYM), step = k.pick([90, 270]), r0 = k.int(0, 3) * 90, alt = k.r() < .6, inc = k.r() < .6, n0 = k.int(1, 2); const at = i => ({ s, r: (r0 + step * i) % 360, f: alt ? i % 2 : 0, n: inc ? n0 + i : n0 + (i % 2) }); return { q: 'Gambar yang tepat untuk melanjutkan pola adalah …', fig: `<div class="figrow">${[0, 1, 2, 3].map(i => fig(at(i))).join('')}${qm}</div>`, o: figOpts(k, at(4), varr(k, at(4), true)), svg: true, e: `Bentuk berputar 90° ${step === 90 ? 'searah' : 'berlawanan arah'} jarum jam setiap langkah; ${alt ? 'isinya bergantian kosong dan penuh; ' : ''}${inc ? 'titik bertambah satu' : `jumlah titik bergantian ${n0} dan ${n0 + 1}`}.` }; }
function anl(k) { const [s1, s2] = k.mix(ASYM), t = k.pick([90, 180, 270]), fl = k.r() < .6, inc = k.int(0, 2), T = f => ({ ...f, r: (f.r + t) % 360, f: fl ? 1 - f.f : f.f, n: f.n + inc }), A = { s: s1, r: k.int(0, 3) * 90, f: k.int(0, 1), n: k.int(1, 2) }, C = { s: s2, r: k.int(0, 3) * 90, f: k.int(0, 1), n: k.int(1, 2) }; return { q: 'Hubungan gambar pertama dan kedua sama dengan hubungan gambar ketiga dan …', fig: `<div class="figrow">${fig(A)}${fig(T(A))}<b>=</b>${fig(C)}${qm}</div>`, o: figOpts(k, T(C), varr(k, T(C), true)), svg: true, e: `Perubahannya: putar ${t}° searah jarum jam${fl ? ', isi berganti (kosong ↔ penuh)' : ''}${inc ? `, titik bertambah ${inc}` : ', jumlah titik tetap'}. Terapkan perubahan yang sama pada gambar ketiga.` }; }
function mat(k) { const S = k.mix(SYM).slice(0, 3), F = k.mix([0, 1, 2]), up = k.r() < .5, at = (r, c) => ({ s: S[up ? r : (r + c) % 3], r: 0, f: F[(r + (up ? c : 0)) % 3], n: c + 1 }), a = at(2, 2); let g = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g += r + c === 4 ? qm : fig(at(r, c)); return { q: 'Gambar yang tepat untuk mengisi kotak kosong adalah …', fig: `<div class="figmat">${g}</div>`, o: figOpts(k, a, varr(k, a, false)), svg: true, e: up ? 'Setiap baris memakai satu bentuk. Jumlah titik mengikuti kolom (1, 2, 3). Setiap baris dan kolom memuat ketiga jenis isi tepat satu kali.' : 'Setiap baris memakai satu jenis isi. Jumlah titik mengikuti kolom (1, 2, 3). Setiap baris dan kolom memuat ketiga bentuk tepat satu kali.' }; }
SKD.gen = { sil, ana, hit, der, ban, cer, ser, anl, mat };
SKD.make = (sub, seed) => SKD.gen[sub](kit(seed));
})();
