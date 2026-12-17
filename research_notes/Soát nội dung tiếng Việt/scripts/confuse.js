// Tìm cặp hai tiếng có biến thể s/x, ch/tr, d/gi/r, l/n, hỏi/ngã, an/ang, at/ac... cùng xuất hiện trong app → dấu hiệu viết sai một bên
const fs=require('fs'), path=require('path');
const ROOT='D:/Document/MyData/2026/AI/LearnChildren/js/';
const VI=/[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i;
const files=fs.readdirSync(ROOT).filter(f=>f.endsWith('.js'));
const key=s=>{ let t=s.toLowerCase().normalize('NFD').replace(/\u0303/g,'\u0309').normalize('NFC');
  t=t.replace(/^(tr|ch)/,'C').replace(/^(gi|d|r)/,'D').replace(/^[sx]/,'S').replace(/^[ln]/,'L');
  t=t.replace(/(n|ng)$/,'N').replace(/(t|c)$/,'T');
  return t; };
const big=new Map();
for(const f of files){ const src=fs.readFileSync(ROOT+f,'utf8'); const lines=src.split('\n');
  lines.forEach((l,i)=>{ for(const m of l.matchAll(/(['"`])((?:\\.|(?!\1).)*?)\1/g)){ const s=m[2]; if(!VI.test(s)) continue;
    const ws=s.replace(/<[^>]*>/g,' ').split(/[^\p{L}\u0300-\u036f]+/u).filter(Boolean);
    for(let k=0;k+1<ws.length;k++){ const b=(ws[k]+' '+ws[k+1]).toLowerCase(); if(!VI.test(b)) continue; const K=key(ws[k])+' '+key(ws[k+1]); if(!big.has(K)) big.set(K,new Map()); const g=big.get(K); if(!g.has(b)) g.set(b,[]); g.get(b).push(f+':'+(i+1)); } } }); }
const out=[];
for(const [K,g] of big) if(g.size>1){ out.push([...g].map(([b,w])=>`${b} (${w.length}: ${w.slice(0,3).join(',')})`).join('  ||  ')); }
console.log(out.join('\n'));
