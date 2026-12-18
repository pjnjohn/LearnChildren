// 🍿 PHIM1 (bản 200): kiểm phim tiếng Anh theo "Luật theo giai đoạn" (docs/superpowers/plans/2026-12-18-rap-phim-tieng-anh.md).
// Đọc mọi tệp js/en-scenes/*.js (hoặc các tệp cho bằng --file), kiểm từng phim:
//   độ phủ từ đã biết, số lần nghe từ đích (gộp số nhiều; phim bộ cộng dồn theo series), số lần hình lên màn (mầm non, lớp 1–3),
//   số điểm dừng, câu dài nhất, thời lượng ước tính, dung lượng, act/cast/bg có trong bộ máy, từ của nhịp do có cử chỉ, tips 1–3 câu.
// Dùng: node tools/en_film_check.mjs [--json] [--file a.js --file b.js]   → mã thoát 1 nếu có lỗi.
// Danh sách từ: CEFR-J Wordlist 1.5 (Tono Laboratory, TUFS) – tools/data/cefrj/ (xem LICENSE.txt). Dùng chung cách tách từ với tools/en_check.mjs.
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), JSONOUT = args.includes('--json');
const files = []; args.forEach((a, i) => { if (a === '--file' && args[i + 1]) files.push(path.resolve(args[i + 1])); });

/* từ của chủ đề (như en_check) */
const ctx = { console }; vm.createContext(ctx);
const src = fs.readFileSync(path.join(ROOT, 'js/english-world.js'), 'utf8').replace(/^'use strict';/, '').replace(/^const (EN_TOPICS|EN_MN_FUNC|EN_G1_FUNC) =/gm, 'var $1 =');
vm.runInContext(src.split('const enwStory')[0], ctx);
const { EN_TOPICS, EN_MN_FUNC } = ctx; const EN_G1_FUNC = ctx.EN_G1_FUNC || [];
const byId = Object.fromEntries(EN_TOPICS.map(t => [t.id, t]));
const lv = {};
for (const line of fs.readFileSync(path.join(ROOT, 'tools/data/cefrj/cefrj-vocabulary-profile-1.5.csv'), 'utf8').split(/\r?\n/).slice(1)) {
  const [hw, , cefr] = line.split(','); if (!hw || !cefr) continue;
  for (const w of hw.toLowerCase().split('/')) { const k = w.trim(); if (k && (!lv[k] || cefr < lv[k])) lv[k] = cefr; }
}
const base = w => [w, w.replace(/ies$/, 'y'), w.replace(/es$/, ''), w.replace(/s$/, '')];
const cefrOf = w => { for (const b of base(w)) if (lv[b]) return lv[b]; return null; };
const SOUNDS = new Set(['meow', 'woof', 'quack', 'moo', 'ribbit', 'oink', 'tweet', 'yum', 'oh', 'wow', 'yay', 'hmm']);
const NAMES = new Set(['fox', 'bear', 'bunny', 'nam', 'mai']);
const allowOf = t => { const g1 = t.lvl !== 'mn';
  const S = [t, ...(t.recycle || []).map(id => byId[id]).filter(Boolean)];
  const tw = new Set(S.flatMap(x => x.words.flatMap(w => [w[1], ...String(w[2]).split(/\s+/)])).concat(g1 ? (t.patterns || []).join(' ').split(/\s+/) : [])
    .flatMap(s => s.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []));
  tw.add(t.en.toLowerCase().split(' ').pop());
  return w => tw.has(w) || base(w).some(b => tw.has(b)) || EN_MN_FUNC.includes(w) || SOUNDS.has(w) || NAMES.has(w) || (g1 && EN_G1_FUNC.includes(w)); };

/* bộ máy: ACTS, BGS, CAST */
const esrc = fs.readFileSync(path.join(ROOT, 'js/english-scene.js'), 'utf8');
const arr = re => JSON.parse(esrc.match(re)[1].replace(/'/g, '"'));
const ACTS = arr(/ACTS:(\[[^\]]*\])/), BGS = arr(/BGS:(\[[^\]]*\])/);
const CAST = Object.keys(Function('return ' + esrc.match(/CAST:(\{[^}]*\})/)[1])());

/* luật theo giai đoạn */
const RULES = {
  mn:   { name: 'mầm non',  keys: [4, 6], hear: 8, pics: 3, cover: 1, stops: [6, 10], len: 5,  wpm: 75,  min: [3, 5],  kb: 6 },
  g13:  { name: 'lớp 1–3',  keys: [1, 8], hear: 8, pics: 3, cover: 1, stops: [5, 8],  len: 7,  wpm: 90,  min: [4, 8],  kb: 8 },
  g45:  { name: 'lớp 4–5',  keys: [5, 8], hear: 3, serie: 7, cover: 0.98, cefr: 'A1', stops: [1, 3], len: 12, wpm: 100, min: [3, 5], kb: 8 },
  g69:  { name: 'lớp 6–9',  keys: [5, 8], hear: 3, serie: 7, cover: 0.96, cefr: 'A2', stops: [1, 2], choose: 1, len: 16, wpm: 120, min: [5, 7], kb: 10 },
  g1012:{ name: 'lớp 10–12', keys: [6, 10], hear: 3, cover: 0.95, cefr: 'B1', stops: [0, 1], len: 22, wpm: 150, min: [6, 10], kb: 10 } };
const phaseOf = l => l === 'mn' ? 'mn' : +l <= 3 ? 'g13' : +l <= 5 ? 'g45' : +l <= 9 ? 'g69' : 'g1012';
const lenOf = l => l === 'mn' ? 5 : +l === 1 ? 7 : +l <= 3 ? 9 : RULES[phaseOf(l)].len;

/* nạp phim */
const sctx = { window: {}, console }; vm.createContext(sctx);
const dir = path.join(ROOT, 'js/en-scenes');
const list = files.length ? files : (fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => path.join(dir, f)) : []);
for (const f of list) vm.runInContext(fs.readFileSync(f, 'utf8'), sctx);
const FILMS = Object.entries(sctx.window.EN_SCENES || {}).map(([k, v]) => ({ key: k, ...v }));

/* vai: tên gọi của nhân vật, câu gọi tên ("Hello, Mai!", "Thank you, Bear!"), nhân vật trẻ, người thân */
const PNAME = { nam: 'Nam', mai: 'Mai', bear: 'Bear', fox: 'Fox', bunny: 'Bunny' }, PNAME_ALL = new Set(Object.values(PNAME));
const VOC = new RegExp(`(?:,\\s*|\\b(?:Hi|Hello|Bye|Goodbye|Bye-bye|Thank you|Thanks)\\s+)(${[...PNAME_ALL].join('|')})\\b(?!\\s+(?:is|can|has|and|the)\\b)`, 'g');
const KIDS = ['nam', 'mai'], KIN = /\bmy (mother|father|mom|dad|grandma|grandpa|baby sister|baby brother|baby|sister|brother)\b/i;
const toks = s => String(s || '').toLowerCase().replace(/[’]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || [];
const sents = s => String(s || '').split(/(?<=[.!?])\s+/).filter(x => toks(x).length);
const scenesOf = f => Array.isArray(f.scenes) && f.scenes.length ? f.scenes : [{ bg: f.bg, cast: f.cast || ['fox'], beats: f.beats || [] }];
const linesOf = b => [b.say, b.ask, b.yes, b.wait, b.narr, ...(b.sing || []), ...((b.choose || []).map(c => c.say))].filter(Boolean);
const hits = (text, k) => { const T = toks(text), K = k.toLowerCase().split(' ');
  let n = 0; for (let i = 0; i + K.length <= T.length; i++) if (K.every((w, j) => base(T[i + j]).includes(w) || T[i + j] === w)) n++; return n; };

const rows = [], out = [], serieHear = {};
for (const f of FILMS) {
  const t = byId[f.topic], l = f.lvl != null ? f.lvl : t ? t.lvl : 1, P = phaseOf(l), R = RULES[P], tag = { film: f.id || f.key, lvl: l };
  const err = (rule, msg) => out.push({ ...tag, rule, issue: msg });
  const S = scenesOf(f), beats = S.flatMap(s => s.beats || []), lines = beats.flatMap(linesOf), keys = f.keys || [];
  const row = { film: tag.film, lvl: l };
  // từ đích
  if (keys.length < R.keys[0] || keys.length > R.keys[1]) err('keys', `${keys.length} từ đích (cần ${R.keys[0]}–${R.keys[1]})`);
  // số lần nghe
  const hear = Object.fromEntries(keys.map(k => [k, lines.reduce((a, x) => a + hits(x, k), 0)]));
  row.hear = Math.min(...keys.map(k => hear[k]), 99);
  for (const k of keys) { if (hear[k] < R.hear) err('hear', `"${k}" nghe ${hear[k]} lần (cần ≥ ${R.hear})`);
    if (R.serie && f.series) serieHear[f.series + '|' + k] = (serieHear[f.series + '|' + k] || 0) + hear[k]; }
  // số lần hình lên màn
  if (R.pics) { const pic = Object.fromEntries(keys.map(k => [k, 0]));
    for (const b of beats) { const [n, a] = String(b.act || '').split(':'); if (a && ['hold', 'show', 'fly', 'hug', 'eat', 'give', 'touch'].includes(n) && a in pic) pic[a]++;
      if (b.ask && b.tap in pic) pic[b.tap]++; if (b.do && b.do in pic) pic[b.do]++; }
    row.pics = Math.min(...keys.map(k => pic[k]), 99);
    for (const k of keys) if (pic[k] < R.pics) err('pics', `hình "${k}" lên màn ${pic[k]} lần (cần ≥ ${R.pics})`); }
  // độ phủ
  const words = lines.flatMap(toks), keyToks = new Set(keys.flatMap(k => toks(k)).flatMap(base));
  if (R.cover === 1) { const allow = t ? allowOf(t) : () => false;
    const bad = [...new Set(words.filter(w => !(allow(w) || keyToks.has(w) || base(w).some(b => keyToks.has(b)) || (w.includes("'") && w.split("'").every(x => allow(x) || ['s', 'm', 're', 'll', 't'].includes(x))))))];
    row.cover = bad.length ? `${bad.length} từ lạ` : '✔'; if (bad.length) err('cover', `từ vượt cấp: ${bad.slice(0, 8).join(', ')}`); }
  else { const known = words.filter(w => keyToks.has(w) || base(w).some(b => keyToks.has(b)) || SOUNDS.has(w) || NAMES.has(w) || ((c => c && c <= R.cefr)(cefrOf(w.split("'")[0])))), rest = words.filter(w => !(keyToks.has(w) || base(w).some(b => keyToks.has(b))));
    const pc = rest.length ? (known.length - (words.length - rest.length)) / rest.length : 1; row.cover = Math.round(pc * 1000) / 10 + '%';
    if (pc < R.cover) err('cover', `độ phủ từ đã biết ${row.cover} (cần ≥ ${R.cover * 100}%)`); }
  // điểm dừng
  const stops = beats.filter(b => b.ask || b.wait || b.do || b.choose).length, ch = beats.filter(b => b.choose).length; row.stops = stops;
  const smax = R.stops[1] + (R.choose && ch ? Math.min(ch, R.choose) : 0);
  if (stops < R.stops[0] || stops > smax) err('stops', `${stops} điểm dừng (cần ${R.stops[0]}–${smax})`);
  if (ch && (l === 'mn')) err('stops', 'mầm non không có nhịp choose');
  // câu dài
  const maxLen = Math.max(0, ...lines.flatMap(sents).map(x => toks(x).length)); row.len = maxLen;
  if (maxLen > lenOf(l)) err('len', `câu dài ${maxLen} từ (cần ≤ ${lenOf(l)})`);
  // thời lượng ước tính (phút)
  const nLines = beats.filter(b => b.say || b.wait || b.narr || b.ask).length + beats.reduce((a, b) => a + (b.sing || []).length, 0);
  const sec = words.length / R.wpm * 60 + nLines * 2 + stops * 9 + (S.length - 1) * 1, min = Math.round(sec / 6) / 10; row.min = min;
  if (min < R.min[0] || min > R.min[1]) err('time', `ước tính ${min} phút (cần ${R.min[0]}–${R.min[1]})`);
  // GC1 (bản 222): phim dừng hỏi bé ít – cùng cách chọn với EnScene.askPlan: tối đa 2 lần (tập ≤ 4 phút) / 3 lần, cách nhau ≥ 60 giây,
  // không trong 30 giây đầu và 20 giây cuối. Các nhịp khác diễn kiểu không dừng. Phim phải có ít nhất 1 chỗ dừng hợp lệ
  { const wpm = l === 'mn' ? 90 : 110, tl = []; let t = 0;
    S.forEach((s, si) => { if (si) t += 1; for (const b of s.beats || []) { tl.push({ b, t }); const L = linesOf(b); t += L.reduce((a, x) => a + String(x).split(/\s+/).filter(Boolean).length, 0) / wpm * 60 + L.length * 2; } });
    const max = t <= 240 ? 2 : 3, rank = b => b.ask ? 0 : b.choose ? 1 : b.do ? 2 : 3, pick = [];
    for (const c of tl.filter(x => (x.b.ask || x.b.wait || x.b.do || x.b.choose) && x.t >= 30 && x.t <= t - 20).sort((a, b) => rank(a.b) - rank(b.b) || a.t - b.t)) { if (pick.length >= max) break; if (pick.every(p => Math.abs(p.t - c.t) >= 60)) pick.push(c); }
    row.ask = pick.length; if (!pick.length) err('ask', 'không có chỗ dừng hỏi hợp lệ (sau 30 giây đầu, trước 20 giây cuối)'); }
  // dung lượng
  const kb = Math.round(Buffer.byteLength(JSON.stringify(f)) / 102.4) / 10; row.kb = kb; if (kb > R.kb) err('size', `${kb} KB (cần ≤ ${R.kb} KB)`);
  // bộ máy
  for (const s of S) { if (!BGS.includes(s.bg)) err('engine', `nền "${s.bg}" không có trong bộ máy`);
    for (const c of s.cast || []) if (!CAST.includes(c)) err('engine', `nhân vật "${c}" không có trong bộ máy`); }
  for (const b of beats) { if (b.act && !ACTS.includes(String(b.act).split(':')[0])) err('engine', `động tác "${b.act}" không có trong bộ máy`);
    if (b.ask && !keys.includes(b.tap) && !(f.props && b.tap in f.props)) err('engine', `điểm dừng "${b.ask}" hỏi từ không có hình`);
    if (b.do) { const w = t && [t, ...(t.recycle || []).map(id => byId[id]).filter(Boolean)].flatMap(x => x.words).find(x => x[1] === b.do); if (!w || !w[4]) err('engine', `nhịp do "${b.do}" chưa có cử chỉ (enGest)`); } }
  // lớp 1–3: mẫu câu của chủ đề (story.rep) lặp ≥ 3 lần trong phim
  if (P === 'g13' && t && t.story && t.story.rep) { const n = lines.filter(x => x.toLowerCase().includes(t.story.rep.toLowerCase())).length; if (n < 3) err('rep', `mẫu câu "${t.story.rep}" lặp ${n} lần (cần ≥ 3)`); }
  // vai (bản 201): người nói không gọi chính mình, chỉ gọi người có trong cảnh; "my mother/father…" chỉ nhân vật trẻ nói
  for (const s of S) { const cast = s.cast || [];
    for (const b of s.beats || []) { const who = b.who, mine = PNAME[who];
      const said = [b.say, b.ask, b.yes, b.narr].filter(Boolean), all = [...said, b.wait].filter(Boolean);
      for (const text of all) for (const m of text.matchAll(VOC)) { const id = m[1].toLowerCase();
        if (!cast.includes(id)) err('cast-ref', `${who || '?'} gọi "${m[1]}" mà ${m[1]} không có trong cảnh (${cast.join(', ')}) – "${text}"`); }
      if (!who) continue;
      for (const text of said) {
        if (mine) for (const m of text.matchAll(VOC)) if (m[1] === mine) err('speaker-self', `${who} tự gọi tên mình – "${text}"`);
        for (const m of text.matchAll(/\bI'm ([A-Z][a-z]+)/g)) if (PNAME_ALL.has(m[1]) && m[1] !== mine) err('speaker-self', `${who} nói "I'm ${m[1]}" – "${text}"`);
        if (!KIDS.includes(who) && KIN.test(text)) err('kin-owner', `${who} nói "${text.match(KIN)[0]}" (chỉ Nam, Mai nói "my mother/father…")`); } } }
  // PHIM3b (bản 206): trò nói nhầm chỉ dùng từ đã quen – câu "nói nhầm" không chứa từ đích của phim, tối đa 3 lần mỗi phim
  const mix = beats.filter(b => /nói nhầm/.test(b.vi || ''));
  if (mix.length > 3 && l !== 'mn') err('mix', `${mix.length} lần nói nhầm (tối đa 3)`);
  const known = new Set(FILMS.filter(x => x.topic === f.topic && x !== f && (x.ep || 0) < (f.ep || 0) && x.series === f.series || x.topic === f.topic && x.key === f.topic).filter(x => x !== f).flatMap(x => x.keys || []));
  for (const b of mix) for (const k of keys) if (!known.has(k) && [b.say, b.wait].filter(Boolean).some(x => hits(x, k))) err('mix', `câu nói nhầm dùng từ đích "${k}" – "${b.say || b.wait}"`);
  // tips
  const tips = f.tips || []; if (tips.length < 1 || tips.length > 3) err('tips', `${tips.length} gợi ý cho bố mẹ (cần 1–3)`);
  row.ok = !out.some(x => x.film === tag.film); rows.push(row);
}
// phim bộ lớp 4–9: cộng dồn theo series ≥ 7
for (const [k, n] of Object.entries(serieHear)) { const [s, w] = k.split('|'), f = FILMS.find(x => x.series === s), R = RULES[phaseOf(f.lvl != null ? f.lvl : (byId[f.topic] || {}).lvl)];
  if (R.serie && n < R.serie) out.push({ film: 'series:' + s, rule: 'hear', issue: `"${w}" nghe ${n} lần trong cả bộ (cần ≥ ${R.serie})` }); }

if (JSONOUT) console.log(JSON.stringify({ rows, errors: out }));
else {
  console.log('phim'.padEnd(22) + 'lớp  nghe hình phủ     dừng câu  phút  KB');
  for (const r of rows) console.log(`${r.ok ? '✔' : '❌'} ${String(r.film).padEnd(20)}${String(r.lvl).padEnd(5)}${String(r.hear).padEnd(5)}${String(r.pics ?? '–').padEnd(5)}${String(r.cover).padEnd(9)}${String(r.stops).padEnd(5)}${String(r.len).padEnd(5)}${String(r.min).padEnd(6)}${r.kb}`);
  for (const x of out) console.log(`❌ [${x.film}] ${x.rule}: ${x.issue}`);
  console.log(out.length ? `❌ ${out.length} lỗi` : `✅ ${rows.length} phim đạt chuẩn`);
}
process.exit(out.length ? 1 : 0);
