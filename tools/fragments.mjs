#!/usr/bin/env node
/* =========================================================
   GOM MẢNH GIỌNG ĐỌC (giọng ghép mảnh)
   Câu sinh tự động khác nhau chủ yếu ở con số: "37 cộng 21 bằng mấy?", "5 cộng 3 bằng mấy?"…
   Thay vì thu từng câu, tách câu ở chỗ có số: khung câu ("cộng", "bằng mấy") + các số ("37", "21").
   App (Pack.split trong js/core.js) ghép lại các mảnh khi không có file nguyên câu.
   Chạy:  node tools/fragments.mjs            (đọc tools/sentences.json → tools/fragments.json)
   Mảnh được gộp luôn vào tools/sentences.json, rồi chạy make_voice.py với sentences.json như thường.
   KHÔNG chạy make_voice.py với fragments.json: make_voice xoá mọi mp3 không có trong danh sách đưa vào.
   ========================================================= */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/* phải khớp normKey() và splitSent() trong js/core.js */
export const normKey = t => t.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
export const splitSent = t => (t.match(/[^.!?]+[.!?]*/g) || []).map(s => s.trim()).filter(s => normKey(s));
const isVar = w => /^\p{N}+$/u.test(w);
/* chỉ ghép mảnh khi câu không có ký hiệu (+ − × = % ☐ …: chuẩn hoá làm mất chúng) và không có 2 số liền nhau — khớp fragSafe() trong js/core.js */
export const fragSafe = s => !/[^\p{L}\p{N}\s.,!?:;…'"()–-]/u.test(s) && !/\p{N}[\s,.\-–]+\p{N}/u.test(s)
  && !/(^|[^\p{L}])(thứ|tháng|mùng|mồng)\s+\p{N}/iu.test(s);   // "thứ 4" = tư, "tháng 1" = giêng: cách đọc số theo ngữ cảnh

/* tách 1 câu (đã chuẩn hoá) thành mảnh: khung chữ giữa các số + từng số */
export function piecesOf(key) {
  const out = []; let frame = [];
  for (const w of key.split(' ')) {
    if (isVar(w)) { if (frame.length) out.push(frame.join(' ')); frame = []; out.push(w); }
    else frame.push(w);
  }
  if (frame.length) out.push(frame.join(' '));
  return out;
}

/* sentences: danh sách câu → {fragments, stats}
   stats.filesWithout: số file phải thu nếu thu nguyên câu
   stats.filesWith:    số file phải thu nếu câu có số được ghép từ mảnh */
export function buildFragments(sentences) {
  const keys = new Set();
  const safe = new Map();
  for (const s of sentences) for (const p of splitSent(String(s))) { const k = normKey(p); keys.add(k); safe.set(k, (safe.get(k) ?? true) && fragSafe(p)); }
  const whole = new Set(), frags = new Set(); let withNumbers = 0;
  for (const k of keys) {
    const ps = piecesOf(k);
    if (safe.get(k) && ps.length > 1 && ps.some(isVar)) { withNumbers++; ps.forEach(p => frags.add(p)); }
    else whole.add(k);
  }
  const fragments = [...frags].sort();   // không lọc theo câu nguyên: mảnh đã gộp vào sentences.json vẫn phải giữ trong danh sách
  return { fragments, stats: { sentences: keys.size, withNumbers, filesWithout: keys.size, filesWith: new Set([...whole, ...frags]).size } };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const src = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'sentences.json'), 'utf8'));
  const { fragments, stats } = buildFragments(src);
  fs.writeFileSync(path.join(ROOT, 'tools', 'fragments.json'), JSON.stringify(fragments, null, 1));
  const merged = [...new Set([...src, ...fragments])];
  fs.writeFileSync(path.join(ROOT, 'tools', 'sentences.json'), JSON.stringify(merged, null, 1));
  console.log(`Đã gộp mảnh vào tools/sentences.json (${merged.length} câu).`);
  console.log(`${stats.sentences} câu, ${stats.withNumbers} câu có số ghép được từ mảnh.`);
  console.log(`Thu nguyên câu: ${stats.filesWithout} file. Thu theo mảnh: ${stats.filesWith} file (${fragments.length} mảnh) → tools/fragments.json`);
}
