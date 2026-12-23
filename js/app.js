{
const K = window.SKD, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], view = $('#view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0'), ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => ymd(new Date()), addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
const diff = (a, b) => Math.round((parse(b) - parse(a)) / 864e5), dow = s => parse(s).getDay();
const fD = (s, o = { weekday: 'long', day: 'numeric', month: 'long' }) => parse(s).toLocaleDateString('id-ID', o), fS = s => fD(s, { day: 'numeric', month: 'short' });
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6), pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const LET = 'ABCDE', mmss = s => `${s >= 3600 ? Math.floor(s / 3600) + ':' : ''}${pad(Math.floor(s % 3600 / 60))}:${pad(Math.floor(s % 60))}`;

/* ---------- penyimpanan: setiap catatan punya cap waktu "u"; yang terbaru menang saat digabung ---------- */
const KEY = 'skd2027.v1', SES = 'skd2027.sesi';
const blank = () => ({ settings: { u: 0, exam: '', bookEnd: '2027-01-28', jalur: 'umum', daftar: '', bookName: 'Buku Paten SKD 2027' }, book: {}, blog: {}, items: {}, notes: {}, tests: {}, days: {} });
let S = null; try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
const norm = s => { const b = blank(); s = s && s.settings ? s : b; for (const k in b) if (s[k] == null) s[k] = b[k]; s.settings = Object.assign(b.settings, s.settings); return s; };
S = norm(S);
const stamp = o => { o.u = Date.now(); return o; }, live = o => Object.entries(o).filter(([, v]) => v && !v.del);
const localSave = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Gagal menyimpan di browser ini'); } };
const save = () => { localSave(); syncSoon(); };
const setS = (k, v) => { S.settings[k] = v; stamp(S.settings); };
function merge(a, b) { if (a == null) return b; if (b == null) return a; if (typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a)) return b; if ('u' in a || 'u' in b) return (a.u || 0) >= (b.u || 0) ? a : b; const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = k in a && k in b ? merge(a[k], b[k]) : k in a ? a[k] : b[k]; return o; }
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => t.hidden = true, 2800); }
function modal(h) { $('#modalBody').innerHTML = h; $('#modal').hidden = false; }
function closeModal() { $('#modal').hidden = true; clearInterval(focus.h); focus.end = 0; }
const focus = { h: null, end: 0 };
$('#modalX').onclick = closeModal; $('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- soal ---------- */
const SUB = K.sub, subs = t => Object.keys(SUB).filter(k => SUB[k][0] === t), BANK = {};
[...K.twk, ...K.tkp, ...K.ind].forEach(x => BANK[x[0]] = x);
const authored = s => Object.values(BANK).filter(x => x[1] === s);
function getQ(key) {
  if (key.startsWith('g:')) { const [, sub, seed] = key.split(':'); if (!K.gen[sub]) return null; const g = K.make(sub, +seed); return { key, sub, q: g.q, fig: g.fig, o: g.o, svg: g.svg, e: g.e, ref: ['K674', 'Lampiran I huruf F: ' + SUB[sub][1] + ' (hlm. 16-17)'], w: [5, 0, 0, 0, 0] }; }
  const x = BANK[key]; if (!x) return null; const tkp = SUB[x[1]][0] === 'tkp';
  return { key, sub: x[1], q: x[2], o: x[3], e: x[4], w: tkp ? [5, 4, 3, 2, 1] : [5, 0, 0, 0, 0], ref: x[5] || ['K674', `Lampiran I huruf F: ${SUB[x[1]][1]} (hlm. ${tkp ? '17-18' : '16'})`] };
}
const rank = k => { const i = S.items[k]; return !i ? Math.random() : i.last === 0 ? 1 + Math.random() : 2 + i.seen + Math.random(); };
function pick(sub, n) { if (K.gen[sub]) return Array.from({ length: n }, () => `g:${sub}:${1 + Math.random() * 1e9 | 0}`); return authored(sub).map(x => [rank(x[0]), x[0]]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]); }
const subOf = k => k.startsWith('g:') ? k.split(':')[1] : (BANK[k] || [])[1];
function stats() { const m = {}; for (const [k, i] of Object.entries(S.items)) { const s = subOf(k); if (!SUB[s]) continue; const o = m[s] || (m[s] = { seen: 0, right: 0 }); o.seen += i.seen; o.right += i.right; } return m; }
function weak(n = 3) { const st = stats(), all = Object.keys(SUB), t = all.filter(s => st[s] && st[s].seen >= 5).sort((a, b) => st[a].right / st[a].seen - st[b].right / st[b].seen), out = t.filter(s => st[s].right / st[s].seen < .85).slice(0, n); for (const s of [...all.filter(s => !t.includes(s)), ...t]) if (out.length < n && !out.includes(s)) out.push(s); return out; }
const misses = () => Object.entries(S.items).filter(([k, i]) => i.last === 0 && SUB[subOf(k)]).sort((a, b) => a[1].u - b[1].u).map(x => x[0]);
const lb = l => `<span class="lb ${l}">${esc(K.labels[l][0])}</span>`;

/* ---------- buku ---------- */
const secs = () => live(S.book).map(([id, b]) => ({ id, ...b })).sort((a, b) => a.from - b.from);
const pages = () => secs().flatMap(b => Array.from({ length: b.to - b.from + 1 }, (_, i) => b.from + i));
const logs = () => live(S.blog).map(([id, x]) => ({ id, ...x })).sort((a, b) => a.d.localeCompare(b.d) || a.u - b.u);
const lastPage = before => logs().filter(x => !before || x.d < before).reduce((m, x) => Math.max(m, x.to), 0);
const studyDays = (a, b) => { let n = 0; for (let d = a; d <= b; d = addDays(d, 1)) if (dow(d) !== 0) n++; return n; };
function bookPlan(d = today()) {
  const P = pages(); if (!P.length) return null;
  const from = d < '2026-12-24' ? '2026-12-24' : d, doneB = P.filter(p => p <= lastPage(d)).length, done = P.filter(p => p <= lastPage()).length, end = S.settings.bookEnd;
  const left = Math.max(1, studyDays(from, end)), rest = P.slice(doneB), late = from > end, q = late ? Math.min(rest.length, 20) : Math.ceil(rest.length / left);
  const todo = rest.slice(0, q), sec = secs().find(b => todo[0] >= b.from && todo[0] <= b.to);
  return { total: P.length, done, doneB, q, from: todo[0], to: todo[todo.length - 1], left, late, sec, ok: !rest.length || lastPage() >= todo[todo.length - 1], end };
}

/* ---------- tugas harian ---------- */
const dayLog = d => S.days[d] || (S.days[d] = { u: 0, done: {} });
const RM = d => K.roadmap.find(r => r[0] === d);
const SIMN = { app: 'Simulasi di aplikasi', bkn: 'Simulasi CAT resmi BKN', buku: 'Satu paket dari buku' };
function dayInfo(d) {
  const r = RM(d); if (r) return { d, title: r[1], subs: r[2] === 'weak' ? weak(3) : r[2], type: r[3], sim: r[4] };
  if (d < K.roadmap[0][0]) return { d, title: 'Persiapan sebelum mulai', subs: ['sil'], type: 'p' };
  return { d, title: dow(d) === 0 ? 'Simulasi menjaga ritme' : 'Jaga ritme sampai hari ujian', subs: weak(3), type: dow(d) === 0 ? 's' : 'c', sim: 'app' };
}
function tasks(d = today()) {
  const I = dayInfo(d), D = (S.days[d] || {}).done || {}, B = bookPlan(d), names = I.subs.map(s => SUB[s][1]).join(', '), fast = d >= '2027-01-11';
  if (I.type === 'p') return [];
  if (I.type === 's') {
    const how = { app: ['Taruh HP di ruangan lain. Siapkan kertas dan pensil.', 'Tekan Mulai. Kerjakan 110 soal dalam 100 menit tanpa jeda.', 'Urutan aman: TKP jangan disisakan. Beri tanda pada soal yang ragu.', 'Tekan Kumpulkan. Nilai tersimpan otomatis.'], bkn: ['Buka laman simulasi BKN dan masuk dengan akunmu.', 'Pilih simulasi SKD CPNS dan kerjakan sampai habis.', 'Kembali ke sini, tekan Catat nilai, lalu isi nilainya.'], buku: ['Ambil satu paket simulasi di buku yang belum pernah dikerjakan.', 'Pasang timer 100 menit. Tulis jawaban di kertas, bukan di buku.', 'Cocokkan kunci, hitung nilai, lalu tekan Catat nilai.'] }[I.sim];
    return [{ id: 'sim', t: SIMN[I.sim], min: 100, time: '08.30', steps: how, sim: I.sim }, { id: 'bedah', t: 'Bedah kesalahan', min: 45, time: '10.30', steps: ['Istirahat 15 menit dulu.', 'Buka 10 soal salah. Untuk setiap soal, tulis satu kalimat: “Aku salah karena …”.', 'Selesai. Hari ini tidak ada tugas buku.'], n: 10 }].map(x => ({ ...x, done: D[x.id] || 0 }));
  }
  const bt = !B ? { t: 'Isi data buku dulu', steps: ['Ambil bukunya dan buka daftar isi.', 'Tekan Isi data buku. Masukkan halaman awal dan akhir tiap bagian.', 'Aplikasi langsung menghitung jatah halaman harian.'], need: true }
    : B.done >= B.total ? { t: 'Buku sudah tamat', steps: ['Ulangi 20 nomor yang diberi tanda S di buku.'] }
    : { t: `Buku: halaman ${B.from}${B.to > B.from ? '–' + B.to : ''}`, sub: B.sec && B.sec.name, steps: ['Taruh HP di ruangan lain. Pasang timer 60 menit.', `Buka halaman ${B.from}. Baca sambil menandai paling banyak 3 hal penting per halaman.`, 'Kerjakan soalnya tanpa melihat kunci. Lewati soal yang lebih dari 90 detik.', 'Cocokkan kunci. Beri tanda S pada nomor yang salah.', `Berhenti di halaman ${B.to}, lalu tekan Catat halaman.`] };
  const L = [{ id: 'book', min: 60, time: '11.00', ...bt, done: B && B.ok ? 1 : D.book || 0 },
    { id: 'drill', t: `20 soal: ${names}`, min: 45, time: '15.10', steps: [`Baca pegangan materi hari ini (2 menit).`, fast ? 'Tekan Mulai. Waktumu 20 menit untuk 20 soal.' : 'Tekan Mulai. Kerjakan 20 soal tanpa terburu-buru.', 'Baca pembahasan setiap soal yang salah sampai paham.', 'Bila masih ada waktu, lanjutkan soal di halaman buku hari ini.'], subs: I.subs, fast, done: D.drill || 0 },
    { id: 'review', t: 'Ulangi soal yang salah', min: 20, time: '19.00', steps: ['Kerjakan ulang paling banyak 10 soal salah.', 'Tulis satu kalimat penyebabnya pada soal yang masih salah.', 'Tutup aplikasi. Belajar hari ini selesai.'], n: 10, done: D.review || 0 }];
  if (I.type === 'c' && d > S.settings.bookEnd && (!B || B.done >= B.total)) L.shift(); return L;
}
const frac = d => { const t = tasks(d); return t.length ? t.filter(x => x.done).length / t.length : 0; };
const finish = (id, v = 1, d = today()) => { const L = dayLog(d); L.done = L.done || {}; L.done[id] = Math.max(L.done[id] || 0, v); stamp(L); save(); };
const worked = d => { const D = (S.days[d] || {}).done || {}; return Object.values(D).some(Boolean) || logs().some(x => x.d === d); };
function streak() { let n = 0, d = today(); if (!worked(d)) d = addDays(d, -1); while (worked(d)) { n++; d = addDays(d, -1); } return n; }
const pass = t => { const s = t.twk + t.tiu + t.tkp; return S.settings.jalur === 'khusus1' ? s >= 311 && t.tiu >= 85 : S.settings.jalur === 'khusus2' ? s >= 286 && t.tiu >= 60 : t.twk >= 65 && t.tiu >= 80 && t.tkp >= 166; };
const tests = () => live(S.tests).map(([id, t]) => ({ id, ...t })).sort((a, b) => a.d.localeCompare(b.d) || a.u - b.u);

/* ---------- halaman ---------- */
const R = {}; let ses = null; try { ses = JSON.parse(localStorage.getItem(SES)); } catch (e) { }
const putSes = () => localStorage.setItem(SES, JSON.stringify(ses));
function render() { const h = (location.hash || '#hari-ini').slice(1), f = R[h] ? h : 'hari-ini'; clearInterval(render.h); $$('#nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + f)); view.innerHTML = R[f](); if (R[f].after) R[f].after(); }
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
const setup = () => [['Isi halaman buku', pages().length > 0, '<a class="btn sm" href="#buku">Isi data buku</a>'], ['Catat dua nilai tryout terakhir', tests().length > 1, '<button class="btn sm" data-a="test">Catat nilai</button>'], ['Pastikan pendaftaran SSCASN sudah tuntas sebelum 27 Desember', !!S.settings.daftar || today() > '2026-12-27', '<button class="btn sm" data-a="daftar">Sudah tuntas</button>']];

R['hari-ini'] = () => {
  const d = today(), I = dayInfo(d), T = tasks(d), now = T.find(t => !t.done), B = bookPlan(d), su = setup().filter(x => !x[1]), n = streak(), next = K.dates.find(x => x[1] >= d), exam = S.settings.exam;
  const yest = addDays(d, -1), missed = d > K.roadmap[0][0] && !worked(yest);
  const btn = t => t.id === 'book' ? (t.need ? '<a class="btn pri" href="#buku">Isi data buku</a>' : `<button class="btn pri" data-a="focus" data-t="book">Mulai timer</button><button class="btn" data-a="blog">Catat halaman</button>`) : t.id === 'sim' ? (t.sim === 'app' ? '<button class="btn pri" data-a="sim">Mulai simulasi</button>' : `${t.sim === 'bkn' ? '<a class="btn pri" href="https://cat.bkn.go.id/simulasi" target="_blank" rel="noopener">Buka laman BKN</a>' : '<button class="btn pri" data-a="focus" data-t="sim">Mulai timer</button>'}<button class="btn" data-a="test" data-day="1">Catat nilai</button>`) : `<button class="btn pri" data-a="run" data-t="${t.id}">Mulai</button>`;
  return `<section class="band"><div class="hero"><div><span class="dayno">${esc(fD(d))}</span><h1>${esc(I.title)}</h1>
  <p class="goal">${T.length ? now ? `Kerjakan satu blok saja dulu: <b>${esc(now.t)}</b>.` : 'Semua blok hari ini selesai. Tutup buku dan istirahat.' : 'Roadmap mulai 24 Desember. Malam ini cukup selesaikan persiapan di bawah.'}</p>
  ${missed ? '<p class="notice">Kemarin kosong, dan itu tidak perlu dibayar dobel. Jatah halaman sudah dibagi ulang ke hari yang tersisa. Mulai dari blok pertama hari ini.</p>' : ''}
  ${su.length ? `<div class="card mt1"><h2>Persiapan</h2><ul class="tasks">${su.map(x => `<li class="task"><span class="chip warn">belum</span><span class="tl">${esc(x[0])}</span>${x[2]}</li>`).join('')}</ul></div>` : ''}
  ${T.length ? `<div class="card mt1">${T.map((t, i) => `<div class="block ${t.done ? 'done' : t === now ? 'now' : ''}"><span class="no">${t.done ? '✓' : i + 1}</span><div><h3>${esc(t.t)}</h3><p class="small mute">${t.time} · ${t.min} menit${t.sub ? ' · ' + esc(t.sub) : ''}${t.done === .5 ? ' · versi mini' : ''}</p>${t === now ? `<ol>${t.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${t.id === 'drill' ? tips(t.subs) : ''}<div class="row">${btn(t)}${t.need ? '' : `<button class="btn ghost" data-a="mini" data-t="${t.id}">Versi mini 10 menit</button><button class="btn ghost" data-a="done" data-t="${t.id}">Tandai selesai</button>`}</div>` : t.done ? '' : `<button class="btn sm ghost" data-a="open" data-t="${t.id}">Kerjakan yang ini dulu</button>`}</div></div>`).join('')}</div>` : ''}</div>
  <div class="herR"><div class="card"><div class="facts" style="margin-top:0">
    <div class="fact"><b>${exam ? Math.max(0, diff(d, exam)) : Math.max(0, diff(d, '2027-02-02'))}</b><span>hari ke ${exam ? 'ujianmu, ' + fS(exam) : 'awal masa SKD, 2 Feb'}</span></div><div class="fact"><b>${n}</b><span>hari berturut-turut belajar</span></div>
    <div class="fact"><b>${B ? pct(B.done, B.total) + '%' : '–'}</b><span>${B ? `buku, ${B.done} dari ${B.total} halaman` : 'data buku belum diisi'}</span></div><div class="fact"><b>${misses().length}</b><span>soal salah menunggu diulang</span></div></div>
    ${B ? `<div class="pbar"><i style="width:${pct(B.done, B.total)}%"></i></div>` : ''}</div>
  ${next ? `<div class="card"><h2>Jadwal penting</h2><p><b>${next[0] === next[1] ? fS(next[0]) : fS(next[0]) + ' – ' + fS(next[1])}</b><br>${esc(next[2])}</p><p class="small mute">Sumber: ${next[3] === 'BKN' ? 'situs BKN' : 'pemberitaan media yang merujuk surat BKN'}. Cek lagi di SSCASN.</p></div>` : ''}
  <div class="card"><h2>Aturan supaya tidak buyar</h2><ol class="steps"><li>Satu blok, satu tempat duduk. HP di ruangan lain.</li><li>Sulit mulai? Tekan versi mini. Itu tetap dihitung.</li><li>Jangan membuka sumber baru sebelum buku selesai.</li><li>Bolong sehari tidak apa-apa. Usahakan tidak dua hari berturut-turut.</li></ol></div></div></div></section>`;
};
const tips = s => `<details class="mt1" style="margin-bottom:12px"><summary>Pegangan materi hari ini</summary>${s.map(x => `<p class="small"><b>${esc(SUB[x][1])}.</b> ${esc(SUB[x][3])}</p>`).join('')}</details>`;

R.buku = () => {
  const B = bookPlan(), b = secs(), L = logs().slice().reverse();
  return `<section class="band"><h1>${esc(S.settings.bookName)}</h1><p class="goal">${B ? B.done >= B.total ? 'Semua halaman sudah tercatat selesai.' : `Jatah hari belajar ini <b>${B.q} halaman</b> (${B.from}–${B.to}). ${B.late ? 'Target tanggal sudah lewat, jadi jatah dibatasi 20 halaman.' : `Tersisa ${B.left} hari belajar sampai ${fD(B.end)}. Hari Minggu tidak dihitung.`}` : 'Masukkan halaman awal dan akhir tiap bagian dari daftar isi. Cukup 3 sampai 6 bagian besar.'}</p>
  ${B && B.q > 25 && !B.late ? '<p class="notice">Lebih dari 25 halaman sehari terasa berat dalam 60 menit. Bagian pembahasan boleh dibaca hanya untuk nomor yang salah, jadi pertimbangkan tidak memasukkannya ke hitungan halaman.</p>' : ''}
  <div class="grid2 mt1"><div class="card"><h2>Bagian buku</h2>${b.length ? `<div class="scroll"><table><thead><tr><th>Bagian</th><th class="n">Halaman</th><th class="n">Selesai</th><th></th></tr></thead><tbody>${b.map(x => { const n = x.to - x.from + 1, dn = Math.max(0, Math.min(n, lastPage() - x.from + 1)); return `<tr><td>${esc(x.name)}</td><td class="n">${x.from}–${x.to}</td><td class="n">${pct(dn, n)}%</td><td><button class="btn sm ghost" data-a="delsec" data-id="${x.id}" aria-label="Hapus ${esc(x.name)}">Hapus</button></td></tr>`; }).join('')}</tbody></table></div>` : ''}
  <form id="fSec" class="form mt1"><label class="f full">Nama bagian<input type="text" name="name" required placeholder="Contoh: Materi TWK"></label><label class="f">Halaman awal<input type="number" name="from" min="1" required></label><label class="f">Halaman akhir<input type="number" name="to" min="1" required></label><button class="btn pri">Tambah bagian</button></form></div>
  <div><div class="card"><h2>Catat hasil</h2>${B ? `<form id="fLog" class="form">${logFields()}<button class="btn pri full">Simpan</button></form>` : '<p class="small">Isi bagian buku dulu.</p>'}</div>
  <div class="card"><h2>Target selesai</h2><form id="fEnd" class="form"><label class="f">Tanggal<input type="date" name="end" value="${S.settings.bookEnd}" required></label><button class="btn">Ubah</button></form><p class="small mute">Bawaan 28 Januari supaya ada tiga hari cadangan sebelum akhir bulan.</p></div></div></div>
  ${L.length ? `<div class="card mt2"><h2>Riwayat</h2><div class="scroll"><table><thead><tr><th>Tanggal</th><th class="n">Sampai hlm.</th><th class="n">Soal benar</th><th></th></tr></thead><tbody>${L.map(x => `<tr><td>${fS(x.d)}</td><td class="n">${x.to}</td><td class="n">${x.n ? `${x.ok}/${x.n} (${pct(x.ok, x.n)}%)` : '–'}</td><td><button class="btn sm ghost" data-a="dellog" data-id="${x.id}">Hapus</button></td></tr>`).join('')}</tbody></table></div></div>` : ''}</section>`;
};
const logFields = () => `<label class="f">Selesai sampai halaman<input type="number" name="to" min="1" value="${(bookPlan() || {}).to || ''}" required></label><label class="f">Jumlah soal dikerjakan<input type="number" name="n" min="0" value="0"></label><label class="f">Jumlah benar<input type="number" name="ok" min="0" value="0"></label>`;
function saveLog(f) { const to = +f.get('to'), n = +f.get('n') || 0, ok = +f.get('ok') || 0, P = pages(); if (to < P[0] || to > P[P.length - 1]) { toast(`Halaman harus antara ${P[0]} dan ${P[P.length - 1]}`); return false; } if (ok > n) { toast('Jumlah benar melebihi jumlah soal'); return false; } S.blog[uid()] = stamp({ d: today(), to, n, ok }); const B = bookPlan(); if (B.ok) finish('book'); else save(); toast(B.ok ? 'Tercatat. Jatah buku hari ini selesai.' : `Tercatat. Kurang sampai halaman ${B.to} hari ini.`); return true; }
R.buku.after = () => {
  $('#fSec').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target), a = +f.get('from'), b = +f.get('to'); if (b < a) return toast('Halaman akhir lebih kecil dari halaman awal'); if (b > 3000) return toast('Periksa lagi nomor halamannya'); if (secs().some(x => a <= x.to && b >= x.from)) return toast('Halaman ini bertabrakan dengan bagian lain'); S.book[uid()] = stamp({ name: f.get('name').trim(), from: a, to: b }); save(); render(); };
  if ($('#fLog')) $('#fLog').onsubmit = e => { e.preventDefault(); if (saveLog(new FormData(e.target))) render(); };
  $('#fEnd').onsubmit = e => { e.preventDefault(); setS('bookEnd', new FormData(e.target).get('end')); save(); render(); };
};

R.latihan = () => { const st = stats(), m = misses().length; return `<section class="band"><h1>Latihan</h1><p class="goal">Semua soal di aplikasi ini berlabel ${lb('prediksi')}. TIU hitungan, logika, dan gambar dibuat baru setiap kali. Bank tetap berisi ${K.twk.length} soal TWK, ${K.tkp.length} TKP, dan ${K.ind.length} induktif.</p>
  ${ses ? `<div class="notice">Ada sesi yang belum selesai: ${esc(ses.title)}. <a href="#kuis"><b>Lanjutkan</b></a></div>` : ''}
  <div class="grid3 mt1"><div class="card"><h2>Simulasi penuh</h2><p>110 soal, 100 menit: 30 TWK, 35 TIU, 45 TKP.</p><button class="btn pri" data-a="sim">Mulai simulasi</button></div><div class="card"><h2>Soal salah</h2><p>${m ? `${m} soal menunggu. Soal hilang dari daftar setelah dijawab benar.` : 'Belum ada soal salah.'}</p><button class="btn" data-a="review" ${m ? '' : 'disabled'}>Ulangi 10 soal</button></div><div class="card"><h2>Titik lemah</h2><p>${weak().map(s => esc(SUB[s][1])).join(', ')}</p><button class="btn" data-a="weak">20 soal</button></div></div>
  ${Object.entries(K.tests).map(([t, x]) => `<h2 class="mt2">${x.name}</h2><div class="lgrid mt1">${subs(t).map(s => `<div class="lcard"><h3>${esc(SUB[s][1])}</h3>${SUB[s][4] ? `<span class="chip warn" style="white-space:normal;justify-self:start">${esc(SUB[s][4])}</span>` : ''}<span class="small mute">${st[s] ? `${pct(st[s].right, st[s].seen)}% dari ${st[s].seen} jawaban` : 'Belum dikerjakan'}</span><button class="btn sm" data-a="sub" data-s="${s}">10 soal</button></div>`).join('')}</div>`).join('')}</section>`; };

/* ---------- mesin kuis ---------- */
function start(keys, o) { if (!keys.length) return toast('Belum ada soal untuk dikerjakan'); if (ses && !confirm('Sesi sebelumnya belum selesai dan akan diganti. Lanjut?')) return; closeModal(); ses = { id: uid(), start: Date.now(), i: 0, ...o, qs: keys.map(k => ({ k, ord: shuffle([0, 1, 2, 3, 4]), a: null, m: 0 })) }; putSes(); if (location.hash === '#kuis') render(); else location.hash = '#kuis'; }
const fair = (list, n) => { const c = {}; for (let i = 0; i < n; i++) { const s = list[i % list.length]; c[s] = (c[s] || 0) + 1; } return shuffle(Object.entries(c).flatMap(([s, x]) => pick(s, x))); };
const startSim = () => start(Object.keys(K.tests).flatMap(t => shuffle(subs(t).flatMap(s => pick(s, SUB[s][5])))), { kind: 'sim', title: 'Simulasi SKD', limit: 6000, task: 'sim' });
const startReview = (n, task) => { const m = misses(); if (!m.length) { if (task) { finish(task); render(); } return toast('Tidak ada soal salah. Blok ini selesai.'); } start(m.slice(0, n), { kind: 'drill', title: 'Ulangi soal salah', task, v: n < 10 ? .5 : 1 }); };
const left = () => ses.limit ? Math.max(0, ses.limit - (Date.now() - ses.start) / 1000) : (Date.now() - ses.start) / 1000;
const note = q => `<label class="f mt1">Aku salah karena …<input type="text" data-note="${esc(q.key)}" value="${esc((S.notes[q.key] || {}).t || '')}" placeholder="Contoh: tidak membaca kata “kecuali”"></label>`;
const explain = (q, x) => `<p><b>${q.w[1] ? 'Bobot tertinggi' : 'Jawaban'}: ${LET[x.ord.indexOf(0)]}.</b> ${esc(q.e)}</p>${q.w[1] ? '<p class="small mute">Bobot tiap pilihan adalah penilaian penyusun. BKN tidak menerbitkan kunci resmi.</p>' : ''}<p class="ref">${lb('prediksi')} Rujukan: <a href="${K.refs[q.ref[0]][1]}" target="_blank" rel="noopener">${esc(K.refs[q.ref[0]][0])}</a>, ${esc(q.ref[1])}</p>`;
const optsHtml = (q, x, show) => `<div class="opts ${q.svg ? 'svg' : ''}">${x.ord.map((o, i) => `<button class="opt ${x.a === o ? 'sel' : ''} ${show ? o === 0 ? 'right' : x.a === o && q.w[o] < 4 ? 'wrong' : '' : ''}" data-ans="${o}" ${show ? 'disabled' : ''}><span class="b">${LET[i]}</span><span>${q.svg ? q.o[o] : esc(q.o[o])}${show && q.w[1] ? ` <b class="small">(${q.w[o]})</b>` : ''}</span></button>`).join('')}</div>`;
R.kuis = () => {
  if (!ses) return '<section class="band"><h1>Tidak ada sesi berjalan</h1><a class="btn pri mt1" href="#latihan">Buka latihan</a></section>';
  const x = ses.qs[ses.i], q = getQ(x.k), sim = ses.kind === 'sim', show = !sim && x.a !== null, end = ses.i === ses.qs.length - 1, T = SUB[q.sub];
  return `<div class="qtop"><span class="t">${esc(ses.title)} · ${ses.i + 1}/${ses.qs.length}</span><span class="timer" id="tm" aria-label="${ses.limit ? 'Sisa waktu' : 'Waktu berjalan'}">${mmss(left())}</span><button class="btn sm" data-a="submit">${sim ? 'Kumpulkan' : 'Akhiri'}</button></div>
  <div class="qwrap"><div class="qcard"><span class="chip">${K.tests[T[0]].short}${sim ? '' : ' · ' + esc(T[1])}</span><p class="qtext q">${esc(q.q)}</p>${q.fig || ''}${optsHtml(q, x, show)}
  ${show ? `<div class="fb ${q.w[x.a] >= 4 ? 'ok' : 'bad'}">${explain(q, x)}${q.w[x.a] < 4 ? note(q) : ''}</div>` : ''}
  <div class="qnav"><button class="btn" data-a="prev" ${ses.i ? '' : 'disabled'}>Sebelumnya</button>${sim ? `<button class="btn ${x.m ? 'pri' : ''}" data-a="mark">${x.m ? 'Tanda ragu aktif' : 'Tandai ragu'}</button>` : ''}<button class="btn pri" data-a="${end ? 'submit' : 'next'}">${end ? sim ? 'Kumpulkan' : 'Lihat hasil' : 'Berikutnya'}</button></div>
  ${sim ? `<div class="pal">${ses.qs.map((y, i) => `<button class="${y.a !== null ? 'a' : ''} ${y.m ? 'm' : ''} ${i === ses.i ? 'cur' : ''}" data-go="${i}" aria-label="Soal ${i + 1}">${i + 1}</button>`).join('')}</div>` : ''}</div></div>`;
};
R.kuis.after = () => { if (!ses) return; const tick = () => { const t = $('#tm'); if (!t || !ses) return clearInterval(render.h); const l = left(); t.textContent = mmss(l); if (ses.limit) { t.classList.toggle('low', l < 300); if (l <= 0) { clearInterval(render.h); toast('Waktu habis. Jawaban dikumpulkan.'); submit(true); } } }; render.h = setInterval(tick, 500); tick(); };
let res = null;
function submit(auto) {
  const empty = ses.qs.filter(x => x.a === null).length, sim = ses.kind === 'sim';
  if (!auto && empty && !confirm(`${empty} soal belum dijawab. ${sim ? 'Nilainya 0. Kumpulkan sekarang?' : 'Akhiri latihan?'}`)) return;
  const sc = { twk: 0, tiu: 0, tkp: 0 }, ans = ses.qs.filter(x => sim || x.a !== null); let good = 0;
  for (const x of ans) { const q = getQ(x.k), w = x.a === null ? 0 : q.w[x.a], i = S.items[x.k] || { seen: 0, right: 0 }; sc[SUB[q.sub][0]] += w; i.seen++; i.right += w / 5; i.last = w >= 4 ? 1 : 0; good += i.last; S.items[x.k] = stamp(i); }
  if (sim) { const t = { d: today(), src: 'Aplikasi', label: 'prediksi', ...sc }; S.tests[uid()] = stamp(t); }
  if (ses.task && ans.length && (sim || ans.length >= Math.min(ses.qs.length, 5))) finish(ses.task, sim || !empty ? ses.v || 1 : .5, ses.day || today());
  res = { ...ses, sc, good, n: ans.length, sec: Math.round((Date.now() - ses.start) / 1000) }; ses = null; localStorage.removeItem(SES); save(); location.hash = '#hasil';
}
R.hasil = () => {
  if (!res) return '<section class="band"><h1>Belum ada hasil</h1><a class="btn pri mt1" href="#latihan">Buka latihan</a></section>';
  const sim = res.kind === 'sim', bad = res.qs.filter(x => (sim || x.a !== null) && (x.a === null || getQ(x.k).w[x.a] < 4)), ok = sim && pass(res.sc);
  return `<section class="band"><h1>${sim ? ok ? 'Melewati nilai ambang batas' : 'Belum melewati ambang batas' : `${res.good} dari ${res.n} tepat`}</h1>${sim ? `<div class="score mt1"><div class="big"><b>${res.sc.twk + res.sc.tiu + res.sc.tkp}</b><span>total dari 550</span></div>${Object.entries(K.tests).map(([k, t]) => `<div><b>${res.sc[k]}</b><span>${t.short}, ambang umum ${t.min}</span></div>`).join('')}</div><p class="small mute">Perkiraan dari soal prediksi. Melewati ambang belum berarti lulus, karena peserta juga diperingkat.</p>` : `<p class="goal">Waktu ${mmss(res.sec)}.</p>`}
  <div class="row mt1"><a class="btn pri" href="#hari-ini">Kembali ke Hari ini</a><a class="btn" href="#progres">Lihat progres</a></div>
  ${bad.length ? `<div class="card mt2"><h2>${bad.length} soal untuk dibedah</h2>${bad.map(x => { const q = getQ(x.k); return `<details class="rev"><summary>${esc(SUB[q.sub][1])}: ${esc(q.q.slice(0, 90))}${q.q.length > 90 ? '…' : ''}</summary><p class="q">${esc(q.q)}</p>${q.fig || ''}${optsHtml(q, x, true)}<div class="fb bad">${explain(q, x)}${note(q)}</div></details>`; }).join('')}</div>` : ''}</section>`;
};

R.roadmap = () => `<section class="band"><h1>Roadmap sampai 31 Januari</h1><p class="goal">Senin sampai Sabtu ada tiga blok: buku 60 menit, soal 45 menit, ulang soal salah 20 menit. Hari Minggu untuk simulasi dan bedah.</p>${K.phases.map(([a, b, n, t]) => `<div class="week"><h2>${esc(n)}</h2><p class="mute">${fS(a)} – ${fS(b)}. ${esc(t)}</p><div class="days">${K.roadmap.filter(r => r[0] >= a && r[0] <= b).map(r => { const f = r[0] <= today() ? frac(r[0]) : 0; return `<button class="day ${r[0] === today() ? 'today' : ''} ${f === 1 ? 'done' : ''}" style="text-align:left;cursor:pointer" data-a="day" data-d="${r[0]}"><span class="n">${fD(r[0], { weekday: 'short', day: 'numeric', month: 'short' })}</span><h3>${esc(r[1])}</h3>${r[3] === 's' ? '<span class="chip warn">simulasi</span>' : r[3] === 'c' ? '<span class="chip ok">cadangan</span>' : ''}<div class="pg"><i style="width:${f * 100}%"></i></div></button>`; }).join('')}</div></div>`).join('')}
  <div class="card mt2"><h2>Jadwal seleksi</h2><div class="scroll"><table><tbody>${K.dates.map(x => `<tr><td style="white-space:nowrap">${x[0] === x[1] ? fS(x[0]) : fS(x[0]) + ' – ' + fS(x[1])}</td><td>${esc(x[2])}</td><td>${x[3] === 'BKN' ? '<span class="chip ok">situs BKN</span>' : '<span class="chip warn">media</span>'}</td></tr>`).join('')}</tbody></table></div><p class="small mute">Sumber: ${K.dateSrc.map(x => `<a href="${x[1]}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(' · ')}. Jadwal pribadimu ada di akun SSCASN.</p></div></section>`;

R.kisi = () => `<section class="band"><h1>Kisi-kisi resmi 2026</h1><p class="goal">Berdasarkan <a href="${K.decree}" target="_blank" rel="noopener">KepmenPANRB Nomor 674 Tahun 2026</a>, ditetapkan 20 November 2026. SKD terdiri dari 110 soal dalam 100 menit.</p>
  <div class="card"><h2>Yang berubah dari 2024</h2><ul class="mtl"><li><b>Masuk:</b> penalaran induktif dan penalaran matriks.</li><li><b>Keluar dari daftar:</b> analogi kata dan ketidaksamaan gambar. Bila masih ada di buku atau berkas lama, kerjakan paling akhir.</li><li><b>Berganti nama:</b> pilar negara menjadi empat konsensus kebangsaan, bahasa negara menjadi Bahasa Indonesia, dan TIK menjadi adaptasi terhadap perkembangan TIK.</li></ul><p class="small mute">Daftar 2026 dibaca langsung dari keputusan. Perbandingan dengan 2024 memakai ringkasan pihak ketiga.</p></div>
  <div class="card"><h2>Nilai ambang batas</h2><div class="scroll"><table><thead><tr><th>Tes</th><th class="n">Soal</th><th class="n">Nilai maksimal</th><th class="n">Ambang umum</th><th class="n">Setara</th></tr></thead><tbody>${Object.entries(K.tests).map(([k, t]) => `<tr><td>${t.name}</td><td class="n">${t.n}</td><td class="n">${t.max}</td><td class="n"><b>${t.min}</b></td><td class="n">${k === 'tkp' ? 'rata-rata 3,7' : t.min / 5 + ' benar'}</td></tr>`).join('')}</tbody></table></div><p class="small">TWK dan TIU: benar 5, salah atau kosong 0. TKP: 1 sampai 5, kosong 0. Jangan mengosongkan jawaban.</p><p class="small">Cumlaude dan diaspora: total minimal 311 dan TIU minimal 85. Penyandang disabilitas dan putra/putri Papua: total minimal 286 dan TIU minimal 60.</p></div>
  ${Object.entries(K.tests).map(([t, x]) => `<h2 class="mt2">${x.name}</h2><div class="grid3 mt1">${subs(t).map(s => `<div class="card" style="margin:0"><h3>${esc(SUB[s][1])}</h3>${SUB[s][4] ? `<p><span class="chip warn" style="white-space:normal">${esc(SUB[s][4])}</span></p>` : ''}<p>${esc(SUB[s][2])}</p><p class="small"><b>Cara mengerjakan.</b> ${esc(SUB[s][3])}</p><button class="btn sm" data-a="sub" data-s="${s}">Latihan 10 soal</button></div>`).join('')}</div>`).join('')}
  <p class="small mute mt2">Keputusan tidak menyebut jumlah soal per submateri. Pembagian dalam simulasi aplikasi adalah perkiraan.</p></section>`;

R.sumber = () => `<section class="band"><h1>Sumber soal dan labelnya</h1><p class="goal">Belum ada satu pun berkas yang bisa dibuktikan sebagai soal ujian asli. Karena itu tulisan “soal asli” dari penjual diberi label klaim.</p><div class="card">${Object.entries(K.labels).map(([k, x]) => `<div class="src"><div>${lb(k)}</div><span>${esc(x[1])}</span></div>`).join('')}</div>
  <div class="card"><h2>Urutan pemakaian</h2><p>Buku dulu, lalu soal di aplikasi, lalu simulasi BKN. Berkas Drive hanya tambahan setelah buku selesai.</p>${K.sources.map(x => `<div class="src"><div class="row">${lb(x[1])}${x[3] ? `<a href="${x[3]}" target="_blank" rel="noopener"><b>${esc(x[0])}</b></a>` : `<b>${esc(x[0])}</b>${x[0].startsWith('Folder') ? '' : ` <a class="small" href="https://drive.google.com/drive/search?q=${encodeURIComponent(x[0].replace(/^\d+\. /, '').split(' +')[0])}" target="_blank" rel="noopener">Cari di Drive-ku</a>`}`}<span class="chip">${['', 'Pakai dulu', 'Tambahan', 'Paling akhir'][x[4]]}</span></div><span>${esc(x[2])}</span><span class="small mute">${esc(x[5])}</span></div>`).join('')}</div></section>`;

R.progres = () => { const st = stats(), T = tests(), B = bookPlan(), bl = logs(), bn = bl.reduce((s, x) => s + x.n, 0), bo = bl.reduce((s, x) => s + x.ok, 0), days = K.roadmap.filter(r => r[0] <= today()); return `<section class="band"><h1>Progres</h1>
  <div class="score mt1"><div><b>${B ? pct(B.done, B.total) + '%' : '–'}</b><span>buku selesai</span></div><div><b>${bn ? pct(bo, bn) + '%' : '–'}</b><span>benar di buku, ${bn} soal</span></div><div><b>${Object.values(st).reduce((s, x) => s + x.seen, 0)}</b><span>jawaban di aplikasi</span></div><div><b>${days.filter(r => worked(r[0])).length}/${days.length}</b><span>hari roadmap terisi</span></div></div>
  <div class="card mt2"><div class="row between"><h2>Nilai tryout dan simulasi</h2><button class="btn sm pri" data-a="test">Catat nilai</button></div>${T.length ? `<div class="scroll"><table><thead><tr><th>Tanggal</th><th>Sumber</th><th class="n">TWK</th><th class="n">TIU</th><th class="n">TKP</th><th class="n">Total</th><th>Ambang</th><th></th></tr></thead><tbody>${T.slice().reverse().map(t => `<tr><td style="white-space:nowrap">${fS(t.d)}</td><td>${esc(t.src)}</td><td class="n ${t.twk < 65 ? 'badt' : ''}">${t.twk}</td><td class="n">${t.tiu}</td><td class="n">${t.tkp}</td><td class="n"><b>${t.twk + t.tiu + t.tkp}</b></td><td><span class="chip ${pass(t) ? 'ok' : 'warn'}">${pass(t) ? 'lewat' : 'belum'}</span></td><td><button class="btn sm ghost" data-a="deltest" data-id="${t.id}">Hapus</button></td></tr>`).join('')}</tbody></table></div>` : '<p>Masukkan dua nilai tryout yang sudah kamu ikuti sebagai titik awal.</p>'}</div>
  ${Object.entries(K.tests).map(([t, x]) => `<div class="card"><h2>${x.name}</h2><div class="bars">${subs(t).map(s => { const o = st[s], p = o ? pct(o.right, o.seen) : 0; return `<div class="bar"><span>${esc(SUB[s][1])}</span><span class="tr"><i class="${p >= 80 ? 'hi' : p < 60 ? 'lo' : ''}" style="width:${p}%"></i></span><span class="v">${o ? p + '%' : 'belum'}</span></div>`; }).join('')}</div></div>`).join('')}
  ${live(S.notes).length ? `<div class="card"><h2>Jurnal kesalahan</h2>${live(S.notes).sort((a, b) => b[1].u - a[1].u).slice(0, 40).map(([k, n]) => `<p><b>${esc((SUB[subOf(k)] || [, ''])[1])}.</b> ${esc(n.t)}</p>`).join('')}</div>` : ''}</section>`; };

R.pengaturan = () => `<section class="band"><h1>Pengaturan</h1><div class="grid2 mt1"><div class="card"><h2>Ujian</h2><form id="fSet" class="form"><label class="f">Tanggal ujianmu<input type="date" name="exam" value="${esc(S.settings.exam)}"></label><label class="f">Jalur formasi<select name="jalur">${[['umum', 'Umum'], ['khusus1', 'Cumlaude atau diaspora'], ['khusus2', 'Disabilitas atau Papua']].map(([v, t]) => `<option value="${v}" ${S.settings.jalur === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label><label class="f full">Nama buku<input type="text" name="bookName" value="${esc(S.settings.bookName)}" required></label><button class="btn pri">Simpan</button></form><p class="small mute">Isi tanggal ujian setelah pengumuman 27 Januari – 1 Februari.</p></div>
  <div><div class="card"><h2>Sinkron laptop dan HP</h2>${sync.user ? `<p>Masuk sebagai <b>${esc(sync.user.email)}</b>.</p>` : '<p>Masuk dengan akun Google yang sama seperti di Bloom Board.</p>'}<p class="small mute" id="syncSt">${esc(sync.status)}</p><div class="row">${sync.user ? '<button class="btn" data-a="push">Sinkronkan sekarang</button><button class="btn ghost" data-a="out">Keluar</button>' : '<button class="btn pri" data-a="in">Masuk dengan Google</button>'}</div></div>
  <div class="card"><h2>Cadangan data</h2><div class="row"><button class="btn" data-a="exp">Unduh cadangan</button><label class="btn">Pulihkan<input type="file" id="imp" accept=".json" hidden></label></div></div></div></div></section>`;
R.pengaturan.after = () => {
  $('#fSet').onsubmit = e => { e.preventDefault(); for (const [k, v] of new FormData(e.target)) setS(k, v.trim()); save(); toast('Tersimpan'); };
  $('#imp').onchange = async e => { try { const o = JSON.parse(await e.target.files[0].text()); if (!o.settings || !o.items) throw 0; S = norm(merge(S, o)); save(); render(); toast('Cadangan digabungkan'); } catch (x) { toast('Berkas ini bukan cadangan SKD 2027'); } };
};

/* ---------- jendela kecil ---------- */
function testModal(day) { modal(`<h2>Catat nilai</h2><form id="fT" class="form mt1"><label class="f">Tanggal<input type="date" name="d" value="${today()}" max="${today()}" required></label><label class="f">Sumber<input type="text" name="src" required value="${day ? SIMN[dayInfo(today()).sim] || '' : ''}" placeholder="Contoh: Tryout 1"></label>${Object.entries(K.tests).map(([k, t]) => `<label class="f">${t.short} (0–${t.max})<input type="number" name="${k}" min="0" max="${t.max}" required></label>`).join('')}<button class="btn pri full">Simpan nilai</button></form>`); $('#fT').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); S.tests[uid()] = stamp({ d: f.get('d'), src: f.get('src').trim(), twk: +f.get('twk'), tiu: +f.get('tiu'), tkp: +f.get('tkp') }); if (day) finish('sim'); save(); closeModal(); render(); toast('Nilai tercatat'); }; }
function logModal() { modal(`<h2>Catat halaman</h2><form id="fL" class="form mt1">${logFields()}<button class="btn pri full">Simpan</button></form>`); $('#fL').onsubmit = e => { e.preventDefault(); if (saveLog(new FormData(e.target))) { closeModal(); render(); } }; }
function focusModal(t, min, mini) {
  modal(`<h2>${esc(t.t)}</h2><div class="clock" id="ck" role="timer">${mmss(min * 60)}</div><ol class="steps">${(mini ? ['Taruh HP di ruangan lain.', 'Kerjakan 10 menit saja mulai dari halaman terakhir.', 'Bila masih kuat setelah bel, lanjutkan. Bila tidak, berhenti tanpa rasa bersalah.'] : t.steps).map(s => `<li>${esc(s)}</li>`).join('')}</ol><div class="row"><button class="btn pri" id="fok">${t.id === 'book' ? 'Selesai, catat halaman' : 'Selesai, catat nilai'}</button></div>`);
  focus.end = Date.now() + min * 6e4; const run = () => { const l = (focus.end - Date.now()) / 1000, c = $('#ck'); if (!c) return clearInterval(focus.h); c.textContent = l > 0 ? mmss(l) : 'Waktunya'; if (l <= 0) { clearInterval(focus.h); try { const a = new AudioContext(), o = a.createOscillator(), g = a.createGain(); g.gain.value = .15; o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + .8); } catch (e) { } } }; clearInterval(focus.h); focus.h = setInterval(run, 500); run();
  $('#fok').onclick = () => { if (mini) finish(t.id, .5); closeModal(); t.id === 'book' ? logModal() : testModal(1); render(); };
}
const task = id => tasks().find(t => t.id === id);
const runDrill = (t, n) => start(fair(t.subs, n), { kind: 'drill', title: t.t.replace(/^20 soal: /, ''), task: 'drill', day: today(), limit: t.fast ? n * 60 : 0, v: n < 20 ? .5 : 1 });
const A = {
  focus: el => { const t = task(el.dataset.t); focusModal(t, t.min); }, blog: logModal, test: el => testModal(!!el.dataset.day), daftar: () => { setS('daftar', today()); save(); render(); },
  sim: startSim, run: el => { const t = task(el.dataset.t); if (t.id === 'drill') runDrill(t, 20); else startReview(10, t.id); },
  open: el => { const t = task(el.dataset.t); if (t.id === 'book') t.need ? location.hash = '#buku' : focusModal(t, t.min); else if (t.id === 'sim') t.sim === 'app' ? startSim() : focusModal(t, t.min); else A.run(el); },
  mini: el => { const t = task(el.dataset.t); if (t.id === 'book') focusModal(t, 10, true); else if (t.id === 'drill') runDrill(t, 5); else if (t.id === 'sim') start(fair(Object.keys(SUB), 21), { kind: 'drill', title: 'Simulasi mini: 21 submateri', task: 'sim', v: .5 }); else startReview(3, t.id); },
  done: el => { finish(el.dataset.t); render(); }, review: () => startReview(10), weak: () => start(fair(weak(), 20), { kind: 'drill', title: 'Titik lemah' }), sub: el => start(pick(el.dataset.s, 10), { kind: 'drill', title: SUB[el.dataset.s][1] }),
  delsec: el => { if (confirm('Hapus bagian ini dari hitungan buku?')) { S.book[el.dataset.id] = stamp({ del: 1 }); save(); render(); } }, dellog: el => { if (confirm('Hapus catatan ini?')) { S.blog[el.dataset.id] = stamp({ del: 1 }); save(); render(); } }, deltest: el => { if (confirm('Hapus nilai ini?')) { S.tests[el.dataset.id] = stamp({ del: 1 }); save(); render(); } },
  prev: () => { ses.i--; putSes(); render(); }, next: () => { ses.i++; putSes(); render(); scrollTo(0, 0); }, mark: () => { const x = ses.qs[ses.i]; x.m = x.m ? 0 : 1; putSes(); render(); }, submit: () => submit(),
  day: el => { const d = el.dataset.d, I = dayInfo(d), T = tasks(d); modal(`<span class="dayno">${fD(d)}</span><h2>${esc(I.title)}</h2>${T.map((t, i) => `<div class="block"><span class="no">${i + 1}</span><div><h3>${esc(t.id === 'book' && d > today() ? 'Buku: lanjutkan jatah halaman hari itu' : t.t)}</h3><p class="small mute">${t.time} · ${t.min} menit</p></div></div>`).join('')}${I.subs.length ? tips(I.subs) : ''}`); },
  exp: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = `skd2027-${today()}.json`; a.click(); }, in: signIn, out: () => firebase.auth().signOut(), push: () => sync.on ? pushNow() : startSync()
};
document.addEventListener('click', e => {
  const a = e.target.closest('[data-a]'); if (a && A[a.dataset.a]) return A[a.dataset.a](a);
  const o = e.target.closest('[data-ans]'); if (o && ses && location.hash === '#kuis') { const x = ses.qs[ses.i]; if (ses.kind !== 'sim' && x.a !== null) return; x.a = +o.dataset.ans; putSes(); return render(); }
  const g = e.target.closest('[data-go]'); if (g && ses) { ses.i = +g.dataset.go; putSes(); render(); }
});
document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.note; if (k) { const t = e.target.value.trim(); S.notes[k] = stamp(t ? { t } : { del: 1 }); save(); toast('Catatan tersimpan'); } });

/* ---------- sinkron (field "skd" pada dokumen pengguna) ---------- */
const FB = window.FIREBASE_CONFIG, DEV = localStorage.getItem('skd.dev') || (() => { const d = uid(); localStorage.setItem('skd.dev', d); return d; })();
const sync = { user: null, on: false, ref: null, unsub: null, ready: false, status: 'Belum masuk. Data tersimpan di perangkat ini.' };
function setSync(t, st) { sync.status = t; const b = $('.saved'); b.innerHTML = `<i class="${st || ''}"></i>${st === 'on' ? 'Tersinkron' : st === 'warn' ? 'Sinkron tertunda' : 'Tersimpan di perangkat ini'}`; b.title = t; const s = $('#syncSt'); if (s) s.textContent = t; }
const script = src => new Promise((y, n) => { const s = document.createElement('script'); s.src = src; s.onload = y; s.onerror = n; document.head.appendChild(s); });
async function initSync() { if (!FB) return; try { for (const m of ['app', 'auth', 'firestore']) await script(`https://www.gstatic.com/firebasejs/10.12.2/firebase-${m}-compat.js`); firebase.initializeApp(FB); sync.ready = true; firebase.auth().onAuthStateChanged(u => { sync.user = u; if (u) startSync(); else { if (sync.unsub) sync.unsub(); sync.on = false; setSync('Belum masuk. Data tersimpan di perangkat ini.'); } if (location.hash === '#pengaturan') render(); }); } catch (e) { setSync('Sinkron tidak bisa dimuat. Data tetap tersimpan di perangkat ini.'); } }
async function startSync() {
  sync.ref = firebase.firestore().collection('users').doc(sync.user.uid); setSync('Menyinkronkan…');
  try { const s = await sync.ref.get(); if (s.exists && s.data().skd) { S = norm(merge(S, JSON.parse(s.data().skd))); localSave(); } sync.on = true; await pushNow(); const idle = () => $('#modal').hidden && !['#kuis', '#hasil'].includes(location.hash) && !(document.activeElement && document.activeElement.matches('input,select')); if (idle()) render(); if (sync.unsub) sync.unsub(); sync.unsub = sync.ref.onSnapshot(n => { if (!n.exists || n.metadata.hasPendingWrites) return; const d = n.data(); if (!d.skd || d.skdDev === DEV) return; S = norm(merge(S, JSON.parse(d.skd))); localSave(); if (idle()) render(); }, e => setSync('Sinkron terputus: ' + e.code, 'warn')); } catch (e) { setSync('Gagal sinkron: ' + (e.code || e.message), 'warn'); }
}
function pushNow() { if (!sync.on) return Promise.resolve(); return sync.ref.set({ skd: JSON.stringify(S), skdAt: Date.now(), skdDev: DEV }, { merge: true }).then(() => setSync('Tersinkron.', 'on')).catch(e => setSync('Belum terkirim (' + (e.code || 'offline') + ').', 'warn')); }
function syncSoon() { if (typeof sync === 'undefined' || !sync.on) return; clearTimeout(syncSoon.h); syncSoon.h = setTimeout(pushNow, 2000); }
function signIn() { if (!sync.ready) return toast('Sinkron belum siap. Periksa koneksi internet.'); firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e => { if (e.code !== 'auth/popup-closed-by-user') setSync(e.code === 'auth/unauthorized-domain' ? 'Alamat aplikasi ini belum diizinkan di Firebase. Lihat README.' : 'Gagal masuk: ' + e.code, 'warn'); }); }

let shown = today(); setInterval(() => { if (today() !== shown) { shown = today(); if (location.hash !== '#kuis') render(); } }, 60000);
render(); initSync();
}
