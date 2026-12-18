/* GC1: danh sách lời cấm cho bạn đồng hành – quét chuỗi thoại của bạn đồng hành (danh sách FILES).
   Bắt: nhân vật buồn / nhớ / cần bé khi bé rời đi, níu kéo ("đừng đi"), "bỏ cuộc", "cô đơn", "chỉ hôm nay", "mau lên", đếm ngược thời gian.
   Chạy: node tools/companion_lint.mjs  (thoát mã 1 nếu có lời cấm). Lời nào thật sự cần (ví dụ truyện có nhân vật cô đơn) thì thêm "lint-ok" vào cùng dòng. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const BANNED = [
  [/đừng\s+(đi|bỏ|rời)/i, 'níu kéo bé ở lại'],
  [/bỏ\s+cuộc/i, '"bỏ cuộc"'],
  [/cô\s+đơn/i, '"cô đơn"'],
  [/chỉ\s+(còn\s+)?hôm\s+nay/i, '"chỉ hôm nay"'],
  [/mau\s+lên/i, '"mau lên"'],
  [/nhanh\s+lên\s+kẻo/i, 'hối thúc'],
  [/còn\s+\d+\s+(phút|giây)/i, 'đếm ngược thời gian'],
  [/(nhớ|buồn|khóc)[^.!?]{0,24}khi\s+(con|bé)\s+(đi|rời|tắt|không\s+chơi|không\s+quay)/i, 'nhân vật buồn / nhớ khi bé rời đi'],
  [/nhớ\s+(con|bé)\s+(lắm|quá|nhiều)/i, 'nhân vật nhớ bé'],
  [/(cần|chờ)\s+(con|bé)\s+(quay\s+lại|lắm)/i, 'nhân vật cần bé quay lại'],
  [/don'?t\s+(go|leave)/i, '"don\'t go"'],
  [/give\s+up/i, '"give up"'],
  [/\blonely\b/i, '"lonely"'],
  [/only\s+today/i, '"only today"'],
  [/hurry\s+up/i, '"hurry up"'],
  [/miss(ed)?\s+you/i, '"miss you"'],
  [/\b\d+\s+(minutes?|seconds?)\s+left\b/i, 'đếm ngược thời gian'],
  [/(sad|cry)\s+(when|if)\s+you\s+(go|leave)/i, 'nhân vật buồn khi bé rời đi'],
];

/* chỉ lấy chuỗi trong code (bỏ chú thích) */
export function strings(src){
  const out=[]; let i=0, line=1; const n=src.length;
  while(i<n){ const c=src[i], d=src[i+1];
    if(c==='\n'){ line++; i++; continue; }
    if(c==='/' && d==='/'){ while(i<n && src[i]!=='\n') i++; continue; }
    if(c==='/' && d==='*'){ i+=2; while(i<n && !(src[i]==='*' && src[i+1]==='/')){ if(src[i]==='\n') line++; i++; } i+=2; continue; }
    if(c==='"' || c==="'" || c==='`'){ const q=c, l0=line; let s=''; i++; while(i<n && src[i]!==q){ if(src[i]==='\\'){ s+=src[i+1]; i+=2; continue; } if(src[i]==='\n'){ line++; if(q!=='`') break; } s+=src[i]; i++; } i++; out.push({s, line:l0}); continue; }
    i++; }
  return out;
}

/* lời của bạn đồng hành (nhân vật nói với bé): gấu, cáo, phim, phòng, nghỉ, thưởng, bài hát. Truyện kể và câu hỏi bài học không quét
   (truyện có thể có nhân vật buồn; "không bỏ cuộc" trong truyện là bài học) */
export const FILES = ['core.js', 'main.js', 'home.js', 'map-world.js', 'corner.js', 'home-room.js', 'rest.js', 'reward.js', 'cando.js', 'chapter.js', 'path.js',
  'english-scene.js', 'english-world.js', 'season.js', 'songs.js', 'songs-vn.js', 'songs-world.js', 'songs-kids2.js', 'en-scenes/*'];
export function lint(root){
  const hits=[], js=path.join(root, 'js'), list=[];
  for(const f of FILES){ if(f.endsWith('/*')){ const d=path.join(js, f.slice(0, -2)); if(fs.existsSync(d)) fs.readdirSync(d).filter(x=>/\.(m?js|json)$/.test(x)).forEach(x=>list.push(f.slice(0, -1)+x)); } else if(fs.existsSync(path.join(js, f))) list.push(f); }
  for(const f of list){ const src=fs.readFileSync(path.join(js, f), 'utf8'), lines=src.split('\n');
    for(const {s, line} of strings(src)){ for(const [re, why] of BANNED){ if(re.test(s) && !/lint-ok/.test(lines[line-1] || '')) hits.push({file:'js/'+f, line, why, text:s.slice(0, 90)}); } } }
  return hits;
}

if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), hits=lint(root);
  hits.forEach(h=>console.log(`${h.file}:${h.line}  [${h.why}]  ${h.text}`));
  console.log(hits.length ? `❌ ${hits.length} lời cấm` : '✅ không có lời cấm'); process.exit(hits.length ? 1 : 0);
}
