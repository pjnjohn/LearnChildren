'use strict';
/* đáp án là dấu so sánh: đọc bằng chữ (giọng thu sẵn bỏ ký hiệu nên "Đáp án là >" và "=" trùng nhau) */
function mathAnswerSay(a){ return ({'>':tr('dấu lớn hơn','greater than'), '<':tr('dấu bé hơn','less than'), '=':tr('dấu bằng','equals')})[String(a)] || String(a); }
/* =========================================================
   TOÁN THEO LỚP 1 → 12 (bám chương trình GDPT 2018)
   Mỗi dạng bài là một hàm tự sinh đề + đáp án đúng + 3 phương án nhiễu.
   ========================================================= */
const gcd=(a,b)=>{ a=Math.abs(a); b=Math.abs(b); while(b){ [a,b]=[b,a%b]; } return a; };
const lcm=(a,b)=>a/gcd(a,b)*b;
const fr=(n,d)=>{ if(d<0){ n=-n; d=-d; } const g=gcd(n,d)||1; n/=g; d/=g; return d===1 ? String(n) : `${n}/${d}`; };
const dec=x=>{ const s=String(Math.round(x*1000)/1000); return LANG==='vi' ? s.replace('.',',') : s; };
const sgn=n=>n<0?`(${n})`:String(n);
/* tạo phương án nhiễu quanh đáp án số */
function numOpts(a, spread=3, fmt=String, allowNeg=false){
  const set=new Set([a]); let guard=0;
  while(set.size<4 && guard++<200){
    let v=a+pick([-1,1])*randInt(1,Math.max(3,spread));
    if(!Number.isInteger(a)) v=Math.round((a+pick([-1,1])*randInt(1,Math.max(1,spread))*(a<10?0.1:1))*100)/100;
    if(!allowNeg && v<0) continue;
    set.add(v);
  }
  return {a:fmt(a), opts:[...set].map(fmt)};
}
function strOpts(a, others){
  const set=new Set([a]); others.forEach(x=>{ if(set.size<4 && x!=null) set.add(String(x)); });
  // bù cho đủ 4 phương án: đổi một con số trong đáp án đúng
  const nums=(a.match(/-?\d+/g)||[]).length; let guard=0;
  while(set.size<4 && nums && guard++<60){
    let k=pick([-3,-2,-1,1,2,3]), idx=rnd(nums), j=0;
    set.add(a.replace(/-?\d+/g, m=> (j++===idx) ? String(+m+k) : m));
  }
  return {a, opts:[...set]};
}
const Q=(topic, q, ans, extra={})=>Object.assign({topic, q, a:ans.a, opts:ans.opts}, extra);

/* =========================================================
   TOÁN MẦM NON (mẫu giáo 5–6 tuổi, Chương trình GD Mầm non): thêm – bớt, tách – gộp trong 10,
   số liền trước / liền sau, so sánh nhiều – ít – bằng nhau, quy luật sắp xếp, định hướng không gian,
   đo lường (cao/thấp, dài/ngắn, nặng/nhẹ, to/nhỏ), thời gian (buổi, thứ, mùa), khối cầu/trụ/vuông/chữ nhật.
   Câu được đọc to; đáp án là số hoặc hình.
   ========================================================= */
const MN_THINGS = [['🍎','quả táo','apples'],['🐟','con cá','fish'],['⭐','ngôi sao','stars'],['🎈','quả bóng bay','balloons'],
  ['🐥','chú gà con','chicks'],['🌸','bông hoa','flowers'],['🚗','chiếc ô tô','cars'],['🍌','quả chuối','bananas'],['🐞','con bọ rùa','ladybirds']];
const mnRow = (e, n) => `<span class="emo" style="font-size:.7em;letter-spacing:2px">${e.repeat(n)}</span>`;
const mnNums = (a, lo=0, hi=10) => [...new Set([a, a+1, a-1, a+2, a-2].filter(x=>x>=lo && x<=hi))].slice(0,4).map(String);
/* thêm: có a, thêm b → tất cả */
const mnAdd = () => { const [e,vi,en]=pick(MN_THINGS), a=randInt(1,6), b=randInt(1,Math.min(4,10-a)), n=a+b;
  return {topic:T('Thêm và gộp|Adding'), q:`${mnRow(e,a)} <b>+</b> ${mnRow(e,b)}<br>${tr(`Có ${a} ${vi}, thêm ${b} ${vi}. Tất cả có mấy ${vi}?`,`${a} ${en} and ${b} more. How many ${en} altogether?`)}`,
    a:String(n), opts:mnNums(n,1), say:tr(`Có ${a} ${vi}, thêm ${b} ${vi}. Tất cả có mấy ${vi}?`,`${a} ${en} and ${b} more. How many ${en} altogether?`)}; };
/* bớt: có a, bớt b → còn lại */
const mnSub = () => { const [e,vi,en]=pick(MN_THINGS), a=randInt(3,10), b=randInt(1,a-1), n=a-b;
  return {topic:T('Bớt đi|Taking away'), q:`${mnRow(e,n)}<span style="opacity:.25">${mnRow(e,b)}</span><br>${tr(`Có ${a} ${vi}, bớt đi ${b} ${vi}. Còn lại mấy ${vi}?`,`${a} ${en}, take away ${b}. How many are left?`)}`,
    a:String(n), opts:mnNums(n,0), say:tr(`Có ${a} ${vi}, bớt đi ${b} ${vi}. Còn lại mấy ${vi}?`,`${a} ${en}, take away ${b}. How many are left?`)}; };
/* tách – gộp: n gồm a và mấy? */
const mnBond = () => { const n=randInt(3,10), a=randInt(1,n-1), b=n-a, e=pick(MN_THINGS)[0];
  return {topic:T('Tách và gộp trong phạm vi 10|Number bonds to 10'), q:`<b>${n}</b> = ${mnRow(e,a)} <b>+</b> ❓<br>${tr(`${n} gồm ${a} và mấy?`,`${n} is ${a} and what?`)}`,
    a:String(b), opts:mnNums(b,1,9), say:tr(`${n} gồm ${a} và mấy?`,`${n} is ${a} and what?`)}; };
/* số liền trước / liền sau, số lớn nhất / bé nhất */
const mnNext = () => { const n=randInt(1,9), after=Math.random()<0.5, a=after?n+1:n-1;
  if(a<0) return mnNext();
  return {topic:T('Số liền trước, liền sau|Numbers before and after'), q:tr(`Số nào đứng ngay ${after?'sau':'trước'} số <b>${n}</b>?`,`Which number comes just ${after?'after':'before'} <b>${n}</b>?`),
    a:String(a), opts:mnNums(a,0,10).concat(String(n)).filter((x,i,s)=>s.indexOf(x)===i).slice(0,4), say:tr(`Số nào đứng ngay ${after?'sau':'trước'} số ${n}?`,`Which number comes just ${after?'after':'before'} ${n}?`)}; };
const mnBig = () => { const ns=shuffle([1,2,3,4,5,6,7,8,9,10]).slice(0,3), big=Math.random()<0.5, a=String(big?Math.max(...ns):Math.min(...ns));
  return {topic:T('So sánh số|Comparing numbers'), q:tr(`Số nào <b>${big?'lớn nhất':'bé nhất'}</b>: ${ns.join(', ')}?`,`Which number is the <b>${big?'biggest':'smallest'}</b>: ${ns.join(', ')}?`),
    a, opts:ns.map(String), say:tr(`Số nào ${big?'lớn nhất':'bé nhất'}?`,`Which number is the ${big?'biggest':'smallest'}?`)}; };
/* nhiều hơn – ít hơn – bằng nhau */
const mnCap = t => t[0].toUpperCase()+t.slice(1);
const mnMore = () => { const [e,vi,en]=pick(MN_THINGS), [e2,vi2,en2]=pick(MN_THINGS.filter(x=>x[0]!==e)), a=randInt(2,8), b = Math.random()<0.34 ? a : Math.max(1, Math.min(9, a+pick([-2,-1,1,2])));
  const more=Math.random()<0.5, w=tr(more?'nhiều hơn':'ít hơn', more?'more':'fewer');
  const o1=tr(`${mnCap(vi)} ${w}`,`More ${en}`.replace('More',more?'More':'Fewer')), o2=tr(`${mnCap(vi2)} ${w}`,`More ${en2}`.replace('More',more?'More':'Fewer')), eqA=tr('Bằng nhau','The same');
  const ans = a===b ? eqA : (a>b)===more ? o1 : o2;
  return {topic:T('Nhiều hơn, ít hơn, bằng nhau|More, fewer, the same'), q:`${mnRow(e,a)}<br>${mnRow(e2,b)}<br>${tr(`Nhóm nào <b>${w}</b>?`,`Which group has <b>${w}</b>?`)}`,
    a:ans, opts:[eqA, o1, o2], say:tr(`Có ${a} ${vi} và ${b} ${vi2}. Nhóm nào ${w}?`,`Which group has ${w}?`)}; };
/* quy luật sắp xếp */
const MN_PAT_SETS = [['🍎','🍌','🍇'],['🔴','🔵','⚪'],['⭐','🌙','☀️'],['🐶','🐱','🐰'],['🔺','⚪','⬛'],['🌸','🍀','🍄'],['🚗','🚌','🚲']];
const MN_PAT = [[0,1],[0,0,1],[0,1,1],[0,1,2]];
const mnPattern = () => { const set=pick(MN_PAT_SETS), p=pick(MN_PAT), len=p.length*2+randInt(0,p.length-1);
  const seq=Array.from({length:len},(_,i)=>set[p[i%p.length]]), nx=set[p[len%p.length]];
  const opts=shuffle([...new Set([nx, ...set])]).slice(0,3); if(!opts.includes(nx)) opts[0]=nx;
  return {topic:T('Quy luật sắp xếp|Patterns'), q:`<span class="emo" style="font-size:.75em">${seq.join('')}❓</span><br>${tr('Tiếp theo là gì?','What comes next?')}`,
    a:nx, opts, say:tr('Bé xem quy luật, tiếp theo là hình gì?','Look at the pattern. What comes next?')}; };
/* định hướng không gian */
const MN_POS = ['🐻','🐱','🐶','🐰','🐸','🐷','🐵','🦊'];
const MN_POS_VI = {'🐻':'con gấu','🐱':'con mèo','🐶':'con chó','🐰':'con thỏ','🐸':'con ếch','🐷':'con lợn','🐵':'con khỉ','🦊':'con cáo'};
const MN_POS_EN = {'🐻':'bear','🐱':'cat','🐶':'dog','🐰':'rabbit','🐸':'frog','🐷':'pig','🐵':'monkey','🦊':'fox'};
const mnPos = () => { const [l,m,r]=shuffle(MN_POS.slice()).slice(0,3), kind=pick(['left','right','mid','top','bottom']);
  const vert = kind==='top'||kind==='bottom';
  const scene = vert ? `<span class="emo" style="display:inline-flex;flex-direction:column;line-height:1.1">${l}<span>${m}</span>${r}</span>`
                     : `<span class="emo">${l}${m}${r}</span>`;
  const a = kind==='left'||kind==='top' ? l : kind==='right'||kind==='bottom' ? r : m;
  const ask = {left:tr(`Con gì ở bên <b>trái</b> ${MN_POS_VI[m]}?`,`Who is on the <b>left</b> of the ${MN_POS_EN[m]}?`), right:tr(`Con gì ở bên <b>phải</b> ${MN_POS_VI[m]}?`,`Who is on the <b>right</b> of the ${MN_POS_EN[m]}?`),
    mid:tr('Con gì đứng ở <b>giữa</b>?','Who is in the <b>middle</b>?'), top:tr(`Con gì ở <b>trên</b> ${MN_POS_VI[m]}?`,`Who is <b>above</b> the ${MN_POS_EN[m]}?`), bottom:tr(`Con gì ở <b>dưới</b> ${MN_POS_VI[m]}?`,`Who is <b>below</b> the ${MN_POS_EN[m]}?`)}[kind];
  return {topic:T('Trên, dưới, trái, phải|Where is it?'), q:`${scene}<br>${ask}`, a, opts:[l,m,r], say:plain(ask)}; };
/* đo lường */
const MN_MEASURE = bank('Cao thấp, dài ngắn, nặng nhẹ|Tall, long, heavy', [
  ['Con nào cao hơn?|Which is taller?','🦒',['🐰']],['Con nào thấp hơn?|Which is shorter?','🐭',['🐘']],['Cái gì cao hơn?|Which is taller?','🏢',['🏠']],
  ['Con nào dài hơn?|Which is longer?','🐍',['🐛']],['Cái gì dài hơn?|Which is longer?','🚂',['🚗']],['Cái gì ngắn hơn?|Which is shorter?','✏️',['🚂']],
  ['Con nào nặng hơn?|Which is heavier?','🐘',['🐭']],['Quả nào nặng hơn?|Which fruit is heavier?','🍉',['🍒']],['Cái gì nhẹ hơn?|Which is lighter?','🎈',['🚗']],
  ['Con nào nhẹ hơn?|Which is lighter?','🐦',['🐄']],['Con nào to nhất?|Which is the biggest?','🐳',['🐟','🐠']],['Con nào nhỏ nhất?|Which is the smallest?','🐜',['🐕','🐎']],
  ['Cái gì to hơn?|Which is bigger?','🚌',['🚲']],['Quả nào nhỏ hơn?|Which fruit is smaller?','🍒',['🍉']],
  ['Con nào cao nhất?|Which is the tallest?','🦒',['🐕','🐈']],['Con nào thấp nhất?|Which is the shortest?','🐁',['🐎','🦒']],['Cái gì dài nhất?|Which is the longest?','🚂',['🚗','🛴']],
  ['Con nào nặng nhất?|Which is the heaviest?','🐘',['🐈','🐓']],['Cái gì nhẹ nhất?|Which is the lightest?','🍃',['🧱','📚']],
  ['Cây nào cao hơn?|Which tree is taller?','🌴',['🌱']],['Con nào ngắn hơn?|Which is shorter?','🐛',['🐍']],['Con nào to hơn?|Which is bigger?','🐄',['🐥']]]);
/* thời gian: buổi trong ngày, thứ, mùa */
const MN_PARTS = ['🌅 Buổi sáng|🌅 Morning','☀️ Buổi trưa|☀️ Noon','🌇 Buổi chiều|🌇 Afternoon','🌙 Buổi tối|🌙 Evening'];
const MN_TIME = bank('Buổi sáng, trưa, chiều, tối|Times of day', [
  ['Ông mặt trời mọc, bé thức dậy vào buổi nào?|The sun rises and you wake up. When is it?',MN_PARTS[0],[MN_PARTS[1],MN_PARTS[2],MN_PARTS[3]]],
  ['Bé ăn cơm và ngủ trưa ở lớp vào buổi nào?|You have lunch and a nap at school. When is it?',MN_PARTS[1],[MN_PARTS[0],MN_PARTS[2],MN_PARTS[3]]],
  ['Bố mẹ đón bé ở trường về vào buổi nào?|Mum and Dad pick you up from school. When is it?',MN_PARTS[2],[MN_PARTS[0],MN_PARTS[1],MN_PARTS[3]]],
  ['Trời tối, trăng lên, bé đi ngủ vào buổi nào?|It is dark, the moon is out, you go to bed. When is it?',MN_PARTS[3],[MN_PARTS[0],MN_PARTS[1],MN_PARTS[2]]],
  ['Bé ăn sáng vào buổi nào?|When do you have breakfast?',MN_PARTS[0],[MN_PARTS[1],MN_PARTS[2],MN_PARTS[3]]],
  ['Cả nhà ăn cơm tối, xem ti vi vào buổi nào?|The family has dinner and watches TV. When is it?',MN_PARTS[3],[MN_PARTS[0],MN_PARTS[1],MN_PARTS[2]]]]);
const MN_DAYS_VI=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'], MN_DAYS_EN=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const mnDay = () => { const i=rnd(7), mai=Math.random()<0.5, j=(i+(mai?1:6))%7, D=LANG==='en'?MN_DAYS_EN:MN_DAYS_VI;
  const q=tr(`Hôm nay là <b>${MN_DAYS_VI[i]}</b>. ${mai?'Ngày mai':'Hôm qua'} là thứ mấy?`, mai ? `Today is <b>${MN_DAYS_EN[i]}</b>. What day is tomorrow?` : `Today is <b>${MN_DAYS_EN[i]}</b>. What day was yesterday?`);
  return {topic:T('Hôm qua, hôm nay, ngày mai|Yesterday, today, tomorrow'), q, a:D[j], opts:[D[j], D[(j+1)%7], D[(j+5)%7], D[i]].filter((x,k,s)=>s.indexOf(x)===k), say:plain(q)}; };
const MN_SEASON = bank('Các mùa|Seasons', [
  ['Mùa nào có hoa đào, hoa mai nở và bé được đón Tết?|In which season do peach blossoms bloom and we celebrate Tết?','🌸 Mùa xuân|🌸 Spring',['☀️ Mùa hè|☀️ Summer','🍂 Mùa thu|🍂 Autumn','❄️ Mùa đông|❄️ Winter']],
  ['Mùa nào trời nóng nhất, bé được đi tắm biển?|Which season is hottest, when we go to the beach?','☀️ Mùa hè|☀️ Summer',['🌸 Mùa xuân|🌸 Spring','🍂 Mùa thu|🍂 Autumn','❄️ Mùa đông|❄️ Winter']],
  ['Mùa nào lá vàng rơi, có Tết Trung thu?|In which season do yellow leaves fall and we have the Mid-Autumn Festival?','🍂 Mùa thu|🍂 Autumn',['🌸 Mùa xuân|🌸 Spring','☀️ Mùa hè|☀️ Summer','❄️ Mùa đông|❄️ Winter']],
  ['Mùa nào lạnh nhất, bé phải mặc áo ấm?|Which season is coldest, when you wear a warm coat?','❄️ Mùa đông|❄️ Winter',['🌸 Mùa xuân|🌸 Spring','☀️ Mùa hè|☀️ Summer','🍂 Mùa thu|🍂 Autumn']]]);
/* khối */
const MN_3D = bank('Khối cầu, khối trụ, khối vuông, khối chữ nhật|3D shapes', [
  ['Quả bóng ⚽ có dạng khối gì?|What shape is a ball ⚽?','Khối cầu|Sphere',['Khối vuông|Cube','Khối trụ|Cylinder','Khối chữ nhật|Cuboid']],
  ['Con xúc xắc 🎲 có dạng khối gì?|What shape is a dice 🎲?','Khối vuông|Cube',['Khối cầu|Sphere','Khối trụ|Cylinder','Khối chữ nhật|Cuboid']],
  ['Hộp quà 🎁 dài có dạng khối gì?|What shape is a long gift box 🎁?','Khối chữ nhật|Cuboid',['Khối cầu|Sphere','Khối trụ|Cylinder','Khối vuông|Cube']],
  ['Cái trống 🥁 có dạng khối gì?|What shape is a drum 🥁?','Khối trụ|Cylinder',['Khối cầu|Sphere','Khối vuông|Cube','Khối chữ nhật|Cuboid']],
  ['Khối nào lăn được về mọi phía?|Which shape can roll in every direction?','Khối cầu|Sphere',['Khối vuông|Cube','Khối chữ nhật|Cuboid','Khối trụ|Cylinder']],
  ['Khối nào vừa lăn được vừa đứng chồng lên nhau được?|Which shape can roll and also be stacked?','Khối trụ|Cylinder',['Khối cầu|Sphere','Khối vuông|Cube','Khối chữ nhật|Cuboid']],
  ['Viên gạch 🧱 có dạng khối gì?|What shape is a brick 🧱?','Khối chữ nhật|Cuboid',['Khối cầu|Sphere','Khối trụ|Cylinder','Khối vuông|Cube']],
  ['Quả cam 🍊 có dạng gần giống khối gì?|An orange 🍊 looks most like which shape?','Khối cầu|Sphere',['Khối vuông|Cube','Khối trụ|Cylinder','Khối chữ nhật|Cuboid']]]);
/* đọc to: câu soạn sẵn không có "say" thì đọc chữ, bỏ emoji (giọng máy đọc tên emoji rất lạ) */
const mnSpeak = t => plain(t).replace(/[\p{Extended_Pictographic}\u{FE0F}\u{20E3}❓]/gu,' ').replace(/\s+/g,' ').trim();

/* =========================================================
   TOÁN LỚP 1 (CT GDPT 2018, sửa đổi theo TT 101/2026 – Toán không đổi): số đến 100 (đọc, viết, chục – đơn vị,
   liền trước/sau), cộng trừ không nhớ trong 100, tính nhẩm tròn chục, bài toán có lời văn, đo độ dài (cm),
   ngày trong tuần – lịch, đếm hình, khối lập phương – hộp chữ nhật, vị trí, quy luật. Câu nào cũng đọc to.
   ========================================================= */
const VI_DIG = ['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
function numVi(n){
  if(n===100) return 'một trăm';
  if(n<10) return VI_DIG[n];
  const t=Math.floor(n/10), u=n%10;
  const head = t===1 ? 'mười' : VI_DIG[t]+' mươi';
  if(!u) return head;
  const tail = u===5 ? 'lăm' : (u===1 && t>1) ? 'mốt' : (u===4 && t>1) ? 'tư' : VI_DIG[u];
  return head+' '+tail;
}
const g1Sub100 = () => { const t=randInt(2,9), u=randInt(1,9), w=randInt(1,t), v=randInt(0,u), a=t*10+u, b=w*10+v;
  return Q(tr('Trừ không nhớ trong phạm vi 100','Subtracting within 100'), `${a} − ${b} = ?`, numOpts(a-b,10), {say:tr(`${a} trừ ${b} bằng mấy?`,`What is ${a} minus ${b}?`)}); };
const g1Mental = () => { const plus=Math.random()<0.5, a=randInt(1,8)*10, b=plus ? randInt(1,9-a/10)*10 : randInt(1,a/10)*10, c=plus?a+b:a-b;
  return Q(tr('Tính nhẩm số tròn chục','Mental maths with tens'), `${a} ${plus?'+':'−'} ${b} = ?`, numOpts(c,10), {say:tr(`${a} ${plus?'cộng':'trừ'} ${b} bằng mấy?`,`What is ${a} ${plus?'plus':'minus'} ${b}?`)}); };
const g1Tens = () => { const n=randInt(11,99), t=Math.floor(n/10), u=n%10;
  if(Math.random()<0.5){ const f=(a,b)=>tr(`${a} chục ${b} đơn vị`,`${a} tens ${b} ones`);
    const opts=[f(t,u)]; if(u!==t && u>0) opts.push(f(u,t)); opts.push(f(t,(u+1)%10), f(t===9?8:t+1,u));
    return {topic:tr('Chục và đơn vị','Tens and ones'), q:tr(`Số <b>${n}</b> gồm mấy chục và mấy đơn vị?`,`<b>${n}</b> is how many tens and ones?`), a:f(t,u), opts:[...new Set(opts)],
      say:tr(`Số ${numVi(n)} gồm mấy chục và mấy đơn vị?`,`${n} is how many tens and ones?`)}; }
  return Q(tr('Chục và đơn vị','Tens and ones'), tr(`Số gồm <b>${t} chục</b> và <b>${u} đơn vị</b> là số nào?`,`Which number has <b>${t} tens</b> and <b>${u} ones</b>?`),
    {a:String(n), opts:[...new Set([n, u*10+t, n+1, n+10>99?n-10:n+10].filter(x=>x>=10&&x<=99))].map(String)}, {say:tr(`Số gồm ${t} chục và ${u} đơn vị là số nào?`,`Which number has ${t} tens and ${u} ones?`)}); };
const EN_TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'], EN_ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const numEn = n => n===100 ? 'one hundred' : n<20 ? EN_ONES[n] : EN_TENS[Math.floor(n/10)]+(n%10?'-'+EN_ONES[n%10]:'');
const g1Read = () => { const n=randInt(11,99), alt=[...new Set([n, (n%10)*10+Math.floor(n/10), n+1, n-1].filter(x=>x>=11&&x<=99))].slice(0,4), W=LANG==='en'?numEn:numVi;
  if(Math.random()<0.5)
    return {topic:tr('Đọc, viết số','Reading and writing numbers'), q:tr(`Số <b>${n}</b> đọc là gì?`,`How do we read <b>${n}</b>?`), a:W(n), opts:alt.map(W), say:tr('Số này đọc là gì?','How do we read this number?')};
  return {topic:tr('Đọc, viết số','Reading and writing numbers'), q:tr(`Số <b>${numVi(n)}</b> viết là số nào?`,`Which number is <b>${numEn(n)}</b>?`),
    a:String(n), opts:alt.map(String), say:tr(`Số ${numVi(n)} viết là số nào?`,`Which number is ${numEn(n)}?`)}; };
const g1Next = () => { const n=randInt(11,98), after=Math.random()<0.5, a=after?n+1:n-1;
  return Q(tr('Số liền trước, liền sau','Numbers before and after'), tr(`Số liền ${after?'sau':'trước'} của <b>${n}</b> là số nào?`,`What number comes just ${after?'after':'before'} <b>${n}</b>?`),
    {a:String(a), opts:[...new Set([a, after?n-1:n+1, n, a+10>99?a-10:a+10])].map(String)}, {say:tr(`Số liền ${after?'sau':'trước'} của ${numVi(n)} là số nào?`,`What number comes just ${after?'after':'before'} ${n}?`)}); };
const G1_NAMES = ['Lan','Minh','Mai','Nam','Hoa','An','Bình','Linh'];
const G1_THINGS = [['quả cam','oranges'],['cái kẹo','sweets'],['bông hoa','flowers'],['viên bi','marbles'],['quyển vở','notebooks'],['con tem','stamps'],['cái bút chì','pencils']];
const g1Word = () => { const nm=pick(G1_NAMES), [vi,en]=pick(G1_THINGS), big=Math.random()<0.35, add=Math.random()<0.5;
  let a,b; if(big){ a=randInt(2,8)*10; b=add?randInt(1,9-a/10)*10:randInt(1,a/10)*10; } else { a=randInt(2,9); b=add?randInt(1,10-a):randInt(1,a-1); }
  const c=add?a+b:a-b, op=add?'+':'−';
  const qv = add ? `${nm} có ${a} ${vi}, mẹ cho ${nm} thêm ${b} ${vi}. Hỏi ${nm} có tất cả bao nhiêu ${vi}?` : `${nm} có ${a} ${vi}, ${nm} cho bạn ${b} ${vi}. Hỏi ${nm} còn lại bao nhiêu ${vi}?`;
  const qe = add ? `${nm} has ${a} ${en}. Mum gives ${nm} ${b} more. How many ${en} does ${nm} have now?` : `${nm} has ${a} ${en} and gives a friend ${b}. How many ${en} are left?`;
  const q=tr(qv,qe);
  if(Math.random()<0.5){ const right=`${a} ${op} ${b} = ${c}`, wrong=add?`${a} − ${b} = ${a-b}`:`${a} + ${b} = ${a+b}`;
    return {topic:tr('Bài toán có lời văn','Word problems'), q:q+tr('<br><small>Chọn phép tính đúng</small>','<br><small>Choose the right number sentence</small>'), a:right,
      opts:[right, wrong, `${a} ${op} ${b} = ${c+1}`], say:q+tr(' Bé chọn phép tính đúng nhé.',' Choose the right number sentence.')}; }
  return Q(tr('Bài toán có lời văn','Word problems'), q, numOpts(c, big?10:2), {say:q}); };
const G1_LEN_THINGS = [['bút chì','pencil'],['thước kẻ','ruler'],['que tính','counting stick'],['quyển sách','book'],['cái lá','leaf'],['sợi dây','string'],['cục tẩy','eraser']];
const g1Length = () => { const k=rnd(4);
  if(k===0){ const [x,y]=shuffle(G1_LEN_THINGS.slice()).slice(0,2), a=randInt(3,20); let b; do{ b=randInt(3,20); }while(b===a);
    const longer=Math.random()<0.5, ans=(a>b)===longer?x:y;
    const q=tr(`${x[0][0].toUpperCase()+x[0].slice(1)} dài ${a} cm, ${y[0]} dài ${b} cm. Vật nào ${longer?'dài':'ngắn'} hơn?`,`The ${x[1]} is ${a} cm and the ${y[1]} is ${b} cm. Which is ${longer?'longer':'shorter'}?`);
    return {topic:tr('Đo độ dài','Measuring length'), q, a:tr(ans[0],ans[1]), opts:[tr(x[0],x[1]), tr(y[0],y[1])], say:q}; }
  if(k===1){ const a=randInt(2,50), b=randInt(1,99-a<1?1:Math.min(40,99-a)), c=a+b; const r=numOpts(c,5,v=>v+' cm');
    return {topic:tr('Đo độ dài','Measuring length'), q:`${a} cm + ${b} cm = ?`, a:r.a, opts:r.opts, say:tr(`${a} xăng-ti-mét cộng ${b} xăng-ti-mét bằng bao nhiêu?`,`${a} centimetres plus ${b} centimetres is?`)}; }
  if(k===2){ const a=randInt(10,90), b=randInt(1,a-1); if((a%10)<(b%10)) return g1Length(); const r=numOpts(a-b,5,v=>v+' cm');
    return {topic:tr('Đo độ dài','Measuring length'), q:`${a} cm − ${b} cm = ?`, a:r.a, opts:r.opts, say:tr(`${a} xăng-ti-mét trừ ${b} xăng-ti-mét bằng bao nhiêu?`,`${a} centimetres minus ${b} centimetres is?`)}; }
  const it=pick([['Xăng-ti-mét viết tắt là gì?|How do we write centimetre in short?','cm',['kg','l','m²']],
    ['Đơn vị đo độ dài em học ở lớp 1 là gì?|Which unit of length do you learn in grade 1?','Xăng-ti-mét|Centimetre',['Ki-lô-gam|Kilogram','Lít|Litre','Giờ|Hour']],
    ['Không có thước, em có thể đo cái bàn bằng gì?|With no ruler, what can you use to measure a table?','✋ Gang tay|✋ Hand spans',['👂 Tai|👂 Ears','👁️ Mắt|👁️ Eyes','👃 Mũi|👃 Nose']],
    ['Đo chiều dài lớp học bằng gì cho nhanh?|What is a quick way to measure the classroom?','👣 Bước chân|👣 Footsteps',['✋ Ngón tay|✋ Fingers','🦷 Răng|🦷 Teeth','👁️ Mắt|👁️ Eyes']],
    ['Khi đo bằng thước, em đặt vạch số mấy ở đầu vật?|When measuring with a ruler, which mark goes at the end of the object?','0',['1','5','10']]]);
  const q=T(it[0]); return {topic:tr('Đo độ dài','Measuring length'), q, a:T(it[1]), opts:[it[1],...it[2]].map(T), say:q}; };
const g1Cal = () => { const k=rnd(3);
  if(k===0){ const q=mnDay(); q.topic=tr('Ngày trong tuần, xem lịch','Days of the week and calendar'); return q; }
  if(k===1){ const i=rnd(5), d=randInt(1,20), j=randInt(i+1,6), dd=d+(j-i), D=LANG==='en'?MN_DAYS_EN:MN_DAYS_VI;
    const q=tr(`Hôm nay là <b>${MN_DAYS_VI[i]}</b>, ngày <b>${d}</b>. ${MN_DAYS_VI[j]} tuần này là ngày mấy?`,`Today is <b>${MN_DAYS_EN[i]}</b> the <b>${d}</b>. What date is ${MN_DAYS_EN[j]} this week?`);
    return {topic:tr('Ngày trong tuần, xem lịch','Days of the week and calendar'), q, a:String(dd), opts:[dd,dd+1,dd-1,d].filter((x,k2,s)=>s.indexOf(x)===k2).map(String), say:plain(q)}; }
  const it=pick([['Một tuần lễ có mấy ngày?|How many days are in a week?','7',['5','6','10']],['Ngày đầu tiên của tuần là thứ mấy?|Which is the first school day of the week?','Thứ Hai|Monday',['Chủ nhật|Sunday','Thứ Bảy|Saturday','Thứ Năm|Thursday']],
    ['Bé được nghỉ học vào những ngày nào?|Which days are there no school?','Thứ Bảy, Chủ nhật|Saturday and Sunday',['Thứ Hai, thứ Ba|Monday and Tuesday','Thứ Tư, thứ Năm|Wednesday and Thursday','Thứ Sáu, thứ Hai|Friday and Monday']],
    ['Ngày sau thứ Bảy là ngày nào?|Which day comes after Saturday?','Chủ nhật|Sunday',['Thứ Hai|Monday','Thứ Sáu|Friday','Thứ Ba|Tuesday']]]);
  const q=T(it[0]); return {topic:tr('Ngày trong tuần, xem lịch','Days of the week and calendar'), q, a:T(it[1]), opts:[it[1],...it[2]].map(T), say:q}; };
const G1_SHP = [['🔺','hình tam giác','triangles'],['⚪','hình tròn','circles'],['⬛','hình vuông','squares'],['⭐','ngôi sao','stars']];
const g1CountShapes = () => { const [e,vi,en]=pick(G1_SHP), n=randInt(2,7), others=G1_SHP.filter(x=>x[0]!==e).map(x=>x[0]), seq=shuffle([...Array(n)].map(()=>e).concat([...Array(randInt(3,6))].map(()=>pick(others))));
  const q=tr(`Có mấy ${vi}?`,`How many ${en}?`);
  return {topic:tr('Đếm hình','Counting shapes'), q:`<span class="emo" style="font-size:.6em;letter-spacing:3px">${seq.join('')}</span><br>${q}`, a:String(n), opts:mnNums(n,1), say:q}; };
const G1_3D = bank('Khối lập phương, khối hộp chữ nhật|Cubes and cuboids', [
  ['Con xúc xắc 🎲 có dạng khối gì?|What shape is a dice 🎲?','Khối lập phương|Cube',['Khối hộp chữ nhật|Cuboid','Hình vuông|Square','Hình tròn|Circle']],
  ['Viên gạch 🧱 có dạng khối gì?|What shape is a brick 🧱?','Khối hộp chữ nhật|Cuboid',['Khối lập phương|Cube','Hình tam giác|Triangle','Hình tròn|Circle']],
  ['Quyển sách 📕 có dạng khối gì?|What shape is a book 📕?','Khối hộp chữ nhật|Cuboid',['Khối lập phương|Cube','Hình tròn|Circle','Hình tam giác|Triangle']],
  ['Khối Rubik có dạng khối gì?|What shape is a Rubik\'s cube?','Khối lập phương|Cube',['Khối hộp chữ nhật|Cuboid','Hình tròn|Circle','Hình tam giác|Triangle']],
  ['Cái tủ lạnh có dạng khối gì?|What shape is a fridge?','Khối hộp chữ nhật|Cuboid',['Khối lập phương|Cube','Hình tròn|Circle','Hình vuông|Square']],
  ['Các mặt của khối lập phương là hình gì?|What shape are the faces of a cube?','Hình vuông|Squares',['Hình tròn|Circles','Hình tam giác|Triangles','Ngôi sao|Stars']],
  ['Khối lập phương có mấy mặt?|How many faces does a cube have?','6',['4','5','8']],
  ['Hộp bánh dài 🎁 có dạng khối gì?|What shape is a long gift box 🎁?','Khối hộp chữ nhật|Cuboid',['Khối lập phương|Cube','Hình tròn|Circle','Hình tam giác|Triangle']]]);
const g1_3D = () => { const q=G1_3D(); q.say=mnSpeak(q.q); return q; };
const G1_FLAT = bank('Hình phẳng|Flat shapes', [
  ['Mặt đồng hồ treo tường có dạng hình gì?|What shape is a wall clock face?','Hình tròn|Circle',['Hình vuông|Square','Hình tam giác|Triangle','Hình chữ nhật|Rectangle']],
  ['Cánh cửa ra vào có dạng hình gì?|What shape is a door?','Hình chữ nhật|Rectangle',['Hình tròn|Circle','Hình tam giác|Triangle','Hình vuông|Square']],
  ['Chiếc khăn mùi xoa có 4 cạnh bằng nhau có dạng hình gì?|A handkerchief with 4 equal sides is a…','Hình vuông|Square',['Hình tròn|Circle','Hình tam giác|Triangle','Hình chữ nhật|Rectangle']],
  ['Biển báo "nguy hiểm" có 3 cạnh có dạng hình gì?|A warning sign with 3 sides is a…','Hình tam giác|Triangle',['Hình tròn|Circle','Hình vuông|Square','Hình chữ nhật|Rectangle']],
  ['Mặt quyển vở có dạng hình gì?|What shape is the cover of a notebook?','Hình chữ nhật|Rectangle',['Hình tròn|Circle','Hình tam giác|Triangle','Hình vuông|Square']],
  ['Cái đĩa ăn cơm có dạng hình gì?|What shape is a plate?','Hình tròn|Circle',['Hình vuông|Square','Hình tam giác|Triangle','Hình chữ nhật|Rectangle']],
  ['Hình tam giác có mấy cạnh?|How many sides does a triangle have?','3',['4','5','2']],
  ['Hình vuông có mấy cạnh?|How many sides does a square have?','4',['3','5','6']],
  ['Hình nào không có cạnh nào?|Which shape has no straight sides?','Hình tròn|Circle',['Hình vuông|Square','Hình tam giác|Triangle','Hình chữ nhật|Rectangle']],
  ['Chiếc bánh chưng vuông vức có dạng hình gì?|A square rice cake (bánh chưng) is a…','Hình vuông|Square',['Hình tròn|Circle','Hình tam giác|Triangle','Hình chữ nhật|Rectangle']],
  ['Cái bảng đen trong lớp có dạng hình gì?|What shape is the classroom board?','Hình chữ nhật|Rectangle',['Hình tròn|Circle','Hình tam giác|Triangle','Hình vuông|Square']]]);
const g1Flat = () => { const q=G1_FLAT(); q.say=q.q; return q; };
const g1Cmp10 = () => { const a=randInt(0,10), b=pick([a,randInt(0,10)]), s=a>b?'>':a<b?'<':'=';
  return Q(tr('So sánh số','Comparing numbers'), `${a} ☐ ${b}`, {a:s, opts:['>','<','=']}, {say:tr(`So sánh ${a} và ${b}`,`Compare ${a} and ${b}`)}); };
const g1Pos = () => { const q=mnPos(); q.topic=tr('Vị trí, định hướng','Positions'); return q; };
const g1Pat = () => { const q=mnPattern(); q.topic=tr('Quy luật sắp xếp','Patterns'); return q; };

/* TOÁN LỚP 2 (CT 2018, TT 101/2026 không đổi môn Toán): số đến 1000, cộng trừ trong 1000 (nhớ không quá 1 lượt),
   tìm thành phần, bài toán nhiều hơn/ít hơn, ý nghĩa phép nhân – chia, dm/m/km, kg, lít, ngày – giờ – phút, lịch tháng,
   điểm – đoạn thẳng – đường gấp khúc – tứ giác – khối trụ – khối cầu, biểu đồ tranh, chắc chắn/có thể/không thể.
   Câu nào cũng có say (đọc to). */
function numVi3(n){
  if(n===1000) return 'một nghìn';
  if(n<100) return numVi(n);
  const h=Math.floor(n/100), r=n%100, head=VI_DIG[h]+' trăm';
  if(!r) return head;
  return head+' '+(r<10 ? 'linh '+VI_DIG[r] : numVi(r));
}
function numEn3(n){
  if(n===1000) return 'one thousand';
  if(n<100) return numEn(n);
  const h=Math.floor(n/100), r=n%100, head=EN_ONES[h]+' hundred';
  return r ? head+' and '+numEn(r) : head;
}
const T2 = (vi,en) => tr(vi,en);
/* số có 3 chữ số */
const g2Read = () => { const n=randInt(101,999), W=LANG==='en'?numEn3:numVi3;
  const alt=[...new Set([n, Math.floor(n/100)*100+(n%10)*10+Math.floor(n/10)%10, n+10, n-1, n+100>999?n-100:n+100].filter(x=>x>=101&&x<=999))].slice(0,4);
  if(Math.random()<0.5) return {topic:T2('Số đến 1000','Numbers to 1000'), q:T2(`Số <b>${n}</b> đọc là gì?`,`How do we read <b>${n}</b>?`), a:W(n), opts:alt.map(W), say:T2('Số này đọc là gì?','How do we read this number?')};
  const q=T2(`Số <b>${numVi3(n)}</b> viết là số nào?`,`Which number is <b>${numEn3(n)}</b>?`);
  return {topic:T2('Số đến 1000','Numbers to 1000'), q, a:String(n), opts:alt.map(String), say:plain(q)}; };
const g2Place = () => { const h=randInt(1,9), t=randInt(0,9), u=randInt(0,9), n=h*100+t*10+u, k=rnd(3);
  if(k===0){ const r=numOpts(n,10); const q=T2(`${h} trăm, ${t} chục và ${u} đơn vị là số nào?`,`${h} hundreds, ${t} tens and ${u} ones make which number?`);
    return {topic:T2('Trăm, chục, đơn vị','Hundreds, tens and ones'), q, a:r.a, opts:r.opts, say:q}; }
  if(k===1){ const q=T2(`${n} = ${h*100} + ${t*10} + ☐`,`${n} = ${h*100} + ${t*10} + ☐`); const r=numOpts(u,3);
    return {topic:T2('Trăm, chục, đơn vị','Hundreds, tens and ones'), q, a:r.a, opts:r.opts, say:T2(`${n} bằng ${h*100} cộng ${t*10} cộng mấy?`,`${n} equals ${h*100} plus ${t*10} plus what?`)}; }
  const q=T2(`Số ${n} có mấy trăm?`,`How many hundreds are in ${n}?`), r=numOpts(h,3);
  return {topic:T2('Trăm, chục, đơn vị','Hundreds, tens and ones'), q, a:r.a, opts:r.opts, say:q}; };
const g2Cmp = () => { const a=randInt(100,999); let b=Math.random()<0.5 ? a+pick([-1,1])*pick([1,10,100]) : randInt(100,999); if(b<100||b>999) b=a; if(Math.random()<0.15) b=a;
  const s=a>b?'>':a<b?'<':'='; return {topic:T2('So sánh số có ba chữ số','Comparing 3-digit numbers'), q:`${a} ☐ ${b}`, a:s, opts:['>','<','='], say:T2(`So sánh ${a} và ${b}`,`Compare ${a} and ${b}`)}; };
const g2Next = () => { const k=rnd(3);
  if(k<2){ const n=randInt(101,998), after=k===0, a=after?n+1:n-1, r=numOpts(a,10); const q=T2(`Số liền ${after?'sau':'trước'} của ${n} là số nào?`,`What number comes ${after?'after':'before'} ${n}?`);
    return {topic:T2('Số liền trước, liền sau','Before and after'), q, a:r.a, opts:r.opts, say:q}; }
  const h=randInt(1,8), q=T2(`Số tròn trăm nào đứng ngay sau ${h*100}?`,`Which hundred comes right after ${h*100}?`);
  return {topic:T2('Số liền trước, liền sau','Before and after'), q, a:String(h*100+100), opts:[h*100+100,h*100+10,h*100+1,h*100-100].filter(x=>x>0).map(String), say:q}; };
/* cộng trừ trong 1000: không nhớ hoặc nhớ đúng 1 lượt */
const carries = (a,b) => ((a%10)+(b%10)>=10) + ((Math.floor(a/10)%10)+(Math.floor(b/10)%10)+((a%10)+(b%10)>=10)>=10);
const borrows = (a,b) => ((a%10)<(b%10)) + ((Math.floor(a/10)%10)-((a%10)<(b%10)) < Math.floor(b/10)%10);
const g2Add1000 = () => { let a,b; do{ a=randInt(100,800); b=randInt(10,999-a); }while(carries(a,b)>1);
  const r=numOpts(a+b,10); return {topic:T2('Cộng trong phạm vi 1000','Adding within 1000'), q:`${a} + ${b} = ?`, a:r.a, opts:r.opts, say:T2(`${a} cộng ${b} bằng mấy?`,`What is ${a} plus ${b}?`)}; };
const g2Sub1000 = () => { let a,b; do{ a=randInt(150,999); b=randInt(10,a-10); }while(borrows(a,b)>1);
  const r=numOpts(a-b,10); return {topic:T2('Trừ trong phạm vi 1000','Subtracting within 1000'), q:`${a} − ${b} = ?`, a:r.a, opts:r.opts, say:T2(`${a} trừ ${b} bằng mấy?`,`What is ${a} minus ${b}?`)}; };
const g2Mental = () => { const k=rnd(3);
  if(k===0){ const a=randInt(2,9), b=randInt(11-a,9), r=numOpts(a+b,3); return {topic:T2('Tính nhẩm','Mental maths'), q:`${a} + ${b} = ?`, a:r.a, opts:r.opts, say:T2(`${a} cộng ${b} bằng mấy?`,`What is ${a} plus ${b}?`)}; }
  if(k===1){ const a=randInt(11,18), b=randInt(a-9,9), r=numOpts(a-b,3); return {topic:T2('Tính nhẩm','Mental maths'), q:`${a} − ${b} = ?`, a:r.a, opts:r.opts, say:T2(`${a} trừ ${b} bằng mấy?`,`What is ${a} minus ${b}?`)}; }
  const a=randInt(1,8)*100, b=randInt(1,(1000-a)/100)*100, add=Math.random()<0.5, x=add?a:a+b, r=numOpts(add?a+b:a,100);
  return {topic:T2('Tính nhẩm','Mental maths'), q:`${x} ${add?'+':'−'} ${b} = ?`, a:r.a, opts:r.opts, say:T2(`${x} ${add?'cộng':'trừ'} ${b} bằng mấy?`,`What is ${x} ${add?'plus':'minus'} ${b}?`)}; };
/* tìm thành phần chưa biết */
const g2Find = () => { const k=rnd(3), a=randInt(12,60), b=randInt(5,39), s=a+b;
  if(k===0){ const r=numOpts(b,10); return {topic:T2('Tìm số hạng, số bị trừ, số trừ','Missing numbers'), q:`${a} + ☐ = ${s}`, a:r.a, opts:r.opts, say:T2(`${a} cộng mấy bằng ${s}?`,`${a} plus what makes ${s}?`)}; }
  if(k===1){ const r=numOpts(s,10); return {topic:T2('Tìm số hạng, số bị trừ, số trừ','Missing numbers'), q:`☐ − ${b} = ${a}`, a:r.a, opts:r.opts, say:T2(`Số nào trừ ${b} bằng ${a}?`,`What number minus ${b} makes ${a}?`)}; }
  const r=numOpts(b,10); return {topic:T2('Tìm số hạng, số bị trừ, số trừ','Missing numbers'), q:`${s} − ☐ = ${a}`, a:r.a, opts:r.opts, say:T2(`${s} trừ mấy bằng ${a}?`,`${s} minus what makes ${a}?`)}; };
/* bài toán có lời văn */
const G2_PAIRS = [['Mai','Nam'],['Lan','Hùng'],['An','Bình'],['Hoa','Minh']];
const G2_ITEMS = [['bông hoa','flowers'],['quyển vở','notebooks'],['viên bi','marbles'],['nhãn vở','stickers'],['quả cam','oranges']];
const g2Word = () => { const [x,y]=pick(G2_PAIRS), [vi,en]=pick(G2_ITEMS), k=rnd(4);
  if(k<2){ const a=randInt(12,60), d=randInt(3,25), more=k===0, ans=more?a+d:a-d; if(ans<1) return g2Word();
    const q=T2(`${x} có ${a} ${vi}. ${y} có ${more?'nhiều':'ít'} hơn ${x} ${d} ${vi}. Hỏi ${y} có bao nhiêu ${vi}?`,
      `${x} has ${a} ${en}. ${y} has ${d} ${more?'more':'fewer'} than ${x}. How many ${en} does ${y} have?`);
    const r=numOpts(ans,6); return {topic:T2('Bài toán nhiều hơn, ít hơn','More than, fewer than'), q, a:r.a, opts:r.opts, say:q}; }
  if(k===2){ const m=pick([2,5]), g=randInt(2,10); const q=T2(`Mỗi đĩa có ${m} cái bánh. ${g} đĩa như thế có bao nhiêu cái bánh?`,`Each plate has ${m} cakes. How many cakes are on ${g} plates?`);
    const r=numOpts(m*g,m); return {topic:T2('Bài toán nhân, chia','Times and sharing problems'), q, a:r.a, opts:r.opts, say:q}; }
  const m=pick([2,5]), g=randInt(2,10); const q=T2(`Có ${m*g} cái kẹo chia đều cho ${m} bạn. Mỗi bạn được mấy cái kẹo?`,`${m*g} sweets are shared equally by ${m} children. How many does each child get?`);
  const r=numOpts(g,3); return {topic:T2('Bài toán nhân, chia','Times and sharing problems'), q, a:r.a, opts:r.opts, say:q}; };
/* ý nghĩa phép nhân, chia và tên thành phần */
const g2MulMean = () => { const k=rnd(4);
  if(k===0){ const m=randInt(2,5), g=randInt(2,5); const sum=Array(g).fill(m).join(' + ');
    return {topic:T2('Phép nhân, phép chia','Multiplication and division'), q:`${sum} = ?`, a:`${m} × ${g}`, opts:[`${m} × ${g}`, `${m} + ${g}`, `${m} × ${g+1}`, `${m+g} × ${m}`], say:T2(`${sum} viết thành phép nhân nào?`,`Which multiplication is ${sum}?`)}; }
  if(k===1){ const a=pick([2,5]), b=randInt(2,10); const q=T2(`Trong phép nhân ${a} × ${b} = ${a*b}, số ${a*b} gọi là gì?`,`In ${a} × ${b} = ${a*b}, what is ${a*b} called?`);
    return {topic:T2('Phép nhân, phép chia','Multiplication and division'), q, a:T2('Tích','Product'), opts:[T2('Tích','Product'),T2('Thừa số','Factor'),T2('Tổng','Sum'),T2('Thương','Quotient')], say:q}; }
  if(k===2){ const a=pick([2,5]), b=randInt(2,10); const q=T2(`Trong phép chia ${a*b} : ${a} = ${b}, số ${a*b} gọi là gì?`,`In ${a*b} : ${a} = ${b}, what is ${a*b} called?`);
    return {topic:T2('Phép nhân, phép chia','Multiplication and division'), q, a:T2('Số bị chia','Dividend'), opts:[T2('Số bị chia','Dividend'),T2('Số chia','Divisor'),T2('Thương','Quotient'),T2('Tích','Product')], say:q}; }
  const a=pick([2,5]), b=randInt(2,10); const q=T2(`Trong phép chia ${a*b} : ${a} = ${b}, số ${b} gọi là gì?`,`In ${a*b} : ${a} = ${b}, what is ${b} called?`);
  return {topic:T2('Phép nhân, phép chia','Multiplication and division'), q, a:T2('Thương','Quotient'), opts:[T2('Thương','Quotient'),T2('Số chia','Divisor'),T2('Số bị chia','Dividend'),T2('Hiệu','Difference')], say:q}; };
/* đo lường */
const g2Measure = () => { const k=rnd(6);
  if(k===0){ const d=randInt(1,9), q=T2(`${d} dm = ? cm`,`${d} dm = ? cm`), r=numOpts(d*10,10);
    return {topic:T2('Đề-xi-mét, mét, ki-lô-mét','Decimetres, metres, kilometres'), q, a:r.a, opts:r.opts, say:T2(`${d} đề-xi-mét bằng bao nhiêu xăng-ti-mét?`,`${d} decimetres is how many centimetres?`)}; }
  if(k===1){ const m=randInt(1,9), q=T2(`${m} m = ? dm`,`${m} m = ? dm`), r=numOpts(m*10,10);
    return {topic:T2('Đề-xi-mét, mét, ki-lô-mét','Decimetres, metres, kilometres'), q, a:r.a, opts:r.opts, say:T2(`${m} mét bằng bao nhiêu đề-xi-mét?`,`${m} metres is how many decimetres?`)}; }
  if(k===2){ const it=pick([['Quãng đường từ Hà Nội đến Hải Phòng khoảng 100 …|The road from Hanoi to Hai Phong is about 100 …','km',['m','dm','cm']],
      ['Chiếc bút chì dài khoảng 15 …|A pencil is about 15 … long','cm',['m','km','dm']],['Cửa lớp học cao khoảng 2 …|The classroom door is about 2 … tall','m',['km','cm','kg']],
      ['Gang tay của em dài khoảng 1 …|Your hand span is about 1 …','dm',['km','m','kg']],['1 m = ? cm|1 m = ? cm','100',['10','1000','1']],['1 km = ? m|1 km = ? m','1000',['100','10','10 000']]]);
    const q=T(it[0]); return {topic:T2('Đề-xi-mét, mét, ki-lô-mét','Decimetres, metres, kilometres'), q, a:it[1], opts:[it[1],...it[2]], say:q}; }
  if(k===3){ const a=randInt(2,30), b=randInt(2,30), q=T2(`Bao gạo nặng ${a} kg, bao đỗ nặng ${b} kg. Cả hai bao nặng bao nhiêu ki-lô-gam?`,`A bag of rice weighs ${a} kg and a bag of beans ${b} kg. How heavy are they together?`);
    const r=numOpts(a+b,5,v=>v+' kg'); return {topic:T2('Ki-lô-gam, lít','Kilograms and litres'), q, a:r.a, opts:r.opts, say:q}; }
  if(k===4){ const a=randInt(10,40), b=randInt(2,a-2), q=T2(`Thùng có ${a} l nước, đã dùng ${b} l. Thùng còn bao nhiêu lít nước?`,`A tank has ${a} l of water. ${b} l are used. How much is left?`);
    const r=numOpts(a-b,5,v=>v+' l'); return {topic:T2('Ki-lô-gam, lít','Kilograms and litres'), q, a:r.a, opts:r.opts, say:q}; }
  const it=pick([['Dùng cái gì để biết quả dưa nặng bao nhiêu?|What do you use to find how heavy a melon is?','⚖️ Cái cân|⚖️ Scales',['📏 Cái thước|📏 Ruler','⏰ Đồng hồ|⏰ Clock','🌡️ Nhiệt kế|🌡️ Thermometer']],
    ['Lít dùng để đo gì?|What do we measure in litres?','💧 Lượng nước, sữa, dầu|💧 Water, milk, oil',['📏 Độ dài|📏 Length','⏰ Thời gian|⏰ Time','⚖️ Cân nặng|⚖️ Weight']],
    ['Ki-lô-gam viết tắt là gì?|How do we write kilogram in short?','kg',['km','l','dm']],
    ['Vật nào nặng hơn?|Which is heavier?','🍉 Quả dưa hấu|🍉 A watermelon',['🍃 Chiếc lá|🍃 A leaf','✏️ Bút chì|✏️ A pencil','📄 Tờ giấy|📄 A sheet of paper']]]);
  const q=T(it[0]); return {topic:T2('Ki-lô-gam, lít','Kilograms and litres'), q, a:T(it[1]), opts:[it[1],...it[2]].map(T), say:q}; };
/* thời gian */
const MONTH_DAYS=[31,28,31,30,31,30,31,31,30,31,30,31];
const g2Time = () => { const k=rnd(5);
  if(k===0){ const it=pick([['1 ngày có bao nhiêu giờ?|How many hours are in a day?','24',['12','60','7']],['1 giờ có bao nhiêu phút?|How many minutes are in an hour?','60',['24','100','30']],
      ['Kim phút chỉ số 6 thì là mấy phút?|The minute hand points to 6. How many minutes past?','30',['6','15','60']],['Kim phút chỉ số 3 thì là mấy phút?|The minute hand points to 3. How many minutes past?','15',['3','30','45']],
      ['14 giờ còn gọi là mấy giờ chiều?|What time in the afternoon is 14:00?','2',['4','12','10']],['20 giờ còn gọi là mấy giờ tối?|What time in the evening is 20:00?','8',['10','2','6']]]);
    const q=T(it[0]); return {topic:T2('Ngày, giờ, phút','Days, hours, minutes'), q, a:it[1], opts:[it[1],...it[2]], say:q}; }
  if(k===1){ const h=randInt(1,11), half=Math.random()<0.5, q=T2(`Đồng hồ chỉ kim giờ ở giữa số ${h} và ${h+1}, kim phút chỉ số ${half?6:3}. Bây giờ là mấy giờ?`,`The hour hand is between ${h} and ${h+1} and the minute hand points to ${half?6:3}. What time is it?`);
    const A=half?T2(`${h} giờ 30 phút`,`${h}:30`):T2(`${h} giờ 15 phút`,`${h}:15`);
    return {topic:T2('Xem đồng hồ','Telling the time'), q, a:A, opts:[A, half?T2(`${h} giờ 15 phút`,`${h}:15`):T2(`${h} giờ 30 phút`,`${h}:30`), T2(`${h+1} giờ`,`${h+1}:00`), T2(`6 giờ ${h} phút`,`6:${String(h).padStart(2,'0')}`)], say:q}; }
  if(k===2){ const m=randInt(1,12), d=MONTH_DAYS[m-1], q=T2(`Tháng ${m} (năm thường) có bao nhiêu ngày?`,`How many days are in month ${m} (in a normal year)?`);
    return {topic:T2('Xem lịch','Reading a calendar'), q, a:String(d), opts:['28','30','31','29'], say:q}; }
  const days=LANG==='en'?MN_DAYS_EN:MN_DAYS_VI, s=randInt(0,6), dd=randInt(1,20), plus=pick([7,1,2,14]), q=T2(`Ngày ${dd} là ${days[s]}. Ngày ${dd+plus} là thứ mấy?`,`Day ${dd} is a ${days[s]}. What day is day ${dd+plus}?`);
  return {topic:T2('Xem lịch','Reading a calendar'), q, a:days[(s+plus)%7], opts:[...new Set([days[(s+plus)%7], days[(s+plus+1)%7], days[(s+6+plus)%7], days[s===(s+plus)%7?(s+3)%7:s]])], say:q}; };
/* hình học */
const G2_GEO = bank('Hình học|Shapes and lines', [
  ['Đường gấp khúc gồm 3 đoạn dài 2 cm, 3 cm, 4 cm. Đường gấp khúc dài bao nhiêu?|A broken line has parts of 2 cm, 3 cm and 4 cm. How long is it?','9 cm',['7 cm','24 cm','5 cm']],
  ['Đường gấp khúc gồm 4 đoạn, mỗi đoạn dài 5 cm. Đường gấp khúc dài bao nhiêu?|A broken line has 4 parts of 5 cm each. How long is it?','20 cm',['9 cm','15 cm','25 cm']],
  ['Hình tứ giác có mấy cạnh?|How many sides does a quadrilateral have?','4',['3','5','6']],
  ['Hình nào là hình tứ giác?|Which shape is a quadrilateral?','Hình có 4 cạnh, 4 đỉnh|A shape with 4 sides and 4 corners',['Hình có 3 cạnh|A shape with 3 sides','Hình tròn|A circle','Hình có 5 cạnh|A shape with 5 sides']],
  ['Đoạn thẳng AB có mấy điểm đầu mút?|How many end points does line segment AB have?','2',['1','3','0']],
  ['Ba điểm cùng nằm trên một đường thẳng gọi là gì?|Three points on one straight line are called…','Ba điểm thẳng hàng|Points in a line',['Ba điểm tròn|Round points','Đường cong|A curve','Hình tam giác|A triangle']],
  ['Đường thẳng khác đoạn thẳng ở chỗ nào?|How is a straight line different from a line segment?','Đường thẳng kéo dài mãi hai phía|A line goes on forever both ways',['Đường thẳng bị cong|A line is curved','Đường thẳng có 2 đầu mút|A line has 2 end points','Không khác gì|No difference']],
  ['Cái lon sữa có dạng khối gì?|What solid shape is a milk can?','Khối trụ|Cylinder',['Khối cầu|Sphere','Khối lập phương|Cube','Khối hộp chữ nhật|Cuboid']],
  ['Quả bóng có dạng khối gì?|What solid shape is a ball?','Khối cầu|Sphere',['Khối trụ|Cylinder','Khối lập phương|Cube','Khối hộp chữ nhật|Cuboid']],
  ['Khối nào lăn được về mọi phía?|Which solid can roll in every direction?','Khối cầu|Sphere',['Khối trụ|Cylinder','Khối lập phương|Cube','Khối hộp chữ nhật|Cuboid']],
  ['Đường nào giống cầu vồng?|Which line looks like a rainbow?','Đường cong|A curved line',['Đường thẳng|A straight line','Đoạn thẳng|A line segment','Đường gấp khúc|A broken line']]]);
const g2Geo = () => { const q=G2_GEO(); q.say=q.q; return q; };
/* thống kê – xác suất */
const G2_FRUIT=[['🍎','táo','apples'],['🍌','chuối','bananas'],['🍊','cam','oranges'],['🍇','nho','grapes']];
const g2Chart = () => { const fs=shuffle(G2_FRUIT.slice()).slice(0,3), ns=distinct(3,()=>randInt(1,7)); if(ns.length<3) return g2Chart();
  const rows=fs.map((f,i)=>`${f[0].repeat(ns[i])}`).join('<br>'), k=rnd(3), most=ns.indexOf(Math.max(...ns)), least=ns.indexOf(Math.min(...ns));
  const head=T2('Biểu đồ tranh: số quả mỗi loại','Picture graph: how many of each fruit'), nm=f=>T2(f[1],f[2]);
  if(k===0){ const i=rnd(3), r=numOpts(ns[i],3); const q=`${head}<br><span style="font-size:.8em">${rows}</span><br>${T2(`Có mấy quả ${fs[i][1]}?`,`How many ${fs[i][2]}?`)}`;
    return {topic:T2('Biểu đồ tranh, kiểm đếm','Picture graphs and tallies'), q, a:r.a, opts:r.opts, say:T2(`Nhìn biểu đồ tranh. Có mấy quả ${fs[i][1]}?`,`Look at the picture graph. How many ${fs[i][2]}?`)}; }
  const big=k===1, i=big?most:least, q=`${head}<br><span style="font-size:.8em">${rows}</span><br>${T2(`Loại quả nào ${big?'nhiều':'ít'} nhất?`,`Which fruit has the ${big?'most':'fewest'}?`)}`;
  return {topic:T2('Biểu đồ tranh, kiểm đếm','Picture graphs and tallies'), q, a:nm(fs[i]), opts:fs.map(nm), say:T2(`Nhìn biểu đồ tranh. Loại quả nào ${big?'nhiều':'ít'} nhất?`,`Look at the picture graph. Which fruit has the ${big?'most':'fewest'}?`)}; };
const G2_CHANCE = bank('Chắc chắn, có thể, không thể|Certain, possible, impossible', [
  ['Hộp chỉ có bi đỏ. Lấy 1 viên, viên bi lấy ra ___ là bi đỏ.|A box has only red marbles. The marble you take out ___ be red.','Chắc chắn|Will certainly',['Có thể|Might','Không thể|Cannot']],
  ['Hộp chỉ có bi đỏ. Lấy 1 viên, viên bi lấy ra ___ là bi xanh.|A box has only red marbles. The marble you take out ___ be blue.','Không thể|Cannot',['Chắc chắn|Will certainly','Có thể|Might']],
  ['Hộp có bi đỏ và bi xanh. Lấy 1 viên, viên bi lấy ra ___ là bi xanh.|A box has red and blue marbles. The marble you take out ___ be blue.','Có thể|Might',['Chắc chắn|Will certainly','Không thể|Cannot']],
  ['Ngày mai mặt trời ___ mọc ở hướng đông.|Tomorrow the sun ___ rise in the east.','Chắc chắn|Will certainly',['Có thể|Might','Không thể|Cannot']],
  ['Con mèo ___ biết bay như chim.|A cat ___ fly like a bird.','Không thể|Cannot',['Chắc chắn|Will certainly','Có thể|Might']],
  ['Chiều nay trời ___ mưa.|It ___ rain this afternoon.','Có thể|Might',['Chắc chắn|Will certainly','Không thể|Cannot']],
  ['Tung đồng xu, mặt sấp ___ xuất hiện.|Toss a coin: heads ___ come up.','Có thể|Might',['Chắc chắn|Will certainly','Không thể|Cannot']],
  ['Sau thứ Hai ___ là thứ Ba.|After Monday ___ comes Tuesday.','Chắc chắn|Will certainly',['Có thể|Might','Không thể|Cannot']]]);
const g2Chance = () => { const q=G2_CHANCE(); q.say=q.q.replace('___','…'); return q; };

const MATH = {
  mn: [mnAdd, mnAdd, mnSub, mnSub, mnBond, mnBond, mnNext, mnBig, mnMore, mnMore, mnPattern, mnPattern, mnPos, mnPos, MN_MEASURE, MN_TIME, mnDay, MN_SEASON, MN_3D],
  1: [
    ()=>{ const a=randInt(0,10), b=randInt(0,10-a); return Q(tr('Cộng trong phạm vi 10','Adding within 10'), `${a} + ${b} = ?`, numOpts(a+b,3), {say:tr(`${a} cộng ${b} bằng mấy?`,`What is ${a} plus ${b}?`)}); },
    ()=>{ const a=randInt(1,10), b=randInt(0,a); return Q(tr('Trừ trong phạm vi 10','Subtracting within 10'), `${a} − ${b} = ?`, numOpts(a-b,3), {say:tr(`${a} trừ ${b} bằng mấy?`,`What is ${a} minus ${b}?`)}); },
    ()=>{ const t=randInt(1,8), u=randInt(0,8), v=randInt(0,9-u), w=randInt(0,9-t); const a=t*10+u, b=w*10+v; return Q(tr('Cộng không nhớ trong phạm vi 100','Adding within 100'), `${a} + ${b} = ?`, numOpts(a+b,10), {say:tr(`${a} cộng ${b} bằng mấy?`,`${a} plus ${b}?`)}); },
    ()=>{ const a=randInt(10,99), b=pick([a,randInt(10,99)]); const s=a>b?'>':a<b?'<':'='; return Q(tr('So sánh số','Comparing numbers'), `${a} ☐ ${b}`, {a:s, opts:['>','<','=']}, {say:tr(`So sánh ${a} và ${b}`,`Compare ${a} and ${b}`)}); },
    g1Sub100, g1Mental, g1Tens, g1Tens, g1Read, g1Next, g1Word, g1Word, g1Length, g1Length, g1Cal, g1CountShapes, g1_3D, g1Pos, g1Pat, g1Flat, g1Flat, g1Cmp10
  ],
  2: [
    ()=>{ let a,b; do{ a=randInt(11,89); b=randInt(2,99-a); }while((a%10)+(b%10)<10); return Q(tr('Cộng có nhớ trong phạm vi 100','Adding with regrouping'), `${a} + ${b} = ?`, numOpts(a+b,10), {say:tr(`${a} cộng ${b}`,`${a} plus ${b}`)}); },
    ()=>{ let a,b; do{ a=randInt(20,99); b=randInt(2,a-1); }while((a%10)>=(b%10)); return Q(tr('Trừ có nhớ trong phạm vi 100','Subtracting with regrouping'), `${a} − ${b} = ?`, numOpts(a-b,10), {say:tr(`${a} trừ ${b}`,`${a} minus ${b}`)}); },
    ()=>{ const m=pick([2,5]), k=randInt(1,10); return Q(tr(`Bảng nhân ${m}`,`Times table of ${m}`), `${m} × ${k} = ?`, numOpts(m*k,m), {say:tr(`${m} nhân ${k}`,`${m} times ${k}`)}); },
    ()=>{ const m=pick([2,5]), k=randInt(1,10); return Q(tr(`Bảng chia ${m}`,`Dividing by ${m}`), `${m*k} : ${m} = ?`, numOpts(k,3), {say:tr(`${m*k} chia ${m}`,`${m*k} divided by ${m}`)}); },
    g2Read, g2Read, g2Place, g2Cmp, g2Next, g2Add1000, g2Add1000, g2Sub1000, g2Sub1000, g2Mental, g2Find, g2Word, g2Word, g2MulMean, g2Measure, g2Measure, g2Time, g2Time, g2Geo, g2Chart, g2Chance,
    ()=>{ const a=randInt(5,40), b=randInt(3,30); const t=tr(`Lan có ${a} quả táo, mẹ cho thêm ${b} quả. Lan có tất cả bao nhiêu quả táo?`,`Lan has ${a} apples. Mum gives her ${b} more. How many apples does Lan have?`); return Q(tr('Bài toán có lời văn','Word problem'), t, numOpts(a+b,5), {say:t}); }
  ],
  3: [
    ()=>{ const a=randInt(2,9), b=randInt(2,10); return Q(tr('Bảng nhân 2–9','Times tables 2–9'), `${a} × ${b} = ?`, numOpts(a*b,a)); },
    ()=>{ const a=randInt(2,9), b=randInt(2,10); return Q(tr('Bảng chia 2–9','Division tables 2–9'), `${a*b} : ${a} = ?`, numOpts(b,3)); },
    ()=>{ const a=randInt(12,250), b=randInt(2,9); return Q(tr('Nhân với số có một chữ số','Multiply by one digit'), `${a} × ${b} = ?`, numOpts(a*b,b*3)); },
    ()=>{ const a=randInt(100,800), b=randInt(10,999-a); return Q(tr('Cộng trong phạm vi 1000','Adding within 1000'), `${a} + ${b} = ?`, numOpts(a+b,20)); },
    ()=>{ const d=randInt(3,20), r=randInt(2,d); return Q(tr('Chu vi hình chữ nhật','Perimeter of a rectangle'), tr(`Hình chữ nhật dài ${d} cm, rộng ${r} cm. Chu vi = ? (cm)`,`A rectangle is ${d} cm long and ${r} cm wide. Perimeter = ? (cm)`), numOpts(2*(d+r),4), {ex:`P = (${d} + ${r}) × 2 = ${2*(d+r)}`}); }
  ],
  4: [
    ()=>{ const a=randInt(12,99), b=randInt(11,49); return Q(tr('Nhân với số có hai chữ số','Multiply by two digits'), `${a} × ${b} = ?`, numOpts(a*b,a)); },
    ()=>{ const b=randInt(2,9), k=randInt(120,1200); return Q(tr('Chia cho số có một chữ số','Divide by one digit'), `${b*k} : ${b} = ?`, numOpts(k,10)); },
    ()=>{ const d=randInt(3,12), a=randInt(1,d-1), b=randInt(1,d-1); const s=a>b?'>':a<b?'<':'='; return Q(tr('So sánh phân số cùng mẫu','Compare fractions'), `${a}/${d} ☐ ${b}/${d}`, {a:s,opts:['>','<','=']}); },
    ()=>{ const d=randInt(3,12), a=randInt(1,d-2), b=randInt(1,d-1-a); return Q(tr('Cộng phân số cùng mẫu','Add fractions'), `${a}/${d} + ${b}/${d} = ?`, strOpts(`${a+b}/${d}`,[`${a+b}/${d*2}`,`${a*b}/${d}`,`${a+b+1}/${d}`,`${Math.abs(a-b)}/${d}`])); },
    ()=>{ const avg=randInt(10,60), x=randInt(1,9), y=randInt(1,9); const n=[avg-x, avg+y, avg+x-y]; return Q(tr('Trung bình cộng','Average'), tr(`Trung bình cộng của ${n.join(', ')} là?`,`The average of ${n.join(', ')} is?`), numOpts(avg,4), {ex:`(${n.join(' + ')}) : 3 = ${avg}`}); }
  ],
  5: [
    ()=>{ const a=randInt(10,999)/10, b=randInt(10,999)/100; return Q(tr('Cộng số thập phân','Add decimals'), `${dec(a)} + ${dec(b)} = ?`, numOpts(Math.round((a+b)*100)/100,3,dec)); },
    ()=>{ const a=randInt(100,999)/10, b=randInt(10,Math.floor(a*10))/10; return Q(tr('Trừ số thập phân','Subtract decimals'), `${dec(a)} − ${dec(b)} = ?`, numOpts(Math.round((a-b)*100)/100,3,dec)); },
    ()=>{ const a=randInt(11,99)/10, b=randInt(2,9); return Q(tr('Nhân số thập phân với số tự nhiên','Multiply a decimal'), `${dec(a)} × ${b} = ?`, numOpts(Math.round(a*b*100)/100,3,dec)); },
    ()=>{ const p=pick([10,20,25,50,75,5,15,40]), n=pick([20,40,60,80,100,120,200,400]); return Q(tr('Tỉ số phần trăm','Percentages'), tr(`${p}% của ${n} là?`,`${p}% of ${n} is?`), numOpts(p*n/100,5,dec), {ex:`${n} × ${p} : 100 = ${dec(p*n/100)}`}); },
    ()=>{ const a=randInt(2,20)*2, h=randInt(2,15); return Q(tr('Diện tích hình tam giác','Area of a triangle'), tr(`Tam giác có đáy ${a} cm, chiều cao ${h} cm. Diện tích = ? (cm²)`,`A triangle has base ${a} cm and height ${h} cm. Area = ? (cm²)`), numOpts(a*h/2,6), {ex:`S = ${a} × ${h} : 2 = ${a*h/2}`}); },
    ()=>{ const a=randInt(3,15), b=randInt(3,15), h=randInt(1,10)*2; return Q(tr('Diện tích hình thang','Area of a trapezoid'), tr(`Hình thang có hai đáy ${a} cm và ${b} cm, cao ${h} cm. Diện tích = ? (cm²)`,`A trapezoid has bases ${a} cm and ${b} cm, height ${h} cm. Area = ? (cm²)`), numOpts((a+b)*h/2,6), {ex:`S = (${a} + ${b}) × ${h} : 2 = ${(a+b)*h/2}`}); }
  ],
  6: [
    ()=>{ const a=randInt(-20,20), b=randInt(-20,20); return Q(tr('Cộng số nguyên','Adding integers'), `${a} + ${sgn(b)} = ?`, numOpts(a+b,5,String,true)); },
    ()=>{ const a=randInt(-12,12), b=randInt(-12,12); return Q(tr('Nhân số nguyên','Multiplying integers'), `${sgn(a)} × ${sgn(b)} = ?`, strOpts(String(a*b),[String(-a*b),String(a*b+a),String(a+b),String(a*b-b)].filter(x=>x!==String(a*b)))); },
    ()=>{ const g=randInt(2,12), a=g*randInt(2,9), b=g*randInt(2,9); const G=gcd(a,b); return Q(tr('Ước chung lớn nhất','Greatest common divisor'), `ƯCLN(${a}, ${b}) = ?`.replace('ƯCLN',tr('ƯCLN','GCD')), strOpts(String(G),[String(G*2),String(Math.max(1,G/2|0)),String(a*b/G),'1',String(G+1)])); },
    ()=>{ const a=randInt(2,12), b=randInt(2,12); const L=lcm(a,b); return Q(tr('Bội chung nhỏ nhất','Least common multiple'), `${tr('BCNN','LCM')}(${a}, ${b}) = ?`, strOpts(String(L),[String(a*b===L?L*2:a*b),String(L+a),String(gcd(a,b)),String(L*3)])); },
    ()=>{ const b=randInt(2,9), d=randInt(2,9), a=randInt(1,b-1), c=randInt(1,d-1); const ans=fr(a*d+c*b,b*d); return Q(tr('Cộng phân số khác mẫu','Add unlike fractions'), `${a}/${b} + ${c}/${d} = ?`, strOpts(ans,[fr(a+c,b+d),fr(a*d+c*b+1,b*d),fr(a*c,b*d),fr(Math.abs(a*d-c*b)||1,b*d)]), {ex:`= ${a*d}/${b*d} + ${c*b}/${b*d} = ${ans}`}); },
    ()=>{ const a=randInt(2,20), b=randInt(2,9), c=randInt(2,9); return Q(tr('Thứ tự thực hiện phép tính','Order of operations'), `${a} + ${b} × ${c} = ?`, strOpts(String(a+b*c),[String((a+b)*c),String(a+b+c),String(a*b+c)])); }
  ],
  7: [
    ()=>{ const a=randInt(2,9), n=randInt(2,4); return Q(tr('Luỹ thừa','Powers'), `${a}<sup>${n}</sup> = ?`, strOpts(String(a**n),[String(a*n),String(a**(n-1)),String(a**n+a),String(n**a)])); },
    ()=>{ const b=randInt(2,9), c=randInt(2,9), k=randInt(1,9); const a=b*k; return Q(tr('Tỉ lệ thức','Proportions'), `x / ${a} = ${c} / ${b}  ⇒  x = ?`, numOpts(c*k,4), {ex:`x = ${a} × ${c} : ${b} = ${c*k}`}); },
    ()=>{ const r=randInt(2,20); return Q(tr('Căn bậc hai số học','Square roots'), `√${r*r} = ?`, numOpts(r,3)); },
    ()=>{ const A=randInt(30,90), B=randInt(20,150-A); return Q(tr('Tổng ba góc trong tam giác','Angles in a triangle'), tr(`Tam giác ABC có Â = ${A}°, B̂ = ${B}°. Ĉ = ?`,`Triangle ABC: A = ${A}°, B = ${B}°. C = ?`), numOpts(180-A-B,10,v=>v+'°'), {ex:`Ĉ = 180° − ${A}° − ${B}° = ${180-A-B}°`}); },
    ()=>{ const a=randInt(-9,9)||1, b=randInt(1,6), c=randInt(-9,9)||2, d=randInt(1,6); const ans=fr(a*d+c*b,b*d); return Q(tr('Cộng số hữu tỉ','Adding rational numbers'), `${a}/${b} + ${sgn(c)}/${d} = ?`.replace(/\((-?\d+)\)\/(\d+)/,'($1/$2)'), strOpts(ans,[fr(a+c,b+d),fr(a*d-c*b,b*d),fr(-(a*d+c*b),b*d),fr(a*c,b*d)])); }
  ],
  8: [
    ()=>{ const a=randInt(2,9)*pick([1,-1]), x=randInt(-10,10), b=randInt(-20,20); const c=a*x+b; return Q(tr('Phương trình bậc nhất','Linear equations'), `${a}x ${b<0?'−':'+'} ${Math.abs(b)} = ${c}  ⇒  x = ?`, numOpts(x,4,String,true), {ex:`x = (${c} ${b<0?'+':'−'} ${Math.abs(b)}) : ${sgn(a)} = ${x}`}); },
    ()=>{ const [p,q,h]=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25]]); return Q(tr('Định lí Pythagore','Pythagorean theorem'), tr(`Tam giác vuông có hai cạnh góc vuông ${p} và ${q}. Cạnh huyền = ?`,`A right triangle has legs ${p} and ${q}. Hypotenuse = ?`), numOpts(h,3), {ex:`√(${p}² + ${q}²) = √${p*p+q*q} = ${h}`}); },
    ()=>{ const a=randInt(1,9); return Q(tr('Hằng đẳng thức','Algebraic identities'), `(x + ${a})² = ?`, strOpts(`x² + ${2*a}x + ${a*a}`,[`x² + ${a*a}`,`x² + ${a}x + ${a*a}`,`x² − ${2*a}x + ${a*a}`,`x² + ${2*a}x + ${2*a}`])); },
    ()=>{ const a=randInt(1,9); return Q(tr('Hằng đẳng thức','Algebraic identities'), `x² − ${a*a} = ?`, strOpts(`(x − ${a})(x + ${a})`,[`(x − ${a})²`,`(x + ${a})²`,`(x − ${a*a})(x + 1)`])); },
    ()=>{ const n=randInt(1,9); return Q(tr('Tính nhanh','Mental math'), `${100+n}² = ?`, strOpts(String((100+n)**2),[String(10000+n*n),String(10000+100*n+n*n),String((100+n)**2+100)]), {ex:`(100 + ${n})² = 10000 + ${200*n} + ${n*n}`}); }
  ],
  9: [
    ()=>{ const p=randInt(-9,9), q=randInt(-9,9); if(p===q) return MATH[9][0](); const s=p+q, m=p*q;
      const eq=`x² ${s>0?'−':'+'} ${Math.abs(s)}x ${m<0?'−':'+'} ${Math.abs(m)} = 0`.replace('+ 0x ','').replace('− 0x ','');
      const A=[Math.min(p,q),Math.max(p,q)].join('; ');
      return Q(tr('Phương trình bậc hai','Quadratic equations'), `${eq}`, strOpts(`x = ${A}`,[`x = ${-p}; ${-q}`.replace(/; (-?\d+)$/,(m0,v)=>'; '+v),`x = ${p+1}; ${q-1}`,`x = ${s}; ${m}`]), {ex:tr(`Δ = ${s*s-4*m}, hai nghiệm ${A}`,`Δ = ${s*s-4*m}, roots ${A}`)}); },
    ()=>{ const x=randInt(-9,9), y=randInt(-9,9); return Q(tr('Hệ hai phương trình','Systems of equations'), `x + y = ${x+y}<br>x − y = ${x-y}`, strOpts(`(${x}; ${y})`,[`(${y}; ${x})`,`(${x+1}; ${y-1})`,`(${-x}; ${y})`]), {ex:`2x = ${2*x} ⇒ x = ${x}, y = ${y}`}); },
    ()=>{ const a=randInt(2,9), b=pick([2,3,5,6,7]); return Q(tr('Căn thức bậc hai','Square roots'), `√${a*a*b} = ?`, strOpts(`${a}√${b}`,[`${b}√${a}`,`${a*a}√${b}`,`${a}√${a*b}`])); },
    ()=>{ const p=randInt(-8,8), q=randInt(-8,8), s=p+q, m=p*q; return Q(tr('Hệ thức Vi-ét','Vieta\'s formulas'), tr(`x² ${s>=0?'−':'+'} ${Math.abs(s)}x ${m<0?'−':'+'} ${Math.abs(m)} = 0 có x₁ + x₂ = ?`,`For x² ${s>=0?'−':'+'} ${Math.abs(s)}x ${m<0?'−':'+'} ${Math.abs(m)} = 0, x₁ + x₂ = ?`), numOpts(s,4,String,true)); }
  ],
  10: [
    ()=>{ const a=pick([1,2,-1,-2]), h=randInt(-5,5), k=randInt(-9,9); const b=-2*a*h, c=a*h*h+k;
      const f=`y = ${a===1?'':a===-1?'−':a}x² ${b<0?'−':'+'} ${Math.abs(b)}x ${c<0?'−':'+'} ${Math.abs(c)}`;
      return Q(tr('Hàm số bậc hai — đỉnh parabol','Quadratic function — vertex'), tr(`${f}. Toạ độ đỉnh?`,`${f}. Vertex?`), strOpts(`(${h}; ${k})`,[`(${-h}; ${k})`,`(${h}; ${-k})`,`(${k}; ${h})`]), {ex:`x = −b/2a = ${h}`}); },
    ()=>{ const n=randInt(4,10), k=randInt(2,Math.min(4,n-1)); let C=1; for(let i=0;i<k;i++) C=C*(n-i)/(i+1); return Q(tr('Tổ hợp','Combinations'), `C(${n}, ${k}) = ?`, strOpts(String(C),[String(C*k),String(n*k),String(C+n)])); },
    ()=>{ const n=randInt(4,9), k=randInt(2,3); let A=1; for(let i=0;i<k;i++) A*=n-i; return Q(tr('Chỉnh hợp','Permutations'), `A(${n}, ${k}) = ?`, strOpts(String(A),[String(A/(k===2?2:6)),String(n**k),String(A+n)])); },
    ()=>{ const T=pick([['sin 30°','1/2'],['cos 60°','1/2'],['sin 60°','√3/2'],['cos 30°','√3/2'],['sin 45°','√2/2'],['tan 45°','1'],['cos 90°','0'],['tan 60°','√3'],['sin 90°','1']]);
      return Q(tr('Giá trị lượng giác','Trig values'), `${T[0]} = ?`, strOpts(T[1],['1/2','√3/2','√2/2','1','0','√3'])); },
    ()=>{ const [p,q,h]=pick([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]); const x1=randInt(-5,5), y1=randInt(-5,5); return Q(tr('Khoảng cách hai điểm','Distance between points'), `A(${x1}; ${y1}), B(${x1+p}; ${y1+q}). AB = ?`, numOpts(h,3)); }
  ],
  11: [
    ()=>{ const u=randInt(-5,10), d=randInt(-4,6)||2, n=randInt(5,15); return Q(tr('Cấp số cộng','Arithmetic sequences'), tr(`u₁ = ${u}, d = ${d}. u${n} = ?`,`u₁ = ${u}, d = ${d}. u${n} = ?`).replace(`u${n}`,`u<sub>${n}</sub>`), numOpts(u+(n-1)*d,Math.abs(d)||3,String,true), {ex:`u<sub>n</sub> = u₁ + (n − 1)d = ${u+(n-1)*d}`}); },
    ()=>{ const u=randInt(1,5), q=pick([2,3,-2]), n=randInt(3,6); return Q(tr('Cấp số nhân','Geometric sequences'), `u₁ = ${u}, q = ${q}. u<sub>${n}</sub> = ?`, strOpts(String(u*q**(n-1)),[String(u*q**n),String(u*q*(n-1)),String(u+q*(n-1))])); },
    ()=>{ const a=pick([2,3,5,10]), k=randInt(-2,4); const v=a**k; const vs = k<0 ? `1/${a**-k}` : String(v); return Q(tr('Lôgarit','Logarithms'), `log<sub>${a}</sub> ${vs} = ?`, numOpts(k,2,String,true)); },
    ()=>{ const a=randInt(-4,5)||1, b=randInt(-6,6), c=randInt(-9,9), x0=randInt(-3,4); return Q(tr('Đạo hàm','Derivatives'), `f(x) = ${a}x² ${b<0?'−':'+'} ${Math.abs(b)}x ${c<0?'−':'+'} ${Math.abs(c)}. f′(${x0}) = ?`, numOpts(2*a*x0+b,4,String,true), {ex:`f′(x) = ${2*a}x ${b<0?'−':'+'} ${Math.abs(b)}`}); },
    ()=>{ const T=pick([['sin x','cos x'],['cos x','−sin x'],['eˣ','eˣ'],['ln x','1/x'],['x³','3x²'],['√x','1/(2√x)']]); return Q(tr('Đạo hàm cơ bản','Basic derivatives'), `(${T[0]})′ = ?`, strOpts(T[1],['cos x','−sin x','eˣ','1/x','3x²','1/(2√x)','sin x'])); }
  ],
  12: [
    ()=>{ const a=randInt(1,6)*2, b=randInt(-5,8), k=randInt(1,4); return Q(tr('Tích phân','Integrals'), `∫<sub>0</sub><sup>${k}</sup> (${a}x ${b<0?'−':'+'} ${Math.abs(b)}) dx = ?`, numOpts(a*k*k/2+b*k,5,String,true), {ex:`[${a/2}x² ${b<0?'−':'+'} ${Math.abs(b)}x]₀^${k} = ${a*k*k/2+b*k}`}); },
    ()=>{ const T=pick([['x²','x³/3 + C'],['cos x','sin x + C'],['sin x','−cos x + C'],['eˣ','eˣ + C'],['1/x','ln|x| + C'],['x³','x⁴/4 + C']]); return Q(tr('Nguyên hàm','Antiderivatives'), `∫ ${T[0]} dx = ?`, strOpts(T[1],['x³/3 + C','sin x + C','−cos x + C','eˣ + C','ln|x| + C','x⁴/4 + C','2x + C','cos x + C'])); },
    ()=>{ const T=pick([[tr('Gieo một con xúc xắc. Xác suất ra mặt chẵn?','Roll a die. Probability of an even number?'),'1/2'],[tr('Gieo một con xúc xắc. Xác suất ra mặt 6?','Roll a die. Probability of a 6?'),'1/6'],
       [tr('Tung 2 đồng xu. Xác suất cả hai mặt ngửa?','Toss 2 coins. Probability of two heads?'),'1/4'],[tr('Gieo một con xúc xắc. Xác suất ra số lớn hơn 4?','Roll a die. Probability of more than 4?'),'1/3'],
       [tr('Rút 1 lá từ 52 lá bài. Xác suất ra lá Át?','Draw 1 card from 52. Probability of an ace?'),'1/13']]);
      return Q(tr('Xác suất','Probability'), T[0], strOpts(T[1],['1/2','1/6','1/4','1/3','1/13','2/3'])); },
    ()=>{ const [p,q,r,d]=pick([[1,2,2,3],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9]]); const x=randInt(-3,3), y=randInt(-3,3), z=randInt(-3,3); return Q(tr('Khoảng cách trong không gian Oxyz','Distance in 3D'), `A(${x}; ${y}; ${z}), B(${x+p}; ${y+q}; ${z+r}). AB = ?`, numOpts(d,3)); },
    ()=>{ const a=pick([1,2,3]), h=randInt(-4,4), k=randInt(-9,9); const b=-2*a*h, c=a*h*h+k; return Q(tr('Giá trị nhỏ nhất của hàm số','Minimum value'), `f(x) = ${a===1?'':a}x² ${b<0?'−':'+'} ${Math.abs(b)}x ${c<0?'−':'+'} ${Math.abs(c)}. min f(x) = ?`, numOpts(k,4,String,true), {ex:`f′(x) = 0 ⇔ x = ${h}; f(${h}) = ${k}`}); }
  ]
};
const LEVELS = ['mn',1,2,3,4,5,6,7,8,9,10,11,12];
const levelName = l => l==='mn' ? tr('Mầm non (3–5 tuổi)','Preschool (3–5)') : tr(`Lớp ${l}`,`Grade ${l}`) + (l<=5?tr(' · Tiểu học',' · Primary'):l<=9?tr(' · THCS',' · Middle school'):tr(' · THPT',' · High school'));

/* =========================================================
   KIỂU CÂU MỚI CHO TOÁN 1–5 (js/formats.js): kéo vào, ghép cặp, xếp thứ tự, tìm, phân nhóm
   ========================================================= */
const distinct=(n, gen)=>{ const s=new Set(); let g=0; while(s.size<n && g++<500) s.add(gen()); return [...s]; };
const nearTiles=(ans, cand)=>{ const s=new Set([String(ans)]); for(const c of shuffle(cand.map(String))){ if(s.size>=3) break; s.add(c); } return [...s]; };
const asc=a=>a.slice().sort((x,y)=>x-y);
const tOrder=(nums, show=String, topic=tr('Xếp thứ tự','Ordering'))=>({fmt:'order', topic, key:'order:'+nums.join(','), items:asc(nums).map(show),
  ask:tr('Bé chạm các số theo thứ tự từ bé đến lớn nhé!','Tap the numbers from smallest to biggest!')});
const tMatch=(pairs, topic)=>({fmt:'match', topic, key:'match:'+pairs.map(p=>p[0]).sort().join(','), pairs,
  ask:tr('Bé nối mỗi phép tính với kết quả đúng nhé!','Match each sum with its answer!')});
const tBlank=(q, ans, others, topic, ask)=>({fmt:'drag', topic, key:'drag:'+q, q, answer:[String(ans)], tiles:nearTiles(ans, others), ask});
const MATH_TASKS = {
  mn: [()=>{ const nums=shuffle([1,2,3,4,5,6,7,8,9,10]).slice(0,4); return tOrder(nums, String, tr('Xếp thứ tự','Ordering')); }],
  1: [
    ()=>{ const n=randInt(11,99); return {fmt:'sticks', topic:tr('Que tính','Counting sticks'), key:'sticks:'+n, n, start:[0,0],
      ask:tr(`Bé lấy que tính làm số ${n} nhé! Mỗi bó là một chục.`, `Make ${n} with sticks! Each bundle is ten.`),
      rightSay:tr(`${n} gồm ${Math.floor(n/10)} chục và ${n%10} đơn vị`, `${n} is ${Math.floor(n/10)} tens and ${n%10} ones`)}; },
    ()=>{ const nums=distinct(4,()=>randInt(10,99)); return tOrder(nums, String, tr('Xếp thứ tự số đến 100','Ordering numbers to 100')); },
    ()=>{ const a=randInt(0,9), b=randInt(0,10-a), c=a+b; return tBlank(`${a} + ☐ = ${c}`, b, [b+1,b-1,b+2].filter(x=>x>=0&&x<=10), tr('Điền số còn thiếu','Missing number'),
      tr(`${a} cộng mấy bằng ${c}? Bé kéo số vào ô trống nhé!`,`${a} plus what makes ${c}? Drag the number into the box!`)); },
    ()=>tMatch(distinct(4,()=>randInt(2,10)).map(s=>{ const a=randInt(1,s-1); return [`${a} + ${s-a}`, String(s)]; }), tr('Cộng trong phạm vi 10','Adding within 10')),
    ()=>tOrder(distinct(4,()=>randInt(0,20))),
    ()=>{ const N=randInt(3,6); let ns; do{ ns=distinct(6,()=>randInt(0,10)); }while(ns.filter(x=>x>N).length<1 || ns.filter(x=>x<=N).length<2);
      return {fmt:'find', topic:tr('So sánh số','Comparing numbers'), key:`find:>${N}:`+asc(ns).join(','), move:'float',
        scene:ns.map(x=>({e:`<span class="fball">${x}</span>`, ok:x>N, say:num(x)})),
        ask:tr(`Bé chạm vào các quả bóng có số lớn hơn ${N} nhé!`,`Tap the balloons with numbers bigger than ${N}!`)}; }
  ],
  2: [
    ()=>{ const a=randInt(1,8)*10+randInt(5,9), b=randInt(10-a%10, 9), n=a+b;
      return {fmt:'sticks', topic:tr('Cộng có nhớ với que tính','Carrying with sticks'), key:'sticks:'+a+'+'+b, n, start:[Math.floor(a/10), a%10], carry:true,
        ask:tr(`Có ${a} que tính. Bé thêm ${b} que nữa nhé! Đủ mười que lẻ thì bó thành một chục.`, `There are ${a} sticks. Add ${b} more! Ten loose sticks make one bundle.`),
        rightSay:tr(`${a} cộng ${b} bằng ${n}`, `${a} plus ${b} is ${n}`)}; },
    ()=>{ const n=randInt(51,99); return {fmt:'sticks', topic:tr('Que tính','Counting sticks'), key:'sticks:'+n, n, start:[0,0],
      ask:tr(`Bé lấy que tính làm số ${n} nhé!`, `Make ${n} with sticks!`), rightSay:tr(`${n} gồm ${Math.floor(n/10)} chục và ${n%10} đơn vị`, `${n} is ${Math.floor(n/10)} tens and ${n%10} ones`)}; },
    ()=>{ let a,b; do{ a=randInt(11,79); b=randInt(2,99-a); }while((a%10)+(b%10)<10); const c=a+b;
      return tBlank(`${a} + ☐ = ${c}`, b, [b+10,b-10,b+1,b-1].filter(x=>x>0), tr('Điền số còn thiếu','Missing number'),
        tr(`${a} cộng mấy bằng ${c}? Bé kéo số vào ô trống nhé!`,`${a} plus what makes ${c}?`)); },
    ()=>{ const m=pick([2,5]); return tMatch(distinct(4,()=>randInt(1,10)).map(k=>[`${m} × ${k}`, String(m*k)]), tr(`Bảng nhân ${m}`,`Times table of ${m}`)); },
    ()=>{ let ns; do{ ns=distinct(6,()=>randInt(1,50)); }while(!ns.some(x=>x%2===0) || !ns.some(x=>x%2)); 
      return {fmt:'group', topic:tr('Số chẵn, số lẻ','Even and odd'), key:'group:chanle:'+asc(ns).join(','),
        groups:[{name:tr('Số chẵn','Even'),ic:'🔷'},{name:tr('Số lẻ','Odd'),ic:'🔶'}], items:ns.map(x=>({e:String(x), g:x%2})),
        ask:tr('Bé kéo số chẵn vào giỏ số chẵn, số lẻ vào giỏ số lẻ nhé!','Drag even numbers to Even and odd numbers to Odd!')}; },
    ()=>tOrder(distinct(4,()=>randInt(0,100))), ()=>tOrder(distinct(4,()=>randInt(100,1000)))
  ],
  3: [
    ()=>{ const b=randInt(2,9), a=randInt(2,10); return tBlank(`☐ × ${b} = ${a*b}`, a, [a+1,a-1,a+2].filter(x=>x>0), tr('Tìm thừa số','Missing factor'),
      tr(`Số nào nhân ${b} bằng ${a*b}? Bé kéo vào ô trống nhé!`,`What times ${b} makes ${a*b}?`)); },
    ()=>{ const ps=[]; const used=new Set(); let g=0; while(ps.length<4 && g++<200){ const a=randInt(2,9), b=randInt(2,9), div=Math.random()<0.4;
        const L=div?`${a*b} : ${a}`:`${a} × ${b}`, R=String(div?b:a*b); if(used.has(R)||ps.some(p=>p[0]===L)) continue; used.add(R); ps.push([L,R]); }
      return tMatch(ps, tr('Nhân, chia trong bảng','Times and division tables')); },
    ()=>tOrder(distinct(4,()=>randInt(100,999)))
  ],
  4: [
    ()=>{ const d=randInt(5,12), ns=asc(distinct(4,()=>randInt(1,d-1))); return {...tOrder(ns, n=>`${n}/${d}`, tr('So sánh phân số','Comparing fractions')), key:`order:frac${d}:`+ns.join(','),
      ask:tr('Bé chạm các phân số theo thứ tự từ bé đến lớn nhé!','Tap the fractions from smallest to biggest!')}; },
    ()=>{ const ps=[]; const used=new Set(); let g=0; while(ps.length<4 && g++<200){ const a=randInt(2,99), f=pick([10,100,1000]); const R=String(a*f); if(used.has(R)) continue; used.add(R); ps.push([`${a} × ${f}`, R]); }
      return tMatch(ps, tr('Nhân với 10, 100, 1000','Multiplying by 10, 100, 1000')); },
    ()=>{ let ns; do{ ns=distinct(6,()=>randInt(10,200)); }while(!ns.some(x=>x%3===0) || !ns.some(x=>x%3)); 
      return {fmt:'group', topic:tr('Dấu hiệu chia hết cho 3','Divisible by 3'), key:'group:chia3:'+asc(ns).join(','),
        groups:[{name:tr('Chia hết cho 3','Divisible by 3'),ic:'✅'},{name:tr('Không chia hết cho 3','Not divisible by 3'),ic:'❌'}], items:ns.map(x=>({e:String(x), g:x%3===0?0:1})),
        ask:tr('Bé kéo mỗi số vào đúng giỏ: chia hết cho 3 hay không chia hết cho 3.','Sort the numbers: divisible by 3 or not.')}; }
  ],
  5: [
    ()=>{ const ns=distinct(4,()=>randInt(1,999)/100); return {...tOrder(ns, dec, tr('So sánh số thập phân','Comparing decimals')),
      ask:tr('Bé chạm các số thập phân theo thứ tự từ bé đến lớn nhé!','Tap the decimals from smallest to biggest!')}; },
    ()=>{ const ps=[]; const used=new Set(); let g=0; while(ps.length<4 && g++<200){ const p=pick([10,20,25,50,75,5,40]), n=pick([20,40,60,80,100,200,400]);
        const R=dec(p*n/100); if(used.has(R)||ps.some(x=>x[0]===`${p}% ${tr('của','of')} ${n}`)) continue; used.add(R); ps.push([`${p}% ${tr('của','of')} ${n}`, R]); }
      return tMatch(ps, tr('Tỉ số phần trăm','Percentages')); },
    ()=>{ const a=randInt(10,99)/10, b=randInt(1,99)/10, c=Math.round((a+b)*10)/10;
      return tBlank(`${dec(a)} + ☐ = ${dec(c)}`, dec(b), [dec(Math.round((b+0.1)*10)/10), dec(Math.round((b+1)*10)/10), dec(Math.round(Math.abs(b-1)*10)/10)], tr('Cộng số thập phân','Adding decimals'),
        tr('Bé kéo số thích hợp vào ô trống nhé!','Drag the right number into the box!')); }
  ]
};

function startMath(stage){
  gradeGame(stage, {bank:MATH, tasks:MATH_TASKS, grades:['mn',1,2,3,4,5,6,7,8,9,10,11,12],
    say: (q,g) => g==='mn' ? (q.say || mnSpeak(q.q)) : g<=2 ? (q.say||'') : '',
    sayRight: (q,g) => { if(g==='mn'){ const a=mnSpeak(q.a); return a ? [tr(`Đáp án là ${a}`,`The answer is ${a}`)] : ''; }
      return g<=2 ? [tr(`Đáp án là ${mathAnswerSay(q.a)}`,`The answer is ${mathAnswerSay(q.a)}`)] : ''; }});
}
GAMES.math = {ic:'➗', vi:'Toán theo lớp', en:'Math by grade', bg:'#26a69a', start:startMath};
