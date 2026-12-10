'use strict';
/* =========================================================
   KHOA HỌC: Mầm non → Tự nhiên & Xã hội (1–3) → Khoa học (4–5)
   → Khoa học tự nhiên (6–9) → Vật lí, Hoá học, Sinh học (10–12)
   Chuỗi "tiếng Việt|English"
   ========================================================= */
const WATER_A=['🐟','🐬','🐳','🐙','🦀','🐠'], LAND_A=['🐶','🐱','🐄','🐘','🦁','🐰','🐷','🐴'], FLY_A=['🐦','🦋','🐝','🦅','🦉'];
const HERB=['🐄','🐐','🐰','🐘','🦒','🐴','🐑'], CARN=['🦁','🐯','🦈','🐺','🦅','🐊'];
const EGG=['🐔','🦆','🐢','🐟','🐍','🐦','🐊'], LIVE=['🐄','🐶','🐱','🐘','🐬','🐳','🐒'];
const SCI_MN = [
  oneOf('Con vật quanh em|Animals','Con nào sống dưới nước?|Which one lives in water?', WATER_A, [...LAND_A,...FLY_A]),
  oneOf('Con vật quanh em|Animals','Con nào biết bay?|Which one can fly?', FLY_A, [...LAND_A,...WATER_A]),
  bank('Giác quan|Our senses', [['Bé nhìn bằng gì?|What do we see with?','👁️',['👂','👃','👅']],['Bé nghe bằng gì?|What do we hear with?','👂',['👁️','👃','✋']],
    ['Bé ngửi bằng gì?|What do we smell with?','👃',['👂','👁️','✋']],['Bé nếm bằng gì?|What do we taste with?','👅',['👂','👃','✋']]]),
  bank('Thời tiết|Weather', [['Trời mưa, bé cần mang gì?|It is raining. What do you need?','☂️',['🕶️','👡','🎈']],['Trời lạnh, bé mặc gì?|It is cold. What do you wear?','🧥',['🩳','👙','👡']],
    ['Ban đêm trên trời có gì?|What is in the sky at night?','🌙',['☀️','🌈','🌻']],['Trời nắng to, bé đội gì?|It is very sunny. What do you wear?','🧢',['🧤','🧣','☂️']]]),
  bank('Thói quen tốt|Good habits', [['Trước khi ăn, bé cần làm gì?|What do you do before eating?','🧼',['📺','🎮','🛏️']],['Bé đánh răng mỗi ngày để giữ gìn gì?|We brush every day to keep what healthy?','🦷',['👂','✋','🦶']],
    ['Cây cần gì để lớn?|What do plants need to grow?','💧',['🍬','🧸','📱']]])
];
const SCI = {
  mn: SCI_MN,
  1: [...SCI_MN.slice(0,2),
    oneOf('Động vật|Animals','Con vật nào ăn thịt?|Which animal eats meat?', CARN, HERB),
    oneOf('Động vật|Animals','Con vật nào ăn cỏ?|Which animal eats grass?', HERB, CARN),
    bank('Cơ thể em|My body', [['Bộ phận nào giúp em nhìn?|Which part helps you see?','Mắt|Eyes',['Tai|Ears','Mũi|Nose','Lưỡi|Tongue']],
      ['Bộ phận nào giúp em nghe?|Which part helps you hear?','Tai|Ears',['Mắt|Eyes','Tay|Hands','Chân|Legs']],['Bộ phận nào giúp em đi lại?|Which part helps you walk?','Chân|Legs',['Tai|Ears','Mắt|Eyes','Mũi|Nose']]]),
    bank('An toàn giao thông|Road safety', [['Đèn giao thông màu nào nghĩa là phải dừng lại?|Which traffic light means stop?','🔴',['🟢','🟡','🔵']],
      ['Đèn màu nào thì được đi?|Which traffic light means go?','🟢',['🔴','🟡','🟣']]])],
  2: [oneOf('Động vật|Animals','Con vật nào đẻ trứng?|Which animal lays eggs?', EGG, LIVE), oneOf('Động vật|Animals','Con vật nào đẻ con?|Which animal gives birth to live young?', LIVE, EGG),
    bank('Thực vật|Plants', [['Bộ phận nào của cây hút nước từ đất?|Which part of a plant takes in water from the soil?','Rễ|Roots',['Lá|Leaves','Hoa|Flowers','Quả|Fruits']],
      ['Bộ phận nào của cây thường có màu xanh và giúp cây tạo thức ăn?|Which part of a plant is usually green and makes food?','Lá|Leaves',['Rễ|Roots','Thân|Stem','Hoa|Flowers']],
      ['Bộ phận nào nâng đỡ cây và đưa nước lên lá?|Which part holds the plant up and carries water to the leaves?','Thân|Stem',['Rễ|Roots','Hoa|Flowers','Quả|Fruits']]]),
    bank('Thời gian|Time', [['Một tuần có mấy ngày?|How many days are in a week?','7',['5','6','10']],['Một năm có mấy tháng?|How many months are in a year?','12',['10','7','24']],
      ['Một ngày có bao nhiêu giờ?|How many hours are in a day?','24',['12','60','7']],['Một giờ có bao nhiêu phút?|How many minutes are in an hour?','60',['24','100','30']]])],
  3: [bank('Cơ quan trong cơ thể|Organs', [['Cơ quan nào giúp em thở?|Which organ helps you breathe?','Phổi|Lungs',['Tim|Heart','Dạ dày|Stomach','Thận|Kidneys']],
      ['Cơ quan nào bơm máu đi khắp cơ thể?|Which organ pumps blood around the body?','Tim|Heart',['Phổi|Lungs','Dạ dày|Stomach','Não|Brain']],
      ['Cơ quan nào điều khiển mọi hoạt động của cơ thể?|Which organ controls the whole body?','Não|Brain',['Tim|Heart','Phổi|Lungs','Gan|Liver']],
      ['Thức ăn được tiêu hoá chủ yếu ở đâu?|Where is food mainly digested?','Dạ dày và ruột|Stomach and intestines',['Phổi|Lungs','Tim|Heart','Thận|Kidneys']],
      ['Cơ quan nào lọc máu và tạo ra nước tiểu?|Which organ filters blood and makes urine?','Thận|Kidneys',['Tim|Heart','Phổi|Lungs','Não|Brain']]]),
    bank('Trái Đất và bầu trời|Earth and sky', [['Mặt Trời mọc ở hướng nào?|In which direction does the Sun rise?','Đông|East',['Tây|West','Nam|South','Bắc|North']],
      ['Trái Đất quay quanh…|The Earth moves around…','Mặt Trời|the Sun',['Mặt Trăng|the Moon','Sao Hoả|Mars','Sao Kim|Venus']],
      ['Mặt Trăng quay quanh…|The Moon moves around…','Trái Đất|the Earth',['Mặt Trời|the Sun','Sao Mộc|Jupiter','Sao Hoả|Mars']],
      ['Trái Đất có hình gì?|What shape is the Earth?','Gần giống hình cầu|Nearly a sphere',['Hình vuông|A square','Hình tam giác|A triangle','Hình phẳng|Flat']]]),
    oneOf('Động vật|Animals','Con vật nào ăn thịt?|Which animal eats meat?', CARN, HERB), oneOf('Động vật|Animals','Con vật nào đẻ trứng?|Which animal lays eggs?', EGG, LIVE)],
};
/* ---- Khoa học 4–5 ---- */
const FOODG = classify('Nhóm chất dinh dưỡng|Food groups', w=>`<span class="emo">${w}</span><br>${T('Thuộc nhóm chất nào?|Which food group?')}`, [
  ['Chất bột đường|Carbohydrates',['🍚','🍞','🥔','🍝','🌽']],['Chất đạm|Protein',['🥩','🐟','🥚','🍗','🦐']],['Chất béo|Fats',['🧈','🥜','🥑']],['Vitamin và chất khoáng|Vitamins & minerals',['🥦','🍊','🥕','🍎','🥬']]]);
const WATER = bank('Nước|Water', [['Nước ở thể rắn gọi là gì?|What is solid water called?','Nước đá|Ice',['Hơi nước|Steam','Sương mù|Fog','Mây|Cloud']],
  ['Nước sôi ở bao nhiêu độ C (ở mực nước biển)?|At what °C does water boil (at sea level)?','100 °C',['0 °C','50 °C','37 °C']],
  ['Nước đông đặc thành đá ở bao nhiêu độ C?|At what °C does water freeze?','0 °C',['100 °C','10 °C','−20 °C']],
  ['Hơi nước gặp lạnh chuyển thành nước gọi là gì?|Water vapour cooling into liquid is called…','Sự ngưng tụ|Condensation',['Sự bay hơi|Evaporation','Sự đông đặc|Freezing','Sự nóng chảy|Melting']],
  ['Nước chuyển từ thể lỏng sang thể khí gọi là gì?|Liquid water turning into gas is called…','Sự bay hơi|Evaporation',['Sự ngưng tụ|Condensation','Sự đông đặc|Freezing','Sự nóng chảy|Melting']]]);
const AIR = bank('Không khí|Air', [['Khí nào chiếm nhiều nhất trong không khí?|Which gas makes up most of the air?','Ni-tơ|Nitrogen',['Ô-xi|Oxygen','Các-bô-níc|Carbon dioxide','Hơi nước|Water vapour']],
  ['Khí nào cần cho sự cháy và sự thở?|Which gas is needed for burning and breathing?','Ô-xi|Oxygen',['Ni-tơ|Nitrogen','Các-bô-níc|Carbon dioxide','Hi-đrô|Hydrogen']],
  ['Khi quang hợp, cây hấp thụ khí gì?|During photosynthesis, plants take in…','Các-bô-níc (CO₂)|Carbon dioxide (CO₂)',['Ô-xi|Oxygen','Ni-tơ|Nitrogen','Hơi nước|Water vapour']],
  ['Âm thanh KHÔNG truyền được qua đâu?|Sound CANNOT travel through…','Chân không|A vacuum',['Không khí|Air','Nước|Water','Sắt|Iron']]]);
const ENERGY = oneOf('Năng lượng|Energy','Nguồn năng lượng nào là năng lượng sạch, tái tạo?|Which energy source is clean and renewable?', ['Mặt Trời|Solar','Gió|Wind','Nước chảy|Running water'], ['Than đá|Coal','Xăng dầu|Oil','Khí đốt|Natural gas']);
const CONDUCT = oneOf('Vật dẫn điện|Conductors','Vật liệu nào dẫn điện tốt?|Which material conducts electricity well?', ['Đồng|Copper','Nhôm|Aluminium','Sắt|Iron'], ['Nhựa|Plastic','Gỗ khô|Dry wood','Cao su|Rubber','Thuỷ tinh|Glass']);
const LIFE5 = bank('Sự sinh sản|Reproduction', [['Cơ quan sinh sản của cây có hoa là gì?|What is the reproductive organ of a flowering plant?','Hoa|The flower',['Rễ|The root','Lá|The leaf','Thân|The stem']],
  ['Ếch con mới nở gọi là gì?|What is a baby frog called?','Nòng nọc|Tadpole',['Sâu|Caterpillar','Nhộng|Pupa','Ấu trùng ruồi|Maggot']],
  ['Bướm trải qua giai đoạn nào trước khi thành bướm?|What stage comes right before a butterfly?','Nhộng|Pupa',['Nòng nọc|Tadpole','Phôi|Embryo','Hạt|Seed']]]);
Object.assign(SCI, {4:[FOODG, WATER, AIR, ...SCI[3].slice(0,1)], 5:[CONDUCT, ENERGY, LIFE5, FOODG, WATER]});

/* ---- KHTN 6–9 ---- */
const UNITS = pairs('Đơn vị đo (SI)|SI units', w=>`${T('Đơn vị đo của|SI unit of')} <b>${w}</b>?`, [['khối lượng|mass','kg'],['độ dài|length','m'],['thời gian|time','s'],['lực|force','N'],['nhiệt độ (SI)|temperature (SI)','K'],
  ['áp suất|pressure','Pa'],['công, năng lượng|work, energy','J'],['công suất|power','W'],['điện trở|resistance','Ω'],['cường độ dòng điện|electric current','A'],['hiệu điện thế|voltage','V'],['tần số|frequency','Hz']]);
const CELL = bank('Tế bào|Cells', [['Đơn vị cấu tạo cơ bản của cơ thể sống là gì?|The basic unit of all living things is…','Tế bào|The cell',['Mô|Tissue','Cơ quan|Organ','Phân tử|Molecule']],
  ['Bào quan nào thực hiện quang hợp?|Which organelle carries out photosynthesis?','Lục lạp|Chloroplast',['Ti thể|Mitochondrion','Nhân|Nucleus','Ribosome']],
  ['Bào quan nào là "nhà máy năng lượng" của tế bào?|Which organelle is the "powerhouse" of the cell?','Ti thể|Mitochondrion',['Lục lạp|Chloroplast','Nhân|Nucleus','Không bào|Vacuole']],
  ['Vật chất di truyền của tế bào nhân thực nằm chủ yếu ở đâu?|Where is most genetic material in a eukaryotic cell?','Nhân|Nucleus',['Màng tế bào|Cell membrane','Tế bào chất|Cytoplasm','Thành tế bào|Cell wall']]]);
const STATES = bank('Chuyển thể của chất|Changes of state', [['Rắn → lỏng gọi là gì?|Solid → liquid is called…','Nóng chảy|Melting',['Đông đặc|Freezing','Bay hơi|Evaporation','Ngưng tụ|Condensation']],
  ['Lỏng → rắn gọi là gì?|Liquid → solid is called…','Đông đặc|Freezing',['Nóng chảy|Melting','Bay hơi|Evaporation','Ngưng tụ|Condensation']],
  ['Khí → lỏng gọi là gì?|Gas → liquid is called…','Ngưng tụ|Condensation',['Bay hơi|Evaporation','Nóng chảy|Melting','Đông đặc|Freezing']]]);
const ELEM = [['H','Hydrogen','Hydrogen',1,1],['He','Helium','Helium',2,4],['Li','Lithium','Lithium',3,7],['C','Carbon','Carbon',6,12],['N','Nitrogen','Nitrogen',7,14],['O','Oxygen','Oxygen',8,16],
  ['Na','Sodium (natri)','Sodium',11,23],['Mg','Magnesium','Magnesium',12,24],['Al','Nhôm (aluminium)','Aluminium',13,27],['S','Lưu huỳnh (sulfur)','Sulfur',16,32],['Cl','Chlorine','Chlorine',17,35.5],
  ['K','Potassium (kali)','Potassium',19,39],['Ca','Calcium','Calcium',20,40],['Fe','Sắt|Iron',null,26,56],['Cu','Đồng|Copper',null,29,64],['Zn','Kẽm|Zinc',null,30,65],['Ag','Bạc|Silver',null,47,108],['Au','Vàng|Gold',null,79,197],['Hg','Thuỷ ngân|Mercury',null,80,201],['Pb','Chì|Lead',null,82,207]];
const elName = e => e[2] ? T(e[1]+'|'+e[2]) : T(e[1]);
const symQ = () => { const e=pick(ELEM), rev=Math.random()<0.5, others=shuffle(ELEM.filter(x=>x!==e)).slice(0,3);
  return rev ? {topic:T('Kí hiệu hoá học|Chemical symbols'), q:`${T('Kí hiệu của nguyên tố|Symbol of')} <b>${elName(e)}</b>?`, a:e[0], opts:[e[0],...others.map(x=>x[0])]}
             : {topic:T('Kí hiệu hoá học|Chemical symbols'), q:`<b>${e[0]}</b> ${T('là nguyên tố nào?|is which element?')}`, a:elName(e), opts:[elName(e),...others.map(elName)]}; };
const zQ = () => { const e=pick(ELEM.slice(0,13)); return {topic:T('Số hiệu nguyên tử|Atomic number'), q:`${T('Số proton trong hạt nhân nguyên tử|Number of protons in an atom of')} <b>${e[0]}</b>?`, a:String(e[3]), opts:[e[3],e[3]+1,e[3]-1,e[4]].map(String)}; };
const MASS = Object.fromEntries(ELEM.map(e=>[e[0],e[4]]));
const sub = f => f.replace(/(\d+)/g,'<sub>$1</sub>');
function molar(f){ let m=0; for(const [,el,n] of f.matchAll(/([A-Z][a-z]?)(\d*)/g)) m+=MASS[el]*(n?+n:1); return Math.round(m*10)/10; }
const COMPOUNDS=['H2O','CO2','NaCl','H2SO4','CaCO3','NaOH','HCl','Fe2O3','CuO','NH3','CH4','O2','MgO','Al2O3','KCl','SO2','C6H12O6','C2H5OH'];
const molarQ = () => { const f=pick(COMPOUNDS), m=molar(f), d=[m+16, m-1, m+2, m*2].map(x=>Math.round(x*10)/10);
  return {topic:T('Khối lượng mol|Molar mass'), q:`M(${sub(f)}) = ? g/mol`, a:dec(m), opts:[m,...d].map(dec),
    ex:[...f.matchAll(/([A-Z][a-z]?)(\d*)/g)].map(([,e,n])=>`${n||1}×${dec(MASS[e])}`).join(' + ')+' = '+dec(m)}; };
const speedQ = () => { const v=randInt(2,12)*5, t=randInt(1,4); return {topic:T('Tốc độ|Speed'), q:T(`Xe đi ${v*t} km trong ${t} giờ. Tốc độ = ? (km/h)|A car travels ${v*t} km in ${t} h. Speed = ? (km/h)`), a:String(v), opts:numOpts(v,10).opts, ex:'v = s / t'}; };
const weightQ = () => { const m=randInt(2,60); return {topic:T('Trọng lượng|Weight'), q:T(`Vật có khối lượng ${m} kg. Trọng lượng ≈ ? N (g ≈ 10 m/s²)|An object has a mass of ${m} kg. Its weight ≈ ? N (g ≈ 10 m/s²)`), a:String(m*10), opts:[m*10,m,m*100,m*10+10].map(String), ex:'P = 10·m'}; };
const densityQ = () => { const D=pick([1000,2700,7800,800,11300]), V=pick([0.001,0.002,0.005,0.01]); const m=Math.round(D*V*100)/100;
  return {topic:T('Khối lượng riêng|Density'), q:T(`Vật có m = ${dec(m)} kg, V = ${dec(V)} m³. D = ? kg/m³|An object has m = ${dec(m)} kg, V = ${dec(V)} m³. Density = ? kg/m³`), a:String(D), opts:[D,D*10,D/10,D+500].map(dec), ex:'D = m / V'}; };
const pressureQ = () => { const F=randInt(2,20)*100, S=pick([0.5,2,4,5]); const p=F/S; return {topic:T('Áp suất|Pressure'), q:T(`Lực ép ${F} N lên diện tích ${dec(S)} m². Áp suất = ? Pa|A force of ${F} N on ${dec(S)} m². Pressure = ? Pa`), a:dec(p), opts:[p,F*S,p*2,p+100].map(dec), ex:'p = F / S'}; };
const ohmQ = () => { const R=pick([2,4,5,10,12,20]), I=pick([0.5,1,1.5,2,3]), U=R*I; return {topic:T('Định luật Ohm|Ohm\'s law'), q:T(`U = ${dec(U)} V, R = ${R} Ω. I = ? A`), a:dec(I), opts:[I,U*R,R/U,I*2].map(x=>dec(Math.round(x*100)/100)), ex:'I = U / R'}; };
const BODY8 = classify('Cơ thể người|Human body', w=>`<b>${w}</b> ${T('thuộc hệ cơ quan nào?|belongs to which body system?')}`, [
  ['Hệ tuần hoàn|Circulatory system',['Tim|Heart','Mạch máu|Blood vessels']],['Hệ hô hấp|Respiratory system',['Phổi|Lungs','Khí quản|Trachea']],['Hệ tiêu hoá|Digestive system',['Dạ dày|Stomach','Ruột non|Small intestine','Gan|Liver']],
  ['Hệ bài tiết|Excretory system',['Thận|Kidneys','Bóng đái|Bladder']],['Hệ thần kinh|Nervous system',['Não|Brain','Tuỷ sống|Spinal cord']]]);
const GEN9 = bank('Di truyền|Genetics', [['Phân tử mang thông tin di truyền là gì?|Which molecule carries genetic information?','ADN|DNA',['Protein','Lipid','Glucose']],
  ['Tế bào sinh dưỡng của người có bao nhiêu NST?|How many chromosomes are in a human body cell?','46',['23','44','48']],['Cặp NST giới tính của nam giới?|Sex chromosomes of a human male?','XY',['XX','YY','XO']],
  ['Aa × Aa (trội hoàn toàn): tỉ lệ kiểu hình F1?|Aa × Aa (complete dominance): F1 phenotype ratio?','3 : 1',['1 : 1','1 : 2 : 1','9 : 3 : 3 : 1']],
  ['Aa × Aa: tỉ lệ kiểu gen F1?|Aa × Aa: F1 genotype ratio?','1 : 2 : 1',['3 : 1','1 : 1','2 : 1']],['Aa × aa: tỉ lệ kiểu hình?|Aa × aa: phenotype ratio?','1 : 1',['3 : 1','1 : 2 : 1','2 : 1']]]);
const ECO = bank('Sinh thái|Ecology', [['Chuỗi: Cỏ → Thỏ → Cáo. Sinh vật sản xuất là?|Food chain: Grass → Rabbit → Fox. The producer is?','Cỏ|Grass',['Thỏ|Rabbit','Cáo|Fox','Vi khuẩn|Bacteria']],
  ['Chuỗi: Cỏ → Thỏ → Cáo. Sinh vật tiêu thụ bậc 1 là?|Food chain: Grass → Rabbit → Fox. The primary consumer is?','Thỏ|Rabbit',['Cỏ|Grass','Cáo|Fox','Mặt Trời|The Sun']],
  ['Sinh vật nào phân giải xác sinh vật?|Which organisms break down dead matter?','Vi khuẩn, nấm|Bacteria and fungi',['Cây xanh|Green plants','Động vật ăn thịt|Carnivores','Động vật ăn cỏ|Herbivores']]]);
Object.assign(SCI, {6:[UNITS, CELL, STATES, weightQ], 7:[speedQ, symQ, zQ, UNITS, CELL], 8:[molarQ, densityQ, pressureQ, BODY8, symQ], 9:[ohmQ, GEN9, ECO, molarQ, UNITS]});

/* ---- THPT ---- */
const fallQ = () => { const t=randInt(1,5); return Math.random()<0.5
  ? {topic:T('Rơi tự do|Free fall'), q:T(`Vật rơi tự do không vận tốc đầu trong ${t} s (g = 10 m/s²). Vận tốc = ? m/s|An object falls freely from rest for ${t} s (g = 10 m/s²). Speed = ? m/s`), a:String(10*t), opts:[10*t,5*t*t,10*t+10,t].map(String), ex:'v = g·t'}
  : {topic:T('Rơi tự do|Free fall'), q:T(`Vật rơi tự do không vận tốc đầu trong ${t} s (g = 10 m/s²). Quãng đường = ? m|An object falls freely from rest for ${t} s (g = 10 m/s²). Distance = ? m`), a:String(5*t*t), opts:[5*t*t,10*t,10*t*t,5*t].map(String), ex:'s = ½·g·t²'}; };
const newtonQ = () => { const m=randInt(2,20), a=randInt(1,6); return {topic:T('Định luật II Newton|Newton\'s 2nd law'), q:`m = ${m} kg, a = ${a} m/s². F = ? N`, a:String(m*a), opts:[m*a,m+a,m*a*10,m*a+m].map(String), ex:'F = m·a'}; };
const kinQ = () => { const m=pick([2,4,6,10]), v=randInt(2,10); return {topic:T('Động năng|Kinetic energy'), q:`m = ${m} kg, v = ${v} m/s. W<sub>đ</sub> = ? J`.replace('đ',T('đ|k')), a:String(m*v*v/2), opts:[m*v*v/2,m*v*v,m*v,m*v/2].map(String), ex:'W = ½·m·v²'}; };
const potQ = () => { const m=randInt(1,10), h=randInt(2,20); return {topic:T('Thế năng trọng trường|Gravitational potential energy'), q:`m = ${m} kg, h = ${h} m, g = 10 m/s². W<sub>t</sub> = ? J`, a:String(m*h*10), opts:[m*h*10,m*h,m*h*5,m*10+h].map(String), ex:'W = m·g·h'}; };
const waveQ = () => { const l=pick([0.5,1,2,4]), f=pick([10,20,50,100]); return {topic:T('Sóng cơ|Waves'), q:`λ = ${dec(l)} m, f = ${f} Hz. v = ? m/s`, a:dec(l*f), opts:[l*f,f/l,l*f*2,l+f].map(dec), ex:'v = λ·f'}; };
const periodQ = () => { const T0=pick([0.1,0.2,0.5,0.25,0.02]); return {topic:T('Chu kì và tần số|Period and frequency'), q:`T = ${dec(T0)} s. f = ? Hz`, a:dec(1/T0), opts:[1/T0,T0,2/T0,1/T0+1].map(x=>dec(Math.round(x*100)/100)), ex:'f = 1 / T'}; };
const boyleQ = () => { const p1=pick([1,2,3]), V1=pick([6,8,12,24]), k=pick([2,3,4]); return {topic:T('Định luật Boyle (đẳng nhiệt)|Boyle\'s law'), q:`p₁ = ${p1} atm, V₁ = ${V1} L → V₂ = ${dec(V1/k)} L. p₂ = ? atm`, a:dec(p1*k), opts:[p1*k,p1/k,p1+k,p1*k*2].map(x=>dec(Math.round(x*100)/100)), ex:'p₁V₁ = p₂V₂'}; };
const NUCL=[['C',12,6],['C',14,6],['O',16,8],['Na',23,11],['Fe',56,26],['U',235,92],['U',238,92],['He',4,2],['N',14,7]];
const nuclQ = () => { const [s,A,Z]=pick(NUCL); return {topic:T('Cấu tạo hạt nhân|Nuclear structure'), q:`<sup>${A}</sup><sub>${Z}</sub>${s}: ${T('số nơtron = ?|number of neutrons = ?')}`, a:String(A-Z), opts:[A-Z,A,Z,A+Z].map(String), ex:'N = A − Z'}; };
const valQ = () => { const Z=randInt(3,20); if(Z===2) return valQ(); const v = Z<=2?Z : Z<=10?Z-2 : Z<=18?Z-10 : Z-18; const shells=Z<=2?1:Z<=10?2:Z<=18?3:4;
  const R=['I','II','III','IV','V','VI','VII','VIII'];
  return Math.random()<0.5
    ? {topic:T('Cấu tạo nguyên tử|Atomic structure'), q:`Z = ${Z}. ${T('Số electron lớp ngoài cùng?|Number of outer-shell electrons?')}`, a:String(v), opts:[v,v+1,v-1||3,Z].map(String)}
    : {topic:T('Bảng tuần hoàn|Periodic table'), q:`Z = ${Z}. ${T('Nguyên tố thuộc chu kì mấy, nhóm mấy?|Which period and group?')}`, a:`${T('Chu kì|Period')} ${shells}, ${R[v-1]}A`,
       opts:[`${T('Chu kì|Period')} ${shells}, ${R[v-1]}A`,`${T('Chu kì|Period')} ${shells+1}, ${R[v-1]}A`,`${T('Chu kì|Period')} ${shells}, ${R[v%8]}A`,`${T('Chu kì|Period')} ${v}, ${R[shells-1]}A`],
       ex:T(`Cấu hình lớp: ${[2,8,8,2].slice(0,shells).map((c,i)=>i<shells-1?c:v).join(', ')}|Shells: ${[2,8,8,2].slice(0,shells).map((c,i)=>i<shells-1?c:v).join(', ')}`)}; };
const phQ = () => { const n=randInt(1,13); return {topic:'pH', q:`[H⁺] = 10<sup>−${n}</sup> M. pH = ?`, a:String(n), opts:[n,14-n===n?n+1:14-n,n+1,n-1||n+2].map(String), ex:'pH = −log[H⁺]'}; };
const ORG = pairs('Hoá hữu cơ|Organic chemistry', w=>`<b>${w}</b> ${T('có tên gọi là?|is called?')}`, [['CH₄','Methane'],['C₂H₆','Ethane'],['C₂H₄','Ethylene (ethene)'],['C₂H₂','Acetylene (ethyne)'],['C₆H₆','Benzene'],['C₂H₅OH','Ethanol'],['CH₃COOH','Acetic acid'],['C₆H₁₂O₆','Glucose'],['C₁₂H₂₂O₁₁','Saccharose (sucrose)']]);
const fCH = (c,h) => sub((c===1?'C':'C'+c)+'H'+h);
const alkaneQ = () => { const n=randInt(1,8); return {topic:T('Ankan|Alkanes'), q:T(`Ankan có ${n} nguyên tử C có công thức?|An alkane with ${n} carbon atoms has the formula?`),
  a:fCH(n,2*n+2), opts:[fCH(n,2*n+2),fCH(n,2*n),fCH(n,2*n+4),fCH(n+1,2*n+2)], ex:'C<sub>n</sub>H<sub>2n+2</sub>'}; };
const METAL = bank('Kim loại|Metals', [['Kim loại dẫn điện tốt nhất?|Which metal conducts electricity best?','Bạc (Ag)|Silver (Ag)',['Đồng (Cu)|Copper (Cu)','Nhôm (Al)|Aluminium (Al)','Sắt (Fe)|Iron (Fe)']],
  ['Kim loại nào ở thể lỏng ở nhiệt độ thường?|Which metal is liquid at room temperature?','Thuỷ ngân (Hg)|Mercury (Hg)',['Chì (Pb)|Lead (Pb)','Natri (Na)|Sodium (Na)','Kẽm (Zn)|Zinc (Zn)']],
  ['Kim loại cứng nhất?|Which is the hardest metal?','Crom (Cr)|Chromium (Cr)',['Sắt (Fe)|Iron (Fe)','Vàng (Au)|Gold (Au)','Đồng (Cu)|Copper (Cu)']],
  ['Kim loại nhẹ nhất?|Which is the lightest metal?','Liti (Li)|Lithium (Li)',['Nhôm (Al)|Aluminium (Al)','Natri (Na)|Sodium (Na)','Magie (Mg)|Magnesium (Mg)']]]);
const CELLBIO = bank('Sinh học tế bào|Cell biology', [['Ribosome có chức năng gì?|What do ribosomes do?','Tổng hợp protein|Make proteins',['Hô hấp tế bào|Cell respiration','Quang hợp|Photosynthesis','Chứa ADN|Store DNA']],
  ['Màng sinh chất cấu tạo chủ yếu từ?|The cell membrane is mainly made of?','Phospholipid và protein|Phospholipids and proteins',['Cellulose','Tinh bột|Starch','ADN|DNA']],
  ['Một tế bào nguyên phân 1 lần tạo ra mấy tế bào con?|One mitosis produces how many daughter cells?','2',['4','1','8']],
  ['Giảm phân từ một tế bào tạo ra mấy tế bào con?|Meiosis of one cell produces how many cells?','4',['2','8','1']]]);
const mitosisQ = () => { const k=randInt(1,5), n=pick([1,2,3,5]); return {topic:T('Nguyên phân|Mitosis'), q:T(`${n} tế bào cùng nguyên phân ${k} lần liên tiếp. Số tế bào con?|${n} cells each divide by mitosis ${k} times. Number of cells?`), a:String(n*2**k), opts:[n*2**k,n*2*k,2**k,n*2**(k+1)].map(String), ex:`${n} × 2^${k}`}; };
const COMP={A:'T',T:'A',G:'X',X:'G'}, COMP_EN={A:'T',T:'A',G:'C',C:'G'};
const dnaQ = () => { const L=LANG==='en'?'ATGC':'ATGX', C=LANG==='en'?COMP_EN:COMP, s=Array.from({length:6},()=>pick([...L])).join(''); const a=[...s].map(x=>C[x]).join('');
  const w1=s, w2=[...a].reverse().join(''), w3=[...s].map(x=>x==='A'||x==='T'?C[x]:x).join('');
  return {topic:T('Nguyên tắc bổ sung|Base pairing'), q:T(`Mạch ADN: <b>${s}</b>. Mạch bổ sung?|DNA strand: <b>${s}</b>. Complementary strand?`), a, opts:[a,w1,w2,w3], ex:LANG==='en'?'A–T, G–C':'A–T, G–X'}; };
const mrnaQ = () => { const L=LANG==='en'?'ATGC':'ATGX', s=Array.from({length:6},()=>pick([...L])).join(''); const M=LANG==='en'?{A:'U',T:'A',G:'C',C:'G'}:{A:'U',T:'A',G:'X',X:'G'};
  const a=[...s].map(x=>M[x]).join(''), dna=[...s].map(x=>(LANG==='en'?COMP_EN:COMP)[x]).join('');
  return {topic:T('Phiên mã|Transcription'), q:T(`Mạch gốc ADN: <b>${s}</b>. Phân tử mARN?|DNA template: <b>${s}</b>. mRNA?`), a, opts:[a,dna,s.replace(/T/g,'U'),[...a].reverse().join('')], ex:'A→U, T→A'}; };
const lengthQ = () => { const N=randInt(3,30)*200; return {topic:T('Cấu trúc ADN|DNA structure'), q:T(`Gen có ${N} nuclêôtit. Chiều dài gen = ? Å|A gene has ${N} nucleotides. Length = ? Å`), a:dec(N/2*3.4), opts:[N/2*3.4,N*3.4,N/2,N/2*3.4*2].map(x=>dec(Math.round(x*10)/10)), ex:'L = N/2 × 3,4 Å'.replace(',',LANG==='en'?'.':',')}; };
const hwQ = () => { const p=pick([0.1,0.2,0.3,0.4,0.6,0.7,0.8,0.9]), q=Math.round((1-p)*10)/10; const t=pick(['AA','Aa','aa']);
  const val = t==='AA'?p*p : t==='Aa'?2*p*q : q*q; const r=x=>dec(Math.round(x*100)/100);
  return {topic:T('Di truyền quần thể|Population genetics'), q:T(`Quần thể cân bằng Hardy–Weinberg, p(A) = ${dec(p)}. Tần số kiểu gen ${t}?|Population in Hardy–Weinberg equilibrium, p(A) = ${dec(p)}. Frequency of ${t}?`),
    a:r(val), opts:[val,p*p,2*p*q,q*q,p,q].map(r), ex:'p² + 2pq + q² = 1'}; };
Object.assign(SCI, {
  10:[fallQ, newtonQ, kinQ, potQ, valQ, CELLBIO, mitosisQ],
  11:[waveQ, periodQ, ohmQ, phQ, ORG, alkaneQ, ECO],
  12:[boyleQ, nuclQ, METAL, ORG, dnaQ, mrnaQ, lengthQ, hwQ]
});
/* =========================================================
   KIỂU CÂU MỚI CHO KHOA HỌC mn–5 (js/formats.js)
   ========================================================= */
const sGroup = (topic, ask, groups, per=3) => fGroup(T(topic), T(ask), groups.map(g=>({name:T(g[0]), ic:g[2]||'', words:g[1].map(T)})), per);
const sOrder = (topic, ask, items) => ({fmt:'order', topic:T(topic), key:'order:'+topic, items:items.map(T), ask:T(ask)});
const sMatch = (topic, ask, pairs, n=4) => fMatch(T(topic), T(ask), pairs.map(p=>p.map(T)), n);
/* thí nghiệm ảo */
const LAB_FLOAT = [['🦆','con vịt nhựa|rubber duck',true],['🔨','cái búa|hammer',false],['🍎','quả táo|apple',true],['🔑','chìa khoá|key',false],['⚽','quả bóng|ball',true],
  ['🥄','cái thìa|spoon',false],['🍃','chiếc lá|leaf',true],['💍','chiếc nhẫn|ring',false],['🧽','miếng bọt biển|sponge',true],['🔩','con ốc vít|screw',false]];
const LAB_MIX = [['red','yellow','orange'],['blue','yellow','green'],['red','blue','purple'],['red','white','pink']];
const LAB_IRON = [['📎','cái kẹp giấy|paper clip'],['🔑','chìa khoá|key'],['🔩','con ốc vít|screw'],['✂️','cái kéo|scissors'],['🔧','cái cờ lê|wrench']];
const LAB_NOT = [['🧸','gấu bông|teddy bear'],['🍎','quả táo|apple'],['✏️','bút chì|pencil'],['🎈','quả bóng bay|balloon'],['🧦','chiếc tất|sock'],['🧣','khăn len|scarf']];
const labFloat = () => { const [item, nm, floats]=pick(LAB_FLOAT), name=T(nm);
  return {fmt:'lab', kind:'float', topic:T('Thí nghiệm: Nổi hay chìm?|Experiment: Float or sink?'), key:'lab:float:'+item, item, name, floats,
    ask:tr(`Thả ${name} vào nước. Bé đoán xem nổi hay chìm nhé!`, `Let's drop the ${name} in water. Will it float or sink?`)}; };
const labMix = () => { const [a,b,result]=pick(LAB_MIX), others=shuffle(['orange','green','purple','pink','brown'].filter(c=>c!==result)).slice(0,2);
  return {fmt:'lab', kind:'mix', topic:T('Thí nghiệm: Pha màu|Experiment: Mixing colors'), key:'lab:mix:'+a+b, a, b, result, opts:[result, ...others],
    ask:tr(`Bé đổ lọ màu ${labName(a)} và lọ màu ${labName(b)} vào cốc, rồi đoán màu mới nhé!`, `Pour the ${labName(a)} and ${labName(b)} paint into the cup, then guess the new color!`)}; };
const labMagnet = () => { const k=randInt(1,2), iron=shuffle(LAB_IRON.slice()).slice(0,k), not=shuffle(LAB_NOT.slice()).slice(0,4-k);
  const items=shuffle([...iron.map(x=>({e:x[0], name:T(x[1]), iron:true})), ...not.map(x=>({e:x[0], name:T(x[1]), iron:false}))]);
  return {fmt:'lab', kind:'magnet', topic:T('Thí nghiệm: Nam châm|Experiment: Magnets'), key:'lab:magnet:'+items.map(x=>x.e).join(''), items,
    ask:tr('Bé chạm chọn những vật nam châm hút được, rồi bấm thử nam châm nhé!', 'Tap the things a magnet will pull, then try the magnet!')}; };
const SCI_TASKS = {
  mn: [
    labFloat, labMix,
    () => sGroup('Sống ở đâu?|Where do they live?', 'Bé kéo con vật sống dưới nước vào giỏ nước, con vật sống trên cạn vào giỏ trên cạn nhé!|Drag water animals to Water and land animals to Land!',
      [['Dưới nước|Water', WATER_A, '🌊'], ['Trên cạn|Land', LAND_A, '🌳']]),
    () => { const k=randInt(2,3), ok=shuffle(FLY_A.slice()).slice(0,k), no=shuffle([...LAND_A, ...WATER_A]).slice(0,6-k);
      return {fmt:'find', move:'fly', topic:T('Con vật biết bay|Animals that fly'), key:'find:fly:'+ok.slice().sort().join(''),
        scene:[...ok.map(e=>({e, ok:true})), ...no.map(e=>({e, ok:false}))],
        ask:T('Bé chạm vào tất cả các con vật biết bay nhé!|Tap all the animals that can fly!')}; }
  ],
  1: [
    labFloat, labMagnet,
    () => sGroup('Ăn cỏ hay ăn thịt?|Plant or meat eaters?', 'Bé kéo con vật ăn cỏ và con vật ăn thịt vào đúng giỏ nhé!|Sort the plant eaters and the meat eaters!',
      [['Ăn cỏ|Plant eaters', HERB, '🌿'], ['Ăn thịt|Meat eaters', CARN, '🍖']]),
    () => { const t=sMatch('Các giác quan|The senses', 'Bé nối mỗi bộ phận với việc nó giúp em làm nhé!|Match each body part with what it does!',
        [['👁️','Nhìn|See'],['👂','Nghe|Hear'],['👃','Ngửi|Smell'],['👅','Nếm|Taste'],['✋','Sờ|Touch']]);
      const nm={'👁️':'Mắt|Eyes','👂':'Tai|Ears','👃':'Mũi|Nose','👅':'Lưỡi|Tongue','✋':'Tay|Hand'}; t.names={}; t.pairs.forEach(([a,b])=>{ t.names[a]=T(nm[a]); t.names[b]=b; }); return t; }
  ],
  2: [
    labMagnet, labMix,
    () => sGroup('Đẻ trứng hay đẻ con?|Eggs or babies?', 'Bé kéo con vật đẻ trứng và con vật đẻ con vào đúng giỏ nhé!|Sort the animals that lay eggs and the ones that have babies!',
      [['Đẻ trứng|Lay eggs', EGG, '🥚'], ['Đẻ con|Have babies', LIVE, '🍼']]),
    () => sOrder('Cây lớn lên|How a plant grows', 'Bé chạm theo thứ tự cây lớn lên nhé: từ hạt tới cây lớn.|Tap in order how a plant grows: from seed to big tree.',
      ['🌰 Hạt|🌰 Seed', '🌱 Nảy mầm|🌱 Sprout', '🌿 Cây con|🌿 Young plant', '🌳 Cây lớn|🌳 Big tree'])
  ],
  3: [
    () => sMatch('Cơ quan trong cơ thể|Organs', 'Bé nối mỗi cơ quan với việc nó làm nhé!|Match each organ with its job!',
      [['🫁 Phổi|🫁 Lungs','Thở|Breathing'],['🫀 Tim|🫀 Heart','Bơm máu|Pumping blood'],['🧠 Não|🧠 Brain','Điều khiển cơ thể|Controlling the body'],
       ['Dạ dày|Stomach','Tiêu hoá thức ăn|Digesting food'],['Thận|Kidneys','Lọc máu, tạo nước tiểu|Cleaning the blood']]),
    () => sOrder('Một ngày của em|My day', 'Bé chạm theo thứ tự trong một ngày nhé: sáng, trưa, chiều, tối.|Tap the parts of the day in order.',
      ['🌅 Sáng|🌅 Morning', '☀️ Trưa|☀️ Noon', '🌇 Chiều|🌇 Afternoon', '🌙 Tối|🌙 Night'])
  ],
  4: [
    () => { const gs=shuffle([['Chất bột đường|Carbohydrates',['🍚','🍞','🥔','🍝','🌽']],['Chất đạm|Protein',['🥩','🐟','🥚','🍗','🦐']],['Chất béo|Fats',['🧈','🥜','🥑']],['Vitamin, khoáng chất|Vitamins & minerals',['🥦','🍊','🥕','🍎','🥬']]]).slice(0,3);
      return sGroup('Nhóm chất dinh dưỡng|Food groups', 'Bé kéo mỗi thức ăn vào đúng nhóm chất nhé!|Drag each food into its food group!', gs, 2); },
    () => sOrder('Chuyển thể của nước|States of water', 'Bé chạm theo thứ tự khi đun nóng: nước đá, nước, hơi nước.|Tap in order as it heats up: ice, water, steam.',
      ['🧊 Nước đá|🧊 Ice', '💧 Nước|💧 Water', '♨️ Hơi nước|♨️ Steam'])
  ],
  5: [
    () => sGroup('Vật dẫn điện|Conductors', 'Bé kéo vật liệu dẫn điện và không dẫn điện vào đúng giỏ nhé!|Sort the materials: conductor or not?',
      [['Dẫn điện|Conductors', ['Đồng|Copper','Nhôm|Aluminium','Sắt|Iron'], '⚡'], ['Không dẫn điện|Insulators', ['Nhựa|Plastic','Gỗ khô|Dry wood','Cao su|Rubber','Thuỷ tinh|Glass'], '🚫']]),
    () => sOrder('Vòng đời của bướm|Butterfly life cycle', 'Bé chạm theo thứ tự vòng đời của bướm nhé!|Tap the butterfly life cycle in order!',
      ['🥚 Trứng|🥚 Egg', '🐛 Sâu|🐛 Caterpillar', 'Nhộng|Pupa', '🦋 Bướm|🦋 Butterfly'])
  ]
};
function startScience(stage){
  gradeGame(stage, {bank:SCI, tasks:SCI_TASKS, grades:['mn',1,2,3,4,5,6,7,8,9,10,11,12],
    say: (q,g) => (g==='mn'||g<=2) ? plain(q.q) : '',
    sayRight: (q,g) => (g==='mn'||g<=2) && !isEmo(q.a) ? [q.a] : ''});
}
GAMES.science = {ic:'🔬', vi:'Khoa học', en:'Science', bg:'#66bb6a', start:startScience};
