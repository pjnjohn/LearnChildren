'use strict';
/* =========================================================
   🎼 NHẠC NỀN BẢN 158 – dựng bài hát trong Worker (không làm khựng màn hình)
   Mỗi chủ đề có 3 bài ~1 phút. Bài có vòng hợp âm, đoạn A – B – A', câu nhạc 4 ô nhịp
   (motif – lặp – biến tấu – kết), đệm theo kiểu (rải hợp âm, waltz, chặn), bass và trống nhẹ.
   Nhạc cụ tổng hợp: piano, marimba, chuông (FM), đàn gảy (Karplus–Strong), sáo, đệm nền, bass, trống.
   Nhận {type:'song', id, theme, v, level} → trả {id, buf: WAV 16-bit mono 22050 Hz} (chuyển quyền buffer, không chép).
   ========================================================= */
const SR = 22050;
const SONGS = {
  //           giọng gốc (MIDI), điệu, nhịp/phút, số phách/ô, vòng hợp âm đoạn A và B (bậc trong điệu), nhạc cụ
  calm:      {key:60, mode:'major', bpm:84,  meter:4, A:[[1,6,4,5],[1,4,6,5],[1,5,6,4]], B:[[4,5,3,6],[6,4,1,5],[4,1,5,5]], lead:'piano', acc:'arp',   pad:true,  drums:0},
  sea:       {key:62, mode:'major', bpm:72,  meter:3, A:[[1,4,1,5],[1,6,4,5],[1,5,4,1]], B:[[6,4,1,5],[4,5,6,6],[2,5,1,1]], lead:'pluck', acc:'waltz', pad:true,  drums:0, waves:true},
  forest:    {key:67, mode:'major', bpm:104, meter:4, A:[[1,5,6,4],[1,4,5,1],[1,6,2,5]], B:[[4,1,5,6],[2,5,1,4],[6,5,4,5]], lead:'flute', acc:'pluckarp', pad:false, drums:1, birds:true},
  snow:      {key:65, mode:'major', bpm:92,  meter:3, A:[[1,4,1,5],[1,6,2,5],[1,3,4,5]], B:[[6,2,5,1],[4,5,3,6],[2,5,1,1]], lead:'bell',  acc:'waltz', pad:true,  drums:0},
  night:     {key:57, mode:'minor', bpm:66,  meter:3, A:[[1,6,3,7],[1,4,6,5],[1,7,6,5]], B:[[6,7,1,1],[4,5,1,1],[3,6,4,5]], lead:'piano', acc:'waltz', pad:true,  drums:0},
  bouncy:    {key:60, mode:'major', bpm:116, meter:4, A:[[1,4,5,1],[1,6,4,5],[1,5,4,5]], B:[[4,5,6,1],[6,4,5,1],[4,4,5,5]], lead:'marimba', acc:'block', pad:false, drums:2},
  adventure: {key:62, mode:'dorian', bpm:108, meter:4, A:[[1,7,6,7],[1,4,7,1],[1,6,7,1]], B:[[4,1,7,7],[6,7,1,1],[3,4,7,7]], lead:'flute', acc:'pluckarp', pad:true, drums:2},
  // bản 158: hai chủ đề mới
  cafe:      {key:65, mode:'major', bpm:96,  meter:4, A:[[1,6,2,5],[1,4,3,6],[2,5,1,6]], B:[[4,3,2,5],[4,5,3,6],[2,5,1,1]], lead:'marimba', acc:'block', pad:true, drums:1, swing:true},
  space:     {key:62, mode:'lydian', bpm:80, meter:4, A:[[1,2,1,5],[1,2,6,5],[1,7,2,1]], B:[[4,5,6,2],[6,2,4,5],[2,2,1,1]], lead:'bell', acc:'arp', pad:true, drums:0}
};
const MODES = {major:[0,2,4,5,7,9,11], minor:[0,2,3,5,7,8,10], dorian:[0,2,3,5,7,9,10], lydian:[0,2,4,6,7,9,11]};
const hz = m => 440*Math.pow(2, (m-69)/12);

/* ---------- số ngẫu nhiên có hạt (mỗi bài luôn giống nhau) ---------- */
function rng(seed){ let s=seed>>>0 || 1; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }

/* ---------- nhạc cụ: cộng mẫu vào d từ giây at ---------- */
function add(d, at, len, fn){
  const s0=Math.max(0, Math.round(at*SR)), n=Math.min(d.length-s0, Math.round(len*SR));
  for(let i=0;i<n;i++) d[s0+i]+=fn(i/SR);
}
const TWO_PI=2*Math.PI;
// bảng sin: nhanh hơn Math.sin nhiều lần (máy yếu vẫn dựng một bài trong vài giây)
const TB=4096, SINT=new Float32Array(TB+1); for(let i=0;i<=TB;i++) SINT[i]=Math.sin(TWO_PI*i/TB);
const fsin = ph => SINT[((ph-Math.floor(ph))*TB)|0];
/* các bộ dao động: pha tăng dần, đường bao nhân dần (không gọi exp/sin từng mẫu) */
function partials(d, at, len, f, H, dec, v, att, relAt, relRate){
  const s0=Math.max(0, Math.round(at*SR)), n=Math.min(d.length-s0, Math.round(len*SR)); if(n<=0) return;
  const ra=relAt==null ? Infinity : Math.round(relAt*SR), rk=Math.exp(-(relRate||9)/SR), ak=Math.max(1, Math.round(att*SR));
  for(let k=0;k<H.length;k++){ const inc=f*H[k][0]/SR, m=Math.exp(-H[k][2]/SR); let ph=0, e=H[k][1]*v, rel=1;
    for(let i=0;i<n;i++){ const a=i<ak ? i/ak : 1; if(i>ra) rel*=rk; d[s0+i]+=fsin(ph)*e*a*rel; ph+=inc; e*=m; } }
}
const INSTR = {
  piano(d, at, f, dur, v){ partials(d, at, Math.min(3, dur+1.2), f, [[1,1,1.4],[2.0016,0.42,2.3],[3.003,0.22,3.2],[4.005,0.12,4.1],[5.008,0.07,5],[6.01,0.04,5.9]], 0, v, 0.004, dur+0.15, 9); },
  marimba(d, at, f, dur, v){ partials(d, at, Math.min(1.2, dur+0.5), f, [[1,1,5.5],[3.93,0.35,22]], 0, v, 0.0025); },
  bell(d, at, f, dur, v){   // FM: sóng mang + sóng điều biến giảm dần
    const s0=Math.max(0, Math.round(at*SR)), n=Math.min(d.length-s0, Math.round(2.4*SR)), ci=f/SR, mi=f*3.5/SR, ek=Math.exp(-1.6/SR), ik=Math.exp(-3/SR);
    let pc=0, pm=0, e=v*0.8, I=1.6; for(let i=0;i<n;i++){ const a=i<66 ? i/66 : 1; d[s0+i]+=fsin(pc + I*fsin(pm)/TWO_PI)*e*a; pc+=ci; pm+=mi; e*=ek; I*=ik; } },
  flute(d, at, f, dur, v){ const len=dur*0.95+0.12, s0=Math.max(0, Math.round(at*SR)), n=Math.min(d.length-s0, Math.round(len*SR)), N=Math.round(len*SR), A=Math.round(0.06*SR), R=Math.round(0.12*SR), V=Math.round(0.18*SR);
    let ph=0, vp=0; for(let i=0;i<n;i++){ const vib=i>V ? 0.004*fsin(vp) : 0; vp+=5.2/SR; ph+=f*(1+vib)/SR;
      const env=Math.min(1, i/A)*(i>N-R ? Math.max(0,(N-i)/R) : 1); d[s0+i]+=v*0.75*env*(fsin(ph)+0.12*fsin(2*ph)+0.05*fsin(3*ph)); } },
  pluck(d, at, f, dur, v){   // Karplus–Strong: dây gảy
    const P=Math.max(2, Math.round(SR/f)), buf=new Float32Array(P), r=rng(Math.round(f*1000+at*97));
    for(let i=0;i<P;i++) buf[i]=r()*2-1;
    const s0=Math.round(at*SR), n=Math.min(d.length-s0, Math.round(Math.min(2, dur+0.8)*SR)); let j=0, prev=0;
    for(let i=0;i<n;i++){ const x=buf[j], y=0.5*(x+prev)*0.996; prev=x; buf[j]=y; j=(j+1)%P; d[s0+i]+=v*0.9*x; } },
  pad(d, at, freqs, dur, v){ const s0=Math.max(0, Math.round(at*SR)), n=Math.min(d.length-s0, Math.round((dur+0.6)*SR)), A=Math.round(0.5*SR), D=Math.round(dur*SR), R=Math.round(0.6*SR), g=v/freqs.length;
    for(const f of freqs){ const i1=f/SR, i2=f*1.004/SR, i3=f*2.002/SR; let p1=0, p2=0, p3=0;
      for(let i=0;i<n;i++){ const env=Math.min(1, i/A)*(i>D ? Math.max(0, 1-(i-D)/R) : 1); d[s0+i]+=g*env*(fsin(p1)+0.6*fsin(p2)+0.3*fsin(p3)); p1+=i1; p2+=i2; p3+=i3; } } },
  bass(d, at, f, dur, v){ const s0=Math.max(0, Math.round(at*SR)), n=Math.min(d.length-s0, Math.round((dur+0.15)*SR)), D=Math.round(dur*SR), R=Math.round(0.15*SR), k=Math.exp(-1.2/SR), inc=f/SR;
    let ph=0, e=v; for(let i=0;i<n;i++){ const fr=ph-Math.floor(ph), tri=1-4*Math.abs(fr-0.5), a=Math.min(1, i/110)*(i>D ? Math.max(0, 1-(i-D)/R) : 1); d[s0+i]+=e*a*(fsin(ph)+0.25*tri); ph+=inc; e*=k; } },
  kick(d, at, v){ add(d, at, 0.22, t=>v*Math.sin(TWO_PI*(50*t+70*(1-Math.exp(-t*30))/30))*Math.exp(-t*16)); },
  hat(d, at, v, r){ let p=0; add(d, at, 0.05, t=>{ const n=r()*2-1, h=n-p; p=n; return v*0.5*h*Math.exp(-t*90); }); },
  shaker(d, at, v, r){ add(d, at, 0.09, t=>v*0.35*(r()*2-1)*Math.sin(Math.PI*Math.min(1,t/0.09))); },
  chirp(d, at, f, v){ add(d, at, 0.09, t=>v*Math.sin(TWO_PI*(f*t+f*0.5*t*t/0.09))*Math.sin(Math.PI*t/0.09)); }
};

/* ---------- hồi âm nhẹ (Schroeder rút gọn) ---------- */
function reverb(d, mix){
  const out=new Float32Array(d.length), C=[1116,1188,1277,1356].map(n=>Math.round(n*SR/44100)), A=[556,441].map(n=>Math.round(n*SR/44100));
  for(const L of C){ const b=new Float32Array(L); let j=0, lp=0; for(let i=0;i<d.length;i++){ const y=b[j]; lp=y*0.8+lp*0.2; b[j]=d[i]+lp*0.78; j=(j+1)%L; out[i]+=y*0.25; } }
  for(const L of A){ const b=new Float32Array(L); let j=0; for(let i=0;i<d.length;i++){ const x=out[i], y=b[j]; b[j]=x+y*0.5; out[i]=y-x*0.5; j=(j+1)%L; } }
  for(let i=0;i<d.length;i++) d[i]=d[i]*(1-mix*0.5)+out[i]*mix;
}

/* ---------- soạn bài ---------- */
// hợp âm bậc deg (1–7) của điệu: 3 nốt MIDI quanh giọng gốc
function chord(S, deg){ const sc=MODES[S.mode], i=deg-1; return [0,2,4].map(k=>S.key + sc[(i+k)%7] + 12*Math.floor((i+k)/7)); }
// các nốt của điệu trong một quãng (cho giai điệu)
function scaleNotes(S, lo, hi){ const sc=MODES[S.mode], out=[]; for(let m=lo;m<=hi;m++) if(sc.includes(((m-S.key)%12+12)%12)) out.push(m); return out; }
const nearest = (arr, m) => arr.reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a);

// nhịp của motif một ô: danh sách [phách bắt đầu, độ dài] (đơn vị phách)
const RHY4 = [[[0,1],[1,1],[2,1],[3,1]], [[0,1.5],[1.5,0.5],[2,1],[3,1]], [[0,0.5],[0.5,0.5],[1,1],[2,2]], [[0,1],[1,0.5],[1.5,0.5],[2,2]], [[0,2],[2,1],[3,1]], [[0.5,0.5],[1,1],[2,0.5],[2.5,0.5],[3,1]]];
const RHY3 = [[[0,1],[1,1],[2,1]], [[0,2],[2,1]], [[0,1.5],[1.5,0.5],[2,1]], [[0,1],[1,0.5],[1.5,0.5],[2,1]]];

function compose(theme, v){
  const S=SONGS[theme] || SONGS.calm, r=rng(theme.length*7919 + v*104729 + S.key), beat=60/S.bpm, bar=beat*S.meter;
  const bars=Math.max(16, Math.round(60/bar/4)*4);             // ~1 phút, tròn câu 4 ô
  const progA=S.A[v%S.A.length], progB=S.B[v%S.B.length];
  // bố cục: A A B A' (+ kết), mỗi đoạn là các câu 4 ô
  const phrases=bars/4, plan=[]; for(let p=0;p<phrases;p++) plan.push(p===phrases-1 ? 'E' : (p%4===2 ? 'B' : 'A'));
  const notes=scaleNotes(S, S.key+2, S.key+19), RH=S.meter===3 ? RHY3 : RHY4;
  // motif: nhịp + mẫu bước (tính theo bậc trong điệu, quanh nốt trụ của ô). Câu A dùng chung motif → nghe ra "bài", câu B motif riêng
  const SHAPES=[[0,1,2,1],[0,-1,0,2],[2,1,0,-1],[0,2,1,0],[0,1,0,-1],[0,-1,-2,-1],[0,2,3,2],[0,1,-1,0]];
  const mkMotif=()=>{ const rh=RH[Math.floor(r()*RH.length)], sh=SHAPES[Math.floor(r()*SHAPES.length)]; return {rh, steps:rh.map((_,i)=>sh[i%sh.length])}; };
  const motA=mkMotif(), motB=mkMotif();
  // đường cong của câu 4 ô (bậc so với nốt giữa): lên ở ô 2–3, về ô 4. Câu B cao hơn một chút
  const ARCH={A:[0,2,3,0], B:[2,4,3,1], E:[1,2,0,-2]}, mid=Math.floor(notes.length/2)-2;
  const events=[];   // [kind, time, ...]
  const isCT=(m, ch)=>ch.some(c=>(c-m)%12===0); let lastNote=null;
  for(let b=0;b<bars;b++){
    const sec=plan[Math.floor(b/4)], pos=b%4, prog=sec==='B' ? progB : progA, deg=prog[pos], t0=b*bar, ch=chord(S, deg);
    const swing=x=>S.swing && x%1===0.5 ? x+0.17 : x;
    // nốt trụ: nốt hợp âm gần đường cong nhất
    const want=mid+ARCH[sec][pos], cts=notes.map((m,i)=>[m,i]).filter(([m])=>isCT(m, ch));
    const sc=c=>Math.abs(c[1]-want)+(lastNote==null ? 0 : Math.max(0, Math.abs(c[0]-lastNote)-5)*0.6);   // gần đường cong, không nhảy xa nốt trước
    const anchor=cts.reduce((a,c)=>sc(c)<sc(a)?c:a)[1];
    const mot=sec==='B' ? motB : motA, last=pos===3;
    if(last){   // ô cuối câu: nốt dài; câu cuối bài về nốt chủ
      let m=notes[anchor]; if(sec==='E' || b===bars-1){ const tn=notes.filter(x=>(x-S.key)%12===0); m=nearest(tn, m); }
      events.push(['lead', t0, hz(m), bar*0.9]); lastNote=m; barBacking(b, t0, ch, sec); continue; }
    const steps = pos===2 ? mot.steps.map(x=>-x) : mot.steps;   // ô 3: đảo chiều motif (biến tấu)
    let prev=null, rep=0;
    mot.rh.forEach(([st, ln], i)=>{ let idx=Math.max(0, Math.min(notes.length-1, anchor+steps[i])), m=notes[idx];
      if(st===0 && !isCT(m, ch)) m=notes[anchor];
      if(m===prev && ++rep>=2){ idx=Math.min(notes.length-1, idx+1); m=notes[idx]; rep=0; } else if(m!==prev) rep=0;
      prev=m; lastNote=m; events.push(['lead', t0+swing(st)*beat, hz(m), ln*beat]); });
    barBacking(b, t0, ch, sec);
  }
  function barBacking(b, t0, ch, sec){
    const swing=x=>S.swing && x%1===0.5 ? x+0.17 : x;
    // bass: nốt gốc hợp âm (quãng tám dưới), thêm nốt năm ở phách 3
    const root=ch[0]-24; events.push(['bass', t0, hz(root), S.meter===3 ? bar*0.95 : beat*2*0.95]);
    if(S.meter===4) events.push(['bass', t0+2*beat, hz(r()<0.5 ? root+7 : root), beat*2*0.95]);
    // đệm
    if(S.acc==='arp' || S.acc==='pluckarp'){ const seq=[ch[0],ch[1],ch[2],ch[1]+12,ch[2],ch[1],ch[0]+12,ch[2]];
      for(let k=0;k<S.meter*2;k++) events.push([S.acc==='pluckarp'?'pluckacc':'arp', t0+swing(k*0.5)*beat, hz(seq[k%seq.length]-12+(S.acc==='pluckarp'?12:0)), beat*0.6]); }
    else if(S.acc==='waltz'){ for(let k=1;k<3;k++) ch.forEach(m=>events.push(['acc', t0+k*beat, hz(m-12), beat*0.8])); }
    else if(S.acc==='block'){ [0,2].forEach(k=>ch.forEach(m=>events.push(['acc', t0+swing(k+0.5)*beat, hz(m-12), beat*0.45]))); }
    if(S.pad) events.push(['pad', t0, ch.map(m=>hz(m-12)), bar]);
    // trống: 1 = lắc nhẹ, 2 = trống cái + chũm chọe
    if(S.drums && sec!=='E'){ for(let k=0;k<S.meter*2;k++){ const tt=t0+swing(k*0.5)*beat;
      if(S.drums===2 && k%4===0) events.push(['kick', tt]); if(S.drums===2 && k%2===1) events.push(['hat', tt]); if(S.drums===1) events.push(['shaker', tt]); } }
    if(S.birds && r()<0.35) events.push(['chirp', t0+r()*bar, 1800+r()*1600]);
  }
  // kết: hợp âm chủ ngân dài
  const end=bars*bar, tonic=chord(S, 1);
  return {events, total:end+0.05, tail:{t:end-bar, ch:tonic}};
}

function render(theme, v, level){
  const S=SONGS[theme] || SONGS.calm, song=compose(theme, v), d=new Float32Array(Math.ceil(song.total*SR)), r=rng(v*31+7);
  const L={lead:0.30, arp:0.10, pluckacc:0.10, acc:0.07, pad:0.035, bass:0.20, kick:0.45, hat:0.06, shaker:0.08, chirp:0.05};
  for(const e of song.events){ const [k, t]=e;
    if(k==='lead') INSTR[S.lead](d, t, e[2], e[3], L.lead);
    else if(k==='arp') INSTR.piano(d, t, e[2], e[3], L.arp);
    else if(k==='pluckacc') INSTR.pluck(d, t, e[2], e[3], L.pluckacc);
    else if(k==='acc') INSTR[S.lead==='marimba' ? 'marimba' : 'piano'](d, t, e[2], e[3], L.acc);
    else if(k==='pad') INSTR.pad(d, t, e[2], e[3], L.pad);
    else if(k==='bass') INSTR.bass(d, t, e[2], e[3], L.bass);
    else if(k==='kick') INSTR.kick(d, t, L.kick);
    else if(k==='hat') INSTR.hat(d, t, L.hat, r);
    else if(k==='shaker') INSTR.shaker(d, t, L.shaker, r);
    else if(k==='chirp') INSTR.chirp(d, t, e[2], L.chirp);
  }
  if(S.waves){ let p=0; for(let i=0;i<d.length;i++){ const n=r()*2-1; p=p*0.995+n*0.005; d[i]+=p*0.5*(0.5+0.5*Math.sin(TWO_PI*i/SR/7)); } }   // sóng biển xa
  reverb(d, S.bpm<90 ? 0.3 : 0.2);
  // vào/ra êm để lặp không giật
  const fi=Math.round(0.03*SR), fo=Math.round(0.6*SR); for(let i=0;i<fi;i++) d[i]*=i/fi; for(let i=0;i<fo;i++) d[d.length-1-i]*=i/fo;
  // chuẩn hoá: đỉnh = mức nhạc nền (âm lượng nằm sẵn trong file vì iPhone không cho chỉnh)
  // độ to trung bình như nhạc nền cũ (rms ≈ 0,032 khi level 0,1), đỉnh không quá 3 lần level
  let pk=1e-6, ss=0; for(let i=0;i<d.length;i++){ const a=Math.abs(d[i]); if(a>pk) pk=a; ss+=d[i]*d[i]; }
  const lv=level||0.1, g=Math.min(lv*3/pk, lv*0.32/Math.max(1e-6, Math.sqrt(ss/d.length))); for(let i=0;i<d.length;i++) d[i]*=g;
  return wav(d);
}

function wav(d){
  const n=d.length, buf=new ArrayBuffer(44+n*2), v=new DataView(buf), w=(o,s)=>{ for(let i=0;i<s.length;i++) v.setUint8(o+i, s.charCodeAt(i)); };
  w(0,'RIFF'); v.setUint32(4,36+n*2,true); w(8,'WAVE'); w(12,'fmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,SR,true); v.setUint32(28,SR*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true); w(36,'data'); v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++) v.setInt16(44+i*2, Math.max(-1, Math.min(1, d[i]))*32767, true);
  return buf;
}

if(typeof self!=='undefined' && typeof self.postMessage==='function' && typeof window==='undefined'){
  self.onmessage = e => { const m=e.data||{};
    if(m.type==='song'){ try{ const t0=Date.now(), buf=render(m.theme, m.v|0, m.level); self.postMessage({id:m.id, buf, ms:Date.now()-t0}, [buf]); }
      catch(err){ self.postMessage({id:m.id, error:String(err && err.message || err)}); } }
    else if(m.type==='themes') self.postMessage({id:m.id, themes:Object.keys(SONGS)});
  };
}
