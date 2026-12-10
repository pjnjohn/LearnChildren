'use strict';
/* =========================================================
   11. NHẠC CỤ: đàn, trống, đàn con vật, bé đàn theo bài hát
   ========================================================= */
const NOTES = [
  {f:261.63, vi:'Đô', en:'C', c:'#ff4d4d', ic:'🍎'},{f:293.66, vi:'Rê', en:'D', c:'#ff9f1c', ic:'🍊'},
  {f:329.63, vi:'Mi', en:'E', c:'#ffd60a', ic:'🍋'},{f:349.23, vi:'Fa', en:'F', c:'#34c759', ic:'🍏'},
  {f:392.00, vi:'Son', en:'G', c:'#5ac8fa', ic:'💧'},{f:440.00, vi:'La', en:'A', c:'#3478f6', ic:'💙'},
  {f:493.88, vi:'Si', en:'B', c:'#af52de', ic:'🍇'},{f:523.25, vi:'Đố', en:'C', c:'#ff6fb5', ic:'🌸'}
];
/* các bài dân gian / cổ điển (không còn bản quyền). Số = phím (0..7), "-" = kéo dài */
const SONGS = [
  {vi:'Ngôi sao lấp lánh', en:'Twinkle Twinkle', n:'0 0 4 4 5 5 4- 3 3 2 2 1 1 0- 4 4 3 3 2 2 1- 4 4 3 3 2 2 1- 0 0 4 4 5 5 4- 3 3 2 2 1 1 0-'},
  {vi:'Bạn nhỏ có chú cừu', en:'Mary Had a Little Lamb', n:'2 1 0 1 2 2 2- 1 1 1- 2 4 4- 2 1 0 1 2 2 2 2 1 1 2 1 0-'},
  {vi:'Chuông leng keng', en:'Jingle Bells', n:'2 2 2- 2 2 2- 2 4 0 1 2-- 3 3 3 3 3 2 2 2 2 1 1 2 1- 4-'},
  {vi:'Bài ca vui', en:'Ode to Joy', n:'2 2 3 4 4 3 2 1 0 0 1 2 2 1 1- 2 2 3 4 4 3 2 1 0 0 1 2 1 0 0-'}
];
const parseSong = s => s.n.split(' ').map(t=>({k:+t[0], d:1+(t.length-1)}));
function pluck(f, when=0, vol=0.28){
  if(!actx) return;
  const t=actx.currentTime+when;
  [[1,'triangle',vol],[2,'sine',vol*0.35],[3,'sine',vol*0.12]].forEach(([m,type,v])=>{
    const o=actx.createOscillator(), g=actx.createGain(); o.type=type; o.frequency.value=f*m;
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v,t+0.01); g.gain.exponentialRampToValueAtTime(0.0001,t+1.3/m);
    o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t+1.4);
  });
}
function floatNote(node){
  const r=node.getBoundingClientRect(), n=el('div','fnote',pick(['🎵','🎶','🎵','⭐']));
  n.style.left=(r.left+r.width/2-17)+'px'; n.style.top=(r.top+r.height*0.35)+'px';
  $('#fx').appendChild(n); setTimeout(()=>n.remove(), 1300);
}
function pianoView(area){
  const songs=el('div','songs'), keys=el('div','keys');
  area.append(songs, keys);
  let follow=null, timers=[];
  const stopSong=()=>{ timers.forEach(clearTimeout); timers=[]; keyEls.forEach(k=>k.classList.remove('next')); follow=null; songs.querySelectorAll('.pbtn').forEach(b=>b.classList.remove('on')); };
  const keyEls=NOTES.map((nt,i)=>{
    const k=el('button','key',`<span class="kic">${nt.ic}</span>${tr(nt.vi,nt.en)}`); k.style.background=nt.c;
    k.addEventListener('pointerdown', e=>{ e.preventDefault(); press(i, true); });
    keys.appendChild(k); return k;
  });
  function press(i, byKid){
    const k=keyEls[i]; pluck(NOTES[i].f); floatNote(k);
    k.classList.add('down'); setTimeout(()=>k.classList.remove('down'), 160);
    if(byKid && follow){
      if(i===follow.notes[follow.pos].k){
        follow.pos++; keyEls.forEach(x=>x.classList.remove('next'));
        if(follow.pos>=follow.notes.length){ const nm2=follow.name; stopSong(); addStar(); sfx.win(); say(tr(`${praise()} Bé đàn xong bài ${nm2} rồi!`, `${praise()} You played ${nm2}!`)); }
        else keyEls[follow.notes[follow.pos].k].classList.add('next');
      }
    }
  }
  SONGS.forEach(s=>{
    const name=tr(s.vi,s.en);
    const play=el('button','pbtn','▶ '+name), learn=el('button','pbtn','👆 '+tr('Bé đàn theo','Play along'));
    play.onclick=()=>{
      stopSong(); play.classList.add('on'); say(tr('Bài '+name, name));
      let t=1400; parseSong(s).forEach(nt=>{ timers.push(setTimeout(()=>press(nt.k,false), t)); t+=nt.d*380; });
      timers.push(setTimeout(()=>play.classList.remove('on'), t));
    };
    learn.onclick=()=>{
      stopSong(); learn.classList.add('on'); follow={notes:parseSong(s), pos:0, name};
      keyEls[follow.notes[0].k].classList.add('next');
      say(tr('Bé bấm vào phím đang nhún nhảy nhé!','Tap the key that is jumping!'));
    };
    songs.append(play, learn);
  });
  later(()=>say(tr('Bé chạm vào phím đàn nhé!','Tap the keys to play music!')), 300);
  return stopSong;
}
/* ---- trống tổng hợp ---- */
const DRUMS = [
  {ic:'🥁', vi:'Trống to', en:'Big drum', c:'#ef5350', play(){ slide(160,45,0.35,'sine',0,0.9,true); }},
  {ic:'🛎️', vi:'Trống nhỏ', en:'Snare', c:'#ffa726', play(){ noise(0.18,'highpass',1500,0.5,0,true); tone(190,0.1,'triangle',0,0.3,true); }},
  {ic:'👏', vi:'Vỗ tay', en:'Clap', c:'#ffca28', play(){ [0,0.012,0.024].forEach(w=>noise(0.1,'bandpass',1200,0.6,w,true,1.5)); }},
  {ic:'🔔', vi:'Chuông', en:'Bell', c:'#66bb6a', play(){ tone(1046,1.2,'sine',0,0.25,true); tone(2637,0.8,'sine',0,0.08,true); }},
  {ic:'✨', vi:'Chũm choẹ', en:'Cymbal', c:'#42a5f5', play(){ noise(0.9,'highpass',6000,0.35,0,true); }},
  {ic:'🎺', vi:'Kèn', en:'Horn', c:'#ab47bc', play(){ tone(392,0.35,'sawtooth',0,0.12,true); tone(523,0.45,'sawtooth',0.18,0.12,true); }}
];
function drumView(area){
  const pads=el('div','pads'), ctr=el('div','songs');
  area.append(pads, ctr);
  DRUMS.forEach(d=>{
    const p=el('button','pad',`<span class="pic">${d.ic}</span>${tr(d.vi,d.en)}`); p.style.background=d.c;
    p.addEventListener('pointerdown', e=>{ e.preventDefault(); d.play(); p.classList.add('down'); setTimeout(()=>p.classList.remove('down'),150);
      const r=el('span','ring'); p.appendChild(r); setTimeout(()=>r.remove(),520); floatNote(p); });
    pads.appendChild(p);
  });
  let beat=null, step=0;
  const bb=el('button','pbtn','🎶 '+tr('Bật nhịp','Beat on'));
  bb.onclick=()=>{
    if(beat){ clearInterval(beat); beat=null; bb.classList.remove('on'); bb.textContent='🎶 '+tr('Bật nhịp','Beat on'); return; }
    bb.classList.add('on'); bb.textContent='⏹ '+tr('Tắt nhịp','Beat off'); step=0;
    beat=setInterval(()=>{ const s=step++%8; if(s%4===0) DRUMS[0].play(); if(s%4===2) DRUMS[1].play(); noise(0.04,'highpass',8000,0.12,0,true); }, 260);
  };
  ctr.appendChild(bb);
  later(()=>say(tr('Bé gõ trống nào! Tùng tùng!','Let\'s play the drums! Boom boom!')), 300);
  return ()=>{ if(beat) clearInterval(beat); };
}
function animalKeysView(area){
  area.classList.add('scroll');
  const g=el('div','grid pics');
  ANIMALS.filter(a=>a[2]).forEach((a,i)=>{
    const b=el('button','cell',`<span class="pe">${pic(a[0])}</span><span class="pn">${snd(a)}</span>`);
    b.onclick=()=>{ pluck(NOTES[i%8].f); animateOnce(b.firstChild,'tapjump'); floatNote(b); say([snd(a)]); };
    g.appendChild(b);
  });
  area.appendChild(g);
}
GAMES.music = {ic:'🎹', vi:'Âm nhạc', en:'Music', bg:'#ff7043', mascot:false, bgm:false,
  start:s=>tabbed(s,[[tr('🎧 Nghe nhạc','🎧 Listen'),listenView],[tr('🎹 Đàn','🎹 Piano'),pianoView],[tr('🥁 Trống','🥁 Drums'),drumView],[tr('🐾 Tiếng kêu','🐾 Animal sounds'),animalKeysView]])};
