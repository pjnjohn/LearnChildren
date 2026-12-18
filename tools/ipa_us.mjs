#!/usr/bin/env node
/* =========================================================
   IPA ANH-MỸ TỪ CMUdict (BSD, Carnegie Mellon University – xem licenses/CMUdict-LICENSE.txt)
   Chạy:  node tools/ipa_us.mjs
   - Đọc các từ trong EN_RAW (js/english.js) và các từ tiếng Anh của js/english-world.js, js/studio-cards.js.
   - Tra CMUdict (tải về tools/cache/cmudict.dict nếu chưa có), đổi ARPAbet → IPA kiểu từ điển Anh-Mỹ
     (car /kɑːr/, hot /hɑːt/, water /ˈwɔːtɚ/), đặt dấu nhấn ˈ ˌ trước âm tiết.
   - Kết quả: js/english-ipa-us.js (const EN_IPA_US = {từ: ipa}).
   - Từ CMUdict không có: ghi tools/ipa_us_missing.txt để sửa tay trong FIX bên dưới (app dùng tạm IPA Anh-Anh).
   ========================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CACHE = path.join(ROOT, 'tools', 'cache', 'cmudict.dict');

/* sửa tay: từ CMUdict thiếu hoặc đọc khác giọng chuẩn cho trẻ em */
const FIX = { mum: 'mʌm', mummy: 'ˈmʌmi', grey: 'ɡreɪ', colour: 'ˈkʌlɚ', favourite: 'ˈfeɪvɚrɪt', maths: 'mæθs', biscuit: 'ˈbɪskɪt', 'tv': 'ˌtiːˈviː', ok: 'ˌoʊˈkeɪ', mooncake: 'ˈmuːnkeɪk', toothache: 'ˈtuːθeɪk', pe: 'ˌpiːˈiː',
  /* EN-FIX: CMU chọn biến thể hiếm, âm vỗ viết thành d, r bị nuốt */
  thirty: 'ˈθɝːti', kilometre: 'kɪˈlɑːmətɚ', kilometer: 'kɪˈlɑːmətɚ', sometimes: 'ˈsʌmtaɪmz', email: 'ˈiːmeɪl', giraffe: 'dʒəˈræf', carousel: 'ˌkerəˈsel', library: 'ˈlaɪbreri', address: 'ˈædres' };
/* EN-FIX: từ đồng hình khác âm – IPA phải theo nghĩa. Từ có IPA Anh-Anh trong EN_RAW thì chọn biến thể CMU khớp IPA đó (đúng nghĩa ghi kèm);
   từ chỉ gặp trong câu (không biết nghĩa) thì KHÔNG ghi IPA – không hiện còn hơn hiện sai */
const HOMO = new Set('read live close use uses used excuse bow wind tear lead minute present record object content desert refuse row wound does subject produce permit project contract conduct'.split(' '));

if (!fs.existsSync(CACHE)) {
  fs.mkdirSync(path.dirname(CACHE), { recursive: true });
  const r = await fetch('https://raw.githubusercontent.com/cmusphinx/cmudict/master/cmudict.dict');
  fs.writeFileSync(CACHE, await r.text());
}
const CMU = new Map(), CMUALL = new Map();
for (const line of fs.readFileSync(CACHE, 'utf8').split('\n')) {
  const m = line.match(/^([^\s(]+)(?:\(\d+\))?\s+([^#]+)/); if (!m) continue;
  const ph = m[2].trim().split(/\s+/);
  if (!CMU.has(m[1])) CMU.set(m[1], ph);   // cách đọc đầu tiên (mặc định)
  if (!CMUALL.has(m[1])) CMUALL.set(m[1], []); CMUALL.get(m[1]).push(ph);
}

const V = { AA: 'ɑː', AE: 'æ', AO: 'ɔː', AW: 'aʊ', AY: 'aɪ', EH: 'e', EY: 'eɪ', IH: 'ɪ', IY: 'iː', OW: 'oʊ', OY: 'ɔɪ', UH: 'ʊ', UW: 'uː' };
const C = { B: 'b', CH: 'tʃ', D: 'd', DH: 'ð', F: 'f', G: 'ɡ', HH: 'h', JH: 'dʒ', K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ŋ', P: 'p', R: 'r', S: 's', SH: 'ʃ', T: 't', TH: 'θ', V: 'v', W: 'w', Y: 'j', Z: 'z', ZH: 'ʒ' };
/* phụ âm đầu âm tiết hợp lệ (để đặt dấu nhấn trước cả cụm: /ˈstɑːr/, /əˈplaɪ/) */
const ONSET = new Set(['pl', 'pr', 'bl', 'br', 'tr', 'dr', 'kl', 'kr', 'ɡl', 'ɡr', 'fl', 'fr', 'θr', 'ʃr', 'sp', 'st', 'sk', 'sm', 'sn', 'sl', 'sw', 'tw', 'dw', 'kw', 'spl', 'spr', 'str', 'skr', 'skw', 'pj', 'bj', 'kj', 'fj', 'mj', 'hj', 'vj']);

function arpa(ph) {
  const seg = [];   // {s: ký hiệu IPA, v: là nguyên âm, st: 0/1/2}
  for (const p of ph) {
    const m = p.match(/^([A-Z]+)([012])?$/); if (!m) continue; const [, b, d] = m, st = d == null ? -1 : +d;
    if (b === 'ER') seg.push({ s: st === 1 || st === 2 ? 'ɝː' : 'ɚ', v: true, st });
    else if (b === 'AH') seg.push({ s: st === 0 ? 'ə' : 'ʌ', v: true, st });
    else if (V[b]) seg.push({ s: st === 0 && b === 'IY' ? 'i' : st === 0 && b === 'UW' ? 'u' : V[b], v: true, st });
    else if (C[b]) seg.push({ s: C[b], v: false });
  }
  /* EN-FIX: một từ chỉ một dấu nhấn chính (thirteen, lemonade: CMU ghi hai âm tiết nhấn 1) – các nhấn 1 đứng trước thành nhấn phụ */
  const prim = seg.filter(x => x.v && x.st === 1); prim.slice(0, -1).forEach(x => { x.st = 2; });
  const nv = seg.filter(x => x.v).length, out = seg.map(x => x.s);
  if (nv > 1) {   // đặt dấu nhấn trước phụ âm đầu của âm tiết có nhấn
    for (let i = seg.length - 1; i >= 0; i--) {
      if (!seg[i].v || (seg[i].st !== 1 && seg[i].st !== 2)) continue;
      if (seg[i].st === 2 && !seg.slice(i + 1).some(x => x.v && x.st === 1)) continue;   // nhấn phụ chỉ ghi khi đứng trước nhấn chính (kiểu từ điển cho trẻ)
      let j = i; while (j > 0 && !seg[j - 1].v && (j === i || ONSET.has(seg.slice(j - 1, i).map(x => x.s).join('')))) j--;
      out.splice(j, 0, seg[i].st === 1 ? 'ˈ' : 'ˌ');
      seg.splice(j, 0, { s: '', v: false });
    }
  }
  return out.join('');
}

/* từ cần tra */
const words = new Set(), UK = new Map();
const eng = fs.readFileSync(path.join(ROOT, 'js', 'english.js'), 'utf8');
const raw = eng.slice(eng.indexOf('const EN_RAW = `') + 16); for (const l of raw.slice(0, raw.indexOf('`')).trim().split('\n')) { const [w, ipa] = l.split('|'); if (w) { words.add(w.trim()); if (ipa && !UK.has(w.trim())) UK.set(w.trim(), ipa.trim()); } }
for (const f of ['english-world.js', 'studio-cards.js']) {
  const p = path.join(ROOT, 'js', f); if (!fs.existsSync(p)) continue;
  let src = fs.readFileSync(p, 'utf8'); if (f === 'studio-cards.js') { const i = src.indexOf('const STUDIO_EN'); src = src.slice(i, src.indexOf('\n};', i)); } else { const i = src.indexOf('const EN_TOPICS'); src = src.slice(i, src.indexOf('const EN_MN_FUNC')); }   // english-world: chỉ kho chủ đề   // chỉ câu mẫu tiếng Anh, bỏ tên lớp CSS
  for (const m of src.matchAll(/['"`]([A-Za-z][A-Za-z ,.!?'-]{1,80})['"`]/g)) for (const t of m[1].toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []) words.add(t);
}

/* khung so khớp: phụ âm (bỏ r, nguyên âm, độ dài) + vị trí âm tiết nhấn chính */
const VOW = /[ɑæɔaeɪiʊuʌəɜɝɚoɒː]/;
const skel = ipa => ipa.replace(/[ˈˌ.ːr]/g, '').replace(/([tdnszθl])j/g, '$1').replace(/tʃ/g, 'C').replace(/dʒ/g, 'J').split('').filter(c => !VOW.test(c)).join('');
/* chuỗi nguyên âm quy về chung hai giọng (əʊ~oʊ, ɒ~ɑ~ɔ, ɜː~ɝ~ɚ…) – để chọn read /riːd/ chứ không /red/ */
const NUC = /aɪ|aʊ|eɪ|ɔɪ|əʊ|oʊ|eə|ɪə|ʊə|ɝː|ɜː|iː|uː|ɑː|ɔː|[ɑæɔeɪiʊuʌəɜɝɚoɒa]/g;
const vclass = v => ({ 'əʊ': 'O', 'oʊ': 'O', 'ɒ': 'A', 'ɑː': 'A', 'ɑ': 'A', 'ɔː': 'A', 'ɔ': 'A', 'ɝː': 'R', 'ɜː': 'R', 'ɚ': 'ə', 'eə': 'e', 'ɪə': 'ɪ', 'ʊə': 'ʊ', 'iː': 'i', 'uː': 'u' })[v] || v;
const vowels = ipa => (ipa.match(NUC) || []).map(vclass).join(',');
const stressAt = ipa => { const i = ipa.indexOf('ˈ'); if (i < 0) return 0; return (ipa.slice(0, i).match(/[ɑæɔaeɪiʊuʌəɜɝɚoɒ]+/g) || []).length; };
function pickVariant(w, part) {
  const all = CMUALL.get(part); if (!all) return null;
  const uk = UK.get(w);
  if (!uk || all.length === 1 || /\s/.test(w)) return (HOMO.has(part) && !uk && all.length > 1) ? 'HOMO' : all[0];
  let best = all[0], bs = -1;
  for (const ph of all) { const us = arpa(ph); const sc = (skel(us) === skel(uk) ? 4 : 0) + (HOMO.has(part) && vowels(us) === vowels(uk) ? 2 : 0) + (stressAt(us) === stressAt(uk) ? 1 : 0); if (sc > bs) { bs = sc; best = ph; } }
  return best;
}
const out = {}, miss = [];
for (const w of [...words].sort()) {
  if (FIX[w]) { out[w] = FIX[w]; continue; }
  const parts = w.toLowerCase().split(/[\s-]+/).filter(Boolean), ipa = [];
  let homo = false;
  for (const p of parts) { const ph = FIX[p] ? null : pickVariant(parts.length === 1 ? w : '', p); if (ph === 'HOMO') { homo = true; ipa.length = 0; break; } if (FIX[p]) ipa.push(FIX[p]); else if (ph) ipa.push(arpa(ph)); else { ipa.length = 0; break; } }
  if (homo) continue;   // đồng hình khác âm, không biết nghĩa: không ghi IPA
  if (ipa.length === parts.length && ipa.length) out[w] = ipa.join(' ');
  else if (/^[a-z][a-z' -]*$/.test(w)) miss.push(w);
}
const body = Object.entries(out).map(([k, v]) => JSON.stringify(k) + ':' + JSON.stringify(v)).join(',\n');
fs.writeFileSync(path.join(ROOT, 'js', 'english-ipa-us.js'),
  `'use strict';\n/* IPA ANH-MỸ – sinh tự động bằng tools/ipa_us.mjs từ CMUdict (BSD, © Carnegie Mellon University, licenses/CMUdict-LICENSE.txt). Không sửa tay file này. */\nconst EN_IPA_US = {\n${body}\n};\n`);
fs.writeFileSync(path.join(ROOT, 'tools', 'ipa_us_missing.txt'), miss.join('\n') + '\n');
console.log(`${Object.keys(out).length} từ có IPA Anh-Mỹ, ${miss.length} từ thiếu (tools/ipa_us_missing.txt)`);
for (const w of ['car', 'hot', 'water', 'orange', 'banana', 'star', 'apply', 'elephant', 'tomato']) if (out[w]) console.log(' ', w, '/' + out[w] + '/');
