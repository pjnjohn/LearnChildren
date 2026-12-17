// Kiểm truyện + chant tiếng Anh của Thế giới tiếng Anh (bản 181): tách từ, đối chiếu cấp.
// Lớp 1 (bản 182): thêm từ chủ đề ôn, từ mẫu câu, EN_G1_FUNC; câu truyện ≤ 7 từ; mẫu câu lặp ≥ 3 lần.
// Mầm non: chỉ dùng từ của chủ đề + từ chức năng cơ bản (EN_MN_FUNC) + từ hình minh hoạ đã có trong CEFR-J mức A1.
// Mọi từ khác báo "vượt cấp". Báo câu dài (mầm non > 8 từ).
// Danh sách từ: CEFR-J Wordlist 1.5 (Tono Laboratory, TUFS) – tools/data/cefrj/ (xem LICENSE.txt).
// Dùng: node tools/en_check.mjs [--json]   → mã thoát 1 nếu có lỗi.
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { console };
vm.createContext(ctx);
const src = fs.readFileSync(path.join(ROOT, 'js/english-world.js'), 'utf8').replace(/^'use strict';/, '')
  .replace(/^const (EN_TOPICS|EN_MN_FUNC|EN_G1_FUNC) =/gm, 'var $1 =');
vm.runInContext(src.split('const enwStory')[0], ctx);
const { EN_TOPICS, EN_MN_FUNC } = ctx; const EN_G1_FUNC = ctx.EN_G1_FUNC || [];
const byId = Object.fromEntries(EN_TOPICS.map(t => [t.id, t]));

// CEFR-J: headword có thể là "a.m./A.M./am/AM" → tách theo '/'
const lv = {};
const csv = fs.readFileSync(path.join(ROOT, 'tools/data/cefrj/cefrj-vocabulary-profile-1.5.csv'), 'utf8').split(/\r?\n/).slice(1);
for (const line of csv) {
  const [hw, , cefr] = line.split(',');
  if (!hw || !cefr) continue;
  for (const w of hw.toLowerCase().split('/')) { const k = w.trim(); if (k && (!lv[k] || cefr < lv[k])) lv[k] = cefr; }
}
const base = w => [w, w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, '')];
const cefrOf = w => { for (const b of base(w)) if (lv[b]) return lv[b]; return null; };
// từ tượng thanh / tiếng kêu con vật: không có trong danh sách từ, cho phép ở mầm non
const SOUNDS = new Set(['meow', 'woof', 'quack', 'moo', 'ribbit', 'oink', 'tweet', 'yum']);

const out = [];
for (const t of EN_TOPICS) {
  const g1 = t.lvl !== 'mn';
  // lớp 1: được dùng thêm từ của chủ đề ôn (recycle), từ trong mẫu câu, từ chức năng A1 + tên nhân vật (EN_G1_FUNC)
  const src = [t, ...(t.recycle || []).map(id => byId[id]).filter(Boolean)];
  const topicWords = new Set(src.flatMap(x => x.words.flatMap(w => [w[1], ...String(w[2]).split(/\s+/)])).concat(g1 ? (t.patterns || []).join(' ').split(/\s+/) : [])
    .flatMap(s => s.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []));
  topicWords.add(t.en.toLowerCase().split(' ').pop()); // tên chủ đề: animals, colors, body
  const allow = w => topicWords.has(w) || base(w).some(b => topicWords.has(b)) || EN_MN_FUNC.includes(w) || SOUNDS.has(w) || (g1 && EN_G1_FUNC.includes(w));
  if (g1) {   // mẫu câu chính của chủ đề phải lặp ít nhất 3 lần trong truyện
    const key = (t.story.rep || '').toLowerCase();   // story.rep = mẫu câu truyện lặp lại
    const n = t.story.pages.filter(p => p[3].toLowerCase().includes(key)).length;
    if (n < 3) out.push({ topic: t.id, kind: 'story', text: t.story.rep || '(thiếu story.rep)', issue: `mẫu câu chỉ lặp ${n} lần (cần ≥ 3)` });
  }
  const lines = [...t.story.pages.map(p => ['story', p[3]]), ...(t.chant ? t.chant.lines : []).map(l => ['chant', l[0]])];
  for (const [kind, text] of lines) {
    const ss = text.split(/(?<=[.!?])\s+/);   // lớp 1: mỗi trang một câu (cặp hỏi – đáp được tính là một)
    if (g1 && kind === 'story' && ss.length > 1 && !(ss.length === 2 && /\?$/.test(ss[0]))) out.push({ topic: t.id, kind, text, issue: `trang có ${ss.length} câu (lớp 1: một câu mỗi trang)` });
    for (const sent of text.split(/(?<=[.!?])\s+/)) {
      const toks = (sent.toLowerCase().replace(/[’]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || []);
      if (t.lvl === 'mn' && toks.length > 8) out.push({ topic: t.id, kind, text: sent, issue: `câu dài ${toks.length} từ (mầm non ≤ 8)` });
      if (g1 && kind === 'story' && toks.length > 7) out.push({ topic: t.id, kind, text: sent, issue: `câu dài ${toks.length} từ (lớp 1 ≤ 7)` });
      for (const w of toks) {
        if (allow(w) || (w.includes("'") && w.split("'").every(x => allow(x) || x === 's' || x === 'm'))) continue;
        const c = cefrOf(w);
        if (c === 'A1') out.push({ topic: t.id, kind, text: sent, word: w, issue: 'từ hình minh hoạ (A1) – ngoài từ chủ đề', level: c, warn: true });
        else out.push({ topic: t.id, kind, text: sent, word: w, issue: 'vượt cấp', level: c || 'không có trong CEFR-J' });
      }
    }
  }
}
const errors = out.filter(x => !x.warn);
if (process.argv.includes('--json')) console.log(JSON.stringify({ errors, warnings: out.filter(x => x.warn) }));
else {
  for (const x of out) console.log(`${x.warn ? '⚠️ ' : '❌'} [${x.topic}/${x.kind}] ${x.word ? `"${x.word}" (${x.level}) ` : ''}${x.issue} – ${x.text}`);
  console.log(errors.length ? `❌ ${errors.length} lỗi` : `✅ không có từ vượt cấp (${EN_TOPICS.length} chủ đề, ${out.length} cảnh báo từ hình A1)`);
}
process.exit(errors.length ? 1 : 0);
