// Pembuat soal untuk latihan khusus: jika–maka (jik), kecukupan data (kec), dan tabel (tab). Kunci dihitung program.
(() => {
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const nf = n => (Math.round(n * 100) / 100).toLocaleString('id-ID'), cap = x => x[0].toUpperCase() + x.slice(1);

/* ---- jika–maka ---- */
const TR = [
  [['hujan turun', 'hujan tidak turun'], ['jalan basah', 'jalan tidak basah'], ['pengendara melambat', 'pengendara tidak melambat']],
  [['anggaran disetujui', 'anggaran tidak disetujui'], ['pelatihan dilaksanakan', 'pelatihan tidak dilaksanakan'], ['peserta mendapat sertifikat', 'peserta tidak mendapat sertifikat']],
  [['stok habis', 'stok tidak habis'], ['toko memesan barang', 'toko tidak memesan barang'], ['gudang menerima kiriman', 'gudang tidak menerima kiriman']],
  [['berkas lengkap', 'berkas tidak lengkap'], ['permohonan diproses', 'permohonan tidak diproses'], ['izin terbit', 'izin tidak terbit']],
  [['Rani belajar teratur', 'Rani tidak belajar teratur'], ['Rani paham materi', 'Rani tidak paham materi'], ['Rani mengerjakan soal dengan tenang', 'Rani tidak mengerjakan soal dengan tenang']],
  [['listrik padam', 'listrik tidak padam'], ['server mati', 'server tidak mati'], ['layanan daring berhenti', 'layanan daring tidak berhenti']],
  [['harga pupuk naik', 'harga pupuk tidak naik'], ['biaya tanam naik', 'biaya tanam tidak naik'], ['harga beras naik', 'harga beras tidak naik']],
  [['jembatan ditutup', 'jembatan tidak ditutup'], ['bus memutar', 'bus tidak memutar'], ['penumpang terlambat', 'penumpang tidak terlambat']]
];
function jik(k) {
  const [p, q, s] = k.pick(TR), t = k.int(0, 7), TD = 'Tidak dapat disimpulkan', ask = ' Simpulan yang pasti benar adalah …', one = `Jika ${p[0]}, maka ${q[0]}.`, two = one + ` Jika ${q[0]}, maka ${s[0]}.`;
  const peta = `Beri nama: P = ${p[0]}, Q = ${q[0]}. Tulis P → Q. `;
  if (t === 0) return { q: `${two} Ternyata ${p[0]}.${ask}`, o: [cap(s[0]), cap(s[1]), cap(q[1]), cap(`${q[0]}, tetapi ${s[1]}`), TD], e: `${peta}R = ${s[0]}. Rantainya P → Q → R. Fakta: P terjadi. Ikuti panah maju: Q terjadi, lalu R terjadi. Jadi ${s[0]}.` };
  if (t === 1) return { q: `${two} Ternyata ${s[1]}.${ask}`, o: [cap(p[1]), cap(p[0]), cap(q[0]), cap(`${p[0]}, tetapi ${q[1]}`), TD], e: `${peta}R = ${s[0]}. Rantainya P → Q → R. Fakta: R tidak terjadi. Panah mundur harus dengan “tidak”: bukan R, maka bukan Q, maka bukan P. Jadi ${p[1]}.` };
  if (t === 2) return { q: `${one} Ternyata ${q[0]}.${ask}`, o: [`Tidak dapat disimpulkan apakah ${p[0]}`, cap(p[0]), cap(p[1]), cap(`${p[0]} dan ${q[0]}`), cap(`jika ${q[0]}, maka ${p[0]}`)], e: `${peta}Fakta: Q terjadi. Ini jebakan “membalik panah”. Q bisa terjadi karena sebab lain, jadi P belum tentu terjadi.` };
  if (t === 3) return { q: `${one} Ternyata ${p[1]}.${ask}`, o: [`Tidak dapat disimpulkan apakah ${q[0]}`, cap(q[1]), cap(q[0]), cap(`${p[1]} dan ${q[1]}`), cap(`jika ${p[1]}, maka ${q[1]}`)], e: `${peta}Fakta: P tidak terjadi. Aturan hanya bicara tentang keadaan ketika P terjadi. Bila P tidak terjadi, Q bebas: bisa terjadi, bisa tidak.` };
  if (t === 4) return { q: `“${one}”\nPernyataan yang setara dengan kalimat itu adalah …`, o: [cap(`jika ${q[1]}, maka ${p[1]}`), cap(`jika ${q[0]}, maka ${p[0]}`), cap(`jika ${p[1]}, maka ${q[1]}`), cap(`${p[0]} dan ${q[1]}`), cap(`jika ${p[0]}, maka ${q[1]}`)], e: `${peta}Yang setara hanya kontraposisi: balik arahnya DAN beri “tidak” pada keduanya. Bukan Q → bukan P: jika ${q[1]}, maka ${p[1]}.` };
  if (t === 5) return { q: `${cap(p[0])} atau ${s[0]}. Ternyata ${p[1]}.${ask}`, o: [cap(s[0]), cap(s[1]), cap(p[0]), cap(`${p[1]} dan ${s[1]}`), TD], e: `“Atau” berarti paling sedikit satu terjadi. Yang pertama tidak terjadi, jadi yang tersisa pasti terjadi: ${s[0]}.` };
  if (t === 6) return { q: `Negasi (ingkaran) dari “${one}” adalah …`, o: [cap(`${p[0]} dan ${q[1]}`), cap(`jika ${p[1]}, maka ${q[1]}`), cap(`jika ${q[1]}, maka ${p[1]}`), cap(`jika ${p[0]}, maka ${q[1]}`), cap(`${p[1]} dan ${q[1]}`)], e: `${peta}Janji P → Q hanya dilanggar oleh satu keadaan: P terjadi, tetapi Q tidak. Jadi ${p[0]} dan ${q[1]}. Negasi tidak memakai kata “jika” lagi.` };
  return { q: `${two}${ask}`, o: [cap(`jika ${p[0]}, maka ${s[0]}`), cap(`jika ${s[0]}, maka ${p[0]}`), cap(`jika ${p[1]}, maka ${s[1]}`), cap(`${p[0]} dan ${s[1]}`), cap(`jika ${p[0]}, maka ${s[1]}`)], e: `${peta}R = ${s[0]}. Q muncul di dua kalimat, jadi sambungkan lalu coret Q. Sisa rantainya P → R.` };
}

/* ---- kecukupan data: dicek terhadap semua pasangan bilangan yang mungkin ---- */
const HUR = ['Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup', 'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup', 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup', 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup', 'Pernyataan (1) dan (2) bersama-sama tetap tidak cukup'];
const grid = (a, b, st = 1) => { const o = []; for (let x = a; x <= b; x += st) for (let y = a; y <= b; y += st) o.push([x, y]); return o; };
const GR = [grid(-40, 40), grid(5, 80), grid(.5, 20, .5)];
const L = (s, a, b, c) => ({ s, lin: [a, b], f: w => Math.abs(a * w[0] + b * w[1] - c) < 1e-9 });
// cukup menurut aljabar (tanpa mengandalkan batas bilangan); null bila ada pernyataan bukan persamaan garis
const alg = st => { if (st.some(z => !z.lin)) return null; if (st.some(z => z.lin[1] === 0)) return true; for (const z of st) for (const y of st) if (Math.abs(z.lin[0] * y.lin[1] - z.lin[1] * y.lin[0]) > 1e-9) return true; return false; };
function pool(t, k) {
  if (t < 2) {
    let x = k.int(-9, 12), y = k.int(-9, 12); if (!x) x = 4; if (x === y) y = x + 3; const d = x - y, s = x + y, n = v => v < 0 ? `(${nf(v)})` : nf(v), sg = v => nf(v).replace('-', '−');
    const eq = [L(`x + y = ${sg(s)}`, 1, 1, s), L(`x − y = ${sg(d)}`, 1, -1, d), L(`2x + 2y = ${sg(2 * s)}`, 2, 2, 2 * s), L(`y = ${sg(y)}`, 0, 1, y)];
    if (!t) return { ask: 'x dan y bilangan bulat. Berapakah nilai x?', W: GR[0], val: w => w[0], lin: true, show: w => `x = ${sg(w[0])}`, st: [...eq, L(`3x = ${sg(3 * x)}`, 1, 0, x), L(`x + 2y = ${sg(x + 2 * y)}`, 1, 2, x + 2 * y), { s: `x² = ${x * x}`, f: w => w[0] * w[0] === x * x }, x > 0 ? { s: 'x bilangan positif', f: w => w[0] > 0 } : { s: 'x bilangan negatif', f: w => w[0] < 0 }] };
    return { ask: 'x dan y bilangan bulat. Apakah x lebih besar daripada y?', W: GR[0], val: w => w[0] > w[1], show: w => `x = ${sg(w[0])}, y = ${sg(w[1])}`, st: [...eq.slice(0, 2), eq[3], { s: `x > ${sg(x - 1)}`, f: w => w[0] > x - 1 }, { s: `y < ${sg(y + 1)}`, f: w => w[1] < y + 1 }, { s: `x = y ${d < 0 ? '−' : '+'} ${Math.abs(d)}`, f: w => w[0] === w[1] + d }, ...(x > y ? [{ s: 'x positif dan y negatif atau nol', f: w => w[0] > 0 && w[1] <= 0, ok: x > 0 && y <= 0 }] : []), { s: `x² = ${x * x}`, f: w => w[0] * w[0] === x * x }].filter(z => z.ok !== false) };
  }
  if (t === 2) { const kali = k.pick([1, 2, 3]), y = k.int(8, 22), x = kali === 1 ? y + k.int(2, 12) : y * kali; return { ask: 'Berapakah umur Rani sekarang?', W: GR[1], val: w => w[0], lin: true, show: w => `Rani ${w[0]} tahun dan Doni ${w[1]} tahun`, st: [L(`Rani ${x - y} tahun lebih tua daripada Doni.`, 1, -1, x - y), L(`Jumlah umur Rani dan Doni ${x + y} tahun.`, 1, 1, x + y), L(`Umur Doni ${y} tahun.`, 0, 1, y), L(`Lima tahun lagi umur Rani ${x + 5} tahun.`, 1, 0, x), L(`Rata-rata umur Rani dan Doni ${nf((x + y) / 2)} tahun.`, 1, 1, x + y), ...(kali > 1 ? [L(`Umur Rani ${kali} kali umur Doni.`, 1, -kali, 0)] : [])] }; }
  const x = k.int(3, 10) / 2, y = k.int(6, 20) / 2, r = v => 'Rp' + nf(v * 1000); return { ask: 'Berapakah harga satu bolpoin?', W: GR[2], val: w => w[0], lin: true, show: w => `bolpoin ${r(w[0])} dan buku ${r(w[1])}`, st: [L(`Harga 2 bolpoin dan 3 buku ${r(2 * x + 3 * y)}.`, 2, 3, 2 * x + 3 * y), L(`Harga 4 bolpoin dan 6 buku ${r(4 * x + 6 * y)}.`, 4, 6, 4 * x + 6 * y), L(`Harga satu buku ${r(y)}.`, 0, 1, y), L(`Harga 5 bolpoin ${r(5 * x)}.`, 1, 0, x), L(`Harga 1 bolpoin dan 1 buku ${r(x + y)}.`, 1, 1, x + y)] };
}
function kec(k) {
  for (let n = 0; n < 400; n++) {
    const P = pool(k.int(0, 3), k), [a, b] = k.mix(P.st).slice(0, 2), want = n < 250 ? Math.floor(k.seed * 5) : -1;
    const uji = st => { const w = P.W.filter(z => st.every(s => s.f(z))), v = new Set(w.map(P.val)); if (!w.length) return null; const al = P.lin ? alg(st) : null; if (al !== null && al !== (v.size === 1)) return null; const i = w.findIndex(z => P.val(z) !== P.val(w[0])); return { ok: v.size === 1, v: [...v][0], w: w[0], z: w[i] }; };
    const A = uji([a]), B = uji([b]), C = uji([a, b]); if (!A || !B || !C) continue;
    const j = A.ok && B.ok ? 3 : A.ok ? 0 : B.ok ? 1 : C.ok ? 2 : 4; if (want >= 0 && j !== want) continue;
    const has = u => typeof u.v === 'boolean' ? `jawabannya selalu “${u.v ? 'ya' : 'tidak'}”, jadi CUKUP` : `hanya ada satu jawaban (${P.show(u.w).split(' dan ')[0]}), jadi CUKUP`, no = u => `masih ada dua kemungkinan, misalnya ${P.show(u.w)} atau ${P.show(u.z)}, jadi TIDAK CUKUP`;
    let e = `Uji (1) saja: ${A.ok ? has(A) : no(A)}. Tutup (1), uji (2) saja: ${B.ok ? has(B) : no(B)}.`; if (!A.ok && !B.ok) e += ` Baru gabungkan: ${C.ok ? has(C) : no(C)}.`;
    const ord = [j, ...[0, 1, 2, 3, 4].filter(i => i !== j)];
    return { q: `${P.ask}\n(1) ${a.s}\n(2) ${b.s}\nPutuskan apakah pernyataan di atas cukup untuk menjawab pertanyaan.`, o: ord.map(i => HUR[i]), fix: [0, 1, 2, 3, 4].map(i => ord.indexOf(i)), e, chk: j };
  }
}

/* ---- tabel ---- */
function tab(k) {
  const T = k.pick([['Jumlah Pemohon Layanan per Kecamatan', 'orang', ['Mekar', 'Sari', 'Jaya', 'Indah', 'Makmur']], ['Produksi Padi per Desa', 'ton', ['Asri', 'Bening', 'Cemara', 'Damai', 'Elok']], ['Peserta Pelatihan per Bidang', 'orang', ['Arsip', 'Keuangan', 'Teknologi', 'Hukum', 'Humas']], ['Kunjungan Perpustakaan per Cabang', 'kunjungan', ['Utara', 'Selatan', 'Timur', 'Barat', 'Tengah']]]), N = T[2], Y = [2021, 2022, 2023, 2024], t = k.int(0, 5), step = k.pick([10, 20]);
  let D = N.map(() => { let v = k.int(6, 20) * step; return Y.map(() => { const r = v; v = Math.max(step * 3, v + k.int(-3, 5) * step); return r; }); }), r = k.int(0, 4), c = k.int(0, 2), q, o, e;
  const sum = a => a.reduce((x, y) => x + y, 0), col = i => D.map(x => x[i]), num = (v, cand, f, st) => { const s = new Set([f(v)]), out = [v]; for (const x of [...k.mix(cand), v + st, v - st, v + 2 * st, v - 2 * st, v + 3 * st]) if (out.length < 5 && x >= 0 && !s.has(f(x))) { s.add(f(x)); out.push(x); } return out.map(f); }, pc = x => nf(x) + '%';
  if (t === 0) { const b = k.pick([80, 100, 120, 160, 200, 240]), p = k.pick([5, 10, 15, 20, 25, 30, 50]), up = k.r() < .65; D[r][c] = b; D[r][c + 1] = b * (100 + (up ? p : -p)) / 100; const g = Math.abs(D[r][c + 1] - b); q = `Persentase ${up ? 'kenaikan' : 'penurunan'} pada ${N[r]} dari tahun ${Y[c]} ke ${Y[c + 1]} adalah …`; o = num(p, [g, g / D[r][c + 1] * 100, p + 10], pc, 5); e = `Tunjuk baris ${N[r]}, lalu dua sel: ${nf(b)} dan ${nf(D[r][c + 1])}. Selisihnya ${nf(g)}. Bagi dengan angka AWAL: ${nf(g)}/${nf(b)} = ${p}%. Cara cepat: 10% dari ${nf(b)} adalah ${nf(b / 10)}; ${nf(g)} berarti ${nf(g / (b / 10))} kali 10%.`; }
  else if (t === 1) { const m = Math.round(sum(D[r]) / 4 / 10) * 10; let d = m * 4 - sum(D[r]); D[r][3] += d; if (D[r][3] < step) return tab(k); q = `Rata-rata per tahun pada ${N[r]} selama ${Y[0]}–${Y[3]} adalah …`; o = num(m, [sum(D[r]) / 5, sum(D[r].slice(0, 3)) / 3, m + 15], nf, 10); const dv = D[r].map(x => x - m); e = `Tebak rata-rata ${nf(m)}, lalu hitung selisih tiap angka: ${dv.map(x => (x < 0 ? '−' : '+') + nf(Math.abs(x))).join(', ')}. Jumlah selisihnya 0, jadi tebakan ${nf(m)} tepat. Cara biasa: ${nf(sum(D[r]))} : 4.`; }
  else if (t === 2) { const tot = k.pick([400, 500, 800, 1000]), p = k.pick([10, 15, 20, 25, 30]), v = tot * p / 100, a = [.2, .3, .15].map(x => Math.round((tot - v) * x / 10) * 10); const rest = [...a, tot - v - sum(a)], w = rest.slice(); D.forEach((x, i) => x[c] = i === r ? v : w.shift()); q = `Pada tahun ${Y[c]}, bagian ${N[r]} dari jumlah seluruhnya adalah …`; o = num(p, [v / (tot - v) * 100, p + 8, v / 10], pc, 5); e = `Tunjuk kolom ${Y[c]} dan jumlahkan dari pasangan yang mudah: ${nf(tot)}. Bagian ${N[r]} = ${nf(v)}/${nf(tot)}. Cara cepat: 10% dari ${nf(tot)} adalah ${nf(tot / 10)}, jadi ${nf(v)} = ${p}%.`; }
  else if (t === 3) { const g = D.map(x => (x[c + 1] - x[c]) / x[c] * 100), s = g.slice().sort((a, b) => b - a), i = g.indexOf(s[0]); if (s[0] - s[1] < 8 || s[0] < 10) return tab(k); q = `Persentase kenaikan terbesar dari tahun ${Y[c]} ke ${Y[c + 1]} terjadi pada …`; o = [N[i], ...N.filter((_, j) => j !== i)]; e = `Yang ditanya persen, bukan selisih. Bandingkan selisih dengan angka awalnya: ${N.map((n, j) => `${n} ${D[j][c + 1] - D[j][c] < 0 ? '−' : '+'}${nf(Math.abs(D[j][c + 1] - D[j][c]))}/${nf(D[j][c])}`).join('; ')}. Coret yang turun. Pecahan terbesar milik ${N[i]}, sekitar ${nf(Math.round(s[0]))}%.`; }
  else if (t === 4) { const n = D.filter(x => x.every((v, i) => !i || v > x[i - 1])).length; q = 'Banyaknya baris yang angkanya selalu naik setiap tahun adalah …'; o = num(n, [0, 1, 2, 3, 4, 5].filter(x => x !== n), nf, 1); e = `Baca satu baris dari kiri ke kanan dan berhenti begitu ada angka yang turun atau tetap. ${D.map((x, i) => { const j = x.findIndex((v, z) => z && v <= x[z - 1]); return `${N[i]}: ${j < 0 ? 'selalu naik' : 'gugur di ' + Y[j]}`; }).join('; ')}. Tidak perlu menghitung apa pun.`; }
  else { const a = sum(col(c)), b = sum(col(c + 1)); if (a === b) return tab(k); const d = Math.abs(a - b), df = D.map(x => x[c + 1] - x[c]); q = `Selisih jumlah seluruhnya antara tahun ${Y[c]} dan ${Y[c + 1]} adalah …`; o = num(d, [d + step, Math.abs(df[0]) + d, d + 2 * step], nf, step); e = `Jangan jumlahkan dua kolom. Jumlahkan selisih tiap baris saja: ${df.map(x => (x < 0 ? '−' : '+') + nf(Math.abs(x))).join(' ')} = ${b < a ? '−' : '+'}${nf(d)}. Selisihnya ${nf(d)}.`; }
  const fig = `<div class="scroll"><table class="soal"><caption>${T[0]} (${T[1]})</caption><thead><tr><th></th>${Y.map(y => `<th class="n">${y}</th>`).join('')}</tr></thead><tbody>${N.map((n, i) => `<tr><td>${n}</td>${D[i].map(v => `<td class="n">${nf(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return { q, fig, o, e, data: D };
}
const G = { jik, kec, tab }, old = SKD.make;
SKD.make = (sub, seed) => { if (!G[sub]) return old(sub, seed); const r = rng(seed * 6007 + 71); r(); const int = (a, b) => a + Math.floor(r() * (b - a + 1)); const k = { r, int, seed: r(), pick: a => a[int(0, a.length - 1)], mix: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; } }; return G[sub](k); };
Object.assign(SKD.gen, G);
})();
