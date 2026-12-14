/* Chạy bộ test tích hợp trên nhiều trình duyệt cùng lúc cho nhanh.
   node tests/parallel.mjs [số luồng = 3] [lọc tên]
   - Chia bài theo thời gian chạy lần trước (tests/durations.json) để các luồng xong gần cùng lúc.
   - Mỗi luồng là một tiến trình tests/integration.mjs riêng: máy chủ, cổng và hồ sơ Chrome riêng, nên không đụng nhau.
   - Bài lỗi được chạy lại MỘT lần, từng bài một (máy bận vì chạy song song có thể làm trượt các bài đo thời gian).
     Bài đạt ở lần chạy lại được ghi riêng trong báo cáo, không trộn với bài đạt ngay. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url)), SUITE = path.join(DIR, 'integration.mjs'), DUR = path.join(DIR, 'durations.json');
const N = Math.max(1, Math.min(6, +process.argv[2] || 3)), FILTER = process.argv[3] || '';
// tên bài lấy từ chính bộ test (có bài sinh ra trong vòng lặp nên không đọc từ mã nguồn được)
const names = await new Promise(res => { let o = ''; const c = spawn(process.execPath, [SUITE], { env: { ...process.env, LIST_TESTS: '1' }, stdio: ['ignore', 'pipe', 'ignore'] });
  c.stdout.setEncoding('utf8'); c.stdout.on('data', d => o += d); c.on('exit', () => setTimeout(() => { const m = o.match(/^TESTS=(.*)$/m); res(m ? JSON.parse(m[1]) : []); }, 300)); });
let dur = {}; try { dur = JSON.parse(fs.readFileSync(DUR, 'utf8')); } catch (e) {}
// IDS="3,7,9": chỉ chạy các bài có số thứ tự này (song song)
const PICK = process.env.IDS ? new Set(process.env.IDS.split(',').map(Number)) : null;
const ids = names.map((n, i) => i).filter(i => (!FILTER || names[i].includes(FILTER)) && (!PICK || PICK.has(i)));
if (!ids.length) { console.log('Không có bài nào khớp.'); process.exit(1); }
// chia: bài dài nhất trước, bỏ vào luồng đang nhẹ nhất
const bins = Array.from({ length: Math.min(N, ids.length) }, () => ({ ids: [], sum: 0 }));
const cost = i => Math.max(1, dur[names[i]] ?? 20);   // bài 0 giây vẫn tính 1 để không dồn hết vào một luồng
for (const i of ids.slice().sort((a, b) => cost(b) - cost(a))) { const b = bins.reduce((m, x) => x.sum < m.sum ? x : m); b.ids.push(i); b.sum += cost(i); }

function run(list, tag) {
  return new Promise(res => {
    const out = { pass: [], fail: [], text: '' };
    const c = spawn(process.execPath, [SUITE], { env: { ...process.env, SHARD_IDS: list.length ? list.join(',') : '-1' }, stdio: ['ignore', 'pipe', 'pipe'] });
    let buf = '';
    const line = l => { out.text += l + '\n';
      const ok = l.match(/^✅ (.*)  \(([\d.]+)s\)$/); if (ok) { out.pass.push(ok[1]); dur[ok[1]] = +ok[2]; process.stdout.write(`[${tag}] ✅ ${ok[1].slice(0, 90)}\n`); return; }
      const bad = l.match(/^❌ (?!\d+ đạt)(.*)$/); if (bad) { out.fail.push(bad[1]); process.stdout.write(`[${tag}] ❌ ${bad[1].slice(0, 90)}\n`); return; }
      if (/^      \S/.test(l) && out.fail.length) process.stdout.write(`[${tag}] ${l.slice(0, 300)}\n`); };
    const feed = d => { buf += d; let k; while ((k = buf.indexOf('\n')) >= 0) { line(buf.slice(0, k).replace(/\r$/, '')); buf = buf.slice(k + 1); } };
    c.stdout.setEncoding('utf8'); c.stderr.setEncoding('utf8'); c.stdout.on('data', feed); c.stderr.on('data', feed);
    // 'exit' chứ không phải 'close': trên Windows các tiến trình con của Chrome còn giữ ống dẫn một lúc sau khi bộ test đã thoát
    c.on('exit', code => setTimeout(() => { if (buf) line(buf); out.code = code; res(out); }, 400));
  });
}
const t0 = Date.now();
console.log(`${ids.length} bài, ${bins.length} luồng (ước ${bins.map(b => Math.round(b.sum / 60) + "'").join(' / ')})`);
const rs = await Promise.all(bins.map((b, k) => run(b.ids.slice().sort((x, y) => x - y), k + 1)));
const pass = rs.flatMap(r => r.pass), fail = rs.flatMap(r => r.fail), seen = new Set([...pass, ...fail]);
const lost = ids.map(i => names[i]).filter(n => !seen.has(n));          // luồng chết giữa chừng: bài chưa kịp chạy cũng phải chạy lại
let retried = [], still = [];
const again = [...fail, ...lost];
if (again.length) {
  console.log(`\nChạy lại ${again.length} bài, từng bài một…`);
  const r2 = await run(again.map(n => names.indexOf(n)).filter(i => i >= 0), 'lại');
  retried = r2.pass; still = again.filter(n => !r2.pass.includes(n));
}
try { fs.writeFileSync(DUR, JSON.stringify(Object.fromEntries(Object.entries(dur).filter(([n]) => names.includes(n)).sort()), null, 0)); } catch (e) {}
const sec = Math.round((Date.now() - t0) / 1000);
console.log(`\n${still.length ? '❌' : '✅'} ${pass.length} đạt ngay` + (retried.length ? `, ${retried.length} đạt khi chạy lại` : '') + `, ${still.length} lỗi — ${Math.floor(sec / 60)} phút ${sec % 60} giây, ${bins.length} luồng`);
if (retried.length) console.log('Đạt khi chạy lại (lần đầu lỗi lúc chạy song song):\n' + retried.map(n => '  · ' + n.slice(0, 110)).join('\n'));
if (still.length) console.log('Vẫn lỗi:\n' + still.map(n => '  · ' + n.slice(0, 110)).join('\n'));
process.exit(still.length ? 1 : 0);
