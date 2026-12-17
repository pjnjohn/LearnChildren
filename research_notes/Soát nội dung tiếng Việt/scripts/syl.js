// Bộ kiểm âm tiết tiếng Việt theo luật ghép chữ (phonotactics) + quy tắc c/k/q, g/gh, ng/ngh + vị trí dấu thanh
const TONE_MARKS = {'\u0300':'huyền','\u0301':'sắc','\u0309':'hỏi','\u0303':'ngã','\u0323':'nặng'};
const ONSETS = ['ngh','ng','nh','ch','tr','th','kh','ph','gh','gi','qu','b','c','d','đ','g','h','k','l','m','n','p','r','s','t','v','x'];
const RIMES = new Set(`a e ê i y o ô ơ u ư
ai ao au ay âu ây eo êu ia iu iêu yêu oa oai oay oe oeo oi ôi ơi ua uây ui uôi uơ uy uya uyu ưa ưi ươi ưu ươu uê
am an ang anh ap at ac ach ăm ăn ăng ăp ăt ăc âm ân âng âp ât âc
em en eng ep et ec êm ên ênh êp êt êch im in inh ip it ich
iêm iên iêng iêp iêt iêc yêm yên yêt
om on ong op ot oc oong ooc ôm ôn ông ôp ôt ôc ơm ơn ơp ơt
um un ung up ut uc uôm uôn uông uôt uôc ưng ưt ưc ưm ưn ươm ươn ương ươp ươt ươc
oam oan oang oanh oap oat oac oach oăm oăn oăng oăt oăc oen oet oem oong
uân uâng uât uyên uyêt uynh uych uyt uyp uênh uêch uyn`.split(/\s+/));
// vị trí nguyên âm mang dấu theo kiểu mới (QĐ chính tả: dấu đặt ở âm chính) — trả về chỉ số trong vần
function newTonePos(rime){
  const V='aăâeêioôơuưy';
  const vs=[...rime].map((c,i)=>V.includes(c)?i:-1).filter(i=>i>=0);
  if(vs.length===1) return vs[0];
  const hasCoda = !V.includes(rime[rime.length-1]);
  const special = {ia:0,iu:0,ua:0,ưa:0,ui:0,ưi:0,ưu:0,ai:0,ao:0,au:0,ay:0,âu:0,ây:0,eo:0,êu:0,oi:0,ôi:0,ơi:0,
    oa:1,oe:1,uy:1,uê:1,uơ:1,iêu:1,yêu:1,uôi:1,ươi:1,ươu:1,oai:1,oay:1,uây:1,uyu:1,oeo:1,uya:1,oo:1};
  const vpart = rime.slice(vs[0], vs[vs.length-1]+1);
  if(!hasCoda && vpart in special) return vs[special[vpart]];
  if(hasCoda){ // dấu ở nguyên âm cuối cùng trước phụ âm cuối (oan→a, uyên→ê, iêng→ê, ươc→ơ, uân→â, oong→o thứ hai)
    return vs[vs.length-1]; }
  return vs[vs.length-1];
}
function analyze(tokRaw){
  const tok = tokRaw.normalize('NFC');
  const low = tok.toLowerCase();
  const nfd = low.normalize('NFD');
  let base='', tones=[], pos=-1;
  // giữ dấu mũ/móc/trăng (\u0302 \u0306 \u031b) và đ; bỏ dấu thanh
  for(const ch of nfd){
    if(TONE_MARKS[ch]){ tones.push(TONE_MARKS[ch]); pos=[...base.normalize('NFC')].length-1; continue; }
    base+=ch;
  }
  base=base.normalize('NFC');
  const res={tok, base, tone:tones[0]||'ngang', errs:[]};
  if(tones.length>1) res.errs.push('nhiều dấu thanh');
  if(!/^[a-zăâđêôơư]+$/.test(base)){ res.errs.push('ký tự lạ'); return res; }
  let on='';
  for(const o of ONSETS) if(base.startsWith(o)){ on=o; break; }
  let rime=base.slice(on.length);
  let rs=on.length; if(on==='gi'){ if(rime==='' || !/^[aăâeêioôơuưy]/.test(rime) || (/^ê/.test(rime) && RIMES.has('i'+rime))){ rime='i'+rime; rs=1; } }
  if(on==='qu' && rime==='') res.errs.push('qu thiếu vần');
  if(on==='q') res.errs.push('q không có u');
  if(on===''&& base.startsWith('q')) res.errs.push('q lẻ');
  res.on=on; res.rime=rime;
  let rimeOk = RIMES.has(rime);
  if(on==='gi' && !rimeOk && RIMES.has(rime.slice(1))) rimeOk=true;
  if(!rimeOk) res.errs.push('vần không hợp lệ: '+rime);
  const first = rime[0]||'';
  const front = /^[eêi]/.test(rime) || (rime[0]==='y' && rime.length>0 && on==='k');
  if(['k','gh','ngh'].includes(on) && !/^[eêiy]/.test(rime)) res.errs.push(on+' trước '+first);
  if(['c','g','ng'].includes(on) && /^[eêi]/.test(rime) && !(on==='g' && false)) res.errs.push(on+' trước '+first+' (phải '+({c:'k',g:'gh',ng:'ngh'})[on]+')');
  if(on==='c' && /^y/.test(rime)) res.errs.push('c trước y');
  if(rime==='ươ') res.errs.push('ươ không có âm cuối (phải uơ?)');
  if(on==='qu' && /^u/.test(rime)) res.errs.push('quu');
  if(rime==='y' && on && on!=='qu') res.yi='y'; if(rime==='i' && on && ['k','l','m','t','s','h','v','d','n','b','đ','x','r','ch','th','tr','ph'].includes(on)) res.yi='i';
  // vị trí dấu
  if(tones.length===1 && rimeOk){
    const offs = rs;
    const idx = pos - offs; // chỉ số trong vần
    let r = rime; if(on==='gi' && !base.slice(2).startsWith('i') && rime.startsWith('i')) r=rime; 
    const want = newTonePos(r);
    if(idx!==want){
      const V='aăâeêioôơuưy';
      const vp=r.replace(/[^aăâeêioôơuưy]/g,'');
      if(['oa','oe','uy'].includes(r) && idx===0) res.style='cũ';
      else res.errs.push(`dấu sai chỗ (ở ${r[idx]}, nên ở ${r[want]})`);
    } else if(['oa','oe','uy'].includes(r)) res.style='mới';
  }
  return res;
}
module.exports={analyze};
if(require.main===module){
  for(const w of process.argv.slice(2)) console.log(JSON.stringify(analyze(w)));
}
