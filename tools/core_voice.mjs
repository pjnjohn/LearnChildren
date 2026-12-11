#!/usr/bin/env node
/* =========================================================
   BỘ GIỌNG THU SẴN – PHẦN LÕI CỐ ĐỊNH (hướng A, bản 50)
   Giọng máy là giọng chính. Giọng thu sẵn (HoaiMy/NamMinh) chỉ giữ những gì KHÔNG đổi khi thêm bài:
     1. số 0–1000                     → ghép với khung câu để đọc mọi câu có số
     2. khung câu có số dùng ≥ 3 lần   ("cộng", "bằng mấy", "so sánh … và …")
     3. lời của khung app: khen, động viên, hướng dẫn chung (chỉ lấy từ các file khung, không lấy file nội dung bài)
     4. chữ cái, vần, chữ ghép (đọc tên)
   Câu nội dung bài học (Toán/Tiếng Việt/TN&XH/Tiếng Anh/truyện/bài hát…) KHÔNG vào lõi: app đọc bằng giọng máy.
   Chạy:  node tools/core_voice.mjs            → tools/core.json (+ in thống kê)
   Rồi:   python tools/make_voice.py tools/core.json hoaimy   (namminh)  – xoá file ngoài lõi, tạo file lõi còn thiếu
   Test "voice-core" chặn lõi phình (≤ CORE_MAX mục).
   ========================================================= */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { normKey, splitSent, fragSafe, piecesOf } from './fragments.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const CORE_MAX = 3000;
/* file "khung app": lời ở đây là lời chung, không phải nội dung bài học */
export const SHELL_FILES = ['core.js', 'main.js', 'grade.js', 'formats.js', 'reward.js', 'stickers.js', 'quest.js', 'review.js', 'profiles.js', 'basic.js', 'trace.js'];

export function buildCore() {
  const out = new Set();
  // bản "con" của câu có "bé": khớp callBe() trong js/core.js (giữ "em bé", "con bé"…; \b không dùng được vì "é" không phải chữ ASCII)
  const toCon = p => p.replace(/(^|[^\p{L}])(em |con |nhỏ |cái |thằng )?([Bb])é(?![\p{L}])/gu, (m, pre, keep, B) => keep ? m : pre + (B === 'B' ? 'Con' : 'con'));
  const add = s => { for (const p of splitSent(String(s))) { out.add(p); out.add(toCon(p)); } };
  // 1. số
  for (let n = 0; n <= 1000; n++) out.add(String(n));
  // 2. khung câu có số
  const S = fs.existsSync(path.join(ROOT, 'tools/sentences.json')) ? JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/sentences.json'), 'utf8')) : [];
  const fr = new Map();
  for (const s of S) for (const p of splitSent(s)) { if (!/\p{N}/u.test(p) || !fragSafe(p)) continue;
    for (const f of piecesOf(normKey(p))) if (!/^\p{N}+$/u.test(f)) fr.set(f, (fr.get(f) || 0) + 1); }
  for (const [f, n] of fr) if (n >= 3) out.add(f);
  // 3. lời khung app: tr('…') / say('…') không có biến
  const pat = /\b(?:tr|say)\(\s*(['"`])((?:\\.|(?!\1).)*?)\1/gs;
  for (const f of SHELL_FILES) {
    const src = fs.readFileSync(path.join(ROOT, 'js', f), 'utf8');
    for (const m of src.matchAll(pat)) { const t = m[2]; if (t.includes('${') || t.includes('<') || !/[a-zA-ZÀ-ỹ]/.test(t)) continue;
      add(t.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\\n/g, ' ')); }
    const pr = src.match(/const PRAISE = \{vi:\[([^\]]*)\]/); if (pr) for (const m of pr[1].matchAll(/'([^']+)'/g)) add(m[1]);
  }
  // 4. chữ cái (tên chữ + từ ví dụ), vần, chữ ghép
  const ctx = { LANG: 'vi' }; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/data.js'), 'utf8') + ';this.__L=LETTERS_VI;this.__N=NUM.vi;', ctx);
  for (const L of ctx.__L) { add(L[1]); add(L[4]); add('chữ ' + L[1]); }
  const viet = fs.readFileSync(path.join(ROOT, 'js/viet.js'), 'utf8');
  const v1 = viet.slice(viet.indexOf('const VAN1'), viet.indexOf('];', viet.indexOf('const VAN1')));
  for (const m of v1.matchAll(/\['([a-zàáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]+)',\s*\[\[/g)) add('vần ' + m[1]);
  const d1 = viet.slice(viet.indexOf('const DIG1'), viet.indexOf('];', viet.indexOf('const DIG1')));
  for (const m of d1.matchAll(/\['(ch|nh|ngh|ng|gh|th|tr|kh|ph|qu|gi)'/g)) add('chữ ' + m[1]);
  // 5. trò "giọng thu trọn trò" (GAMES[id].packVoice: Đếm số, Chữ cái, Tập tô): mọi câu của trò phải phát được bằng giọng thu
  //    (test "voice-packgame" chơi thử từng trò và chặn câu nào phải đọc giọng máy). Câu không có số: nguyên câu; câu có số: mảnh ghép.
  ctx.__N.forEach(w => out.add(w));
  const basic = fs.readFileSync(path.join(ROOT, 'js/basic.js'), 'utf8');
  const cn = basic.slice(basic.indexOf('const COUNT_NAMES'), basic.indexOf('};', basic.indexOf('const COUNT_NAMES')));
  const names = [...cn.matchAll(/:\['([^']+)'/g)].map(m => m[1]);
  for (const nm of names) { out.add(nm); add(`Có bao nhiêu ${nm}?`); add(`Bé chạm vào tất cả ${nm} nhé!`); }
  ['có', 'trong giỏ', 'vào giỏ, rồi bấm nút xanh nhé'].forEach(f => out.add(f)); add('Bé bỏ');
  for (const L of ctx.__L) { add(`Bé tìm chữ ${L[1]}`); add(`Đây là chữ ${L[1]}.`); add(`Bé chạm vào tất cả quả bóng có chữ ${L[1]} nhé!`); add(`Bé tô chữ ${L[1]} nhé!`); }
  add('Bé thử lại nhé!');
  for (let n = 0; n <= 9; n++) { add(`Bé tô số ${ctx.__N[n]} nhé!`); add(`Số ${ctx.__N[n]}`); }
  vm.runInContext(viet.slice(viet.indexOf('const VAN1'), viet.indexOf('];', viet.indexOf('const VAN1')) + 2) + ';this.__V=VAN1;', ctx);
  for (const [v, ws] of ctx.__V) { add(`Bé tô vần ${v} nhé!`); add(`vần ${v}, ${ws[0][1]}`); }
  // bỏ trùng theo khoá chuẩn hoá
  const seen = new Set(), list = [];
  for (const s of out) { const k = normKey(s); if (k && !seen.has(k)) { seen.add(k); list.push(s); } }
  return { list, sentences: S };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const { list, sentences } = buildCore();
  fs.writeFileSync(path.join(ROOT, 'tools/core.json'), JSON.stringify(list, null, 1));
  // độ phủ: bao nhiêu câu app từng đọc giờ phát được bằng giọng thu (nguyên câu hoặc ghép mảnh)
  const keys = new Set(list.map(normKey));
  const canSplit = s => { if (!fragSafe(s)) return false; const w = normKey(s).split(' '); let i = 0;
    while (i < w.length) { let j = Math.min(w.length, i + 12); for (; j > i; j--) if (keys.has(w.slice(i, j).join(' '))) break; if (j === i) return false; i = j; } return true; };
  let whole = 0, split = 0, tts = 0;
  for (const s of sentences) for (const p of splitSent(s)) { if (keys.has(normKey(p))) whole++; else if (canSplit(p)) split++; else tts++; }
  console.log(`Lõi: ${list.length} mục (giới hạn ${CORE_MAX}) → tools/core.json`);
  console.log(`Trên ${sentences.length} câu từng gom: nguyên câu ${whole}, ghép mảnh ${split}, giọng máy ${tts}`);
}
