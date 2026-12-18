// Bản LINT: test chung nội dung, chạy bằng node (không cần trình duyệt): node tests/content-lint.mjs [--update] [--n 1500]
// Đặc tả: research_notes/Rà lỗi lặp toàn app/notes.md mục 9; kế hoạch docs/superpowers/plans/2026-12-18-lint-loi-lap.md.
// Cơ chế "chuẩn" (ratchet): tests/data/lint-baseline.json ghi các lỗi đang có (đã chia cho các đợt V0 theo lớp).
//   Test chỉ hỏng khi có lỗi MỚI (hàm / lớp chưa có trong chuẩn) hoặc lỗi cũ TỆ HƠN. Sửa xong thì chạy --update để chuẩn teo lại.
//   Riêng các kiểm "cứng" (bảng dữ liệu thiếu dấu phẩy, âm báo sai, đáp án không nằm trong phương án, câu ném lỗi) không có chuẩn: luôn phải sạch.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { loadApp, ROOT } from './lib/load-app.mjs';

const BASE = path.join(ROOT, 'tests/data/lint-baseline.json');
const HOT = new Set(['g5Mental', 'g5Round', 'g6Dec', 'g7Real', 'g4FracOp', 'g5Cmp']);
const plain = h => String(h == null ? '' : h).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/[ \t]+/g, ' ').trim();

/* giá trị số của một phương án: "0,5", "1/2", "50%", "2 1/2", "−3", "12 cm" */
const unitOf = s => (plain(s).match(/[^\d\s.,%\/−-][^]*$/) || [''])[0].trim();
function val(s, lang) {
  let t = plain(s).replace(/−/g, '-').trim();
  let m = t.match(/^(-?)(\d+) (\d+)\/(\d+)$/); if (m) return (m[1] ? -1 : 1) * (+m[2] + +m[3] / +m[4]);
  t = t.replace(/\s*(cm|mm|dm|m|km|g|kg|l|ml|giờ|phút|giây|đồng|°C|cm²|m²|cm³|m³)$/, '');
  if (lang === 'vi') t = t.replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2').replace(/,/g, '.'); else t = t.replace(/(\d),(\d{3})(?!\d)/g, '$1$2');
  t = t.replace(/\s/g, '');
  if ((m = t.match(/^(-?\d+(?:\.\d+)?)%$/))) return +m[1] / 100;
  if ((m = t.match(/^(-?\d+)\/(\d+)$/))) return +m[2] ? +m[1] / +m[2] : null;
  if (/^-?\d+(\.\d+)?$/.test(t)) return +t;
  return null;
}
const FMT = {
  asciiMinus: /(^|[\s(=,;:[])-\d|\d ?- ?\d|[a-z] - \d|\(-\d/,
  oneX: /(^|[^\d.,])1[xyzt](?![\d⁰¹²³⁴⁵⁶⁷⁸⁹a-z])/,
  plusZero: /([a-z²³)] [+−] 0(?![\d,.\/]))|[+−] 0[a-z]/,
  sup1: /[xyzt]¹(?![⁰¹²³⁴⁵⁶⁷⁸⁹])/,
  junk: /NaN|undefined|Infinity|\[object|\bnull\b/,
  dbl: /\S {2,}\S/,
};
const BE = /(?<!\p{L})[Bb]é(?!\p{L})/u, BE_OK = /(em|cậu|cô|số|nhỏ|từ|đáy|cạnh|góc|phân số|giá trị) bé|bé (hơn|nhất|xíu|tí|bỏng|con|lại|đi)/i;
const keyOf = (gen, topic) => gen.name || 'fn' + crypto.createHash('md5').update(String(gen).replace(/\r\n/g, '\n')).digest('hex').slice(0, 8) + (topic ? ':' + plain(topic).slice(0, 30) : '');

if (!isMainThread) {
  /* ---------- luồng phụ: lấy mẫu một môn ---------- */
  const { S, N, lang } = workerData; const { ev, errs } = loadApp({ lang }); const pick4 = ev('pickOpts4');
  const out = { errs, gens: [], leak: [] };
  const B = ev(S); const seen = {};
  const SRC = ['math.js', 'viet.js', 'science.js', 'english.js', 'lifeskills.js'].map(f => [f, fs.readFileSync(path.join(ROOT, 'js', f), 'utf8')]);
  const locOf = gen => { const t = String(gen).slice(0, 70); for (const [f, s] of SRC) { const i = s.indexOf(t); if (i >= 0) return f + ':' + s.slice(0, i).split('\n').length; } return '?'; };
  for (const g of Object.keys(B)) {
    const gens = B[g]; if (!Array.isArray(gens)) continue; const qs = new Set();
    gens.forEach((gen, i) => {
      if (typeof gen !== 'function') return; const G0 = gen.inner || gen;
      const n0 = HOT.has(gen.name) ? N * 8 : (S === 'ENG' ? Math.ceil(N / 3) : N);
      const st = { S, g, i, key: null, n: 0, err: 0, notIn: 0, sameVal: 0, wwVal: 0, fmt: {}, be: 0, longest: 0, longChance: 0, rank: [0, 0, 0, 0], numeric: 0, ans: {}, tmpl: new Set(), ex: {} };
      for (let k = 0; k < n0; k++) {
        let q; try { q = gen(k % 9); } catch (e) { st.err++; st.ex.err = st.ex.err || String(e.message).slice(0, 100); continue; }
        if (!q) continue; if (q.fmt) continue; st.n++; if (!st.key) st.key = keyOf(G0, q.topic);
        const a = String(q.a).normalize('NFC'), raw = (q.opts || []).map(x => String(x).normalize('NFC')), opts = [...new Set(raw)];
        if (!opts.includes(a) && !q.alts) { st.notIn++; st.ex.notIn = st.ex.notIn || plain(q.q).slice(0, 80) + ' ⇒ ' + a + ' ∉ ' + raw.join(' | '); }
        const wr = opts.filter(x => x !== a), va = val(a, lang);
        if (!q.alts && va != null && wr.some(w => { const v = val(w, lang); return v != null && unitOf(w) === unitOf(a) && Math.abs(v - va) < 1e-9; })) { st.sameVal++; st.ex.sameVal = st.ex.sameVal || plain(q.q).slice(0, 80) + ' ⇒ ' + opts.join(' | '); }
        const vs = wr.map(w => [val(w, lang), unitOf(w)]).filter(v => v[0] != null); if (new Set(vs.map(v => v[0].toFixed(9) + v[1])).size < vs.length) { st.wwVal++; st.ex.wwVal = st.ex.wwVal || plain(q.q).slice(0, 80) + ' ⇒ ' + opts.join(' | '); }
        const strs = [q.q, q.a, ...raw, q.ex, q.why].filter(x => x != null).map(plain);
        for (const [kk, re] of Object.entries(FMT)) if (strs.some(s => re.test(s))) { st.fmt[kk] = (st.fmt[kk] || 0) + 1; st.ex[kk] = st.ex[kk] || strs.find(s => re.test(s)).slice(0, 100); }
        if (lang === 'vi' && S !== 'ENG' && strs.some(s => /\d\.\d(?!\d{2}\b)/.test(s) && !/[a-z]\d\.\d|\d\.\d\.|\bv\d/i.test(s))) { st.fmt.dotDec = (st.fmt.dotDec || 0) + 1; }
        if (g !== 'mn' && +g >= 4 && strs.some(s => BE.test(s.replace(new RegExp(BE_OK.source, 'gi'), '')))) { st.be++; st.ex.be = st.ex.be || strs.find(s => BE.test(s)).slice(0, 100); }
        if (!q.alts && wr.length >= 2) {
          let shown; try { shown = pick4(q).map(x => String(x).normalize('NFC')); } catch (e) { shown = [a, ...wr.slice(0, 3)]; }   // đúng cách grade.js hiện phương án
          const disp = [a, ...shown.filter(x => x !== a)], L = disp.map(x => plain(x).length), mx = Math.max(...L);
          st.longChance += 1 / disp.length; if (L[0] === mx && L.filter(x => x === mx).length === 1) st.longest++;
          if (va != null && disp.length === 4) { const v = disp.map(x => val(x, lang)); if (v.every(x => x != null)) { st.numeric++; st.rank[v.filter(x => x < va).length]++; } }
          st.ans[a] = (st.ans[a] || 0) + 1;
        }
        st.tmpl.add(plain(q.q)); qs.add(plain(q.q));
      }
      const top = Object.values(st.ans).sort((x, y) => y - x)[0] || 0, nn = Object.values(st.ans).reduce((x, y) => x + y, 0);
      out.gens.push({ S, g, i, key: st.key || keyOf(G0), loc: locOf(G0), n: st.n, nAns: Object.keys(st.ans).length, err: st.err, notIn: st.notIn, sameVal: st.sameVal / Math.max(1, st.n), wwVal: st.wwVal / Math.max(1, st.n),
        fmt: Object.fromEntries(Object.entries(st.fmt).map(([k, v]) => [k, v / Math.max(1, st.n)])), be: st.be / Math.max(1, st.n),
        longest: nn ? st.longest / nn : 0, longChance: nn ? st.longChance / nn : 0, edge: st.numeric >= 30 ? (st.rank[0] + st.rank[3]) / st.numeric : null,
        rankMax: st.numeric >= 30 ? Math.max(...st.rank) / st.numeric : null, top: nn ? top / nn : 0, distinct: st.tmpl.size, ex: st.ex });
    });
    seen[g] = qs;
  }
  // câu của lớp thấp (≤ g−2) lọt lên lớp g
  const gs = Object.keys(seen).filter(g => g !== 'mn').map(Number).sort((a, b) => a - b);
  for (const g of gs) { if (g < 3) continue; const low = new Set(); for (const h of gs) if (h <= g - 2) for (const q of seen[h]) low.add(q); if (seen.mn && g >= 2) for (const q of seen.mn) low.add(q);
    const all = [...seen[g]]; if (all.length) out.leak.push({ S, g, rate: all.filter(q => low.has(q)).length / all.length }); }
  parentPort.postMessage(out);
} else {
  /* ---------- luồng chính ---------- */
  const args = process.argv.slice(2), UPDATE = args.includes('--update'), N = +(args[args.indexOf('--n') + 1]) || 1500;
  const t0 = Date.now(), hard = [], soft = {}, thr = {}; // thr: ngưỡng của mục tỉ lệ (mục mới chỉ hỏng khi vượt ngưỡng + 5 điểm, tránh chập chờn do lấy mẫu) // soft: khoá → mức (so với chuẩn)
  const jsFiles = fs.readdirSync(path.join(ROOT, 'js')).filter(f => f.endsWith('.js') && !/^pics|ipa/.test(f));
  const src = Object.fromEntries(jsFiles.map(f => [f, fs.readFileSync(path.join(ROOT, 'js', f), 'utf8')]));
  // 1. shape: "]" xuống dòng (qua chú thích) rồi "[" – thiếu dấu phẩy giữa hai hàng của bảng
  for (const [f, s] of Object.entries(src)) {
    const re = /\][ \t]*(?:\/\/[^\n]*)?\r?\n(?:[ \t]*(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/)?[ \t]*\r?\n)*[ \t]*\[/g; let m;
    while ((m = re.exec(s))) { const line = s.slice(0, m.index).split('\n').length; hard.push(`shape ${f}:${line}: hai hàng mảng liền nhau không có dấu phẩy`); }
  }
  // 6. calm: âm báo sai / mặt buồn chỉ còn ở nhánh mặc định của lõi; lõi mặc định dịu; không in hàng sao
  for (const [f, s] of Object.entries(src)) {
    if (f !== 'core.js' && /sfx\.bad\(|Mascot\.oops\(/.test(s)) hard.push(`calm ${f}: còn sfx.bad / Mascot.oops`);
    if (/'⭐'\.repeat|"⭐"\.repeat|'☆'\.repeat/.test(s)) hard.push(`calm ${f}: in hàng sao ⭐`);
  }
  if (!/const soft=o\.gentle \? o\.gentle\(\) : \(levelNum\(\)<=3 \? true : 'teen'\)/.test(src['core.js'])) hard.push('calm core.js: màn đố mặc định phải dịu theo lớp');
  if (/\bDUR\s*=|countdown|đếm ngược/i.test(src['reflex.js'] || '') && /setInterval/.test(src['reflex.js'] || '')) soft['calm|reflex|timer'] = 1;
  // 8. danh sách đen câu thơ còn bản quyền / SGK cũ   9. kiến thức cũ
  const BL = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/data/blacklist.json'), 'utf8'));
  for (const p of BL.phrases) { const pn = p.normalize('NFC').toLowerCase(); for (const [f, s] of Object.entries(src)) { const c = s.normalize('NFC').toLowerCase().split(pn).length - 1; if (c) soft[`blacklist|${f}|${p}`] = c; } }
  for (const [k, re] of Object.entries({ tinh63: /63 tỉnh|63 provinces/g, ADN: /\bADN\b|\bmARN\b|\btARN\b/g, hp2013: /Hiến pháp (năm )?2013(?! \(sửa)/g, living: /Phạm Tuân|On-đrin|Aldrin/g })) for (const [f, s] of Object.entries(src)) { const c = (s.match(re) || []).length; if (c) soft[`facts|${f}|${k}`] = c; }

  // 2–5, 7, 10: lấy mẫu song song
  const run = (S, lang) => new Promise((res, rej) => { const w = new Worker(new URL(import.meta.url), { workerData: { S, N, lang } }); w.on('message', res); w.on('error', rej); });
  const res = await Promise.all([['MATH', 'vi'], ['VIET', 'vi'], ['SCI', 'vi'], ['ENG', 'vi'], ['MATH', 'en']].map(([S, l]) => run(S, l).then(r => Object.assign(r, { lang: l }))));
  for (const r of res) {
    r.errs.forEach(e => hard.push('load ' + e));
    for (const x of r.gens) {
      const id = `${x.S}${r.lang === 'en' ? '/en' : ''} ${x.g}#${x.i} ${x.key}`;
      if (x.err) hard.push(`valid ${id}: ném lỗi ${x.err} lần – ${x.ex.err}`);
      if (x.notIn) hard.push(`valid ${id}: đáp án không nằm trong phương án (${x.notIn}) – ${x.ex.notIn}`);
      const kb = `${x.S}${r.lang === 'en' ? '/en' : ''}|${x.g}|${x.key}`;
      if (x.sameVal > 0.002) soft[`two|${kb}`] = x.sameVal;
      if (x.wwVal > 0.002) soft[`ww|${kb}`] = x.wwVal;
      for (const [k, v] of Object.entries(x.fmt)) if (v > 0.002) soft[`fmt-${k}|${kb}`] = v;
      if (x.be > 0.002) soft[`be|${kb}`] = x.be;
      if (x.distinct >= 3) {
        { const t = Math.max(0.45, 1.8 * x.longChance); if (x.longest > t) { soft[`long|${kb}`] = x.longest; thr[`long|${kb}`] = t; } }
        if (x.edge != null && x.edge < 0.25) { soft[`mid|${kb}`] = 1 - x.edge; thr[`mid|${kb}`] = 0.75; }
        if (x.rankMax != null && x.rankMax > 0.55) { soft[`rank|${kb}`] = x.rankMax; thr[`rank|${kb}`] = 0.55; }
        if (x.top > 0.4 && x.nAns >= 5) { soft[`top|${kb}`] = x.top; thr[`top|${kb}`] = 0.4; }
      }
    }
    for (const l of r.leak) if (l.rate > 0.1 && r.lang === 'vi') soft[`leak|${l.S}|${l.g}`] = l.rate;
  }
  // 7b. Kỹ năng sống: thẻ lớp ≥ 4 không gọi "bé"; lớp ≥ 6 thẻ lớp < lv−2 không quá 30%
  { const { ev } = loadApp({ lang: 'vi' }); for (let lv = 4; lv <= 12; lv++) { let d; try { d = ev(`LIFE_DOS_FOR(${lv})`); } catch (e) { hard.push('life LIFE_DOS_FOR lỗi: ' + e.message); break; }
      const be = d.filter(x => BE.test(String(x[2]).replace(new RegExp(BE_OK.source, 'gi'), '')) || BE.test(String(x[4]).replace(new RegExp(BE_OK.source, 'gi'), ''))).length;
      if (be) soft[`lifebe|${lv}`] = be / d.length;
      if (lv >= 6) { const low = d.filter(x => (x.length === 7 ? x[6] : 0) < lv - 2).length / d.length; if (low > 0.34) soft[`lifelow|${lv}`] = low; } } }
  // 11. Lồng đèn
  { const { ev } = loadApp({ lang: 'vi' }); if (ev('typeof lnTask') === 'function') { for (let lv = 0; lv <= 12; lv++) { let bad = 0, ex = ''; for (let k = 0; k < 300; k++) { let t; try { t = ev(`lnTask(${lv}, ${k % 10})`); } catch (e) { bad++; ex = e.message; continue; } if (!t || !t.opts) continue; const o = t.opts.map(x => typeof x === 'object' ? JSON.stringify(x) : String(x)); const w = typeof t.want === 'object' ? JSON.stringify(t.want) : String(t.want); if (!o.includes(w) || new Set(o).size !== o.length) { bad++; ex = ex || JSON.stringify(t).slice(0, 120); } } if (bad) soft[`lantern|${lv}`] = bad / 300; } } }

  // 12. EN-FIX: IPA (đúng một dấu nhấn chính mỗi từ, ký hiệu đúng giọng) và hàm tra từ enLookup
  for (const acc of ['us', 'uk']) { const { ev } = loadApp({ lang: 'vi', settings: { enAccent: acc } });
    const ipaOk = (w, ipa, where) => { if (/[\/]/.test(ipa)) hard.push(`ipa ${where} ${w}: có dấu / trong dữ liệu`);
      for (const p of String(ipa).split(/\s+/)) { const n = (p.match(/ˈ/g) || []).length; if (n > 1) hard.push(`ipa ${where} ${w}: hai dấu nhấn chính /${p}/`); }
      if (where === 'uk' && /ɚ|ɝ|oʊ/.test(ipa)) hard.push(`ipa uk ${w}: ký hiệu giọng Mỹ /${ipa}/`);
      if (where === 'us' && /əʊ/.test(ipa)) hard.push(`ipa us ${w}: ký hiệu giọng Anh /${ipa}/`); };
    if (acc === 'us') { const us = ev('EN_IPA_US'); for (const [w, i] of Object.entries(us)) ipaOk(w, i, 'us');
      // từ đồng hình khác âm có IPA Mỹ thì phải có trong EN_RAW (biết nghĩa) – không thì không được ghi IPA
      for (const w of 'read live close use excuse bow wind tear lead minute present record object content desert refuse wound subject'.split(' ')) if (us[w] && !ev(`!!EN_DICT[${JSON.stringify(w)}]`)) hard.push(`ipa us ${w}: đồng hình khác âm mà không rõ nghĩa`);
      const want = { read: 'riːd', live: 'lɪv', close: 'kloʊz', use: 'juːz', bow: 'boʊ', subject: 'ˈsʌbdʒɪkt', thirteen: 'ˌθɝːˈtiːn', thirty: 'ˈθɝːti', giraffe: 'dʒəˈræf' };
      for (const [w, i] of Object.entries(want)) if (us[w] !== i) hard.push(`ipa us ${w}: /${us[w]}/ (mong đợi /${i}/)`); }
    else { const raw = ev('EN_RAW'); for (const l of raw.trim().split('\n')) { const [w, i] = l.split('|'); if (w && i) ipaOk(w, i, 'uk'); } }
    // enLookup: [từ, nghĩa phải chứa, IPA phải chứa] – không cắt "uses" về "us", "hates" về "hat"…
    const LK = [['uses', 'dùng'], ['used', 'dùng'], ['using', 'dùng'], ['hates', 'ghét'], ['notes', 'ghi chú'], ['ones', 'cái'], ['as', 'như'], ['fires', 'cháy'], ['news', 'tin'], ['seconds', 'giây'], ['ringing', 'reo'],
      ['younger', 'trẻ hơn', 'ŋɡ'], ['stronger', 'khoẻ hơn', 'ŋɡ'], ['bigger', 'to hơn', acc === 'us' ? 'ɚ' : 'ə'], ['reads', 'đọc', 'riːdz'], ['closed', 'đóng', 'z']];
    for (const [w, vi, ip] of LK) { const r = ev(`enLookup(${JSON.stringify(w)})`); if (!r || !String(r[1]).normalize().includes(vi.normalize()) || (ip && !String(r[0]).includes(ip))) hard.push(`enLookup ${acc} ${w}: ${r ? r.join(' | ') : 'không tra được'}`); }
    const ut = ev("enIPA('I used to swim.')"); if (!/juːst/.test(ut)) hard.push('enLookup used to: ' + ut);
  }
  // 13. EN-FIX b: câu tiếng Anh ghép tự động phải là câu đúng; số nhiều đúng chính tả; lớp trên không lặp lớp ≤ g−2
  { const { ev } = loadApp({ lang: 'en', settings: { enExtra: true, enTerm: 2 } });
    const TRANS = 'has|have|had|makes|make|made|does|do|did|takes|take|took|gives|give|gave|buys|buy|bought|washes|wash|washed|watches|watch|watched|writes|write|wrote|visits|visit|visited|catches|catch|caught|breaks|break|broke|chooses|choose|chose|teaches|teach|taught';
    const BAD = [[/\byour (a|an|some)\b/i, 'your a/an/some'], [/How much is the (?!glass|bus)\w+s\b/, 'How much is + số nhiều'], [/\bThis is (run|jump|swim|sing|dance|walk|fly|red|blue|green|yellow|pink|orange|purple)\b/, 'This is + động từ/màu'],
      [/\b(am|is|are|was|were) (knowing|liking|wanting|believing|understanding|owning|seeing)\b/, 'động từ trạng thái chia tiếp diễn'], [/\b(has|have) just known\b/, 'has just known'],
      [new RegExp('(^|[.!?] )(I|You|We|They|He|She|Tom|My \\w+|The \\w+) (' + TRANS + ')( every day| yesterday| last week| last summer| now)?\\.$'), 'ngoại động từ thiếu tân ngữ'], [/\b\w+[^aeiou\s]ys\b|\b\w+(ch|sh|x)s\b/, 'số nhiều sai chính tả'], [/\bThe dog (teach|writ|read|speak|stud|buy|visit|do|make)/i, 'con chó làm việc của người']];
    const texts = (x, all) => { const out = []; const walk = v => { if (v == null) return; if (typeof v === 'string') out.push(v.replace(/<[^>]+>/g, ' ')); else if (Array.isArray(v)) v.forEach(walk); else if (typeof v === 'object') Object.entries(v).forEach(([k, y]) => { if (all || k !== 'opts') walk(y); }); }; walk(x); return out; };   // phương án nhiễu (opts) chỉ kiểm chính tả số nhiều
    const seen = {}, badEx = {};
    for (const g of ['mn', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) { seen[g] = new Set(); const n = ev(`(ENG[${JSON.stringify(g)}]||[]).length`);
      for (let k = 0; k < n; k++) for (let t = 0; t < 200; t++) { let q; try { q = ev(`ENG[${JSON.stringify(g)}][${k}](0)`); } catch (e) { continue; } if (!q) continue;
        const filled = typeof q.q === 'string' && /___/.test(q.q) && typeof q.a === 'string' ? [String(q.q).replace(/<[^>]+>/g, ' ').replace(/^.*?([A-Z][^>]*___[^<]*)$/, '$1').replace('___', q.a).replace(/\s*\([a-z ]+\)/, '').trim()] : [];
        for (const str of texts(q).concat(filled)) for (const [re, name] of BAD) if (name !== 'số nhiều sai chính tả' && re.test(str) && !(/thiếu tân ngữ/.test(name) && /\b(do|does|did|has|have|had)\.$/.test(str))) { const kk = `en|${g}|${name}`; badEx[kk] = badEx[kk] || str.slice(0, 90); }
        for (const str of texts(q, true)) if (BAD[6][0].test(str)) { const kk = `en|${g}|số nhiều sai chính tả`; badEx[kk] = badEx[kk] || str.slice(0, 90); }
        if (q.q && q.a != null) seen[g].add(String(q.q).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() + '→' + q.a); } }
    { const T = ev('ENG_TASKS.mn||[]'); for (let k = 0; k < (T.length || 0); k++) for (let t = 0; t < 200; t++) { let q; try { q = ev(`ENG_TASKS.mn[${k}]()`); } catch (e) { continue; } for (const str of texts(q)) for (const [re, name] of BAD) if (re.test(str)) { const kk = `en|mn-task|${name}`; badEx[kk] = badEx[kk] || str.slice(0, 90); } } }
    for (const [k, ex] of Object.entries(badEx)) hard.push(`${k}: ${ex}`);
    const lv = g => g === 'mn' ? 0 : g;
    for (let g = 6; g <= 12; g++) { const all = [...seen[g]]; if (!all.length) continue; const low = new Set(); for (const h of Object.keys(seen)) if (lv(h === 'mn' ? 'mn' : +h) <= g - 2) seen[h].forEach(x => low.add(x));
      const r = all.filter(x => low.has(x)).length / all.length; if (r > 0.05) soft[`endup|${g}`] = r; }
  }
  // so với chuẩn
  const LOC = {}; for (const r of res) for (const x of r.gens) LOC[`${x.S}${r.lang === 'en' ? '/en' : ''}|${x.g}|${x.key}`] = x.loc;
  const where = k => { const m = k.split('|'); const l = LOC[m.slice(1, 4).join('|')]; return l ? ' (' + l + ')' : ''; };
  const base = fs.existsSync(BASE) ? JSON.parse(fs.readFileSync(BASE, 'utf8')) : {};
  const worse = [];
  for (const [k, v] of Object.entries(soft)) { const b = base[k]; const tol = /^(blacklist|facts)/.test(k) ? 0 : Math.max(0.05, (b || 0) * 0.25);
    if (b == null && k in thr && v <= thr[k] + 0.05) continue;
    if (b == null) worse.push(`MỚI ${k} = ${typeof v === 'number' && v < 1 ? (v * 100).toFixed(1) + '%' : v}${where(k)}`); else if (v > b + tol) worse.push(`TỆ HƠN ${k}: ${b} → ${v}${where(k)}`); }
  const fixed = Object.keys(base).filter(k => !(k in soft));
  if (UPDATE) { const keep = Object.fromEntries(Object.entries(soft).map(([k, v]) => [k, typeof v === 'number' && v < 1 ? +v.toFixed(3) : v]).sort()); fs.mkdirSync(path.dirname(BASE), { recursive: true }); fs.writeFileSync(BASE, JSON.stringify(keep, null, 1) + '\n'); }
  const sec = ((Date.now() - t0) / 1000).toFixed(0);
  console.log(`content-lint: ${res.reduce((n, r) => n + r.gens.length, 0)} hàm sinh, N=${N}, ${sec} giây · chuẩn ${Object.keys(base).length} mục, đã hết ${fixed.length}`);
  if (fixed.length && !UPDATE) console.log('  (đã sửa – chạy --update để chuẩn teo lại: ' + fixed.slice(0, 8).join(', ') + (fixed.length > 8 ? '…' : '') + ')');
  const fails = hard.concat(UPDATE ? [] : worse);
  if (fails.length) { console.log('❌ ' + fails.length + ' lỗi:\n  ' + fails.slice(0, process.env.LINT_ALL ? 1e9 : 80).join('\n  ')); process.exit(1); }
  console.log('✅ sạch' + (UPDATE ? ' (đã ghi chuẩn mới)' : ''));
}
