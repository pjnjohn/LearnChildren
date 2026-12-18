// Kiểm truyện, chant, hoạt cảnh tiếng Anh của Thế giới tiếng Anh (bản 181): tách từ, đối chiếu cấp.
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
const allowOf = t => { const g1 = t.lvl !== 'mn';
  const src = [t, ...(t.recycle || []).map(id => byId[id]).filter(Boolean)];
  const tw = new Set(src.flatMap(x => x.words.flatMap(w => [w[1], ...String(w[2]).split(/\s+/)])).concat(g1 ? (t.patterns || []).join(' ').split(/\s+/) : [])
    .flatMap(s => s.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []));
  tw.add(t.en.toLowerCase().split(' ').pop());
  return w => tw.has(w) || base(w).some(b => tw.has(b)) || EN_MN_FUNC.includes(w) || SOUNDS.has(w) || (g1 && EN_G1_FUNC.includes(w)); };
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
// 🎬 hoạt cảnh (bản 186): js/en-scenes/*.js – mỗi chủ đề một cảnh; từ không vượt cấp, câu ≤ 7 từ (mầm non ≤ 5), đủ 3 từ khoá trong thoại,
// act/bg có trong bộ máy, 5–8 câu thoại, 2–4 điểm dừng, mẫu câu lặp ≥ 3 lần (lớp 1), dữ liệu ≤ 5 KB
const sctx = { window: {}, console }; vm.createContext(sctx);
const dir = path.join(ROOT, 'js/en-scenes'); for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.js')) : []) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), sctx);
const SC = sctx.window.EN_SCENES || {};
const esrc = fs.readFileSync(path.join(ROOT, 'js/english-scene.js'), 'utf8');
const ACTS = JSON.parse(esrc.match(/ACTS:(\[[^\]]*\])/)[1].replace(/'/g, '"')), BGS = JSON.parse(esrc.match(/BGS:(\[[^\]]*\])/)[1].replace(/'/g, '"'));
for (const t of EN_TOPICS) { const sc = SC[t.id], tag = { topic: t.id, kind: 'scene' };
  if (!sc) { out.push({ ...tag, text: '', issue: 'chưa có hoạt cảnh' }); continue; }
  const allow = allowOf(t), mn = t.lvl === 'mn', bytes = Buffer.byteLength(JSON.stringify(sc));
  // phim (kind:'film', PHIM0 bản 201): số điểm dừng, số câu, độ dài, dung lượng… do tools/en_film_check.mjs kiểm; ở đây chỉ còn kiểm từ vượt cấp
  if (sc.kind === 'film') { const beats = (sc.scenes || []).flatMap(x => x.beats || []);
    const texts = beats.flatMap(b => [b.say, b.ask, b.yes, b.wait, b.narr, ...(b.sing || [])].filter(Boolean));
    for (const text of texts) for (const sent of text.split(/(?<=[.!?])\s+/)) for (const w of sent.toLowerCase().replace(/[’]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || []) {
      if (allow(w) || sc.keys.some(k => k === w || k.split(' ').includes(w)) || (w.includes("'") && w.split("'").every(x => allow(x) || x === 's' || x === 'm'))) continue;
      const c = cefrOf(w); out.push({ ...tag, text: sent, word: w, issue: c === 'A1' ? 'từ A1 ngoài từ chủ đề' : 'vượt cấp', level: c || 'không có trong CEFR-J', warn: c === 'A1' }); }
    continue; }
  if (bytes > 5120) out.push({ ...tag, text: sc.id, issue: `dữ liệu ${bytes} byte (> 5 KB)` });
  if (!BGS.includes(sc.bg)) out.push({ ...tag, text: sc.bg, issue: 'nền không có trong bộ máy' });
  const asks = sc.beats.filter(b => b.ask).length; if (asks < 2 || asks > 4) out.push({ ...tag, text: sc.id, issue: `${asks} điểm dừng (cần 2–4)` });
  if (sc.beats.length < 5 || sc.beats.length > 8) out.push({ ...tag, text: sc.id, issue: `${sc.beats.length} câu thoại (cần 5–8)` });
  const texts = sc.beats.flatMap(b => [b.say, b.ask, b.yes].filter(Boolean)), all = texts.join(' ').toLowerCase();
  for (const k of sc.keys) if (!all.includes(k)) out.push({ ...tag, text: k, issue: 'từ khoá không có trong thoại' });
  if (sc.keys.length !== 3) out.push({ ...tag, text: sc.keys.join(','), issue: 'cần đúng 3 từ khoá' });
  for (const b of sc.beats) { if (b.act && !ACTS.includes(String(b.act).split(':')[0])) out.push({ ...tag, text: b.act, issue: 'động tác không có trong bộ máy' });
    if (b.ask && !sc.keys.includes(b.tap)) out.push({ ...tag, text: b.ask, issue: 'điểm dừng phải hỏi một từ khoá' }); }
  if (!mn && t.story.rep) { const n = texts.filter(x => x.toLowerCase().includes(t.story.rep.toLowerCase())).length; if (n < 3) out.push({ ...tag, text: t.story.rep, issue: `mẫu câu chỉ lặp ${n} lần trong cảnh (cần ≥ 3)` }); }
  for (const text of texts) for (const sent of text.split(/(?<=[.!?])\s+/)) {
    const toks = sent.toLowerCase().replace(/[’]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || [];
    if (toks.length > (mn ? 5 : 7)) out.push({ ...tag, text: sent, issue: `câu dài ${toks.length} từ (${mn ? 'mầm non ≤ 5' : 'lớp 1 ≤ 7'})` });
    for (const w of toks) { if (allow(w) || (w.includes("'") && w.split("'").every(x => allow(x) || x === 's' || x === 'm'))) continue;
      const c = cefrOf(w); out.push({ ...tag, text: sent, word: w, issue: c === 'A1' ? 'từ A1 ngoài từ chủ đề' : 'vượt cấp', level: c || 'không có trong CEFR-J', warn: c === 'A1' }); } } }
// bản 187 (L0/P0/R0): quét bộ câu lớp 6–12 trong js/english.js – không dạng không có thật, không câu áp lực thi cử,
// không tên người thật còn sống / đương thời; người thật đã mất từ lâu phải có real:'năm sinh–năm mất' (nhãn 👤 Người thật)
{ const ej = fs.readFileSync(path.join(ROOT, 'js/english.js'), 'utf8').split(/\r?\n/);
  const BAD = /\b(goed|winned|teached|hoter|expensiver|peacefuler|crowdeder|simplier|carefullier|quicklier|fastly|gooder|foots|coler|collor|coluor|mays|her's|your's|more earlier|more narrow|most tall|most smart|is may|may to|is collect|they does|I does|needn't to|mustn't to|using to|was use to|am not I|isn't I|must you to|to not being|cut off of|cut down in|convenience's)\b/i;
  const EXAM = /\b(fail|pass) the exam\b/i;
  const LIVING = /\b(My Tam|Tom Hanks|Trinh Cong Son|VTV1|Animal Planet|Chu Van An)\b/;
  const REAL = /\b(Graham Bell|Edison|Einstein|Newton|Marie Curie|Darwin|Galileo|Beethoven|Mozart|Shakespeare|Nguyen Du|Florence Nightingale|Wright brothers)\b/;
  let on = false;
  ej.forEach((ln, i) => {
    if (/^const ENG(6|7|8|9|10|11|12)_[A-Z]+ = dlg4/.test(ln) || /^const (USEDTO|REPORTED|TAGS|INVERSION|MODALS|WISH|COND|PASSIVE|TENSES) = bank/.test(ln)) on = true;
    if (!on) return; if (/\]\]\s*(,\s*'[^']*')?\);\s*$/.test(ln)) on = false;
    const tag = { topic: 'english.js:' + (i + 1), kind: 'bank' };
    const strs = ln.replace(/\\'/g, '’').match(/'[^']*'|"[^"]*"/g) || [];
    for (const q of strs) { const t = q.slice(1, -1).replace(/’/g, "'"); if (BAD.test(t)) out.push({ ...tag, text: t, issue: 'dạng không có thật: ' + t.match(BAD)[0] }); }
    if (EXAM.test(ln)) out.push({ ...tag, text: ln.trim().slice(0, 80), issue: 'câu áp lực thi cử' });
    if (LIVING.test(ln)) out.push({ ...tag, text: ln.trim().slice(0, 80), issue: 'tên người thật / thương hiệu: ' + ln.match(LIVING)[0] });
    if (REAL.test(ln) && !/real:'\d{4}–\d{4}'/.test(ln)) out.push({ ...tag, text: ln.trim().slice(0, 80), issue: 'người thật thiếu real:\'năm sinh–năm mất\'' });
    if (/real:/.test(ln) && !REAL.test(ln)) out.push({ ...tag, text: ln.trim().slice(0, 80), issue: 'real: gắn cho nhân vật không có trong danh sách người thật đã kiểm' });
  });
}
const errors = out.filter(x => !x.warn);
if (process.argv.includes('--json')) console.log(JSON.stringify({ errors, warnings: out.filter(x => x.warn) }));
else {
  for (const x of out) console.log(`${x.warn ? '⚠️ ' : '❌'} [${x.topic}/${x.kind}] ${x.word ? `"${x.word}" (${x.level}) ` : ''}${x.issue} – ${x.text}`);
  console.log(errors.length ? `❌ ${errors.length} lỗi` : `✅ không có từ vượt cấp (${EN_TOPICS.length} chủ đề, ${out.length} cảnh báo từ hình A1)`);
}
process.exit(errors.length ? 1 : 0);
