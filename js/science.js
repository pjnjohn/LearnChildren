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
  bank('Thời tiết|Weather', [['Trời mưa, bé cần mang gì?|It is raining. What do you need?','☂️',['🕶️','👡','🎈']],['Trời lạnh, bé mặc gì?|It is cold. What do you wear?','🧥',['🎽','👙','👡']],
    ['Ban đêm trên trời có gì?|What is in the sky at night?','🌙',['☀️','🌈','🌻']],['Trời nắng to, bé đội gì?|It is very sunny. What do you wear?','🧢',['🧤','🧣','🎿']]]),
  bank('Thói quen tốt|Good habits', [['Trước khi ăn, bé cần làm gì?|What do you do before eating?','🧼',['📺','🎮','🛏️']],['Bé đánh răng mỗi ngày để giữ gìn gì?|We brush every day to keep what healthy?','🦷',['👂','✋','🦶']],
  ]),
  bank('Cây xanh|Plants', [['Cây cần gì để lớn?|What do plants need to grow?','💧',['🍬','🧸','📱']]])
];
const SCI = {
  mn: SCI_MN,
  1: [...SCI_MN.slice(0,2),
    oneOf('Động vật|Animals','Con vật nào ăn thịt?|Which animal eats meat?', CARN, HERB),
    oneOf('Động vật|Animals','Con vật nào ăn cỏ?|Which animal eats grass?', HERB, CARN),
    bank('Cơ thể em|My body', [['Bộ phận nào giúp em nhìn?|Which part helps you see?','Mắt|Eyes',['Tai|Ears','Mũi|Nose','Lưỡi|Tongue']],
      ['Bộ phận nào giúp em nghe?|Which part helps you hear?','Tai|Ears',['Mắt|Eyes','Tay|Hands','Chân|Legs']],['Bộ phận nào giúp em đi lại?|Which part helps you walk?','Chân|Legs',['Tai|Ears','Mắt|Eyes','Mũi|Nose']]]),
    bank('An toàn giao thông|Road safety', [['Đèn giao thông màu nào nghĩa là phải dừng lại?|Which traffic light means stop?','🔴',['💚','💛','🔵']],
      ['Đèn màu nào thì được đi?|Which traffic light means go?','💚',['🔴','💛','💜']]])],
  2: [oneOf('Động vật|Animals','Con vật nào đẻ trứng?|Which animal lays eggs?', EGG, LIVE), oneOf('Động vật|Animals','Con vật nào đẻ con?|Which animal gives birth to live young?', LIVE, EGG),
    bank('Thực vật|Plants', [['Bộ phận nào của cây hút nước từ đất?|Which part of a plant takes in water from the soil?','Rễ|Roots',['Lá|Leaves','Hoa|Flowers','Quả|Fruits']],
      ['Bộ phận nào của cây thường có màu xanh và giúp cây tạo thức ăn?|Which part of a plant is usually green and makes food?','Lá|Leaves',['Rễ|Roots','Thân|Stem','Hoa|Flowers']],
      ['Bộ phận nào nâng đỡ cây và đưa nước lên lá?|Which part holds the plant up and carries water to the leaves?','Thân|Stem',['Rễ|Roots','Hoa|Flowers','Quả|Fruits']]])],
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
  ['Chất bột đường|Carbohydrates',['🍚','🍞','🥔','🍝','🌽']],['Chất đạm|Protein',['🥩','🐟','🥚','🍗','🦐']],['Chất béo|Fats',['🥓','🥜','🥑']],['Vitamin và chất khoáng|Vitamins & minerals',['🥦','🍊','🥕','🍎','🥬']]]);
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

/* ---- Mầm non: thêm (đáp án là hình, câu được đọc to) ---- */
const SCI_MN_X = [
  bank('Tiếng kêu con vật|Animal sounds', [
    ['Con gì kêu meo meo?|Which animal says meow?','🐱',['🐶','🐷','🐔']],
    ['Con gì kêu gâu gâu?|Which animal says woof woof?','🐶',['🐱','🐄','🦆']],
    ['Con gì gáy ò ó o vào buổi sáng?|Which animal crows cock-a-doodle-doo in the morning?','🐓',['🐷','🐶','🐟']],
    ['Con gì kêu ủn ỉn?|Which animal says oink oink?','🐷',['🐱','🐔','🐴']],
    ['Con gì kêu quạc quạc?|Which animal says quack quack?','🦆',['🐶','🐄','🐱']],
    ['Con gì kêu be be?|Which animal says baa?','🐑',['🐷','🐶','🦆']],
    ['Con gì kêu ộp ộp?|Which animal says ribbit?','🐸',['🐱','🐄','🐦']],
    ['Con gì kêu ụm bò, cho bé sữa?|Which animal says moo and gives us milk?','🐄',['🐷','🐶','🐔']],
    ['Con gì gầm rất to, là chúa sơn lâm?|Which animal roars loudly and is king of the jungle?','🦁',['🐰','🐑','🐔']],
    ['Con gì kêu vo ve và làm ra mật ong?|Which animal buzzes and makes honey?','🐝',['🦋','🐞','🐜']]]),
  bank('Con vật đáng yêu|Amazing animals', [
    ['Con gì có cái vòi rất dài?|Which animal has a very long trunk?','🐘',['🦒','🐴','🐄']],
    ['Con gì có cái cổ cao nhất?|Which animal has the longest neck?','🦒',['🐘','🐷','🐰']],
    ['Con gì có cái túi trước bụng để địu con?|Which animal carries its baby in a pouch?','🦘',['🐒','🐻','🐶']],
    ['Con gì bò chậm và có mai cứng?|Which animal moves slowly and has a hard shell?','🐢',['🐰','🐎','🐿️']],
    ['Con gì thích ăn cà rốt và có tai dài?|Which animal loves carrots and has long ears?','🐰',['🐱','🐷','🐔']],
    ['Con gì thích ăn chuối và leo cây giỏi?|Which animal loves bananas and climbs trees well?','🐒',['🐄','🐟','🐢']],
    ['Con gì giăng tơ để bắt muỗi?|Which animal spins a web to catch insects?','🕷️',['🐝','🐌','🐟']],
    ['Con gì có bộ lông vằn đen trắng?|Which animal has black and white stripes?','🦓',['🐴','🐄','🐷']],
    ['Con gì sống ở xứ lạnh và đi lạch bạch?|Which animal lives in the cold and waddles?','🐧',['🦁','🐒','🐫']],
    ['Con gì cõng nhà trên lưng, bò rất chậm?|Which animal carries its house on its back and crawls slowly?','🐌',['🐝','🐰','🐦']]]),
  bank('Lớn lên thành gì?|What do they grow into?', [
    ['Con nòng nọc lớn lên thành con gì?|A tadpole grows into…','🐸',['🐟','🐢','🐍']],
    ['Con sâu lớn lên thành con gì?|A caterpillar grows into…','🦋',['🐝','🐞','🐜']],
    ['Quả trứng gà nở ra con gì?|What hatches from a hen\'s egg?','🐥',['🐶','🐱','🐟']],
    ['Hạt giống gieo xuống đất mọc thành gì?|A seed in the soil grows into…','🌱',['🍄','🌙','🎈']],
    ['Nụ hoa nở ra thành gì?|A flower bud opens into…','🌸',['🍎','🍃','🌰']]]),
  bank('Rau, củ, quả|Fruits and vegetables', [
    ['Quả gì màu vàng, cong cong như mặt trăng?|Which fruit is yellow and curved like a moon?','🍌',['🍎','🍇','🍉']],
    ['Quả gì vỏ xanh, ruột đỏ, có nhiều hạt đen?|Which fruit is green outside, red inside, with black seeds?','🍉',['🍌','🍊','🍐']],
    ['Củ gì màu cam, thỏ rất thích ăn?|Which orange vegetable do rabbits love?','🥕',['🍆','🌽','🥔']],
    ['Quả gì màu đỏ, có những hạt nhỏ li ti bên ngoài?|Which red fruit has tiny seeds on the outside?','🍓',['🍌','🍇','🍐']],
    ['Quả gì mọc thành chùm, tím tím?|Which purple fruit grows in bunches?','🍇',['🍌','🍉','🍋']],
    ['Quả gì rất chua, màu vàng?|Which yellow fruit is very sour?','🍋',['🍌','🍉','🍓']],
    ['Hoa gì to, màu vàng, luôn quay về phía Mặt Trời?|Which big yellow flower turns to face the Sun?','🌻',['🌹','🌷','🌸']],
    ['Quả gì có nước ngọt mát bên trong, mọc trên cây cao?|Which fruit has sweet water inside and grows on tall palms?','🥥',['🍓','🍇','🍋']],
    ['Bắp gì có nhiều hạt vàng xếp thành hàng?|Which vegetable has rows of yellow kernels?','🌽',['🥕','🥦','🍆']]]),
  bank('Bầu trời và thời tiết|Sky and weather', [
    ['Sau cơn mưa, trên trời có gì nhiều màu?|What colourful thing can we see after the rain?','🌈',['🌙','⭐','☁️']],
    ['Ban ngày, cái gì trên trời sáng chói và ấm áp?|What shines bright and warm in the daytime sky?','☀️',['🌙','⭐','🌈']],
    ['Ban đêm, trên trời có gì lấp lánh?|What twinkles in the night sky?','⭐',['☀️','🌈','☂️']],
    ['Mây đen kéo đến thì trời sắp làm sao?|Dark clouds coming means it will soon…','🌧️',['☀️','🌈','⭐']],
    ['Trời rất lạnh có tuyết, bé làm được gì?|When it snows, what can you build?','⛄',['🏖️','🌻','🍉']],
    ['Trời nóng, bé ăn gì cho mát?|On a hot day, what cool treat can you eat?','🍦',['🍲','☕','🔥']],
    ['Đi biển trời nắng, bé đeo gì cho đỡ chói mắt?|At the sunny beach, what do you wear for your eyes?','🕶️',['🧤','🧣','🧥']]]),
  bank('Giữ an toàn|Staying safe', [
    ['Cái gì rất nóng, bé không được chạm vào?|What is very hot and must not be touched?','🔥',['🧸','🎈','📚']],
    ['Vật gì sắc nhọn, bé không được cầm chơi?|Which sharp thing must you never play with?','🔪',['🧸','⚽','🖍️']],
    ['Đi xe máy với bố mẹ, bé phải đội gì?|On a motorbike with your parents, what must you wear?','⛑️',['👒','🎩','👑']],
    ['Khi qua đường, bé nắm tay ai?|When crossing the road, whose hand do you hold?','👩',['🐶','🧸','🎈']],
    ['Khi bị đau, bé cần gặp ai?|When you are hurt or sick, who should you see?','👨‍⚕️',['👨‍🍳','👷','🧑‍🌾']]]),
  bank('Xe cộ quanh em|Vehicles', [
    ['Cái gì bay trên trời, chở được nhiều người?|What flies in the sky and carries many people?','✈️',['🚗','🚢','🚲']],
    ['Cái gì chạy trên đường ray, kêu xình xịch?|What runs on rails and goes choo-choo?','🚂',['🚁','⛵','🚲']],
    ['Cái gì đi trên biển, chở hàng rất to?|What sails on the sea carrying big loads?','🚢',['🚌','✈️','🚜']],
    ['Xe gì có còi kêu to, đi chữa cháy?|Which truck goes to put out fires?','🚒',['🚑','🚌','🚜']],
    ['Xe gì chở người bệnh đến bệnh viện?|Which vehicle takes sick people to hospital?','🚑',['🚒','🚜','🚕']],
    ['Xe gì bé tự đạp bằng chân?|Which vehicle do you pedal yourself?','🚲',['🚗','🚌','🚂']],
    ['Xe gì cày ruộng giúp bác nông dân?|Which vehicle helps farmers plough the fields?','🚜',['🚑','🚓','🚲']]]),
  bank('Bé chăm sóc cơ thể|Looking after my body', [
    ['Bé dùng gì để tắm cho sạch?|What do you use to wash in the bath?','🧼',['🍭','🖍️','🧸']],
    ['Ăn gì giúp bé khoẻ mạnh?|What food helps you grow strong?','🥦',['🍭','🍟','🥤']],
    ['Mỗi tối bé đi ngủ ở đâu?|Where do you sleep at night?','🛏️',['🚿','🚗','🌳']],
    ['Khát nước, bé uống gì là tốt nhất?|When you are thirsty, what is the best drink?','💧',['🥤','☕','🍺']],
    ['Bé dùng gì để nói và hát?|What do you use to talk and sing?','👄',['👂','👀','✋']],
    ['Bé sờ, cầm đồ vật bằng gì?|What do you use to touch and hold things?','✋',['👂','👃','👀']],
    ['Ăn xong, bé bỏ vỏ bánh vào đâu?|Where do you throw the wrapper after eating?','🗑️',['🛏️','📚','🌳']]])
];

/* ---- Lớp 1 (Tự nhiên và Xã hội 1) ---- */
const SCI1_X = [
  bank('Gia đình|Family', [
    ['Bố của bố gọi là gì?|What do we call our father\'s father?','Ông nội|Paternal grandfather',['Ông ngoại|Maternal grandfather','Bác|Uncle','Cậu|Uncle (mum\'s side)']],
    ['Mẹ của mẹ gọi là gì?|What do we call our mother\'s mother?','Bà ngoại|Maternal grandmother',['Bà nội|Paternal grandmother','Dì|Aunt','Cô|Aunt (dad\'s side)']],
    ['Mẹ của bố gọi là gì?|What do we call our father\'s mother?','Bà nội|Paternal grandmother',['Bà ngoại|Maternal grandmother','Cô|Aunt','Dì|Aunt (mum\'s side)']],
    ['Bố của mẹ gọi là gì?|What do we call our mother\'s father?','Ông ngoại|Maternal grandfather',['Ông nội|Paternal grandfather','Chú|Uncle','Cậu|Uncle (mum\'s side)']],
    ['Em trai của bố gọi là gì?|What do we call our father\'s younger brother?','Chú|Uncle',['Cậu|Uncle (mum\'s side)','Ông|Grandfather','Anh|Brother']],
    ['Em trai của mẹ gọi là gì?|What do we call our mother\'s younger brother?','Cậu|Uncle',['Chú|Uncle (dad\'s side)','Ông|Grandfather','Bác|Older uncle']],
    ['Em gái của mẹ gọi là gì?|What do we call our mother\'s younger sister?','Dì|Aunt',['Cô|Aunt (dad\'s side)','Bà|Grandmother','Chị|Sister']],
    ['Bố mẹ đi làm về mệt, em nên làm gì?|Mum and dad come home tired. What should you do?','Lấy nước mời bố mẹ|Bring them a glass of water',['Đòi mua đồ chơi|Ask for a new toy','Bật ti vi thật to|Turn the TV up loud','Chạy nhảy ầm ĩ|Run around noisily']]]),
  bank('Trường học|School', [
    ['Ai dạy em học ở trường?|Who teaches you at school?','Thầy cô giáo|The teacher',['Bác bảo vệ|The guard','Cô cấp dưỡng|The cook','Bạn cùng lớp|A classmate']],
    ['Ở trường, em mượn sách đọc ở đâu?|Where do you borrow books at school?','Thư viện|The library',['Sân trường|The playground','Nhà bếp|The kitchen','Cổng trường|The school gate']],
    ['Trong giờ học, muốn phát biểu em làm gì?|In class, what do you do when you want to speak?','Giơ tay|Raise your hand',['Nói thật to|Shout out','Đứng lên bàn|Stand on the desk','Gõ bút|Tap your pen']],
    ['Giờ ra chơi, việc nào KHÔNG nên làm?|At break time, what should you NOT do?','Leo trèo lan can|Climb on the railings',['Nhảy dây|Skip rope','Đọc truyện|Read a story','Chơi đá cầu|Play shuttlecock']],
    ['Ăn quà xong ở trường, vỏ bánh bỏ vào đâu?|After a snack at school, where does the wrapper go?','Thùng rác|The bin',['Gầm bàn|Under the desk','Sân trường|The playground','Ngăn bàn|Inside the desk']]]),
  bank('Nghề nghiệp|Jobs', [
    ['Ai khám và chữa bệnh cho mọi người?|Who treats sick people?','Bác sĩ|A doctor',['Đầu bếp|A cook','Thợ xây|A builder','Phi công|A pilot']],
    ['Ai trồng lúa để có gạo cho chúng ta ăn?|Who grows rice for us to eat?','Nông dân|A farmer',['Bác sĩ|A doctor','Thợ may|A tailor','Bưu tá|A postman']],
    ['Ai dập tắt đám cháy?|Who puts out fires?','Lính cứu hoả|A firefighter',['Thợ cắt tóc|A hairdresser','Giáo viên|A teacher','Đầu bếp|A cook']],
    ['Ai lái máy bay?|Who flies a plane?','Phi công|A pilot',['Thuỷ thủ|A sailor','Tài xế xe buýt|A bus driver','Nông dân|A farmer']],
    ['Ai xây những ngôi nhà?|Who builds houses?','Thợ xây|A builder',['Thợ may|A tailor','Ca sĩ|A singer','Bác sĩ|A doctor']],
    ['Ai may quần áo?|Who makes clothes?','Thợ may|A tailor',['Thợ xây|A builder','Lính cứu hoả|A firefighter','Phi công|A pilot']],
    ['Ai quét dọn, giữ đường phố sạch đẹp?|Who keeps the streets clean?','Công nhân vệ sinh môi trường|A street cleaner',['Ca sĩ|A singer','Phi công|A pilot','Thợ may|A tailor']]]),
  bank('Cây xanh quanh em|Plants around us', [
    ['Bộ phận nào của cây thường có màu đẹp và hương thơm?|Which part of a plant is often colourful and sweet-smelling?','Hoa|The flower',['Rễ|The root','Thân|The stem','Lá|The leaf']],
    ['Ta ăn bộ phận nào của cây cà rốt?|Which part of the carrot plant do we eat?','Rễ (củ)|The root',['Lá|The leaf','Hoa|The flower','Hạt|The seed']],
    ['Ta ăn bộ phận nào của cây rau muống?|Which part of water spinach do we eat?','Thân và lá|The stem and leaves',['Rễ|The root','Hoa|The flower','Quả|The fruit']],
    ['Cây cần gì để sống và lớn lên?|What do plants need to live and grow?','Nước, ánh sáng và không khí|Water, light and air',['Kẹo và bánh|Sweets and cake','Bóng tối|Darkness','Đồ chơi|Toys']],
    ['Cây nào cho ta bóng mát trên sân trường?|Which plant gives us shade in the schoolyard?','Cây bàng|A big shade tree',['Cây lúa|Rice','Cây rau cải|Mustard greens','Cây cỏ|Grass']]]),
  bank('Con vật quanh em|Animals around us', [
    ['Con vật nào có lông vũ và có cánh?|Which animal has feathers and wings?','Con gà|A chicken',['Con chó|A dog','Con cá|A fish','Con mèo|A cat']],
    ['Con vật nào có vảy và bơi dưới nước?|Which animal has scales and swims?','Con cá|A fish',['Con gà|A chicken','Con thỏ|A rabbit','Con bò|A cow']],
    ['Người ta nuôi con gì để trông nhà?|Which animal do people keep to guard the house?','Con chó|A dog',['Con gà|A chicken','Con cá|A fish','Con thỏ|A rabbit']],
    ['Người ta nuôi con gì để bắt chuột?|Which animal do people keep to catch mice?','Con mèo|A cat',['Con vịt|A duck','Con bò|A cow','Con cá|A fish']],
    ['Con vật nào giúp bác nông dân kéo cày?|Which animal helps farmers pull the plough?','Con trâu|A water buffalo',['Con mèo|A cat','Con gà|A chicken','Con thỏ|A rabbit']],
    ['Con vật nào có 6 chân, sống thành đàn?|Which animal has 6 legs and lives in colonies?','Con kiến|An ant',['Con chó|A dog','Con gà|A chicken','Con cá|A fish']]]),
  bank('Giữ vệ sinh cơ thể|Keeping clean', [
    ['Em cần rửa tay khi nào?|When should you wash your hands?','Trước khi ăn và sau khi đi vệ sinh|Before eating and after the toilet',['Chỉ khi tay bẩn nhiều|Only when very dirty','Mỗi tuần một lần|Once a week','Không cần rửa|Never']],
    ['Mỗi ngày em nên đánh răng ít nhất mấy lần?|How many times a day should you brush your teeth at least?','2 lần|Twice',['1 lần mỗi tuần|Once a week','Không cần|Never','10 lần|10 times']],
    ['Bộ phận nào giúp em ngửi được mùi?|Which part helps you smell?','Mũi|Nose',['Tai|Ears','Mắt|Eyes','Tay|Hands']],
    ['Bộ phận nào giúp em biết vị ngọt, mặn?|Which part helps you taste sweet and salty?','Lưỡi|Tongue',['Mũi|Nose','Tai|Ears','Da|Skin']],
    ['Bộ phận nào giúp em biết nóng, lạnh khi sờ?|Which part lets you feel hot and cold when you touch?','Da|Skin',['Tai|Ears','Mắt|Eyes','Tóc|Hair']],
    ['Để bảo vệ mắt, khi đọc sách em cần làm gì?|To protect your eyes while reading, you should…','Ngồi thẳng, đủ ánh sáng|Sit up straight in good light',['Đọc trong bóng tối|Read in the dark','Dí sát mắt vào sách|Hold the book very close','Vừa đi vừa đọc|Read while walking']]]),
  bank('An toàn trên đường|Road safety', [
    ['Đi bộ trên đường phố, em đi ở đâu?|Walking in town, where should you walk?','Trên vỉa hè|On the pavement',['Giữa lòng đường|In the middle of the road','Trên dải phân cách|On the central divider','Dưới lòng đường|On the road']],
    ['Em qua đường ở đâu cho an toàn?|Where is it safe to cross the road?','Vạch kẻ cho người đi bộ|At the zebra crossing',['Chỗ khúc cua|At a bend','Giữa hai xe đang đỗ|Between parked cars','Bất cứ chỗ nào|Anywhere']],
    ['Ngồi sau xe máy, em phải đội gì?|Riding on a motorbike, what must you wear?','Mũ bảo hiểm|A helmet',['Mũ len|A woolly hat','Nón lá|A straw hat','Không cần đội|Nothing']],
    ['Người lạ cho kẹo và rủ đi chơi, em làm gì?|A stranger offers sweets and asks you to come along. What do you do?','Từ chối và báo bố mẹ|Say no and tell your parents',['Đi theo ngay|Go with them','Nhận kẹo rồi đi|Take the sweets and go','Giữ bí mật|Keep it a secret']]]),
  bank('Bầu trời và thời tiết|Sky and weather', [
    ['Mặt Trời chiếu sáng vào lúc nào?|When does the Sun shine on us?','Ban ngày|In the daytime',['Ban đêm|At night','Lúc ngủ|While we sleep','Không bao giờ|Never']],
    ['Trời sắp mưa thường có dấu hiệu gì?|What is a sign that rain is coming?','Nhiều mây đen|Lots of dark clouds',['Trời xanh trong|A clear blue sky','Mặt Trời chói chang|Bright sunshine','Có cầu vồng|A rainbow']],
    ['Trời nắng nóng, em cần làm gì?|On a very hot day, you should…','Đội mũ và uống đủ nước|Wear a hat and drink water',['Mặc áo len dày|Wear a thick jumper','Chạy ngoài nắng thật lâu|Run in the sun for hours','Không uống nước|Not drink anything']],
    ['Khi có sấm sét, em KHÔNG nên làm gì?|During a thunderstorm, what should you NOT do?','Đứng dưới gốc cây to|Stand under a big tree',['Ở trong nhà|Stay indoors','Tránh xa ổ điện|Keep away from sockets','Ngồi cạnh bố mẹ|Sit with your parents']]])
];

/* ---- Lớp 2 (Tự nhiên và Xã hội 2) ---- */
const SCI2_X = [
  bank('Nơi sống của thực vật, động vật|Where plants and animals live', [
    ['Cây nào sống dưới nước?|Which plant lives in water?','Cây sen|Lotus',['Cây xương rồng|Cactus','Cây bàng|Indian almond','Cây ngô|Corn']],
    ['Cây xương rồng thường sống ở đâu?|Where do cacti usually live?','Nơi khô hạn, ít nước|In dry places',['Dưới ao hồ|In ponds','Dưới đáy biển|On the seabed','Trong hang tối|In dark caves']],
    ['Con lạc đà sống ở đâu?|Where do camels live?','Sa mạc|In the desert',['Dưới biển|In the sea','Vùng băng tuyết|In snow and ice','Trong ao|In a pond']],
    ['Gấu trắng Bắc Cực sống ở đâu?|Where do polar bears live?','Vùng băng tuyết lạnh giá|In icy, snowy lands',['Sa mạc nóng|In hot deserts','Rừng nhiệt đới|In rainforests','Dưới đáy ao|At the bottom of a pond']],
    ['Con vật nào vừa sống dưới nước vừa sống trên cạn?|Which animal lives both in water and on land?','Con ếch|A frog',['Con cá|A fish','Con gà|A chicken','Con mèo|A cat']],
    ['Con vật nào sống trên cây?|Which animal lives in trees?','Con sóc|A squirrel',['Con cá|A fish','Con cua|A crab','Con trâu|A water buffalo']]]),
  bank('Cơ quan vận động|Bones and muscles', [
    ['Bộ xương và hệ cơ giúp cơ thể làm gì?|What do bones and muscles help the body do?','Cử động, đi lại|Move',['Nghe|Hear','Ngửi|Smell','Nhìn|See']],
    ['Uống gì giúp xương chắc khoẻ?|Which drink helps keep bones strong?','Sữa|Milk',['Nước ngọt có ga|Fizzy drinks','Cà phê|Coffee','Trà sữa|Bubble tea']],
    ['Ngồi học sai tư thế lâu ngày dễ bị gì?|Sitting badly for a long time can cause…','Cong vẹo cột sống|A curved spine',['Đau răng|Toothache','Sổ mũi|A runny nose','Gãy tóc|Broken hair']],
    ['Bộ phận nào bảo vệ não?|Which part protects the brain?','Xương sọ|The skull',['Xương sườn|The ribs','Xương tay|Arm bones','Xương chân|Leg bones']],
    ['Xương sườn bảo vệ những cơ quan nào?|Which organs do the ribs protect?','Tim và phổi|The heart and lungs',['Mắt và tai|Eyes and ears','Tay và chân|Arms and legs','Răng|Teeth']]]),
  bank('Cơ quan hô hấp|Breathing', [
    ['Không khí hít vào đi đến đâu?|Where does the air you breathe in go?','Phổi|The lungs',['Dạ dày|The stomach','Tim|The heart','Thận|The kidneys']],
    ['Nên thở bằng mũi hay bằng miệng?|Should we breathe through the nose or the mouth?','Bằng mũi|Through the nose',['Bằng miệng|Through the mouth','Bằng tai|Through the ears','Không cần thở|No need to breathe']],
    ['Lông mũi giúp gì cho chúng ta?|How do nose hairs help us?','Cản bớt bụi bẩn|They trap dust',['Giúp nghe rõ|They help us hear','Giúp nhìn xa|They help us see','Làm mũi đẹp|They look nice']],
    ['Đi ra đường nhiều khói bụi, em nên làm gì?|On a dusty, smoky street, you should…','Đeo khẩu trang|Wear a face mask',['Hít thật sâu|Breathe in deeply','Chạy thật nhanh|Run very fast','Há miệng thở|Breathe through your mouth']]]),
  bank('Cơ quan bài tiết nước tiểu|Kidneys and bladder', [
    ['Cơ quan nào lọc máu và tạo ra nước tiểu?|Which organ filters blood and makes urine?','Thận|The kidneys',['Phổi|The lungs','Tim|The heart','Dạ dày|The stomach']],
    ['Nước tiểu được chứa ở đâu trước khi thải ra ngoài?|Where is urine stored before it leaves the body?','Bàng quang|The bladder',['Dạ dày|The stomach','Phổi|The lungs','Tim|The heart']],
    ['Để thận khoẻ mạnh, mỗi ngày em cần làm gì?|To keep your kidneys healthy each day, you should…','Uống đủ nước|Drink enough water',['Nhịn đi vệ sinh|Hold in your wee','Ăn thật mặn|Eat very salty food','Uống nhiều nước ngọt|Drink lots of soda']]]),
  bank('Địa hình và thiên tai|Landforms and natural disasters', [
    ['Vùng đất bằng phẳng, rộng lớn, trồng nhiều lúa gọi là gì?|A wide, flat area where rice is grown is called…','Đồng bằng|A plain',['Đồi núi|Hills and mountains','Sa mạc|A desert','Hang động|A cave']],
    ['Nơi có nhiều núi cao gọi là gì?|An area with many tall mountains is called…','Vùng núi|A mountain region',['Đồng bằng|A plain','Bờ biển|A coast','Sông|A river']],
    ['Mưa to nhiều ngày làm nước dâng cao, ngập nhà cửa gọi là gì?|Heavy rain for days that floods homes is called…','Lũ lụt|A flood',['Hạn hán|A drought','Động đất|An earthquake','Cầu vồng|A rainbow']],
    ['Gió rất mạnh kèm mưa to gọi là gì?|Very strong wind with heavy rain is called…','Bão|A storm',['Sương mù|Fog','Nắng|Sunshine','Mưa phùn|Drizzle']],
    ['Khi có bão, em nên làm gì?|During a storm, what should you do?','Ở trong nhà an toàn|Stay safely indoors',['Ra sông bắt cá|Go fishing in the river','Đi chơi ngoài trời|Play outside','Trèo lên cây cao|Climb a tall tree']],
    ['Lâu ngày không mưa, đất nứt nẻ, thiếu nước gọi là gì?|No rain for a long time, cracked dry land, is called…','Hạn hán|A drought',['Lũ lụt|A flood','Bão|A storm','Mưa đá|Hail']]]),
  bank('Các mùa trong năm|Seasons', [
    ['Miền Bắc nước ta có mấy mùa?|How many seasons does northern Viet Nam have?','4 mùa|4 seasons',['2 mùa|2 seasons','3 mùa|3 seasons','6 mùa|6 seasons']],
    ['Miền Nam nước ta có hai mùa nào?|Which two seasons does southern Viet Nam have?','Mùa mưa và mùa khô|Rainy and dry',['Mùa xuân và mùa đông|Spring and winter','Mùa hè và mùa thu|Summer and autumn','Mùa tuyết và mùa nắng|Snow and sun']],
    ['Mùa nào lạnh nhất trong năm?|Which season is the coldest?','Mùa đông|Winter',['Mùa hè|Summer','Mùa xuân|Spring','Mùa thu|Autumn']],
    ['Tết Nguyên đán thường đến vào mùa nào?|Which season does Lunar New Year usually come in?','Mùa xuân|Spring',['Mùa hè|Summer','Mùa thu|Autumn','Mùa mưa|The rainy season']],
    ['Mùa nào nóng nhất, học sinh được nghỉ hè?|Which season is the hottest, with summer holidays?','Mùa hè|Summer',['Mùa đông|Winter','Mùa xuân|Spring','Mùa thu|Autumn']]]),
  bank('An toàn khi ở nhà|Safety at home', [
    ['Thuốc của người lớn, em có được tự lấy uống không?|May you take grown-ups\' medicine by yourself?','Không, phải hỏi người lớn|No, always ask a grown-up',['Có, uống thoải mái|Yes, any time','Uống khi thấy ngon|Yes, if it tastes nice','Uống thay kẹo|Yes, instead of sweets']],
    ['Vì sao không được chọc tay vào ổ điện?|Why must you never poke your fingers into a socket?','Vì dễ bị điện giật|You could get an electric shock',['Vì ổ điện bẩn|Because it is dirty','Vì sẽ bị mắng|You will be told off','Vì ổ điện lạnh|Because it is cold']],
    ['Thức ăn bị ôi thiu, có mùi lạ thì sao?|What about food that smells bad and has gone off?','Không ăn vì dễ ngộ độc|Don\'t eat it, it can make you ill',['Ăn thật nhanh|Eat it quickly','Cho thêm đường rồi ăn|Add sugar and eat it','Ăn một nửa|Eat half']]]),
  bank('Mua bán hàng hoá|Shopping', [
    ['Muốn mua rau, thịt, cá, người ta thường đến đâu?|Where do people usually buy vegetables, meat and fish?','Chợ|The market',['Bệnh viện|The hospital','Trường học|The school','Bưu điện|The post office']],
    ['Khi mua hàng, người mua cần làm gì?|When you buy something, what must you do?','Trả tiền|Pay for it',['Lấy rồi chạy đi|Grab it and run','Đổi lấy đồ chơi|Swap a toy','Không cần làm gì|Nothing']],
    ['Khi mua đồ ăn, cần xem gì trên bao bì?|When buying packaged food, what should you check?','Hạn sử dụng|The use-by date',['Màu bao bì|The colour of the pack','Hình con vật|The animal picture','Kích thước chữ|The size of the letters']]])
];

/* ---- Lớp 3 (Tự nhiên và Xã hội 3) ---- */
const SCI3_X = [
  bank('Rễ, thân, lá, hoa, quả|Roots, stems, leaves, flowers, fruits', [
    ['Lá cây giúp cây làm gì dưới ánh sáng Mặt Trời?|What do leaves do in sunlight?','Tạo ra thức ăn cho cây|Make food for the plant',['Hút nước từ đất|Take in water from soil','Giữ cây đứng vững|Hold the plant up','Tạo ra hạt|Make seeds']],
    ['Hoa giúp cây làm gì?|What does the flower do for the plant?','Tạo ra quả và hạt|Make fruits and seeds',['Hút nước|Take in water','Tạo thức ăn|Make food','Giữ cây đứng vững|Hold the plant up']],
    ['Quả có vai trò gì?|What is the role of the fruit?','Chứa và bảo vệ hạt|Hold and protect the seeds',['Hút nước từ đất|Take in water','Giúp cây thở|Help the plant breathe','Nâng đỡ cành|Support the branches']],
    ['Cây lúa có loại rễ gì?|What kind of roots does rice have?','Rễ chùm|Fibrous roots',['Rễ cọc|A taproot','Rễ củ|Storage roots','Không có rễ|No roots']],
    ['Cây đậu có loại rễ gì?|What kind of root does a bean plant have?','Rễ cọc|A taproot',['Rễ chùm|Fibrous roots','Rễ phụ|Prop roots','Không có rễ|No roots']],
    ['Củ khoai lang là bộ phận nào của cây?|Which part of the plant is a sweet potato?','Rễ|The root',['Thân|The stem','Lá|The leaf','Quả|The fruit']],
    ['Củ khoai tây là bộ phận nào của cây?|Which part of the plant is a potato?','Thân|The stem',['Rễ|The root','Lá|The leaf','Hoa|The flower']],
    ['Cây mướp có loại thân gì?|What kind of stem does a gourd vine have?','Thân leo|A climbing stem',['Thân gỗ|A woody trunk','Thân củ|A tuber','Thân bò|A creeping stem']],
    ['Cây rau má có loại thân gì?|What kind of stem does pennywort have?','Thân bò|A creeping stem',['Thân gỗ|A woody trunk','Thân leo|A climbing stem','Thân cột|A column stem']]]),
  bank('Động vật|Animals', [
    ['Cá di chuyển bằng gì?|How do fish move?','Vây và đuôi|With fins and tail',['Chân|With legs','Cánh|With wings','Bò bằng bụng|By crawling']],
    ['Con rắn di chuyển bằng cách nào?|How do snakes move?','Bò bằng thân|By sliding on its body',['Bay|By flying','Đi bằng bốn chân|On four legs','Nhảy bằng hai chân|Hopping on two legs']],
    ['Con vật nào KHÔNG có xương sống?|Which animal has NO backbone?','Con giun|An earthworm',['Con mèo|A cat','Con cá|A fish','Con gà|A chicken']],
    ['Con vật nào có lông mao (lông thú) bao phủ?|Which animal is covered in fur?','Con thỏ|A rabbit',['Con cá|A fish','Con gà|A chicken','Con rắn|A snake']],
    ['Con chim bay được nhờ bộ phận nào?|Which body part lets a bird fly?','Đôi cánh|Its wings',['Cái mỏ|Its beak','Cái đuôi|Its tail','Đôi chân|Its legs']],
    ['Con vật nào là côn trùng?|Which animal is an insect?','Con ong|A bee',['Con cua|A crab','Con nhện|A spider','Con giun|An earthworm']]]),
  bank('Tiêu hoá, tuần hoàn, thần kinh|Digestion, blood, nerves', [
    ['Thức ăn đi từ miệng xuống dạ dày qua đâu?|Food goes from the mouth to the stomach through the…','Thực quản|Oesophagus (food pipe)',['Khí quản|Windpipe','Mạch máu|Blood vessels','Thận|Kidneys']],
    ['Máu được đưa đi khắp cơ thể qua đâu?|Blood travels around the body through…','Mạch máu|Blood vessels',['Thực quản|The food pipe','Khí quản|The windpipe','Dây thần kinh|Nerves']],
    ['Khi chạy nhảy, tim đập thế nào?|When you run and jump, your heart beats…','Nhanh hơn|Faster',['Chậm hơn|Slower','Ngừng đập|It stops','Không thay đổi|The same']],
    ['Thứ gì có hại cho cơ quan thần kinh của trẻ em?|What is harmful to a child\'s nervous system?','Rượu, bia, thuốc lá|Alcohol and cigarettes',['Ngủ đủ giấc|Enough sleep','Ăn rau xanh|Eating vegetables','Vui chơi vừa sức|Playing sensibly']],
    ['Ngủ đủ giấc giúp gì cho cơ thể?|What does enough sleep do for the body?','Giúp não và cơ thể được nghỉ ngơi|Lets the brain and body rest',['Làm mắt yếu đi|Weakens the eyes','Làm em chậm lớn|Slows growth','Không có ích gì|Nothing']],
    ['Ăn uống thế nào giúp tiêu hoá tốt?|Which habit helps digestion?','Ăn chậm, nhai kĩ|Eat slowly and chew well',['Vừa ăn vừa chạy|Run while eating','Ăn thật nhanh|Eat very fast','Ăn no rồi chạy nhảy ngay|Run right after a big meal']]]),
  bank('Phương hướng|Directions', [
    ['Mặt Trời lặn ở hướng nào?|In which direction does the Sun set?','Tây|West',['Đông|East','Nam|South','Bắc|North']],
    ['Sáng sớm, tay phải chỉ về phía Mặt Trời mọc thì trước mặt em là hướng nào?|In the morning, with your right hand pointing at the sunrise, which way are you facing?','Bắc|North',['Nam|South','Đông|East','Tây|West']],
    ['Có mấy phương hướng chính?|How many main compass directions are there?','4|4',['2|2','3|3','8|8']],
    ['Dụng cụ nào giúp xác định phương hướng?|Which tool helps us find directions?','La bàn|A compass',['Nhiệt kế|A thermometer','Cái cân|A scale','Đồng hồ cát|An hourglass']]]),
  bank('Trái Đất, Mặt Trời, Mặt Trăng|Earth, Sun and Moon', [
    ['Mặt Trời là gì?|What is the Sun?','Một ngôi sao|A star',['Một hành tinh|A planet','Một vệ tinh|A moon','Một đám mây|A cloud']],
    ['Mặt Trăng là gì của Trái Đất?|What is the Moon to the Earth?','Vệ tinh|Its natural satellite',['Ngôi sao|A star','Hành tinh|A planet','Mặt Trời nhỏ|A small Sun']],
    ['Trái Đất tự quay quanh mình nó sinh ra hiện tượng gì?|The Earth spinning on its axis causes…','Ngày và đêm|Day and night',['Các mùa|Seasons','Mưa và gió|Rain and wind','Động đất|Earthquakes']],
    ['Trái Đất quay một vòng quanh Mặt Trời mất khoảng bao lâu?|About how long does the Earth take to go once around the Sun?','Một năm|One year',['Một ngày|One day','Một tháng|One month','Một tuần|One week']],
    ['Việt Nam nằm ở châu lục nào?|Which continent is Viet Nam in?','Châu Á|Asia',['Châu Âu|Europe','Châu Phi|Africa','Châu Mỹ|America']],
    ['Phần lớn bề mặt Trái Đất được bao phủ bởi gì?|Most of the Earth\'s surface is covered by…','Nước|Water',['Cát|Sand','Băng tuyết|Ice and snow','Rừng|Forests']],
    ['Mô hình thu nhỏ của Trái Đất gọi là gì?|A small model of the Earth is called a…','Quả địa cầu|Globe',['Quả bóng|Ball','Bản đồ|Map','La bàn|Compass']]]),
  bank('Phòng cháy, gọi trợ giúp|Fire safety and emergency calls', [
    ['Khi thấy đám cháy, gọi số điện thoại nào?|Which number do you call for a fire in Viet Nam?','114',['113','115','111']],
    ['Cần xe cấp cứu, gọi số nào?|Which number do you call for an ambulance in Viet Nam?','115',['114','113','118']],
    ['Cần công an giúp đỡ, gọi số nào?|Which number do you call for the police in Viet Nam?','113',['114','115','119']],
    ['Khi có cháy và nhiều khói, em nên làm gì?|In a smoky fire, what should you do?','Cúi thấp người, che mũi và thoát ra ngoài|Stay low, cover your nose and get out',['Trốn vào tủ|Hide in a cupboard','Đứng thẳng và hít sâu|Stand up and breathe deeply','Quay lại lấy đồ chơi|Go back for toys']]]),
  bank('Hoạt động sản xuất|Work and production', [
    ['Trồng lúa, nuôi lợn, nuôi cá là hoạt động gì?|Growing rice and raising pigs and fish is…','Nông nghiệp|Farming (agriculture)',['Công nghiệp|Industry','Thương mại|Trade','Du lịch|Tourism']],
    ['Làm ra vải, xe máy, ti vi trong nhà máy là hoạt động gì?|Making cloth, motorbikes and TVs in factories is…','Công nghiệp|Industry',['Nông nghiệp|Farming','Du lịch|Tourism','Giáo dục|Education']],
    ['Bán hàng ở chợ, siêu thị là hoạt động gì?|Selling goods at markets and supermarkets is…','Thương mại|Trade',['Nông nghiệp|Farming','Công nghiệp|Industry','Thể thao|Sport']],
    ['Chăm sóc, bảo vệ rừng, trồng cây gây rừng là hoạt động gì?|Planting and protecting forests is…','Lâm nghiệp|Forestry',['Công nghiệp|Industry','Thương mại|Trade','Du lịch|Tourism']],
    ['Đánh bắt cá ngoài biển, nuôi tôm là hoạt động gì?|Catching fish at sea and raising shrimp is…','Thuỷ sản|Fishing',['Công nghiệp|Industry','Thương mại|Trade','Lâm nghiệp|Forestry']],
    ['Khi đốt rơm rạ, xả rác ra sông, sản xuất có thể gây ra điều gì?|Burning straw or dumping waste in rivers can cause…','Ô nhiễm môi trường|Pollution',['Không khí sạch hơn|Cleaner air','Nhiều cá hơn|More fish','Cây tốt hơn|Healthier plants']]])
];

/* ---- Lớp 4 (Khoa học 4) ---- */
const SCI4_X = [
  bank('Tính chất của nước|Properties of water', [
    ['Nước tinh khiết có màu, mùi, vị thế nào?|What colour, smell and taste does pure water have?','Không màu, không mùi, không vị|None at all',['Màu xanh, vị ngọt|Blue and sweet','Màu trắng, vị mặn|White and salty','Có mùi thơm|A nice smell']],
    ['Nước chảy theo hướng nào?|Which way does water flow?','Từ cao xuống thấp|From high to low',['Từ thấp lên cao|From low to high','Đứng yên|It stays still','Theo gió|With the wind']],
    ['Chất nào hoà tan được trong nước?|Which substance dissolves in water?','Muối|Salt',['Cát|Sand','Dầu ăn|Cooking oil','Sỏi|Pebbles']],
    ['Nước thấm qua vật nào?|Water soaks through which material?','Vải|Cloth',['Ni lông|Plastic bag','Thuỷ tinh|Glass','Kim loại|Metal']],
    ['Mây được tạo thành từ đâu?|What are clouds made of?','Những giọt nước rất nhỏ|Tiny water droplets',['Khói|Smoke','Bông|Cotton','Bụi đất|Dust']],
    ['Vì sao phải đun sôi nước trước khi uống?|Why boil water before drinking it?','Để diệt vi khuẩn gây bệnh|To kill germs',['Để nước ngọt hơn|To make it sweeter','Để nước có màu|To give it colour','Để nước nặng hơn|To make it heavier']],
    ['Việc nào gây ô nhiễm nguồn nước?|Which action pollutes water?','Vứt rác xuống sông|Throwing rubbish in rivers',['Trồng cây ven sông|Planting trees by rivers','Xử lí nước thải|Treating waste water','Tiết kiệm nước|Saving water']]]),
  bank('Không khí|Air', [
    ['Không khí có tính chất gì?|What is air like?','Trong suốt, không màu, không mùi|Clear, colourless, odourless',['Màu xanh|Blue','Có vị mặn|Salty','Màu trắng đục|Cloudy white']],
    ['Không khí chuyển động tạo thành gì?|Moving air makes…','Gió|Wind',['Mưa|Rain','Sấm|Thunder','Cầu vồng|A rainbow']],
    ['Úp cốc lên ngọn nến đang cháy, nến tắt vì sao?|Why does a candle go out under a glass?','Hết ô-xi để duy trì sự cháy|It runs out of oxygen',['Cốc quá lạnh|The glass is cold','Nến bị ướt|The candle is wet','Có gió thổi|The wind blows it']],
    ['Vì sao cần trồng nhiều cây xanh?|Why should we plant more trees?','Cây làm không khí trong lành|Trees clean the air',['Cây làm trời nóng hơn|Trees make it hotter','Cây tạo ra khói|Trees make smoke','Cây hút hết nước|Trees drink all the water']],
    ['Nguyên nhân nào làm không khí bị ô nhiễm?|What makes air polluted?','Khói xe, khói nhà máy|Car and factory smoke',['Trồng cây xanh|Planting trees','Gió biển|Sea breeze','Mưa nhỏ|Light rain']]]),
  bank('Ánh sáng|Light', [
    ['Vật nào tự phát ra ánh sáng?|Which object gives off its own light?','Mặt Trời|The Sun',['Mặt Trăng|The Moon','Cái gương|A mirror','Quyển sách|A book']],
    ['Ánh sáng truyền qua được vật nào?|Light passes through which object?','Tấm kính trong|Clear glass',['Tấm gỗ|A wooden board','Bức tường|A wall','Tấm sắt|An iron sheet']],
    ['Bóng tối xuất hiện ở đâu?|Where does a shadow appear?','Phía sau vật cản sáng|Behind an object blocking light',['Phía trước vật|In front of the object','Trên đèn|On the lamp','Khắp nơi|Everywhere']],
    ['Mắt nhìn thấy vật khi nào?|When can our eyes see an object?','Khi có ánh sáng từ vật đi vào mắt|When light from it enters our eyes',['Khi nhắm mắt|When eyes are shut','Trong bóng tối hoàn toàn|In total darkness','Khi vật phát ra tiếng|When it makes a sound']],
    ['Vì sao không nhìn thẳng vào Mặt Trời?|Why should you never look straight at the Sun?','Ánh sáng quá mạnh làm hỏng mắt|Strong light damages your eyes',['Vì sẽ bị chóng mặt|You will get dizzy','Vì Mặt Trời quá xa|The Sun is too far','Vì sẽ hắt hơi|You will sneeze']]]),
  bank('Âm thanh|Sound', [
    ['Âm thanh do đâu mà có?|What makes sound?','Do các vật rung động|Vibrating objects',['Do ánh sáng|Light','Do nhiệt|Heat','Do màu sắc|Colour']],
    ['Âm thanh truyền qua được những gì?|Sound can travel through…','Không khí, nước và chất rắn|Air, water and solids',['Chỉ không khí|Only air','Chỉ nước|Only water','Chân không|A vacuum']],
    ['Càng đi xa nguồn âm, âm thanh nghe thế nào?|The farther you are from a sound, the sound is…','Nhỏ dần|Quieter',['To dần|Louder','Không đổi|The same','Cao hơn|Higher']],
    ['Việc nào giúp giảm tiếng ồn?|What helps reduce noise?','Trồng cây xanh quanh nhà|Planting trees around the house',['Mở nhạc thật to|Playing music loudly','Bóp còi liên tục|Honking all the time','Đóng cửa thật mạnh|Slamming doors']]]),
  bank('Nhiệt|Heat', [
    ['Dụng cụ nào dùng để đo nhiệt độ?|Which tool measures temperature?','Nhiệt kế|A thermometer',['Thước kẻ|A ruler','Cái cân|A scale','La bàn|A compass']],
    ['Nhiệt độ cơ thể người khoẻ mạnh khoảng bao nhiêu?|About what is a healthy body temperature?','37 °C',['20 °C','45 °C','100 °C']],
    ['Vật nào dẫn nhiệt tốt?|Which material conducts heat well?','Kim loại|Metal',['Gỗ|Wood','Nhựa|Plastic','Bông|Cotton wool']],
    ['Vì sao cán xoong nồi thường làm bằng nhựa hoặc gỗ?|Why are pan handles made of plastic or wood?','Vì dẫn nhiệt kém, cầm không bị bỏng|They conduct heat poorly, so they don\'t burn you',['Vì nặng hơn|They are heavier','Vì dẫn nhiệt tốt|They conduct heat well','Vì có màu đẹp|They look nice']],
    ['Mùa đông mặc áo bông thấy ấm vì sao?|Why does a padded coat keep you warm in winter?','Áo giữ nhiệt của cơ thể|It keeps in body heat',['Áo tự tạo ra nhiệt|It makes its own heat','Áo hút nắng|It soaks up sunlight','Áo rất nặng|It is heavy']]]),
  bank('Nấm|Fungi', [
    ['Loại nấm nào dùng để làm bánh mì nở xốp?|Which fungus makes bread rise?','Nấm men|Yeast',['Nấm mốc|Mould','Nấm độc|Poisonous mushrooms','Nấm rơm|Straw mushrooms']],
    ['Thức ăn để lâu bị lên những đốm xanh, trắng là do gì?|Old food with green or white spots has…','Nấm mốc|Mould',['Nấm men|Yeast','Muối|Salt','Đường|Sugar']],
    ['Nấm lạ mọc ngoài vườn, em nên làm gì?|You find a strange mushroom in the garden. What should you do?','Không hái ăn vì có thể có độc|Don\'t eat it, it may be poisonous',['Hái về nấu ăn|Cook and eat it','Nếm thử một chút|Taste a little','Cho em bé ăn|Give it to a baby']],
    ['Cách nào giúp thức ăn lâu bị nấm mốc?|Which helps stop food going mouldy?','Bảo quản lạnh, đậy kín|Keep it cold and covered',['Để ngoài nắng|Leave it in the sun','Để nơi ẩm ướt|Keep it somewhere damp','Mở nắp cả ngày|Leave the lid off']]]),
  bank('Dinh dưỡng và sức khoẻ|Nutrition and health', [
    ['Vì sao cần ăn phối hợp nhiều loại thức ăn?|Why should we eat many kinds of food?','Để có đủ các chất dinh dưỡng|To get all the nutrients we need',['Để ăn được nhiều hơn|To eat more','Để đỡ phải nấu|To cook less','Vì thức ăn rẻ|Because food is cheap']],
    ['Ăn quá nhiều đồ ngọt, đồ chiên rán dễ bị bệnh gì?|Too many sweets and fried foods can lead to…','Béo phì|Obesity',['Cận thị|Short-sightedness','Cảm lạnh|A cold','Gãy xương|Broken bones']],
    ['Trẻ em ăn thiếu chất lâu ngày dễ bị gì?|Children who lack nutrients for a long time may suffer…','Suy dinh dưỡng|Malnutrition',['Béo phì|Obesity','Sâu răng|Tooth decay','Cận thị|Short-sightedness']],
    ['Để phòng đuối nước, em cần làm gì?|To stay safe from drowning, you should…','Học bơi, chỉ bơi khi có người lớn|Learn to swim and swim only with an adult',['Tắm sông một mình|Swim in rivers alone','Chơi gần ao hồ|Play near ponds','Nhảy xuống chỗ nước sâu|Jump into deep water']]]),
  bank('Chuỗi thức ăn|Food chains', [
    ['Trong chuỗi: Cỏ → Thỏ → Cáo, con nào ăn cỏ?|In Grass → Rabbit → Fox, which animal eats grass?','Thỏ|Rabbit',['Cáo|Fox','Cả hai|Both','Không con nào|Neither']],
    ['Trong chuỗi: Lúa → Chuột → Rắn, rắn ăn gì?|In Rice → Mouse → Snake, what does the snake eat?','Chuột|The mouse',['Lúa|The rice','Cỏ|Grass','Đất|Soil']],
    ['Chuỗi thức ăn thường bắt đầu từ đâu?|A food chain usually starts with…','Thực vật|Plants',['Hổ|Tigers','Con người|People','Đá|Rocks']],
    ['Chuỗi nào sắp xếp đúng?|Which food chain is in the right order?','Lá cây → Sâu → Chim sâu|Leaf → Caterpillar → Bird',['Chim sâu → Sâu → Lá cây|Bird → Caterpillar → Leaf','Sâu → Lá cây → Chim sâu|Caterpillar → Leaf → Bird','Lá cây → Chim sâu → Sâu|Leaf → Bird → Caterpillar']],
    ['Trong chuỗi: Cỏ → Châu chấu → Ếch → Rắn, con gì ăn châu chấu?|In Grass → Grasshopper → Frog → Snake, what eats the grasshopper?','Ếch|The frog',['Rắn|The snake','Cỏ|The grass','Châu chấu|The grasshopper']],
    ['Vì sao thực vật thường đứng đầu chuỗi thức ăn?|Why do plants usually start a food chain?','Vì thực vật tự tạo ra chất dinh dưỡng|Because plants make their own food',['Vì thực vật to nhất|Because plants are the biggest','Vì thực vật ăn động vật|Because plants eat animals','Vì thực vật chạy nhanh|Because plants run fast']],
    ['Nếu ếch trong ruộng bị bắt hết thì điều gì dễ xảy ra?|What may happen if all the frogs in a field are caught?','Sâu bọ, châu chấu tăng nhiều, phá hại lúa|Insects multiply and damage the rice',['Lúa tốt hơn hẳn|The rice grows much better','Không có gì thay đổi|Nothing changes','Rắn nhiều lên|There are more snakes']]])
];

/* ---- Lớp 5 (Khoa học 5) ---- */
const SCI5_X = [
  bank('Đất|Soil', [
    ['Đất có thành phần nào giúp cây tươi tốt?|Which part of soil helps plants grow well?','Mùn và chất khoáng|Humus and minerals',['Nhựa|Plastic','Đá to|Big rocks','Thuỷ tinh|Glass']],
    ['Việc nào giúp bảo vệ đất?|Which action protects the soil?','Trồng cây gây rừng|Planting forests',['Chặt phá rừng|Cutting down forests','Vứt rác bừa bãi|Littering','Dùng quá nhiều thuốc trừ sâu|Using too much pesticide']],
    ['Đất bị xói mòn nhiều nhất ở đâu?|Where is soil erosion worst?','Đồi trọc không có cây|Bare hills without trees',['Rừng rậm|Thick forests','Đồng cỏ xanh|Green meadows','Vườn cây|Orchards']]]),
  bank('Hỗn hợp và dung dịch|Mixtures and solutions', [
    ['Hoà muối vào nước ta được gì?|Dissolving salt in water makes…','Dung dịch nước muối|A salt solution',['Hỗn hợp cát và nước|A sand mixture','Nước đá|Ice','Hơi nước|Steam']],
    ['Cách nào tách được muối ra khỏi nước muối?|How can you get the salt back from salt water?','Làm bay hơi nước|Evaporate the water',['Lọc qua giấy|Filter it','Để lạnh|Cool it','Khuấy thật mạnh|Stir hard']],
    ['Cách nào tách cát ra khỏi nước?|How do you separate sand from water?','Lọc|Filter it',['Đun sôi rồi uống|Boil and drink','Thêm muối|Add salt','Khuấy đều|Stir it']],
    ['Dầu ăn đổ vào nước thì sao?|What happens when you pour cooking oil into water?','Dầu nổi lên trên mặt nước|The oil floats on top',['Dầu tan hết|It dissolves','Dầu chìm xuống đáy|It sinks','Nước biến mất|The water disappears']]]),
  bank('Sự biến đổi của chất|Changes of substances', [
    ['Đốt tờ giấy thành tro là biến đổi gì?|Burning paper to ash is a…','Biến đổi hoá học|Chemical change',['Biến đổi lí học|Physical change','Không biến đổi|No change','Sự nóng chảy|Melting']],
    ['Nước đá tan thành nước là biến đổi gì?|Ice melting into water is a…','Biến đổi lí học|Physical change',['Biến đổi hoá học|Chemical change','Sự cháy|Burning','Sự lên men|Fermentation']],
    ['Đinh sắt để ngoài mưa lâu ngày bị gì?|An iron nail left in the rain for a long time…','Bị gỉ|Goes rusty',['Tan thành nước|Turns into water','Mọc rễ|Grows roots','Phát sáng|Glows']],
    ['Xé nhỏ tờ giấy là biến đổi gì?|Tearing paper into pieces is a…','Biến đổi lí học|Physical change',['Biến đổi hoá học|Chemical change','Sự cháy|Burning','Sự gỉ|Rusting']]]),
  bank('Năng lượng điện|Electricity', [
    ['Một mạch điện thắp sáng đèn cần có gì?|A circuit to light a bulb needs…','Pin, dây dẫn và bóng đèn nối kín|A battery, wires and bulb in a closed loop',['Chỉ cần bóng đèn|Only a bulb','Chỉ cần pin|Only a battery','Dây nhựa và giấy|Plastic and paper']],
    ['Bộ phận nào dùng để bật, tắt dòng điện?|Which part turns the electricity on and off?','Công tắc|A switch',['Bóng đèn|A bulb','Pin|A battery','Dây dẫn|A wire']],
    ['Tay ướt có nên cắm phích điện không?|Should you plug in something with wet hands?','Không, dễ bị điện giật|No, you could get a shock',['Có, không sao|Yes, it\'s fine','Có, nếu nhanh tay|Yes, if you are quick','Có, vào buổi tối|Yes, at night']],
    ['Việc nào giúp tiết kiệm điện?|Which action saves electricity?','Tắt đèn khi ra khỏi phòng|Turn off lights when leaving a room',['Bật ti vi khi không xem|Leave the TV on','Mở tủ lạnh lâu|Leave the fridge open','Bật đèn ban ngày|Lights on in daytime']]]),
  bank('Các nguồn năng lượng|Energy sources', [
    ['Pin mặt trời biến năng lượng nào thành điện?|Solar panels turn which energy into electricity?','Năng lượng Mặt Trời|Sunlight',['Năng lượng gió|Wind','Than đá|Coal','Xăng|Petrol']],
    ['Cối xay gió hoạt động nhờ năng lượng gì?|A windmill works using…','Năng lượng gió|Wind energy',['Năng lượng nước|Water energy','Năng lượng điện|Electricity','Năng lượng than|Coal energy']],
    ['Nhà máy thuỷ điện dùng năng lượng gì để tạo ra điện?|A hydro power plant makes electricity from…','Nước chảy|Flowing water',['Gió|Wind','Than đá|Coal','Ánh trăng|Moonlight']],
    ['Đốt than, xăng dầu nhiều gây hại gì?|Burning lots of coal and oil causes…','Ô nhiễm không khí|Air pollution',['Không khí sạch hơn|Cleaner air','Nhiều cây hơn|More trees','Nước trong hơn|Clearer water']]]),
  bank('Sinh sản của thực vật, động vật|How living things reproduce', [
    ['Côn trùng giúp hoa làm gì?|How do insects help flowers?','Thụ phấn|Pollinate them',['Tưới nước|Water them','Hái quả|Pick the fruit','Che nắng|Shade them']],
    ['Hạt gồm những phần nào?|What are the parts of a seed?','Vỏ, phôi và chất dinh dưỡng dự trữ|Seed coat, embryo and stored food',['Rễ, thân, lá|Root, stem, leaf','Cánh hoa và nhuỵ|Petals and pistil','Chỉ có vỏ|Only the coat']],
    ['Cây nào có thể mọc lên từ thân (giâm cành)?|Which plant can grow from a cutting of its stem?','Cây sắn (khoai mì)|Cassava',['Cây lúa|Rice','Cây ngô|Corn','Cây đậu|Bean']],
    ['Con vật nào đẻ trứng?|Which animal lays eggs?','Con rùa|A turtle',['Con mèo|A cat','Con bò|A cow','Con cá heo|A dolphin']],
    ['Con vật nào đẻ con và nuôi con bằng sữa?|Which animal gives birth and feeds its young with milk?','Con cá heo|A dolphin',['Con cá chép|A carp','Con gà|A chicken','Con rắn|A snake']]]),
  bank('Vi khuẩn|Bacteria', [
    ['Vi khuẩn có lợi được dùng để làm món gì?|Helpful bacteria are used to make…','Sữa chua|Yoghurt',['Kẹo cứng|Hard sweets','Nước đá|Ice','Muối|Salt']],
    ['Vì sao phải rửa tay bằng xà phòng?|Why wash your hands with soap?','Để loại bỏ vi khuẩn gây bệnh|To remove germs',['Để tay thơm thôi|Just to smell nice','Để tay trắng hơn|To make hands whiter','Không cần thiết|There is no need']],
    ['Có thể nhìn thấy vi khuẩn bằng mắt thường không?|Can you see bacteria with your eyes alone?','Không, phải dùng kính hiển vi|No, you need a microscope',['Có, rất dễ|Yes, easily','Có, vào ban đêm|Yes, at night','Có, khi trời nắng|Yes, in the sun']]]),
  bank('Sự lớn lên của con người|Growing up', [
    ['Tuổi dậy thì là giai đoạn nào?|What is puberty?','Cơ thể thay đổi để trở thành người lớn|When the body changes into an adult',['Lúc mới sinh|When you are born','Lúc về già|Old age','Lúc bị ốm|When you are ill']],
    ['Ở tuổi dậy thì, em cần làm gì?|During puberty, you should…','Giữ vệ sinh, ăn uống đủ chất, tập thể dục|Keep clean, eat well, exercise',['Thức khuya chơi game|Stay up late gaming','Bỏ bữa sáng|Skip breakfast','Không tắm|Not wash']],
    ['Khi có người chạm vào em làm em sợ, khó chịu, em nên làm gì?|If someone touches you in a way that scares you, what should you do?','Nói "Không", chạy đi và kể với người lớn tin cậy|Say "No", get away and tell a trusted adult',['Giữ bí mật|Keep it a secret','Im lặng chịu đựng|Stay quiet','Tự trách mình|Blame yourself']]]),
  bank('Sinh vật và môi trường|Living things and the environment', [
    ['Môi trường cung cấp cho con người những gì?|What does the environment give people?','Không khí, nước, thức ăn|Air, water and food',['Chỉ đồ chơi|Only toys','Chỉ rác|Only rubbish','Không gì cả|Nothing']],
    ['Việc nào giúp bảo vệ môi trường?|Which action protects the environment?','Phân loại rác, tái chế|Sorting and recycling rubbish',['Đốt rác bừa bãi|Burning rubbish anywhere','Xả nước thải ra sông|Dumping waste in rivers','Dùng nhiều túi ni lông|Using lots of plastic bags']],
    ['Phá rừng gây ra hậu quả gì?|What does cutting down forests cause?','Lũ lụt, sạt lở đất|Floods and landslides',['Không khí trong lành hơn|Cleaner air','Nhiều động vật hơn|More animals','Đất màu mỡ hơn|Richer soil']]])
];

SCI1_X.push(
  bank('Đồ dùng trong nhà|Things at home', [
    ['Đồ dùng nào giúp giữ thức ăn tươi lâu?|What keeps food fresh for longer?','Tủ lạnh|A fridge',['Quạt điện|A fan','Ti vi|A TV','Đèn bàn|A desk lamp']],
    ['Đồ dùng nào dùng để nấu cơm?|What do we use to cook rice?','Nồi cơm điện|A rice cooker',['Máy giặt|A washing machine','Quạt điện|A fan','Bàn là|An iron']],
    ['Đồ dùng nào làm phẳng quần áo, rất nóng khi dùng?|What smooths clothes and gets very hot?','Bàn là|An iron',['Cái gối|A pillow','Cái chổi|A broom','Cái cốc|A cup']],
    ['Khi dùng xong đồ điện, em cần làm gì?|After using an electrical device, you should…','Tắt điện|Switch it off',['Để bật cả ngày|Leave it on all day','Đổ nước vào|Pour water on it','Lấy tay sờ dây điện|Touch the wires']],
    ['Đồ dùng nào giúp quét sạch nhà?|What do we use to sweep the floor?','Cái chổi|A broom',['Cái thìa|A spoon','Cái bút|A pen','Cái gối|A pillow']],
    ['Phòng nào trong nhà dùng để nấu ăn?|Which room is for cooking?','Nhà bếp|The kitchen',['Phòng ngủ|The bedroom','Phòng tắm|The bathroom','Phòng khách|The living room']]]),
  bank('Ngày và đêm|Day and night', [
    ['Ban đêm, trên trời thường thấy gì?|What can we often see in the night sky?','Mặt Trăng và các vì sao|The Moon and stars',['Mặt Trời chói chang|The bright Sun','Cầu vồng|A rainbow','Máy bay giấy|Paper planes']],
    ['Buổi tối, em nên làm gì trước khi đi ngủ?|In the evening, what should you do before bed?','Đánh răng, rửa mặt|Brush your teeth and wash your face',['Ăn thật nhiều kẹo|Eat lots of sweets','Xem ti vi tới khuya|Watch TV very late','Chạy nhảy ngoài sân|Run around outside']],
    ['Mặt Trời mọc vào lúc nào?|When does the Sun rise?','Buổi sáng|In the morning',['Buổi tối|In the evening','Nửa đêm|At midnight','Buổi chiều|In the afternoon']],
    ['Ngủ đủ giấc giúp em thế nào?|How does enough sleep help you?','Khoẻ mạnh, học tốt|Healthy and ready to learn',['Mệt mỏi|Tired','Hay quên|Forgetful','Buồn ngủ cả ngày|Sleepy all day']]]));
SCI2_X.push(
  bank('Cây và con vật có ích|Useful plants and animals', [
    ['Cây nào cho ta gạo?|Which plant gives us rice?','Cây lúa|Rice plant',['Cây tre|Bamboo','Cây xương rồng|Cactus','Cây hoa hồng|Rose']],
    ['Cây nào cho ta gỗ để làm bàn ghế?|Which plant gives us wood for furniture?','Cây lim, cây gỗ lớn|Big timber trees',['Cây lúa|Rice','Rau cải|Mustard greens','Cây cỏ|Grass']],
    ['Con vật nào cho ta lông để làm áo len?|Which animal gives us wool for jumpers?','Con cừu|A sheep',['Con cá|A fish','Con gà|A chicken','Con mèo|A cat']],
    ['Con vật nào cho ta mật ong?|Which animal gives us honey?','Con ong|A bee',['Con kiến|An ant','Con bướm|A butterfly','Con ruồi|A fly']],
    ['Con vật nào có hại, truyền bệnh sốt xuất huyết?|Which animal spreads dengue fever?','Con muỗi|A mosquito',['Con ong|A bee','Con bướm|A butterfly','Con tằm|A silkworm']],
    ['Con tằm cho ta thứ gì?|What does the silkworm give us?','Tơ để dệt lụa|Silk thread',['Mật|Honey','Sữa|Milk','Trứng|Eggs']],
    ['Vì sao cần bảo vệ cây xanh và con vật?|Why should we protect plants and animals?','Vì chúng có ích cho con người và môi trường|They help people and nature',['Vì chúng đẹp thôi|Only because they look nice','Không cần bảo vệ|No need','Để bắt về nuôi hết|To catch them all']],
    ['Việc nào làm hại động vật hoang dã?|Which action harms wild animals?','Săn bắt, phá rừng|Hunting and cutting forests',['Trồng rừng|Planting forests','Lập khu bảo tồn|Making nature reserves','Nhặt rác ở rừng|Picking up litter']]]),
  bank('Ăn uống sạch sẽ|Clean eating', [
    ['Trước khi ăn hoa quả cần làm gì?|What should you do before eating fruit?','Rửa sạch|Wash it',['Để ngoài nắng|Leave it in the sun','Lăn qua đất|Roll it on the ground','Không cần làm gì|Nothing']],
    ['Vì sao phải đậy kín thức ăn?|Why should food be covered?','Để ruồi, bụi không bám vào|To keep flies and dust off',['Để thức ăn nóng hơn|To make it hotter','Để thức ăn ngon hơn|To make it tastier','Để thức ăn to ra|To make it bigger']],
    ['Nên uống nước như thế nào?|What water should you drink?','Nước đã đun sôi để nguội|Boiled and cooled water',['Nước ao hồ|Pond water','Nước mưa trong vũng|Puddle water','Nước giếng chưa đun|Unboiled well water']],
    ['Ăn uống thế nào để khoẻ mạnh?|How should you eat to stay healthy?','Ăn đủ bữa, đủ chất|Regular meals with all food groups',['Chỉ ăn bánh kẹo|Only sweets','Bỏ bữa sáng|Skip breakfast','Ăn thật no rồi chạy ngay|Run straight after a big meal']]]),
  bank('An toàn ở trường|Safety at school', [
    ['Khi lên xuống cầu thang, em nên làm gì?|On the stairs, you should…','Đi từ từ, bám tay vịn|Walk slowly and hold the rail',['Chạy thật nhanh|Run fast','Xô đẩy bạn|Push your friends','Trượt tay vịn|Slide down the rail']],
    ['Bạn bị ngã chảy máu, em nên làm gì?|A friend falls and bleeds. What should you do?','Báo ngay thầy cô|Tell a teacher right away',['Bỏ đi chỗ khác|Walk away','Cười bạn|Laugh','Lấy đất bôi vào|Put mud on it']],
    ['Trò chơi nào an toàn ở sân trường?|Which game is safe in the schoolyard?','Nhảy dây|Skipping rope',['Leo cây cao|Climbing a tall tree','Ném đá|Throwing stones','Đánh nhau|Fighting']],
    ['Khi nghe hiệu lệnh báo cháy ở trường, em làm gì?|When the school fire alarm sounds, you…','Xếp hàng theo cô ra chỗ an toàn|Line up and follow the teacher outside',['Trốn dưới gầm bàn|Hide under the desk','Chạy về lấy cặp|Run back for your bag','Đứng xem|Stand and watch']]]));
SCI3_X.push(
  bank('Các đới khí hậu|Climate zones', [
    ['Trái Đất có mấy đới khí hậu chính?|How many main climate zones does the Earth have?','5 đới|5 zones',['2 đới|2 zones','3 đới|3 zones','10 đới|10 zones']],
    ['Việt Nam nằm ở đới khí hậu nào?|Which climate zone is Viet Nam in?','Nhiệt đới|Tropical',['Hàn đới|Polar','Ôn đới|Temperate','Sa mạc|Desert']],
    ['Đới khí hậu nào lạnh nhất, quanh năm băng giá?|Which zone is coldest, icy all year?','Hàn đới|Polar',['Nhiệt đới|Tropical','Ôn đới|Temperate','Xích đạo|Equatorial']],
    ['Ở nhiệt đới, thời tiết thường thế nào?|What is the weather usually like in the tropics?','Nóng quanh năm|Hot all year',['Lạnh quanh năm|Cold all year','Có tuyết quanh năm|Snowy all year','Không có mưa|No rain at all']]]),
  bank('Bảo vệ các giác quan|Caring for our senses', [
    ['Việc nào có hại cho mắt?|Which habit is bad for your eyes?','Xem điện thoại quá lâu|Looking at a phone for too long',['Ăn rau xanh|Eating vegetables','Đọc sách đủ sáng|Reading in good light','Nhìn ra xa nghỉ mắt|Resting eyes on far things']],
    ['Việc nào có hại cho tai?|Which habit is bad for your ears?','Nghe nhạc quá to|Very loud music',['Giữ tai sạch|Keeping ears clean','Nói chuyện nhỏ nhẹ|Talking softly','Đội mũ khi lạnh|Wearing a hat when cold']],
    ['Khi bụi bay vào mắt, em nên làm gì?|If dust gets in your eye, you should…','Rửa mắt bằng nước sạch|Rinse with clean water',['Dụi thật mạnh|Rub it hard','Nhỏ nước ao vào|Use pond water','Lấy que khều ra|Poke it with a stick']],
    ['Để da sạch và khoẻ, em cần làm gì?|To keep your skin clean and healthy, you should…','Tắm rửa hằng ngày|Wash every day',['Ít khi tắm|Rarely wash','Mặc quần áo ướt|Wear wet clothes','Ra nắng thật lâu|Stay in the sun for hours']]]),
  bank('Họ nội, họ ngoại|Our extended family', [
    ['Anh trai của bố em gọi là gì?|What do you call your father\'s older brother?','Bác|Uncle',['Chú|Younger uncle','Cậu|Uncle (mum\'s side)','Ông|Grandfather']],
    ['Họ hàng bên bố gọi là họ gì?|Relatives on your father\'s side are called…','Họ nội|Paternal family',['Họ ngoại|Maternal family','Hàng xóm|Neighbours','Bạn bè|Friends']],
    ['Họ hàng bên mẹ gọi là họ gì?|Relatives on your mother\'s side are called…','Họ ngoại|Maternal family',['Họ nội|Paternal family','Bạn học|Classmates','Thầy cô|Teachers']],
    ['Em trai của mẹ em gọi là gì?|What do you call your mother\'s younger brother?','Cậu|Uncle (mum\'s side)',['Chú|Younger uncle (dad\'s side)','Bác|Older uncle','Dượng|Uncle by marriage']],
    ['Em gái của bố em gọi là gì?|What do you call your father\'s younger sister?','Cô|Aunt (dad\'s side)',['Dì|Aunt (mum\'s side)','Mợ|Aunt by marriage','Bà|Grandmother']],
    ['Em gái của mẹ em gọi là gì?|What do you call your mother\'s younger sister?','Dì|Aunt (mum\'s side)',['Cô|Aunt (dad\'s side)','Thím|Aunt by marriage','Bà|Grandmother']],
    ['Bố mẹ của mẹ em là ai?|Who are your mother\'s parents?','Ông bà ngoại|Maternal grandparents',['Ông bà nội|Paternal grandparents','Cô chú|Aunt and uncle','Anh chị|Brother and sister']]]));

/* thêm câu cho mầm non – lớp 5 (mỗi lớp ≥ 60 câu khác nhau, xem test content-science) */
/* KHÁM PHÁ XÃ HỘI – MẦM NON (mẫu giáo 5–6 tuổi): gia đình, trường mầm non, nghề nghiệp, lễ hội (Tết, Trung thu),
   quê hương – đất nước, đồ dùng trong nhà. Đáp án có hình để bé chưa biết đọc vẫn chọn được. */
const MN_FAM = ['👴 Ông|👴 Grandpa','👵 Bà|👵 Grandma','👨 Bố|👨 Dad','👩 Mẹ|👩 Mum','👦 Anh trai|👦 Big brother','👧 Chị gái|👧 Big sister','👶 Em bé|👶 Baby'];
const SCI_MN_SOC = [
  bank('Gia đình bé|My family', [
    ['Bố của bố gọi là gì?|What do you call your dad\'s father?',MN_FAM[0],[MN_FAM[2],MN_FAM[4],MN_FAM[6]]],
    ['Mẹ của mẹ gọi là gì?|What do you call your mum\'s mother?',MN_FAM[1],[MN_FAM[3],MN_FAM[5],MN_FAM[6]]],
    ['Ai sinh ra bé?|Who gave birth to you?',MN_FAM[3],[MN_FAM[1],MN_FAM[5],MN_FAM[6]]],
    ['Người nhỏ nhất trong nhà, còn bú sữa, là ai?|Who is the youngest in the family and still drinks milk from a bottle?',MN_FAM[6],[MN_FAM[0],MN_FAM[2],MN_FAM[4]]],
    ['Bạn trai lớn hơn bé, cùng bố mẹ, gọi là gì?|A boy older than you with the same parents is your…',MN_FAM[4],[MN_FAM[0],MN_FAM[2],MN_FAM[6]]],
    ['Bạn gái lớn hơn bé, cùng bố mẹ, gọi là gì?|A girl older than you with the same parents is your…',MN_FAM[5],[MN_FAM[1],MN_FAM[3],MN_FAM[6]]],
    ['Gia đình có ông bà, bố mẹ và các con sống chung gọi là gì?|A family where grandparents, parents and children live together is…','Gia đình nhiều thế hệ|A big extended family',['Lớp học|A class','Đội bóng|A football team','Khu chợ|A market']],
    ['Khi ông bà ốm, bé nên làm gì?|When Grandma or Grandpa is ill, what should you do?','💧 Lấy nước, hỏi thăm ông bà|💧 Bring water and ask how they feel',['📺 Bật ti vi thật to|📺 Turn the TV up loud','🏃 Chạy nhảy ầm ĩ|🏃 Run around noisily','🙈 Không quan tâm|🙈 Ignore them']],
    ['Bố mẹ đi làm về mệt, bé làm gì?|Mum and Dad come home tired. What do you do?','🙆 Chào bố mẹ, lấy nước mời|🙆 Greet them and bring them water',['😠 Đòi mua đồ chơi|😠 Demand a new toy','😭 Khóc nhè|😭 Cry and whine','🙈 Không chào|🙈 Not say hello']],
    ['Việc nhà nào bé tự làm được?|Which housework can you do yourself?','🧺 Cất đồ chơi, xếp quần áo|🧺 Tidy toys and fold clothes',['🔥 Bật bếp ga nấu cơm|🔥 Turn on the gas stove','🔌 Sửa ổ điện|🔌 Fix the socket','🚗 Lái xe ô tô|🚗 Drive the car']],
    ['Ngôi nhà gia đình bé ở gọi là gì?|The place where your family lives is called…','🏠 Nhà của bé|🏠 Your home',['🏫 Trường học|🏫 School','🏥 Bệnh viện|🏥 Hospital','🏪 Cửa hàng|🏪 Shop']],
    ['Vì sao bé cần nhớ tên bố mẹ và số điện thoại nhà mình?|Why should you remember your parents\' names and phone number?','📞 Để nhờ người lớn gọi khi bị lạc|📞 So an adult can call them if you get lost',['🎮 Để chơi trò chơi|🎮 To play games','🍬 Để được cho kẹo|🍬 To get sweets','📺 Để xem ti vi|📺 To watch TV']]]),
  bank('Trường mầm non|My kindergarten', [
    ['Ai dạy bé hát, múa, kể chuyện ở lớp?|Who teaches you songs, dances and stories at kindergarten?','👩‍🏫 Cô giáo|👩‍🏫 The teacher',['👨‍⚕️ Bác sĩ|👨‍⚕️ The doctor','👮 Chú công an|👮 The police officer','👨‍🌾 Bác nông dân|👨‍🌾 The farmer']],
    ['Ai nấu cơm trưa cho các bạn ở trường?|Who cooks lunch for the children at kindergarten?','👩‍🍳 Cô cấp dưỡng|👩‍🍳 The school cook',['👩‍🏫 Cô giáo|👩‍🏫 The teacher','👨‍✈️ Chú phi công|👨‍✈️ The pilot','👷 Chú thợ xây|👷 The builder']],
    ['Đến lớp, bé cất dép ở đâu?|At kindergarten, where do you put your shoes?','👟 Lên giá để dép|👟 On the shoe rack',['🛏️ Trên giường ngủ|🛏️ On the bed','🍽️ Trên bàn ăn|🍽️ On the dining table','🚮 Vào thùng rác|🚮 In the bin']],
    ['Đến lớp, bé chào ai?|When you arrive at class, whom do you greet?','👩‍🏫 Chào cô và các bạn|👩‍🏫 The teacher and friends',['🙈 Không chào ai|🙈 Nobody','🐶 Chỉ chào con chó|🐶 Only the dog','📺 Chào ti vi|📺 The TV']],
    ['Buổi trưa ở trường, sau khi ăn cơm các bạn làm gì?|At kindergarten, what do children do after lunch?','😴 Ngủ trưa|😴 Take a nap',['🏊 Đi bơi|🏊 Go swimming','🛒 Đi chợ|🛒 Go shopping','🚗 Lái xe|🚗 Drive a car']],
    ['Chơi xong đồ chơi ở lớp, bé làm gì?|After playing with toys in class, what do you do?','🧺 Cất đồ chơi đúng chỗ|🧺 Put them back in place',['🙈 Để bừa ra sàn|🙈 Leave them on the floor','🎒 Mang về nhà|🎒 Take them home','🗑️ Vứt vào thùng rác|🗑️ Throw them in the bin']],
    ['Muốn phát biểu trong giờ học, bé làm gì?|To speak in class, what do you do?','✋ Giơ tay xin cô|✋ Raise your hand',['📢 Hét thật to|📢 Shout loudly','🏃 Chạy lên bàn cô|🏃 Run to the teacher','😶 Ngồi im không nói|😶 Never speak']],
    ['Góc nào trong lớp có sách truyện cho bé xem?|Which corner of the classroom has picture books?','📚 Góc sách truyện|📚 Book corner',['🍳 Góc bếp|🍳 Kitchen corner','🧱 Góc xây dựng|🧱 Building corner','🎨 Góc tô màu|🎨 Art corner']],
    ['Ngày 20 tháng 11 bé làm thiệp tặng ai?|On 20 November (Teachers\' Day), who do you make a card for?','👩‍🏫 Cô giáo|👩‍🏫 Your teacher',['👮 Chú công an|👮 A police officer','👨‍🍳 Đầu bếp|👨‍🍳 A chef','👨‍🌾 Bác nông dân|👨‍🌾 A farmer']],
    ['Bạn bị ngã ở sân trường, bé làm gì?|A friend falls down in the playground. What do you do?','🙋 Đỡ bạn dậy, báo cô|🙋 Help them up and tell the teacher',['😂 Cười bạn|😂 Laugh at them','🏃 Chạy đi chỗ khác|🏃 Run away','🙈 Giả vờ không thấy|🙈 Pretend not to see']]]),
  bank('Nghề nghiệp|Jobs', [
    ['Ai khám bệnh, tiêm thuốc cho bé?|Who checks you when you are ill and gives injections?','👨‍⚕️ Bác sĩ|👨‍⚕️ Doctor',['👨‍🍳 Đầu bếp|👨‍🍳 Chef','👷 Thợ xây|👷 Builder','👨‍🌾 Nông dân|👨‍🌾 Farmer']],
    ['Ai trồng lúa làm ra hạt gạo?|Who grows rice?','👨‍🌾 Bác nông dân|👨‍🌾 Farmer',['👨‍✈️ Phi công|👨‍✈️ Pilot','👮 Công an|👮 Police officer','👩‍🏫 Cô giáo|👩‍🏫 Teacher']],
    ['Ai lái xe chữa cháy, dập lửa?|Who drives the fire engine and puts out fires?','👨‍🚒 Chú lính cứu hỏa|👨‍🚒 Firefighter',['👨‍⚕️ Bác sĩ|👨‍⚕️ Doctor','👨‍🍳 Đầu bếp|👨‍🍳 Chef','👨‍🌾 Nông dân|👨‍🌾 Farmer']],
    ['Ai xây nhà cao tầng?|Who builds houses and buildings?','👷 Chú thợ xây|👷 Builder',['👨‍✈️ Phi công|👨‍✈️ Pilot','👩‍🏫 Cô giáo|👩‍🏫 Teacher','👨‍⚕️ Bác sĩ|👨‍⚕️ Doctor']],
    ['Ai lái máy bay?|Who flies a plane?','👨‍✈️ Chú phi công|👨‍✈️ Pilot',['👨‍🌾 Nông dân|👨‍🌾 Farmer','👷 Thợ xây|👷 Builder','👨‍🍳 Đầu bếp|👨‍🍳 Chef']],
    ['Ai giữ trật tự, giúp người bị lạc?|Who keeps order and helps lost people?','👮 Chú công an|👮 Police officer',['👨‍🍳 Đầu bếp|👨‍🍳 Chef','👨‍🌾 Nông dân|👨‍🌾 Farmer','👨‍🎨 Họa sĩ|👨‍🎨 Painter']],
    ['Ai nấu những món ăn ngon ở nhà hàng?|Who cooks tasty food in a restaurant?','👨‍🍳 Đầu bếp|👨‍🍳 Chef',['👨‍🚒 Lính cứu hỏa|👨‍🚒 Firefighter','👨‍✈️ Phi công|👨‍✈️ Pilot','👮 Công an|👮 Police officer']],
    ['Ai vẽ những bức tranh đẹp?|Who paints beautiful pictures?','👨‍🎨 Họa sĩ|👨‍🎨 Painter',['👷 Thợ xây|👷 Builder','👨‍⚕️ Bác sĩ|👨‍⚕️ Doctor','👨‍🌾 Nông dân|👨‍🌾 Farmer']],
    ['Ai sửa xe máy, ô tô bị hỏng?|Who repairs broken motorbikes and cars?','👨‍🔧 Thợ sửa xe|👨‍🔧 Mechanic',['👩‍🏫 Cô giáo|👩‍🏫 Teacher','👨‍🍳 Đầu bếp|👨‍🍳 Chef','👨‍🎨 Họa sĩ|👨‍🎨 Painter']],
    ['Cái ống nghe khám bệnh là đồ dùng của ai?|Whose tool is a stethoscope?','👨‍⚕️ Bác sĩ|👨‍⚕️ Doctor',['👨‍🌾 Nông dân|👨‍🌾 Farmer','👷 Thợ xây|👷 Builder','👨‍🍳 Đầu bếp|👨‍🍳 Chef']],
    ['Cái bay, xi măng, gạch là đồ dùng của ai?|Whose tools are a trowel, cement and bricks?','👷 Thợ xây|👷 Builder',['👨‍⚕️ Bác sĩ|👨‍⚕️ Doctor','👩‍🏫 Cô giáo|👩‍🏫 Teacher','👨‍✈️ Phi công|👨‍✈️ Pilot']],
    ['Cái cày, cái cuốc là đồ dùng của ai?|Whose tools are a plough and a hoe?','👨‍🌾 Nông dân|👨‍🌾 Farmer',['👨‍🍳 Đầu bếp|👨‍🍳 Chef','👮 Công an|👮 Police officer','👨‍🎨 Họa sĩ|👨‍🎨 Painter']],
    ['Cái chảo, cái nồi là đồ dùng của ai?|Whose tools are a pan and a pot?','👨‍🍳 Đầu bếp|👨‍🍳 Chef',['👷 Thợ xây|👷 Builder','👨‍✈️ Phi công|👨‍✈️ Pilot','👨‍🔧 Thợ sửa xe|👨‍🔧 Mechanic']],
    ['Bác sĩ làm việc ở đâu?|Where does a doctor work?','🏥 Bệnh viện|🏥 Hospital',['🏫 Trường học|🏫 School','🌾 Cánh đồng|🌾 Rice field','✈️ Sân bay|✈️ Airport']],
    ['Bác nông dân làm việc ở đâu?|Where does a farmer work?','🌾 Cánh đồng|🌾 In the fields',['🏥 Bệnh viện|🏥 Hospital','✈️ Sân bay|✈️ Airport','🏫 Trường học|🏫 School']],
    ['Chú bộ đội làm gì?|What do soldiers do?','🇻🇳 Bảo vệ đất nước|🇻🇳 Protect the country',['🍳 Nấu cơm ở nhà hàng|🍳 Cook in a restaurant','✂️ Cắt tóc|✂️ Cut hair','🎨 Vẽ tranh|🎨 Paint pictures']]]),
  bank('Lễ hội: Tết, Trung thu|Festivals: Tết and Mid-Autumn', [
    ['Ngày Tết, người lớn cho bé gì kèm lời chúc?|At Tết, what do grown-ups give you with good wishes?','🧧 Bao lì xì|🧧 A red lucky envelope',['🎃 Quả bí ngô|🎃 A pumpkin','🎄 Cây thông|🎄 A Christmas tree','🥮 Bánh trung thu|🥮 A mooncake']],
    ['Bánh gì gói bằng lá dong, có hình vuông, ăn ngày Tết?|Which square cake wrapped in leaves do we eat at Tết?','Bánh chưng|Bánh chưng (square rice cake)',['Bánh trung thu|Mooncake','Bánh mì|Bread','Bánh sinh nhật|Birthday cake']],
    ['Ngày Tết ở miền Bắc thường có hoa gì?|Which flower do people in the North display at Tết?','🌸 Hoa đào|🌸 Peach blossom',['🌻 Hoa hướng dương|🌻 Sunflower','🌹 Hoa hồng|🌹 Rose','🌷 Hoa tulip|🌷 Tulip']],
    ['Ngày Tết ở miền Nam thường có hoa gì màu vàng?|Which yellow flower do people in the South display at Tết?','🌼 Hoa mai|🌼 Apricot blossom',['🌹 Hoa hồng|🌹 Rose','🌷 Hoa tulip|🌷 Tulip','🌺 Hoa dâm bụt|🌺 Hibiscus']],
    ['Đêm giao thừa, trên trời có gì sáng rực?|On New Year\'s Eve, what lights up the sky?','🎆 Pháo hoa|🎆 Fireworks',['🌈 Cầu vồng|🌈 A rainbow','☀️ Mặt trời|☀️ The sun','⛈️ Sấm sét|⛈️ Thunder']],
    ['Ngày Tết, bé nói gì với ông bà?|What do you say to your grandparents at Tết?','🙏 Chúc ông bà mạnh khỏe, sống lâu|🙏 I wish you good health and a long life',['😠 Cho cháu tiền đi|😠 Give me money','🙈 Không nói gì|🙈 Nothing','😴 Cháu buồn ngủ|😴 I am sleepy']],
    ['Tết Trung thu, bé rước đèn gì?|At the Mid-Autumn Festival, which lantern do children carry?','🏮 Đèn ông sao|🏮 Star lantern',['🔦 Đèn pin|🔦 A torch','💡 Bóng đèn điện|💡 A light bulb','🚦 Đèn giao thông|🚦 A traffic light']],
    ['Tết Trung thu, cả nhà ăn bánh gì?|Which cake do families eat at the Mid-Autumn Festival?','🥮 Bánh trung thu|🥮 Mooncake',['🎂 Bánh sinh nhật|🎂 Birthday cake','🍞 Bánh mì|🍞 Bread','🍪 Bánh quy|🍪 Cookies']],
    ['Đêm Trung thu, trên trời có gì tròn và sáng nhất?|On Mid-Autumn night, what is round and brightest in the sky?','🌕 Ông trăng|🌕 The full moon',['☀️ Mặt trời|☀️ The sun','🌈 Cầu vồng|🌈 A rainbow','☁️ Đám mây|☁️ A cloud']],
    ['Trung thu có múa con gì rất vui?|Which animal dance do people perform at Mid-Autumn?','🦁 Múa lân|🦁 Lion dance',['🐘 Múa voi|🐘 Elephant dance','🐔 Múa gà|🐔 Chicken dance','🐟 Múa cá|🐟 Fish dance']],
    ['Chú Cuội ngồi gốc cây đa ở đâu?|Where does Chú Cuội sit under the banyan tree?','🌕 Trên cung trăng|🌕 On the moon',['🌊 Dưới biển|🌊 Under the sea','⛰️ Trên núi|⛰️ On a mountain','🏫 Ở trường|🏫 At school']],
    ['Ngày 1 tháng 6 là ngày gì?|What is 1 June?','🎈 Ngày Quốc tế Thiếu nhi|🎈 International Children\'s Day',['🌕 Tết Trung thu|🌕 Mid-Autumn Festival','🎄 Giáng sinh|🎄 Christmas','🧧 Tết Nguyên đán|🧧 Lunar New Year']],
    ['Ngày 8 tháng 3, bé tặng hoa cho ai?|On 8 March (Women\'s Day), who do you give flowers to?','👩 Mẹ, bà và cô giáo|👩 Mum, Grandma and your teacher',['👨 Chỉ tặng bố|👨 Only Dad','🐶 Con chó|🐶 The dog','🙈 Không tặng ai|🙈 Nobody']]]),
  bank('Quê hương Việt Nam|My country Vietnam', [
    ['Lá cờ Việt Nam có màu gì?|What colours is the flag of Vietnam?','🇻🇳 Nền đỏ, sao vàng|🇻🇳 Red with a yellow star',['💙 Xanh và trắng|💙 Blue and white','⬛ Đen và trắng|⬛ Black and white','🌈 Bảy màu|🌈 Rainbow colours']],
    ['Thủ đô của Việt Nam là thành phố nào?|What is the capital of Vietnam?','Hà Nội|Hà Nội',['Đà Nẵng|Đà Nẵng','Huế|Huế','Cần Thơ|Cần Thơ']],
    ['Hồ nào ở Hà Nội có Tháp Rùa?|Which lake in Hà Nội has the Turtle Tower?','Hồ Gươm|Hoàn Kiếm Lake',['Hồ Tây|West Lake','Biển Hồ|Biển Hồ Lake','Hồ Ba Bể|Ba Bể Lake']],
    ['Vịnh nào của Việt Nam có hàng nghìn đảo đá, rất nổi tiếng?|Which famous bay in Vietnam has thousands of rocky islands?','Vịnh Hạ Long|Hạ Long Bay',['Vịnh Cam Ranh|Cam Ranh Bay','Hồ Gươm|Hoàn Kiếm Lake','Sông Hồng|The Red River']],
    ['Món ăn nổi tiếng của Việt Nam có bánh phở và nước dùng là gì?|Which famous Vietnamese dish has rice noodles in broth?','🍜 Phở|🍜 Phở',['🍕 Pizza|🍕 Pizza','🍔 Hamburger|🍔 Hamburger','🌭 Xúc xích|🌭 Hot dog']],
    ['Trang phục truyền thống của phụ nữ Việt Nam là gì?|What is the traditional dress of Vietnamese women?','Áo dài|Áo dài',['Váy công chúa|A princess dress','Áo mưa|A raincoat','Đồ bơi|A swimsuit']],
    ['Chiếc nón hình chóp của Việt Nam gọi là gì?|What is the cone-shaped Vietnamese hat called?','Nón lá|Nón lá (leaf hat)',['Mũ bảo hiểm|Helmet','Mũ len|Woolly hat','Vương miện|Crown']],
    ['Ai là vị lãnh tụ các bạn nhỏ yêu quý, gọi là Bác?|Which leader do Vietnamese children lovingly call "Bác" (Uncle)?','Bác Hồ|Uncle Hồ',['Thánh Gióng|Thánh Gióng','Chú Cuội|Chú Cuội','Sơn Tinh|Sơn Tinh']],
    ['Người Việt Nam là con cháu của ai, theo truyền thuyết?|According to legend, Vietnamese people are descendants of…','Con Rồng cháu Tiên|The Dragon and the Fairy',['Ông Bụt|The Buddha figure Bụt','Ông già Noel|Santa Claus','Chú Cuội|Chú Cuội']],
    ['Quê hương bé có những gì?|What can you find in the countryside of Vietnam?','🌾 Cánh đồng lúa, dòng sông, lũy tre|🌾 Rice fields, rivers and bamboo',['🐧 Chim cánh cụt và băng tuyết|🐧 Penguins and ice','🐫 Lạc đà và sa mạc|🐫 Camels and deserts','🦘 Chuột túi|🦘 Kangaroos']]]),
  bank('Đồ dùng trong nhà|Things at home', [
    ['Đồ dùng nào để nấu cơm?|What do we use to cook rice?','🍚 Nồi cơm điện|🍚 Rice cooker',['🧹 Cái chổi|🧹 Broom','🛏️ Cái giường|🛏️ Bed','📺 Ti vi|📺 TV']],
    ['Đồ dùng nào để quét nhà?|What do we use to sweep the floor?','🧹 Cái chổi|🧹 Broom',['🍳 Cái chảo|🍳 Pan','🛁 Bồn tắm|🛁 Bathtub','⏰ Đồng hồ|⏰ Clock']],
    ['Bé ngủ ở đâu?|Where do you sleep?','🛏️ Cái giường|🛏️ Bed',['🍽️ Bàn ăn|🍽️ Dining table','🚽 Nhà vệ sinh|🚽 Toilet','🚗 Ô tô|🚗 Car']],
    ['Đồ dùng nào giữ thức ăn lạnh, không bị hỏng?|What keeps food cold and fresh?','❄️ Tủ lạnh|❄️ Fridge',['📺 Ti vi|📺 TV','🧹 Cái chổi|🧹 Broom','🛏️ Cái giường|🛏️ Bed']],
    ['Đồ dùng nào cho bé biết mấy giờ?|What tells you the time?','⏰ Đồng hồ|⏰ Clock',['🧸 Gấu bông|🧸 Teddy bear','🍽️ Cái đĩa|🍽️ Plate','🧺 Cái giỏ|🧺 Basket']],
    ['Bé dùng gì để ăn cơm?|What do you use to eat rice?','🥢 Đũa và bát|🥢 Chopsticks and a bowl',['✂️ Cái kéo|✂️ Scissors','🧹 Cái chổi|🧹 Broom','🔨 Cái búa|🔨 Hammer']],
    ['Đồ dùng nào chạy bằng điện, bé không được tự nghịch?|Which electric thing must you never play with alone?','🔌 Ổ cắm điện|🔌 Power socket',['🧸 Gấu bông|🧸 Teddy bear','📚 Quyển sách|📚 Book','🧺 Cái giỏ|🧺 Basket']],
    ['Đồ dùng nào làm bằng thủy tinh, dễ vỡ?|Which thing is made of glass and breaks easily?','🥛 Cái cốc thủy tinh|🥛 Glass cup',['🧸 Gấu bông|🧸 Teddy bear','👕 Cái áo|👕 T-shirt','📚 Quyển sách|📚 Book']],
    ['Bé đánh răng xong cất bàn chải ở đâu?|After brushing your teeth, where do you keep the toothbrush?','🚿 Trong nhà tắm|🚿 In the bathroom',['🛏️ Trên giường|🛏️ On the bed','🍳 Trong nồi|🍳 In the pot','👟 Trong giày|👟 In a shoe']],
    ['Trời nóng, nhà dùng gì cho mát?|When it is hot, what do we use to cool down?','🌀 Quạt điện|🌀 Electric fan',['🔥 Bếp lửa|🔥 Stove fire','🧥 Áo khoác|🧥 Coat','🧣 Khăn len|🧣 Scarf']]])];

/* TỰ NHIÊN VÀ XÃ HỘI LỚP 1 – bổ sung theo 6 chủ đề CT 2018 (TT 101/2026 không đổi môn này):
   cộng đồng địa phương (nơi công cộng), ăn uống, chăm sóc cây và con vật, bộ phận con vật, thời tiết, trường học, an toàn ở nhà */
const SCI1_Y = [
  bank('Nơi công cộng|Public places', [
    ['Muốn gửi thư cho ông bà ở xa, em đến đâu?|Where do you go to send a letter to grandparents far away?','📮 Bưu điện|📮 Post office',['🏥 Bệnh viện|🏥 Hospital','🏫 Trường học|🏫 School','🎡 Công viên|🎡 Park']],
    ['Khi bị ốm nặng, em được đưa đến đâu?|Where do you go when you are very ill?','🏥 Bệnh viện|🏥 Hospital',['📮 Bưu điện|📮 Post office','🛒 Siêu thị|🛒 Supermarket','🎡 Công viên|🎡 Park']],
    ['Nơi có cây xanh, ghế đá, đu quay để mọi người vui chơi là đâu?|A place with trees, benches and rides for everyone to enjoy is a…','🎡 Công viên|🎡 Park',['🏥 Bệnh viện|🏥 Hospital','📮 Bưu điện|📮 Post office','🏦 Ngân hàng|🏦 Bank']],
    ['Nơi bán rất nhiều hàng hóa, có xe đẩy để mua sắm là đâu?|A big shop with trolleys and lots of goods is a…','🛒 Siêu thị|🛒 Supermarket',['🏫 Trường học|🏫 School','🎡 Công viên|🎡 Park','📮 Bưu điện|📮 Post office']],
    ['Nơi có nhiều sách để mọi người đến đọc và mượn là đâu?|A place with many books to read and borrow is a…','📚 Thư viện|📚 Library',['🛒 Siêu thị|🛒 Supermarket','🏥 Bệnh viện|🏥 Hospital','🚉 Nhà ga|🚉 Station']],
    ['Muốn đi tàu hỏa, em đến đâu?|Where do you go to take a train?','🚉 Nhà ga|🚉 Railway station',['✈️ Sân bay|✈️ Airport','📮 Bưu điện|📮 Post office','📚 Thư viện|📚 Library']],
    ['Ở nơi công cộng, em nên làm gì?|What should you do in public places?','🗑️ Giữ vệ sinh, bỏ rác đúng chỗ|🗑️ Keep it clean and use the bins',['📢 La hét thật to|📢 Shout loudly','🌸 Bẻ hoa, giẫm cỏ|🌸 Pick flowers and step on grass','✏️ Vẽ bậy lên tường|✏️ Draw on the walls']],
    ['Khi đi xem phim ở rạp, em làm gì?|At the cinema, what should you do?','🤫 Ngồi yên, giữ trật tự|🤫 Sit still and be quiet',['📢 Nói chuyện thật to|📢 Talk loudly','🏃 Chạy quanh rạp|🏃 Run around','🦶 Gác chân lên ghế trước|🦶 Put feet on the seats']]]),
  bank('Ăn uống hằng ngày|Healthy eating', [
    ['Mỗi ngày em nên ăn mấy bữa chính?|How many main meals should you eat each day?','3 bữa|3 meals',['1 bữa|1 meal','6 bữa|6 meals','Không cần ăn|No meals']],
    ['Bữa ăn nào giúp em có sức học buổi sáng?|Which meal gives you energy for the morning?','🥣 Bữa sáng|🥣 Breakfast',['🌙 Bữa đêm|🌙 Midnight snack','🍭 Ăn kẹo|🍭 Sweets','🥤 Nước ngọt|🥤 Fizzy drink']],
    ['Để cơ thể khỏe mạnh, em cần ăn thế nào?|To stay healthy, how should you eat?','🥗 Ăn đủ cơm, thịt, cá, rau, quả|🥗 Rice, meat, fish, vegetables and fruit',['🍟 Chỉ ăn đồ chiên|🍟 Only fried food','🍭 Ăn nhiều kẹo|🍭 Lots of sweets','🍚 Chỉ ăn cơm trắng|🍚 Only plain rice']],
    ['Trước khi ăn, em phải làm gì?|What must you do before eating?','🧼 Rửa tay sạch|🧼 Wash your hands',['📺 Xem ti vi|📺 Watch TV','🎮 Chơi game|🎮 Play games','🏃 Chạy nhảy|🏃 Run around']],
    ['Quả và rau trước khi ăn cần làm gì?|What should you do with fruit and vegetables before eating?','💧 Rửa sạch|💧 Wash them',['🗑️ Vứt đi|🗑️ Throw them away','☀️ Phơi nắng|☀️ Dry them in the sun','🍬 Rắc đường|🍬 Add sugar']],
    ['Em nên uống gì hằng ngày?|What should you drink every day?','💧 Nước lọc|💧 Water',['🥤 Nước ngọt có ga|🥤 Fizzy drinks','☕ Cà phê|☕ Coffee','🍺 Bia|🍺 Beer']],
    ['Thức ăn để lâu bị ôi thiu thì sao?|What about food that has gone off?','🚫 Không được ăn|🚫 Do not eat it',['😋 Ăn bình thường|😋 Eat it anyway','🍬 Thêm đường rồi ăn|🍬 Add sugar and eat','🐶 Cho bạn ăn|🐶 Give it to a friend']],
    ['Khi ăn cơm, em nên làm gì?|At mealtime, what should you do?','🍚 Ăn chậm, nhai kĩ|🍚 Eat slowly and chew well',['📺 Vừa ăn vừa xem ti vi|📺 Watch TV while eating','🏃 Vừa ăn vừa chạy|🏃 Run while eating','😆 Vừa ăn vừa cười đùa|😆 Laugh and play while eating']]]),
  bank('Chăm sóc cây và con vật|Caring for plants and animals', [
    ['Cây trong chậu bị héo, em làm gì?|A pot plant is wilting. What do you do?','💧 Tưới nước cho cây|💧 Water it',['✂️ Cắt bỏ lá|✂️ Cut off the leaves','🔥 Đốt đi|🔥 Burn it','🙈 Mặc kệ|🙈 Ignore it']],
    ['Cây cần gì để sống và lớn lên?|What do plants need to live and grow?','💧☀️ Nước, ánh sáng, không khí|💧☀️ Water, light and air',['🍬 Kẹo và bánh|🍬 Sweets and cakes','📺 Ti vi|📺 TV','🧸 Đồ chơi|🧸 Toys']],
    ['Việc nào giúp bảo vệ cây xanh?|Which action protects trees?','🌱 Trồng và tưới cây|🌱 Plant and water trees',['🌸 Bẻ cành, hái hoa|🌸 Break branches, pick flowers','Khắc chữ lên thân cây|Carve on tree trunks','🔥 Đốt lá gần gốc cây|🔥 Burn leaves at the roots']],
    ['Nuôi chó mèo, em cần làm gì?|How do you look after a pet dog or cat?','🍖 Cho ăn, cho uống, tắm rửa|🍖 Feed it, give it water, keep it clean',['👊 Đánh khi nó kêu|👊 Hit it when it barks','🐾 Kéo đuôi|🐾 Pull its tail','🙈 Bỏ đói|🙈 Let it go hungry']],
    ['Chim non rơi khỏi tổ, em làm gì?|A baby bird falls from its nest. What do you do?','🙋 Nhờ người lớn đặt chim lại vào tổ|🙋 Ask a grown-up to put it back',['🎯 Lấy đá ném|🎯 Throw stones','🏠 Nhốt vào lồng chơi|🏠 Lock it in a cage','🙈 Bỏ mặc|🙈 Leave it']],
    ['Con vật nào cần được bảo vệ vì sắp bị tuyệt chủng?|Which animal needs protection because there are very few left?','🐅 Hổ|🐅 Tiger',['🐔 Gà|🐔 Chicken','🐷 Lợn|🐷 Pig','🐶 Chó nhà|🐶 Pet dog']],
    ['Vì sao không nên hái hoa ở công viên?|Why should you not pick flowers in the park?','🌸 Để mọi người cùng ngắm, cây không bị hại|🌸 So everyone can enjoy them and plants stay healthy',['🍯 Vì hoa có mật|🍯 Because flowers have nectar','🐝 Vì sợ ong|🐝 Because of bees','💰 Vì hoa đắt|💰 Because flowers are expensive']]]),
  bank('Bộ phận của con vật|Animal body parts', [
    ['Con cá bơi được nhờ có gì?|What helps a fish swim?','Vây và đuôi|Fins and tail',['Cánh|Wings','Chân|Legs','Sừng|Horns']],
    ['Con chim bay được nhờ có gì?|What helps a bird fly?','Đôi cánh|Wings',['Vây|Fins','Vòi|Trunk','Mai|Shell']],
    ['Bộ phận nào giúp con voi lấy thức ăn?|Which part helps an elephant pick up food?','Cái vòi|Its trunk',['Cái đuôi|Its tail','Cái tai|Its ears','Cái sừng|Its horns']],
    ['Con rùa có gì để che chở cơ thể?|What protects a turtle\'s body?','Cái mai cứng|A hard shell',['Lông mềm|Soft fur','Đôi cánh|Wings','Cái vòi|A trunk']],
    ['Con vật nào có sừng?|Which animal has horns?','🐄 Con bò|🐄 Cow',['🐶 Con chó|🐶 Dog','🐱 Con mèo|🐱 Cat','🐔 Con gà|🐔 Chicken']],
    ['Con gà có mấy chân?|How many legs does a chicken have?','2',['4','6','8']],
    ['Con chó có mấy chân?|How many legs does a dog have?','4',['2','6','8']],
    ['Cơ thể con vật thường có mấy phần chính?|Most animal bodies have which three main parts?','Đầu, mình, cơ quan di chuyển|Head, body and parts for moving',['Rễ, thân, lá|Roots, stem, leaves','Hoa, quả, hạt|Flowers, fruit, seeds','Mắt, mũi, miệng|Eyes, nose, mouth']]]),
  bank('Thời tiết|Weather', [
    ['Trời nắng gắt, ra ngoài em cần gì?|It is very sunny. What do you need outside?','🧢 Đội mũ, mặc áo dài tay|🧢 A hat and long sleeves',['🧥 Áo len dày|🧥 A thick jumper','🧤 Găng tay len|🧤 Woolly gloves','🧣 Khăn len|🧣 A wool scarf']],
    ['Trời mưa, đi học em mang gì?|It is raining. What do you take to school?','☂️ Áo mưa, ô|☂️ A raincoat or umbrella',['🕶️ Kính râm|🕶️ Sunglasses','🎈 Bóng bay|🎈 A balloon','Dép lê|Flip-flops']],
    ['Trời rét, em cần mặc thế nào?|It is cold. How should you dress?','🧥 Mặc áo ấm, quàng khăn|🧥 Warm coat and scarf',['Mặc đồ bơi|Swimsuit','👕 Áo cộc tay|👕 T-shirt','Quần đùi|Shorts']],
    ['Trời có sấm sét, em nên làm gì?|There is thunder and lightning. What should you do?','🏠 Vào trong nhà, tránh xa cây cao|🏠 Go inside, away from tall trees',['🌳 Trú dưới gốc cây to|🌳 Shelter under a big tree','🏊 Đi tắm sông|🏊 Swim in the river','Thả diều|Fly a kite']],
    ['Gió làm cái gì quay tít?|What does the wind make spin?','🌀 Chong chóng|🌀 A pinwheel',['📚 Quyển sách|📚 A book','Hòn đá|A stone','🧱 Viên gạch|🧱 A brick']],
    ['Dấu hiệu nào cho biết trời sắp mưa?|Which sign tells you it will rain soon?','⛈️ Mây đen kéo đến|⛈️ Dark clouds',['☀️ Mặt trời chói chang|☀️ Bright sunshine','🌈 Cầu vồng|🌈 A rainbow','⭐ Nhiều sao|⭐ Lots of stars']]]),
  bank('Trường học|School', [
    ['Lớp em có ai chăm lo cho các bạn khi đi học?|Who looks after the children in your class?','👩‍🏫 Cô giáo chủ nhiệm|👩‍🏫 The class teacher',['👮 Chú công an|👮 A police officer','👨‍🍳 Đầu bếp nhà hàng|👨‍🍳 A restaurant chef','👨‍✈️ Phi công|👨‍✈️ A pilot']],
    ['Bác bảo vệ ở trường làm gì?|What does the school guard do?','🛡️ Trông giữ trường an toàn|🛡️ Keeps the school safe',['🍳 Nấu cơm|🍳 Cooks lunch','📚 Dạy học|📚 Teaches lessons','✈️ Lái máy bay|✈️ Flies planes']],
    ['Em giữ gìn lớp học sạch đẹp bằng cách nào?|How do you keep the classroom clean?','🗑️ Bỏ rác vào thùng, không vẽ bậy|🗑️ Use the bin and never scribble on walls',['✏️ Vẽ lên bàn|✏️ Draw on the desks','🍬 Vứt vỏ kẹo dưới gầm bàn|🍬 Drop wrappers under the desk','Đứng lên ghế|Stand on the chairs']],
    ['Giờ ra chơi, trò chơi nào an toàn?|At break time, which game is safe?','Nhảy dây|Skipping rope',['🌳 Trèo cây cao|🌳 Climbing tall trees','🥊 Đánh nhau|🥊 Fighting','Ném đá|Throwing stones']],
    ['Khi được cô giáo giao bài, em làm gì?|When the teacher gives you work, what do you do?','✏️ Chăm chú làm bài|✏️ Work carefully',['😴 Ngủ gật|😴 Doze off','🗣️ Nói chuyện riêng|🗣️ Chat with friends','🙈 Không làm|🙈 Not do it']],
    ['Phòng nào ở trường để các bạn khám sức khỏe, sơ cứu?|Which room at school is for health checks and first aid?','🏥 Phòng y tế|🏥 Health room',['📚 Thư viện|📚 Library','🍽️ Nhà ăn|🍽️ Canteen','🎵 Phòng nhạc|🎵 Music room']]]),
  bank('An toàn ở nhà|Safety at home', [
    ['Nồi canh đang sôi trên bếp, em làm gì?|A pot of soup is boiling on the stove. What do you do?','🙅 Không lại gần, không chạm vào|🙅 Stay away and do not touch',['✋ Mở nắp xem|✋ Lift the lid','🥄 Tự múc ăn|🥄 Serve yourself','🧸 Chơi cạnh bếp|🧸 Play next to it']],
    ['Thấy dây điện bị hở, em làm gì?|You see a broken electric wire. What do you do?','🙋 Báo ngay cho người lớn|🙋 Tell a grown-up at once',['✋ Cầm lên xem|✋ Pick it up','✂️ Lấy kéo cắt|✂️ Cut it','🙈 Mặc kệ|🙈 Ignore it']],
    ['Đồ vật nào em không được tự chơi vì dễ đứt tay?|Which thing can cut you, so you must not play with it?','🔪 Con dao|🔪 A knife',['🧸 Gấu bông|🧸 Teddy bear','📚 Quyển sách|📚 A book','⚽ Quả bóng|⚽ A ball']],
    ['Vì sao không được leo trèo lên ban công, cửa sổ?|Why must you never climb on balconies or windows?','⚠️ Vì có thể bị ngã rất nguy hiểm|⚠️ You could fall and get badly hurt',['🌬️ Vì có gió|🌬️ Because it is windy','👀 Vì không nhìn thấy gì|👀 You cannot see','🐦 Vì có chim|🐦 Because of birds']],
    ['Thấy lọ thuốc lạ trong nhà, em làm gì?|You find a strange bottle of medicine. What do you do?','🙅 Không uống, đưa cho người lớn|🙅 Do not drink it, give it to a grown-up',['😋 Nếm thử|😋 Taste it','🍬 Ăn như kẹo|🍬 Eat it like sweets','🐶 Cho chó ăn|🐶 Give it to the dog']],
    ['Có người lạ gõ cửa khi em ở nhà một mình, em làm gì?|A stranger knocks while you are home alone. What do you do?','🚪 Không mở cửa, gọi bố mẹ|🚪 Do not open, call Mum or Dad',['🚪 Mở cửa mời vào|🚪 Open and let them in','🗣️ Nói nhà không có ai|🗣️ Say nobody is home','🏃 Chạy ra ngoài|🏃 Run outside']]])];

SCI.mn.push(...SCI_MN_X, ...SCI_MN_SOC); SCI[1].push(...SCI1_Y, bank('Máy thông minh quanh em|Smart machines around us', [
  ['Máy nào tự đi quanh nhà để hút bụi?|Which machine moves around the house by itself to vacuum?','🤖 Rô-bốt hút bụi|🤖 Robot vacuum',['🧹 Cái chổi|🧹 Broom','Cái xô|Bucket','🧺 Cái giỏ|🧺 Basket']],
  ['Máy có cảm thấy vui, buồn như con người không?|Do machines feel happy or sad like people?','Không, máy không có cảm xúc|No, machines have no feelings',['Có, máy biết khóc|Yes, they cry','Có, máy biết giận|Yes, they get angry','Có, máy biết đói|Yes, they get hungry']],
  ['Máy thông minh học được nhờ đâu?|How do smart machines learn?','Nhờ xem rất nhiều ví dụ|From lots and lots of examples',['Nhờ ăn cơm|By eating rice','Nhờ ngủ trưa|By taking naps','Nhờ uống sữa|By drinking milk']],
  ['Muốn hỏi chuyện trợ lý ảo trên điện thoại, em cần làm gì trước?|Before talking to a voice assistant on a phone, what should you do?','🙋 Xin phép bố mẹ|🙋 Ask Mum or Dad first',['🙈 Tự lấy điện thoại|🙈 Take the phone yourself','📞 Gọi người lạ|📞 Call a stranger','🔑 Đoán mật khẩu|🔑 Guess the password']],
  ['Máy thông minh trả lời sai thì sao?|What if a smart machine gives a wrong answer?','Máy cũng có thể sai, em hỏi lại người lớn|Machines can be wrong, so check with a grown-up',['Máy không bao giờ sai|Machines are never wrong','Phải tin hết|Believe everything','Vứt máy đi|Throw it away']],
  ['Loa thông minh có thể làm gì giúp cả nhà?|What can a smart speaker do for the family?','🎵 Bật nhạc, báo giờ, đọc thời tiết|🎵 Play music, tell the time and the weather',['🍳 Nấu cơm|🍳 Cook dinner','🧺 Gấp quần áo|🧺 Fold clothes','🚿 Tắm cho em bé|🚿 Bathe the baby']]])); SCI[1].push(...SCI1_X); SCI[2].push(...SCI2_X); SCI[3].push(...SCI3_X); SCI[4].push(...SCI4_X); SCI[5].push(...SCI5_X);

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
const zQ = () => { const e=pick(ELEM.slice(0,13)); return {topic:T('Số hiệu nguyên tử|Atomic number'), q:`${T('Số proton trong hạt nhân nguyên tử|Number of protons in an atom of')} <b>${e[0]}</b>?`, a:String(e[3]), opts:[...new Set([e[3],e[3]+1,e[3]-1,e[4],e[3]+2,e[3]+3].map(String))].slice(0,4)}; };   // bỏ lựa chọn trùng (vd H: số khối cũng là 1)
const MASS = Object.fromEntries(ELEM.map(e=>[e[0],e[4]]));
const sub = f => f.replace(/(\d+)/g,'<sub>$1</sub>');
function molar(f){ let m=0; for(const [,el,n] of f.matchAll(/([A-Z][a-z]?)(\d*)/g)) m+=MASS[el]*(n?+n:1); return Math.round(m*10)/10; }
const COMPOUNDS=['H2O','CO2','NaCl','H2SO4','CaCO3','NaOH','HCl','Fe2O3','CuO','NH3','CH4','O2','MgO','Al2O3','KCl','SO2','C6H12O6','C2H5OH'];
const molarQ = () => { const f=pick(COMPOUNDS), m=molar(f), d=[m+16, m-1, m+2, m*2, m+14, m+1].map(x=>Math.round(x*10)/10).filter((x,i,a)=>x!==m && a.indexOf(x)===i).slice(0,4);
  return {topic:T('Khối lượng mol|Molar mass'), q:`M(${sub(f)}) = ? g/mol`, a:dec(m), opts:[m,...d].map(dec),
    ex:[...f.matchAll(/([A-Z][a-z]?)(\d*)/g)].map(([,e,n])=>`${n||1}×${dec(MASS[e])}`).join(' + ')+' = '+dec(m)}; };
const speedQ = () => { const v=randInt(2,12)*5, t=randInt(1,4); return {topic:T('Tốc độ|Speed'), q:T(`Xe đi ${v*t} km trong ${t} giờ. Tốc độ = ? (km/h)|A car travels ${v*t} km in ${t} h. Speed = ? (km/h)`), a:String(v), opts:numOpts(v,10).opts, ex:'v = s / t'}; };
const weightQ = () => { const m=randInt(2,60); return {topic:T('Trọng lượng|Weight'), q:T(`Vật có khối lượng ${m} kg. Trọng lượng ≈ ? N (g ≈ 10 m/s²)|An object has a mass of ${m} kg. Its weight ≈ ? N (g ≈ 10 m/s²)`), a:String(m*10), opts:[m*10,m,m*100,m*10+10].map(String), ex:'P = 10·m'}; };
const densityQ = () => { const D=pick([1000,2700,7800,800,11300]), V=pick([0.001,0.002,0.005,0.01]); const m=Math.round(D*V*100)/100;
  return {topic:T('Khối lượng riêng|Density'), q:T(`Vật có m = ${dec(m)} kg, V = ${dec(V)} m³. D = ? kg/m³|An object has m = ${dec(m)} kg, V = ${dec(V)} m³. Density = ? kg/m³`), a:String(D), opts:[D,D*10,D/10,D+500].map(dec), ex:'D = m / V'}; };
const pressureQ = () => { const F=randInt(2,20)*100, S=pick([0.5,2,4,5]); const p=F/S; return {topic:T('Áp suất|Pressure'), q:T(`Lực ép ${F} N lên diện tích ${dec(S)} m². Áp suất = ? Pa|A force of ${F} N on ${dec(S)} m². Pressure = ? Pa`), a:dec(p), opts:[p,...[F*S,p*2,p+100,p/2,p+50,F+S].filter((x,i,a)=>x!==p && a.indexOf(x)===i).slice(0,3)].map(dec), ex:'p = F / S'}; };
const ohmQ = () => { const R=pick([2,4,5,10,12,20]), I=pick([0.5,1,1.5,2,3]), U=R*I; return {topic:T('Định luật Ohm|Ohm\'s law'), q:T(`U = ${dec(U)} V, R = ${R} Ω. I = ? A`), a:dec(I), opts:[I,...[U*R,R/U,I*2,I+0.5,U+R,I+1].map(x=>Math.round(x*100)/100).filter((x,i,a)=>x!==I && a.indexOf(x)===i).slice(0,3)].map(dec), ex:'I = U / R'}; };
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
/* ---------- TN&XH lớp 2 (CT 2018, sửa đổi TT 101/2026): 6 chủ đề ---------- */
const SCI2 = [
  // 1. Gia đình: nghề nghiệp, ngộ độc, giữ nhà sạch
  bank('Nghề nghiệp của người thân|Jobs', [
    ['Ai chữa bệnh cho mọi người ở bệnh viện?|Who treats sick people at the hospital?','👨‍⚕️ Bác sĩ|👨‍⚕️ Doctor',['👨‍🍳 Đầu bếp|👨‍🍳 Cook','👨‍🌾 Nông dân|👨‍🌾 Farmer','👨‍🚒 Lính cứu hỏa|👨‍🚒 Firefighter']],
    ['Ai trồng lúa, trồng rau trên cánh đồng?|Who grows rice and vegetables in the fields?','👨‍🌾 Nông dân|👨‍🌾 Farmer',['👩‍🏫 Cô giáo|👩‍🏫 Teacher','👮 Công an|👮 Police officer','👨‍⚕️ Bác sĩ|👨‍⚕️ Doctor']],
    ['Ai dạy học sinh ở trường?|Who teaches pupils at school?','👩‍🏫 Thầy cô giáo|👩‍🏫 Teacher',['👨‍🍳 Đầu bếp|👨‍🍳 Cook','👨‍🔧 Thợ sửa xe|👨‍🔧 Mechanic','👨‍🌾 Nông dân|👨‍🌾 Farmer']],
    ['Ai dập lửa khi có cháy?|Who puts out fires?','👨‍🚒 Lính cứu hỏa|👨‍🚒 Firefighter',['👩‍🏫 Cô giáo|👩‍🏫 Teacher','👨‍🍳 Đầu bếp|👨‍🍳 Cook','👨‍🎨 Họa sĩ|👨‍🎨 Painter']],
    ['Ai nấu những món ăn ngon ở nhà hàng?|Who cooks tasty food at a restaurant?','👨‍🍳 Đầu bếp|👨‍🍳 Cook',['👨‍⚕️ Bác sĩ|👨‍⚕️ Doctor','👮 Công an|👮 Police officer','👨‍🚒 Lính cứu hỏa|👨‍🚒 Firefighter']],
    ['Ai giữ gìn trật tự và giúp người đi đường?|Who keeps order and helps people on the road?','👮 Chú công an|👮 Police officer',['👨‍🌾 Nông dân|👨‍🌾 Farmer','👨‍🎨 Họa sĩ|👨‍🎨 Painter','👩‍🏫 Cô giáo|👩‍🏫 Teacher']]]),
  bank('Phòng tránh ngộ độc ở nhà|Stay safe from poisoning', [
    ['Thấy lọ thuốc trong nhà, em nên làm gì?|You find a bottle of medicine at home. What should you do?','Không tự uống, báo người lớn|Don\'t take it, tell an adult',['Uống thử một viên|Try one pill','Mang ra chơi|Play with it','Chia cho bạn|Share it with a friend']],
    ['Thức ăn có mùi lạ, bị ôi thiu thì sao?|The food smells bad. What should you do?','Không ăn, báo bố mẹ|Don\'t eat it, tell your parents',['Ăn hết cho khỏi phí|Eat it all','Ăn một ít|Eat a little','Cho bạn ăn|Give it to a friend']],
    ['Nước tẩy rửa nên để ở đâu?|Where should cleaning liquids be kept?','Chỗ cao, xa tầm tay em nhỏ|Up high, away from small children',['Cạnh bàn ăn|Next to the dining table','Trong tủ lạnh|In the fridge','Trong hộp đồ chơi|In the toy box']],
    ['Khi bị đau bụng, nôn sau khi ăn, em cần làm gì?|You feel sick after eating. What should you do?','Báo ngay người lớn|Tell an adult right away',['Giấu không nói|Keep it secret','Ăn thêm kẹo|Eat more sweets','Đi chơi tiếp|Keep playing']]]),
  // 2. Trường học
  bank('Sự kiện ở trường|School events', [
    ['Ngày đầu năm học, cả trường cùng dự lễ gì?|What does the whole school celebrate on the first day?','🎉 Lễ khai giảng|🎉 Opening ceremony',['🎂 Sinh nhật bạn|🎂 A birthday','🛒 Đi chợ|🛒 Shopping','🏖️ Đi biển|🏖️ Beach trip']],
    ['Ngày 20 tháng 11 là ngày gì?|What day is the 20th of November?','💐 Ngày Nhà giáo Việt Nam|💐 Vietnamese Teachers\' Day',['🎄 Giáng sinh|🎄 Christmas','🧧 Tết|🧧 Lunar New Year','🌕 Trung thu|🌕 Mid-Autumn']],
    ['Khi tham gia sự kiện ở trường, em nên làm gì?|What should you do at a school event?','Trật tự, vui vẻ tham gia|Join in nicely and keep order',['Chạy lung tung|Run around wildly','Xả rác ra sân|Drop litter','Trêu chọc bạn|Tease friends']],
    ['Sau buổi lao động ở trường, sân trường thế nào?|After the school clean-up, the schoolyard is...','✨ Sạch đẹp hơn|✨ Cleaner and nicer',['Bẩn hơn|Dirtier','Nhiều rác hơn|Full of litter','Không đổi|The same']]]),
  // 3. Cộng đồng địa phương: mua bán, giao thông
  bank('Mua bán hàng hóa|Buying and selling', [
    ['Mẹ đi đâu để mua rau, cá, thịt?|Where does Mum buy vegetables, fish and meat?','🛒 Chợ hoặc siêu thị|🛒 The market or supermarket',['🏥 Bệnh viện|🏥 Hospital','🏫 Trường học|🏫 School','📮 Bưu điện|📮 Post office']],
    ['Muốn mua hàng, mình cần trả bằng gì?|What do you pay with when you buy things?','💵 Tiền|💵 Money',['🍬 Kẹo|🍬 Sweets','🧸 Đồ chơi|🧸 Toys','✏️ Bút chì|✏️ Pencils']],
    ['Người bán hàng làm công việc gì?|What does a shop assistant do?','Bán hàng, giúp người mua|Sells things and helps shoppers',['Chữa bệnh|Treats the sick','Dạy học|Teaches','Lái máy bay|Flies planes']]]),
  bank('An toàn giao thông|Road safety', [
    ['Đèn giao thông màu gì thì phải dừng lại?|Which traffic light means stop?','Đỏ|Red',['Xanh|Green','Vàng|Yellow','Trắng|White']],
    ['Đi bộ qua đường, em đi ở đâu?|Where do you cross the road on foot?','🦓 Vạch kẻ đường cho người đi bộ|🦓 The zebra crossing',['Giữa ngã tư|In the middle of a crossroads','Chỗ khúc cua|At a bend','Chỗ nào cũng được|Anywhere']],
    ['Ngồi sau xe máy, em phải làm gì?|What must you do on the back of a motorbike?','⛑️ Đội mũ bảo hiểm, ngồi yên|⛑️ Wear a helmet and sit still',['Đứng lên ngắm cảnh|Stand up to look around','Buông tay vẫy bạn|Let go to wave','Ngồi quay ngang|Sit sideways']],
    ['Đi ô tô, em cần làm gì?|What do you need to do in a car?','Thắt dây an toàn|Wear your seat belt',['Thò đầu ra cửa sổ|Put your head out of the window','Mở cửa khi xe chạy|Open the door while moving','Nhảy trên ghế|Jump on the seat']],
    ['Đi thuyền, đi đò, em phải làm gì?|What must you do on a boat?','Mặc áo phao, ngồi ngay ngắn|Wear a life jacket and sit still',['Thò tay nghịch nước|Play with the water','Đứng ở mép thuyền|Stand at the edge','Chạy quanh thuyền|Run around the boat']],
    ['Biển báo hình tròn viền đỏ thường báo gì?|A round sign with a red border usually means...','Cấm, không được làm|Not allowed',['Chỉ đường đi|Which way to go','Chỗ vui chơi|A playground','Chỗ bán hàng|A shop']]]),
  // 4. Thực vật và động vật: môi trường sống
  bank('Nơi sống của thực vật, động vật|Where living things live', [
    ['Cây sen sống ở đâu?|Where does a lotus live?','Dưới nước|In water',['Trên sa mạc|In the desert','Trên núi tuyết|On snowy mountains','Trên cây|In a tree']],
    ['Cây xương rồng sống được ở đâu dù ít nước?|Where can a cactus live with little water?','🌵 Sa mạc|🌵 The desert',['🌊 Dưới biển|🌊 Under the sea','🏞️ Ao hồ|🏞️ A pond','❄️ Băng tuyết|❄️ Ice']],
    ['Con lạc đà sống ở đâu?|Where does a camel live?','🐫 Sa mạc|🐫 The desert',['🌊 Biển|🌊 The sea','🌳 Rừng mưa|🌳 The rainforest','🏞️ Ao hồ|🏞️ A pond']],
    ['Chim cánh cụt sống ở đâu?|Where do penguins live?','🐧 Vùng băng giá|🐧 Icy lands',['🌵 Sa mạc|🌵 The desert','🌳 Rừng rậm|🌳 The jungle','🏙️ Thành phố|🏙️ The city']],
    ['Việc nào giúp bảo vệ cây và con vật?|Which helps protect plants and animals?','🌱 Trồng cây, không bẻ cành|🌱 Plant trees, don\'t break branches',['Bắt chim non|Catch baby birds','Ném đá vào con vật|Throw stones at animals','Hái hoa ở công viên|Pick flowers in the park']]]),
  // 5. Con người và sức khỏe: vận động, hô hấp, bài tiết
  bank('Cơ quan vận động|Bones and muscles', [
    ['Bộ phận nào giúp cơ thể đứng thẳng, có hình dáng?|What gives your body its shape and holds it up?','🦴 Bộ xương|🦴 The skeleton',['Tóc|Hair','Móng tay|Nails','Mắt|Eyes']],
    ['Xương và cơ giúp em làm gì?|What do bones and muscles help you do?','🏃 Cử động, chạy nhảy|🏃 Move, run and jump',['Nhìn rõ|See clearly','Nghe âm thanh|Hear sounds','Ngửi mùi|Smell']],
    ['Việc nào giúp xương và cơ khỏe?|What keeps bones and muscles strong?','🥛 Uống sữa, tập thể dục|🥛 Drink milk and exercise',['Ngồi xem ti vi cả ngày|Watch TV all day','Đeo cặp nặng một bên vai|Carry a heavy bag on one shoulder','Ngồi cong lưng|Sit hunched']]]),
  bank('Cơ quan hô hấp|Breathing', [
    ['Em thở vào bằng bộ phận nào?|What do you breathe in through?','👃 Mũi|👃 Nose',['👂 Tai|👂 Ears','👁️ Mắt|👁️ Eyes','✋ Tay|✋ Hands']],
    ['Không khí đi vào đâu khi em hít vào?|Where does air go when you breathe in?','Hai lá phổi|The lungs',['Dạ dày|The stomach','Bàn chân|The feet','Tóc|The hair']],
    ['Việc nào giúp bảo vệ mũi và phổi?|What helps protect your nose and lungs?','😷 Đeo khẩu trang khi trời bụi|😷 Wear a mask when it is dusty',['Ngửi khói thuốc lá|Breathe cigarette smoke','Ngoáy mũi bằng que|Poke your nose with a stick','Ở trong phòng nhiều bụi|Stay in a dusty room']]]),
  bank('Cơ quan bài tiết nước tiểu|Wee and kidneys', [
    ['Cơ quan nào lọc máu, tạo ra nước tiểu?|Which organ cleans the blood and makes wee?','Hai quả thận|The kidneys',['Hai lá phổi|The lungs','Trái tim|The heart','Dạ dày|The stomach']],
    ['Để thận khỏe, mỗi ngày em nên làm gì?|What should you do every day to keep your kidneys healthy?','💧 Uống đủ nước|💧 Drink enough water',['Nhịn đi vệ sinh|Hold your wee','Uống nhiều nước ngọt|Drink lots of soda','Ăn thật mặn|Eat very salty food']],
    ['Khi buồn đi vệ sinh, em nên làm gì?|What should you do when you need a wee?','🚻 Đi vệ sinh ngay, không nhịn|🚻 Go to the toilet, don\'t hold it',['Nhịn đến tối|Hold it until night','Uống ít nước đi|Drink less water','Cố chơi tiếp|Keep playing']]]),
  // 6. Trái đất và bầu trời: mùa, thiên tai, ngày đêm
  bank('Các mùa trong năm|The seasons', [
    ['Mùa nào trời nóng nhất, em hay đi tắm biển?|Which is the hottest season, good for the beach?','☀️ Mùa hè|☀️ Summer',['❄️ Mùa đông|❄️ Winter','🌸 Mùa xuân|🌸 Spring','🍂 Mùa thu|🍂 Autumn']],
    ['Mùa nào trời lạnh, em phải mặc áo ấm?|In which season is it cold, so you wear a warm coat?','❄️ Mùa đông|❄️ Winter',['☀️ Mùa hè|☀️ Summer','🌸 Mùa xuân|🌸 Spring','🍂 Mùa thu|🍂 Autumn']],
    ['Mùa nào cây cối đâm chồi, có Tết?|In which season do trees bud and Tết come?','🌸 Mùa xuân|🌸 Spring',['🍂 Mùa thu|🍂 Autumn','☀️ Mùa hè|☀️ Summer','❄️ Mùa đông|❄️ Winter']],
    ['Ở miền Nam nước ta có hai mùa nào?|Which two seasons does southern Vietnam have?','Mùa mưa và mùa khô|Rainy and dry seasons',['Mùa xuân và mùa đông|Spring and winter','Mùa tuyết và mùa hoa|Snow and flower seasons','Chỉ có mùa hè|Only summer']]]),
  bank('Thiên tai và thời tiết|Weather and natural disasters', [
    ['Có sấm sét, em nên làm gì?|There is thunder and lightning. What should you do?','🏠 Vào nhà, tránh xa cây cao|🏠 Go inside, keep away from tall trees',['Đứng dưới gốc cây to|Stand under a big tree','Ra đồng chơi|Play in the field','Tắm ở sông|Swim in the river']],
    ['Khi có bão, cả nhà nên làm gì?|What should the family do in a storm?','Ở trong nhà chắc chắn, nghe tin thời tiết|Stay in a strong house and listen to the weather news',['Ra biển ngắm sóng|Go to watch the waves','Trèo lên mái nhà|Climb on the roof','Đi chơi xa|Go out on a trip']],
    ['Nước lũ dâng cao, em không được làm gì?|Floodwater is rising. What must you NOT do?','Lội, bơi qua dòng nước lũ|Wade or swim through floodwater',['Báo người lớn|Tell an adult','Lên chỗ cao|Go somewhere high','Nghe lời người lớn|Listen to adults']],
    ['Ban đêm, trên bầu trời em thấy gì?|What do you see in the sky at night?','🌙 Mặt Trăng và các vì sao|🌙 The Moon and stars',['☀️ Mặt Trời chói chang|☀️ The bright Sun','🌈 Cầu vồng|🌈 A rainbow','🐦 Đàn chim bay|🐦 Flocks of birds']]])
];
/* bài kéo – thả / sắp xếp lớp 2 */
const SCI2_TASKS = [
  () => sMatch('Nghề và nơi làm việc|Jobs and workplaces', 'Bé nối mỗi nghề với nơi làm việc nhé!|Match each job with where they work!',
    [['👨‍⚕️ Bác sĩ|👨‍⚕️ Doctor','🏥 Bệnh viện|🏥 Hospital'],['👩‍🏫 Cô giáo|👩‍🏫 Teacher','🏫 Trường học|🏫 School'],['👨‍🌾 Nông dân|👨‍🌾 Farmer','🌾 Cánh đồng|🌾 Field'],['👨‍🍳 Đầu bếp|👨‍🍳 Cook','🍽️ Nhà hàng|🍽️ Restaurant']]),
  () => sGroup('Nơi sống|Where they live', 'Bé kéo con vật sống dưới nước, trên cạn vào đúng giỏ nhé!|Sort the water and land animals!',
    [['Dưới nước|Water', WATER_A, '🌊'], ['Trên cạn|Land', LAND_A, '🌳']]),
  () => sOrder('Các mùa ở miền Bắc|The seasons', 'Bé chạm theo thứ tự các mùa trong năm nhé: xuân, hạ, thu, đông.|Tap the seasons in order: spring, summer, autumn, winter.',
    ['🌸 Xuân|🌸 Spring', '☀️ Hạ|☀️ Summer', '🍂 Thu|🍂 Autumn', '❄️ Đông|❄️ Winter'])
];

SCI[2].push(...SCI2);
/* TN&XH LỚP 3 (CT 2018, TT 101/2026) – bổ sung các chủ đề còn thiếu: giữ vệ sinh xung quanh nhà, hoạt động và an toàn ở trường,
   di tích – cảnh quan quê hương, bộ phận và cách di chuyển của động vật, lớp phủ cơ thể (lông vũ, lông mao, vảy), vai trò và bảo vệ
   thực vật – động vật, tránh xa chất gây nghiện, bề mặt Trái Đất và quả địa cầu.
   TIN HỌC VÀ CÔNG NGHỆ LỚP 3 (môn mới từ lớp 3): bộ phận máy tính, dùng chuột – bàn phím, an toàn khi dùng máy tính và Internet,
   thông tin quanh em, tệp – thư mục; sản phẩm tự nhiên và công nghệ, đèn học – quạt điện – máy thu thanh – ti vi an toàn, làm đồ dùng học tập. */
const SCI3_Y = [
  bank('Giữ vệ sinh xung quanh nhà|Keeping our home clean', [
    ['Rác trong nhà nên bỏ vào đâu?|Where should rubbish at home go?','🗑️ Thùng rác có nắp|🗑️ A bin with a lid',['🌊 Xuống ao, hồ|🌊 Into the pond','🛣️ Ra đường|🛣️ Onto the street','🛏️ Gầm giường|🛏️ Under the bed']],
    ['Vì sao phải giữ sân, ngõ quanh nhà sạch sẽ?|Why keep the yard and lane around your home clean?','Để không có ruồi muỗi, cả nhà khỏe mạnh|So there are no flies or mosquitoes and everyone stays healthy',['Để có nhiều rác hơn|To have more rubbish','Để bị ốm|To get ill','Không cần giữ sạch|There is no need']],
    ['Việc nào giúp không cho muỗi đẻ trứng quanh nhà?|What stops mosquitoes laying eggs around the house?','Đậy kín bể nước, đổ nước đọng|Cover water tanks and empty standing water',['Để chum vại hở nắp|Leave water jars open','Vứt vỏ lon khắp sân|Throw cans around the yard','Không dọn rác|Never clear rubbish']],
    ['Em có thể làm gì để giữ nhà sạch?|What can you do to keep your home clean?','🧹 Quét nhà, gấp chăn, xếp đồ gọn|🧹 Sweep, fold blankets, tidy up',['🧸 Vứt đồ chơi khắp nơi|🧸 Leave toys everywhere','🍬 Bỏ vỏ kẹo xuống sàn|🍬 Drop sweet wrappers','🐾 Đi giày bẩn lên giường|🐾 Walk on the bed in muddy shoes']]]),
  bank('Hoạt động và an toàn ở trường|Activities and safety at school', [
    ['Khi chơi ở sân trường, việc nào an toàn?|Which is safe in the school yard?','Chơi trò nhẹ nhàng như nhảy dây, đá cầu|Gentle games like skipping or shuttlecock',['Trèo cây, trèo tường|Climbing trees or walls','Xô đẩy bạn ở cầu thang|Pushing friends on the stairs','Ném đá vào nhau|Throwing stones']],
    ['Khi đi tham quan cùng lớp, em cần làm gì?|What should you do on a class trip?','Đi theo đoàn, nghe lời thầy cô|Stay with the group and listen to the teacher',['Tự ý tách đoàn đi chơi|Wander off alone','Chạy ra đường|Run into the road','Bỏ rác bừa bãi|Drop litter']],
    ['Hoạt động nào kết nối nhà trường với xã hội?|Which activity links the school with the community?','Quyên góp sách vở giúp bạn vùng khó khăn|Collecting books for children in need',['Ngủ trong giờ học|Sleeping in class','Viết bậy lên bàn|Scribbling on desks','Ngắt hoa trong vườn trường|Picking flowers in the school garden']],
    ['Truyền thống của nhà trường là gì?|What is a school tradition?','Những việc tốt đẹp nhà trường làm và giữ gìn qua nhiều năm|Good things the school has done and kept for many years',['Món ăn ở căng tin|Food in the canteen','Màu sơn của lớp học|The colour of the classroom','Số bàn ghế trong lớp|The number of desks']],
    ['Sau giờ lao động trồng cây ở trường, em cần làm gì?|After planting trees at school, what should you do?','🧼 Rửa tay sạch, cất dụng cụ gọn gàng|🧼 Wash your hands and put the tools away',['Để dụng cụ bừa bãi|Leave the tools lying around','Lau tay vào áo bạn|Wipe your hands on a friend','Ăn ngay không rửa tay|Eat without washing']]]),
  bank('Di tích lịch sử, cảnh quan thiên nhiên|Historic sites and natural landscapes', [
    ['Văn Miếu – Quốc Tử Giám ở đâu?|Where is the Temple of Literature?','Hà Nội|Hanoi',['Huế|Hue','Cần Thơ|Can Tho','Đà Lạt|Da Lat']],
    ['Vịnh Hạ Long nổi tiếng thuộc tỉnh nào?|Which province is famous Ha Long Bay in?','Quảng Ninh|Quang Ninh',['Hà Giang|Ha Giang','Cà Mau|Ca Mau','Lâm Đồng|Lam Dong']],
    ['Cố đô Huế là loại cảnh quan gì?|What kind of place is the old capital of Hue?','Di tích lịch sử – văn hoá|A historic and cultural site',['Một khu rừng nguyên sinh|An ancient forest','Một bãi biển|A beach','Một cánh đồng lúa|A rice field']],
    ['Khi đến thăm di tích, em nên làm gì?|What should you do when visiting a historic site?','Giữ trật tự, không vẽ bậy, không xả rác|Be quiet, don\'t scribble, don\'t litter',['Khắc tên lên tường|Carve your name on the wall','Leo trèo lên tượng|Climb the statues','Hái hoa, bẻ cành|Pick flowers and break branches']],
    ['Phong Nha – Kẻ Bàng nổi tiếng với điều gì?|What is Phong Nha – Ke Bang famous for?','Hang động đẹp|Beautiful caves',['Nhà cao tầng|Tall buildings','Sân bay lớn|A big airport','Chợ nổi|Floating markets']],
    ['Cảnh quan thiên nhiên nào do con người làm ra?|Which landscape was made by people?','Ruộng bậc thang|Terraced rice fields',['Núi lửa|A volcano','Thác nước|A waterfall','Biển cả|The sea']]]),
  bank('Bộ phận và cách di chuyển của động vật|How animals move', [
    ['Con cá dùng bộ phận nào để bơi?|What does a fish use to swim?','Vây và đuôi|Fins and tail',['Cánh|Wings','Chân|Legs','Mỏ|Beak']],
    ['Con chim di chuyển bằng cách nào?|How does a bird move?','Bay bằng cánh và đi bằng chân|It flies with wings and walks on legs',['Bơi bằng vây|It swims with fins','Bò bằng bụng|It crawls on its belly','Chỉ nhảy bằng đuôi|It jumps on its tail']],
    ['Con rắn di chuyển bằng cách nào?|How does a snake move?','Bò bằng thân|It slides on its body',['Bay bằng cánh|It flies with wings','Chạy bằng 4 chân|It runs on 4 legs','Bơi bằng vây|It swims with fins']],
    ['Con ngựa có mấy chân?|How many legs does a horse have?','4',['2','6','8']],
    ['Con côn trùng (bướm, ong, kiến) có mấy chân?|How many legs does an insect (butterfly, bee, ant) have?','6',['4','8','2']],
    ['Con nhện có mấy chân?|How many legs does a spider have?','8',['6','4','10']],
    ['Bộ phận chung bên ngoài của hầu hết động vật là gì?|What outside parts do most animals have?','Đầu, mình và cơ quan di chuyển|Head, body and parts for moving',['Rễ, thân, lá|Roots, stem, leaves','Hoa và quả|Flowers and fruits','Chỉ có đầu|Only a head']]]),
  classify('Lớp phủ cơ thể động vật|Animal coverings', w=>T(`Con <b>${w}</b> có cơ thể được phủ bởi gì?|What covers the body of a <b>${w}</b>?`), [
    ['Lông vũ|Feathers',['gà|hen','vịt|duck','chim sẻ|sparrow','đại bàng|eagle','vẹt|parrot','công|peacock']],
    ['Lông mao|Fur',['mèo|cat','chó|dog','thỏ|rabbit','gấu|bear','cừu|sheep','ngựa|horse']],
    ['Vảy|Scales',['cá chép|carp','rắn|snake','cá sấu|crocodile','thằn lằn|lizard','cá rô|perch','tắc kè|gecko']]]),
  bank('Vai trò và bảo vệ thực vật, động vật|Why plants and animals matter', [
    ['Cây xanh cho con người những gì?|What do plants give people?','Thức ăn, gỗ, không khí trong lành|Food, wood and fresh air',['Chỉ có rác|Only rubbish','Khói bụi|Smoke and dust','Tiếng ồn|Noise']],
    ['Con bò cho con người những gì?|What do cows give people?','Sữa, thịt và sức kéo|Milk, meat and pulling carts',['Mật ong|Honey','Trứng|Eggs','Lông vũ|Feathers']],
    ['Con ong cho con người sản phẩm gì?|What do bees give people?','🍯 Mật ong|🍯 Honey',['🥛 Sữa|🥛 Milk','🧶 Len|🧶 Wool','🥚 Trứng|🥚 Eggs']],
    ['Việc nào bảo vệ động vật hoang dã?|Which action protects wild animals?','Không săn bắt, không mua bán động vật quý hiếm|Never hunt or trade rare animals',['Bắt chim về nuôi nhốt|Catch birds to keep in cages','Phá rừng làm nhà|Cut down forests','Đốt rừng|Burn the forest']],
    ['Việc nào giúp bảo vệ cây xanh?|Which action helps protect trees?','🌱 Trồng và tưới cây, không bẻ cành|🌱 Plant and water trees, don\'t break branches',['Khắc chữ lên thân cây|Carve words into trees','Đốt lá cây bừa bãi|Burn leaves everywhere','Giẫm lên bồn hoa|Trample flower beds']]]),
  bank('Tránh xa chất gây nghiện|Staying away from harmful substances', [
    ['Hút thuốc lá có hại gì?|How does smoking harm you?','Gây bệnh phổi, tim cho người hút và người xung quanh|It causes lung and heart illness for smokers and people nearby',['Giúp khỏe hơn|It makes you stronger','Giúp học giỏi|It helps you learn','Không có hại gì|It is harmless']],
    ['Có người lạ mời em hút thử thuốc lá điện tử, em làm gì?|A stranger offers you an e-cigarette to try. What do you do?','Từ chối và kể với bố mẹ, thầy cô|Say no and tell your parents or teacher',['Thử một chút cho biết|Try a little','Giấu đi dùng sau|Hide it for later','Rủ bạn cùng thử|Ask a friend to try it too']],
    ['Trẻ em có nên uống rượu, bia không?|Should children drink alcohol?','Không, vì rất có hại cho cơ thể đang lớn|No, it is very harmful for a growing body',['Có, uống nhiều cho khỏe|Yes, a lot is healthy','Có, khi đi ăn cỗ|Yes, at parties','Có, mỗi ngày một ít|Yes, a little every day']],
    ['Em có thể làm gì khi thấy người thân hút thuốc trong nhà?|What can you do if a relative smokes inside the house?','Nhẹ nhàng khuyên người thân ra ngoài hoặc bỏ thuốc|Kindly ask them to go outside or to stop smoking',['Ngồi gần để ngửi khói|Sit close to the smoke','Châm thuốc giúp|Light it for them','Không quan tâm|Ignore it']]]),
  bank('Bề mặt Trái Đất, quả địa cầu|Earth\'s surface and the globe', [
    ['Trên Trái Đất có mấy châu lục?|How many continents are there on Earth?','6',['4','5','7']],
    ['Trên Trái Đất có mấy đại dương?|How many oceans are there on Earth?','4',['2','6','8']],
    ['Đại dương lớn nhất là đại dương nào?|Which is the biggest ocean?','Thái Bình Dương|The Pacific Ocean',['Ấn Độ Dương|The Indian Ocean','Đại Tây Dương|The Atlantic Ocean','Bắc Băng Dương|The Arctic Ocean']],
    ['Việt Nam nằm ở châu lục nào?|Which continent is Viet Nam in?','Châu Á|Asia',['Châu Âu|Europe','Châu Phi|Africa','Châu Mỹ|America']],
    ['Quả địa cầu là gì?|What is a globe?','Mô hình thu nhỏ của Trái Đất|A small model of the Earth',['Một quả bóng đá|A football','Mặt Trời thu nhỏ|A small Sun','Một hành tinh khác|Another planet']],
    ['Trên quả địa cầu, màu xanh dương chỉ gì?|On a globe, what does blue show?','Biển và đại dương|Seas and oceans',['Núi cao|High mountains','Rừng cây|Forests','Sa mạc|Deserts']],
    ['Vùng đất rộng, bằng phẳng gọi là gì?|A wide, flat area of land is called…','Đồng bằng|A plain',['Núi|A mountain','Đồi|A hill','Sông|A river']],
    ['Phần lớn bề mặt Trái Đất được che phủ bởi gì?|What covers most of the Earth\'s surface?','Nước|Water',['Cát|Sand','Băng tuyết|Ice and snow','Rừng|Forests']]]),
  // TIN HỌC VÀ CÔNG NGHỆ
  bank('Tin học: máy tính và cách dùng|Computing: using a computer', [
    ['Bộ phận nào hiện ra chữ và hình ảnh?|Which part shows words and pictures?','🖥️ Màn hình|🖥️ The screen',['⌨️ Bàn phím|⌨️ The keyboard','🖱️ Chuột|🖱️ The mouse','🔌 Dây điện|🔌 The cable']],
    ['Bộ phận nào dùng để gõ chữ?|Which part do we use to type letters?','⌨️ Bàn phím|⌨️ The keyboard',['🖥️ Màn hình|🖥️ The screen','🖱️ Chuột|🖱️ The mouse','🔈 Loa|🔈 The speaker']],
    ['Nháy đúp chuột là gì?|What is a double-click?','Nhấn nút trái chuột 2 lần thật nhanh|Pressing the left mouse button twice quickly',['Nhấn nút phải 1 lần|Pressing the right button once','Lắc chuột thật mạnh|Shaking the mouse','Nhấc chuột lên cao|Lifting the mouse up']],
    ['Kéo thả chuột là gì?|What is drag and drop?','Nhấn giữ nút trái, di chuyển chuột rồi thả ra|Hold the left button, move the mouse, then let go',['Nhấn nút phải 2 lần|Press the right button twice','Gõ phím cách|Press the space bar','Tắt máy tính|Turn off the computer']],
    ['Trên bàn phím, hai phím nào có gờ nhỏ để đặt ngón trỏ?|Which two keys have small bumps for your index fingers?','F và J|F and J',['A và L|A and L','Q và P|Q and P','Z và M|Z and M']],
    ['Hàng phím chứa A, S, D, F, J, K, L gọi là gì?|What is the row with A, S, D, F, J, K, L called?','Hàng phím cơ sở|The home row',['Hàng phím số|The number row','Hàng phím dưới|The bottom row','Hàng phím trên|The top row']],
    ['Ngồi dùng máy tính thế nào là đúng?|How should you sit at a computer?','Lưng thẳng, mắt cách màn hình khoảng 50–80 cm|Back straight, eyes about 50–80 cm from the screen',['Dí sát mắt vào màn hình|Eyes right up to the screen','Nằm bò ra bàn|Lying on the desk','Vừa ăn vừa gõ phím|Eating while typing']],
    ['Thư mục trong máy tính dùng để làm gì?|What is a folder on a computer for?','📁 Sắp xếp, cất giữ các tệp cho dễ tìm|📁 Keeping files tidy so they are easy to find',['Làm máy chạy nhanh hơn|Making the computer faster','Phát nhạc|Playing music','Sạc pin|Charging the battery']],
    ['Khi lên mạng gặp người lạ hỏi địa chỉ nhà, em làm gì?|A stranger online asks for your home address. What do you do?','Không trả lời, báo bố mẹ ngay|Don\'t answer, tell your parents at once',['Gửi địa chỉ cho họ|Send them your address','Hẹn gặp họ|Arrange to meet them','Gửi ảnh của mình|Send your photo']],
    ['Thông tin em nhận được khi nghe tiếng trống trường là gì?|What information does the school drum give you?','Đến giờ vào học hoặc ra chơi|It is time to start lessons or have a break',['Trời sắp mưa|It will rain soon','Có khách đến nhà|A guest is coming','Đến giờ đi ngủ|It is bedtime']]]),
  bank('Công nghệ: đồ dùng quanh em|Technology: things around us', [
    ['Vật nào là sản phẩm công nghệ (do con người làm ra)?|Which is a technology product (made by people)?','💡 Bóng đèn|💡 A light bulb',['🌳 Cái cây|🌳 A tree','⛰️ Ngọn núi|⛰️ A mountain','🌊 Dòng sông|🌊 A river']],
    ['Vật nào có sẵn trong tự nhiên?|Which thing comes from nature?','☀️ Mặt Trời|☀️ The Sun',['📺 Ti vi|📺 A TV','🚲 Xe đạp|🚲 A bike','📱 Điện thoại|📱 A phone']],
    ['Đặt đèn học thế nào cho đúng?|Where should a desk lamp be placed?','Phía trước, bên tay trái (với người viết tay phải)|In front, on the left (for right-handed writers)',['Sau lưng|Behind you','Chiếu thẳng vào mắt|Shining into your eyes','Dưới gầm bàn|Under the desk']],
    ['Khi dùng quạt điện, việc nào nguy hiểm?|Which is dangerous when using an electric fan?','Thò ngón tay vào lồng quạt|Putting your fingers into the fan',['Bật quạt số nhỏ|Using a low speed','Tắt quạt khi ra khỏi phòng|Turning it off when you leave','Để quạt cách xa người|Keeping it at a distance']],
    ['Máy thu thanh (radio) dùng để làm gì?|What is a radio for?','📻 Nghe tin tức, âm nhạc|📻 Listening to news and music',['Xem phim có hình|Watching films','Nấu cơm|Cooking rice','Giặt quần áo|Washing clothes']],
    ['Xem ti vi thế nào là tốt cho mắt?|How should you watch TV to protect your eyes?','Ngồi xa màn hình, không xem quá lâu|Sit far from the screen and don\'t watch too long',['Ngồi sát màn hình|Sit very close','Xem cả ngày|Watch all day','Xem trong phòng tối om|Watch in a dark room']],
    ['Thấy dây điện bị hở, em làm gì?|You see a broken electric wire. What do you do?','Không chạm vào, báo người lớn|Don\'t touch it, tell an adult',['Dùng tay quấn lại|Wrap it with your hand','Lấy que chọc vào|Poke it with a stick','Kéo dây ra|Pull the wire out']],
    ['Để làm ống đựng bút từ vỏ hộp, em cần dụng cụ gì?|To make a pencil pot from an empty box, what tools do you need?','✂️ Kéo, keo dán, giấy màu|✂️ Scissors, glue, coloured paper',['🔥 Bật lửa|🔥 A lighter','🔪 Dao sắc|🔪 A sharp knife','⚡ Ổ cắm điện|⚡ A power socket']]])
];
SCI[3].push(...SCI3_Y);
/* LỚP 4 bổ sung (CT 2018, TT 101/2026): Khoa học (vòng tuần hoàn nước, gió bão, nhu cầu sống của thực vật – động vật, bệnh dinh dưỡng, thực phẩm an toàn, đuối nước),
   Lịch sử và Địa lí (địa phương em, 5 vùng: Trung du và miền núi Bắc Bộ, Đồng bằng Bắc Bộ, Duyên hải miền Trung, Tây Nguyên, Nam Bộ),
   Tin học (phần cứng – phần mềm, gõ phím, tìm kiếm, bản quyền, trình chiếu, lập trình trực quan), Công nghệ (hoa – cây cảnh, lắp ghép mô hình, đồ chơi dân gian). */
const SCI4_Y = [
  bank('Vòng tuần hoàn của nước, bảo vệ nguồn nước|The water cycle and protecting water', [
    ['Nước ở ao, hồ, biển bay lên trời nhờ hiện tượng gì?|How does water from ponds and seas go up into the sky?','Bay hơi|Evaporation',['Đông đặc|Freezing','Nóng chảy|Melting','Thấm xuống đất|Soaking into soil']],
    ['Hơi nước bay lên cao gặp lạnh thì thành gì?|What does water vapour become when it meets cold air high up?','☁️ Những hạt nước nhỏ tạo thành mây|☁️ Tiny drops that form clouds',['🔥 Lửa|🔥 Fire','🌲 Gỗ|🌲 Wood','💨 Khói bụi|💨 Smoke']],
    ['Mưa là gì?|What is rain?','Các hạt nước trong mây rơi xuống|Water drops falling from clouds',['Nước từ biển bắn lên|Sea water splashing up','Hơi nước bay lên|Vapour going up','Băng tan trên núi|Ice melting on mountains']],
    ['Thứ tự đúng của vòng tuần hoàn nước là gì?|What is the right order of the water cycle?','Bay hơi → ngưng tụ thành mây → mưa|Evaporation → clouds → rain',['Mưa → mây → bay hơi → khô hẳn|Rain → clouds → gone','Mây → bay hơi → biển|Clouds → evaporation → sea','Mưa → đông đặc → mây|Rain → freezing → clouds']],
    ['Việc nào làm ô nhiễm nguồn nước?|What pollutes water?','Xả rác, nước thải xuống sông hồ|Dumping rubbish and waste water into rivers',['Trồng cây ven sông|Planting trees by the river','Dọn rác ở bờ ao|Clearing rubbish from the pond','Đậy nắp bể nước|Covering the water tank']],
    ['Nước thế nào thì uống được?|Which water is safe to drink?','Nước sạch đã đun sôi hoặc đã lọc|Clean water that is boiled or filtered',['Nước ao hồ|Pond water','Nước mưa hứng ở đường|Rain from the street','Nước có màu lạ, mùi lạ|Water with a strange colour or smell']],
    ['Cách nào là tiết kiệm nước?|Which one saves water?','🚰 Khoá vòi khi không dùng|🚰 Turn off the tap when not in use',['🚿 Để vòi chảy suốt|🚿 Leave the tap running','💦 Nghịch nước cả buổi|💦 Play with water for hours','🌊 Đổ nước sạch đi|🌊 Pour clean water away']],
    ['Cách đơn giản để làm sạch nước ở nhà là gì?|What is a simple way to clean water at home?','Lọc rồi đun sôi|Filter it, then boil it',['Để ngoài nắng một phút|Leave it in the sun for a minute','Thêm đường|Add sugar','Khuấy thật mạnh|Stir it hard']]]),
  bank('Gió, bão|Wind and storms', [
    ['Gió là gì?|What is wind?','Không khí chuyển động|Moving air',['Nước chuyển động|Moving water','Ánh sáng mặt trời|Sunlight','Tiếng động lớn|A loud sound']],
    ['Vì sao có gió?|Why is there wind?','Không khí nóng bay lên, không khí lạnh tràn tới|Warm air rises and cool air moves in',['Vì cây rung|Because trees shake','Vì mây bay|Because clouds move','Vì Mặt Trăng quay|Because the Moon turns']],
    ['Khi sắp có bão, em nên làm gì?|What should you do when a storm is coming?','🏠 Ở trong nhà chắc chắn, nghe tin dự báo|🏠 Stay in a strong house and follow the forecast',['🎈 Ra đồng thả diều|🎈 Go and fly a kite','🌊 Ra biển xem sóng|🌊 Go to see the waves','🌳 Trú dưới cây to|🌳 Shelter under a big tree']],
    ['Trước khi bão đến, gia đình nên chuẩn bị gì?|What should a family prepare before a storm?','Chằng chống nhà cửa, trữ nước và thức ăn|Secure the house, store water and food',['Mở hết cửa cho mát|Open all the doors','Đem thuyền ra khơi|Take the boat out to sea','Không cần làm gì|Nothing at all']],
    ['Con người dùng sức gió để làm gì?|What do people use wind power for?','Chạy thuyền buồm, quay tua-bin phát điện|Sailing boats and turning wind turbines',['Nấu chín cơm|Cooking rice','Làm đông nước đá|Making ice','Soi sáng ban đêm|Lighting the night']],
    ['Dấu hiệu nào cho biết gió đang thổi mạnh?|Which sign shows the wind is strong?','Cây nghiêng ngả, cờ bay phần phật|Trees bend and flags flap hard',['Lá cây đứng im|Leaves stay still','Khói bay thẳng lên|Smoke goes straight up','Mặt hồ phẳng lặng|The lake is calm']]]),
  bank('Thực vật và động vật cần gì để sống|What plants and animals need', [
    ['Cây cần gì để sống và lớn lên?|What do plants need to live and grow?','Nước, ánh sáng, không khí, chất khoáng|Water, light, air and minerals',['Chỉ cần đất|Only soil','Chỉ cần bóng tối|Only darkness','Bánh kẹo|Sweets']],
    ['Cây tự tạo ra chất dinh dưỡng nhờ quá trình gì?|How do plants make their own food?','Quang hợp|Photosynthesis',['Tiêu hoá|Digestion','Bay hơi|Evaporation','Ngủ đông|Hibernation']],
    ['Khi quang hợp, cây lấy vào khí gì và thải ra khí gì?|In photosynthesis, what gas do plants take in and give out?','Lấy khí các-bô-níc, thải khí ô-xi|Take in carbon dioxide, give out oxygen',['Lấy khí ô-xi, thải khí các-bô-níc|Take in oxygen, give out carbon dioxide','Lấy hơi nước, thải khói|Take in vapour, give out smoke','Không lấy khí nào|No gas at all']],
    ['Cây để lâu trong bóng tối sẽ thế nào?|What happens to a plant kept in the dark for a long time?','Vàng lá, yếu dần rồi chết|It turns yellow, weakens and dies',['Lớn nhanh hơn|It grows faster','Ra nhiều hoa hơn|It grows more flowers','Không thay đổi|Nothing changes']],
    ['Động vật cần gì để sống?|What do animals need to live?','Thức ăn, nước, không khí, ánh sáng, nhiệt độ thích hợp|Food, water, air, light and the right temperature',['Chỉ cần thức ăn|Only food','Chỉ cần chỗ ngủ|Only a place to sleep','Chỉ cần ánh sáng|Only light']],
    ['Động vật có tự tạo ra chất dinh dưỡng như cây không?|Can animals make their own food like plants?','Không, phải ăn thực vật hoặc động vật khác|No, they must eat plants or other animals',['Có, nhờ ánh sáng|Yes, using light','Có, nhờ uống nước|Yes, by drinking water','Có, khi ngủ|Yes, while sleeping']],
    ['Chăm cây trong chậu, em cần làm gì?|How do you look after a pot plant?','Tưới nước vừa đủ, để nơi có ánh sáng|Water it enough and keep it in the light',['Đậy kín trong hộp|Seal it in a box','Tưới nước nóng|Water it with hot water','Không bao giờ tưới|Never water it']]]),
  bank('Phòng bệnh do ăn uống, thực phẩm an toàn|Healthy eating and safe food', [
    ['Ăn quá nhiều đồ ngọt, đồ chiên rán và ít vận động dễ bị gì?|Eating too many sweets and fried food with little exercise may cause…','Thừa cân, béo phì|Being overweight',['Cao nhanh hơn|Growing taller','Mắt sáng hơn|Better eyesight','Khoẻ hơn|More strength']],
    ['Ăn thiếu chất kéo dài, trẻ dễ bị gì?|What may happen to a child who lacks nutrients for a long time?','Suy dinh dưỡng, chậm lớn|Malnutrition and slow growth',['Béo phì|Obesity','Cận thị|Short sight','Sâu răng|Tooth decay']],
    ['Thiếu chất sắt, cơ thể dễ bị bệnh gì?|Lacking iron can cause…','Thiếu máu|Anaemia',['Gãy xương|Broken bones','Sâu răng|Tooth decay','Cảm nắng|Sunstroke']],
    ['Thực phẩm thế nào là an toàn?|Which food is safe?','Tươi sạch, rõ nguồn gốc, còn hạn dùng|Fresh, clean, with a clear origin and in date',['Có mùi lạ, màu lạ|Strange smell or colour','Hết hạn sử dụng|Out of date','Hộp bị phồng, méo|A swollen, dented tin']],
    ['Trước khi ăn, em nên làm gì?|What should you do before eating?','🧼 Rửa tay bằng xà phòng|🧼 Wash hands with soap',['📱 Chơi điện thoại|📱 Play on the phone','🏃 Chạy nhảy thật nhiều|🏃 Run around a lot','🍬 Ăn kẹo trước|🍬 Eat sweets first']],
    ['Vì sao nên ăn nhiều loại thức ăn khác nhau?|Why should we eat many kinds of food?','Mỗi loại cho cơ thể những chất khác nhau|Each kind gives the body different nutrients',['Để ăn cho nhanh|To eat faster','Vì thức ăn nào cũng giống nhau|Because all food is the same','Để khỏi phải uống nước|So we need no water']],
    ['Mỗi ngày em nên uống nước thế nào?|How should you drink water each day?','Uống đủ nước, chia nhiều lần trong ngày|Enough water, spread through the day',['Chỉ uống nước ngọt|Only fizzy drinks','Khát lắm mới uống|Only when very thirsty','Không cần uống|No need to drink']]]),
  bank('Phòng tránh đuối nước|Staying safe near water', [
    ['Em chỉ nên đi bơi khi nào?|When should you go swimming?','Khi có người lớn đi cùng và trông coi|When an adult is with you and watching',['Khi đi một mình|When you are alone','Khi trời đang mưa bão|During a storm','Khi vừa ăn no xong|Right after a big meal']],
    ['Nơi nào không nên chơi vì dễ bị đuối nước?|Where should you not play because of drowning danger?','Ao, hồ, sông, suối, hố nước sâu|Ponds, lakes, rivers and deep pits',['Sân trường|The school yard','Thư viện|The library','Trong lớp học|The classroom']],
    ['Đi thuyền, đi đò, em cần làm gì?|What must you do on a boat?','⛵ Mặc áo phao, ngồi yên|⛵ Wear a life jacket and sit still',['Đứng lên nhảy múa|Stand up and dance','Thò tay nghịch nước|Lean out to play with water','Chen lấn lên trước|Push to the front']],
    ['Thấy bạn bị rơi xuống nước, em nên làm gì?|You see a friend fall into water. What should you do?','Kêu to gọi người lớn, ném phao hoặc vật nổi|Shout for an adult and throw something that floats',['Nhảy xuống cứu ngay|Jump in at once','Bỏ chạy về nhà|Run home','Đứng nhìn im lặng|Watch silently']],
    ['Trước khi xuống bơi, em nên làm gì?|What should you do before swimming?','Khởi động kĩ|Warm up well',['Ăn thật no|Eat a lot','Nhảy ùm xuống ngay|Jump straight in','Uống nước đá|Drink iced water']],
    ['Giếng, bể nước, chum vại ở nhà cần thế nào để an toàn cho em nhỏ?|How should wells and water tanks at home be kept safe for little children?','Có nắp đậy chắc chắn|With a strong cover',['Để mở cho tiện|Left open','Đặt ghế bên cạnh|With a chair next to it','Thả đồ chơi vào|With toys inside']]]),
  bank('Địa phương em, bản đồ|My local area and maps', [
    ['Bản đồ là gì?|What is a map?','Hình vẽ thu nhỏ một khu vực hay cả Trái Đất|A small drawing of an area or the whole Earth',['Ảnh chụp gia đình|A family photo','Một bài thơ|A poem','Một quyển truyện|A story book']],
    ['Trên bản đồ, phía trên thường là hướng nào?|On a map, which direction is usually at the top?','Hướng Bắc|North',['Hướng Nam|South','Hướng Đông|East','Hướng Tây|West']],
    ['Bảng chú giải của bản đồ cho biết điều gì?|What does the map key tell us?','Ý nghĩa các kí hiệu trên bản đồ|What the symbols on the map mean',['Tên người vẽ|Who drew it','Giá tiền bản đồ|The price of the map','Thời tiết hôm nay|Today\'s weather']],
    ['Tỉ lệ bản đồ cho biết điều gì?|What does the map scale show?','Khoảng cách trên bản đồ nhỏ hơn thực tế bao nhiêu lần|How many times smaller the map is than real life',['Bản đồ nặng bao nhiêu|How heavy the map is','Bản đồ có mấy màu|How many colours it has','Bản đồ in năm nào|The year it was printed']],
    ['Thủ đô của nước Việt Nam là thành phố nào?|What is the capital of Viet Nam?','Hà Nội|Ha Noi',['Thành phố Hồ Chí Minh|Ho Chi Minh City','Huế|Hue','Đà Nẵng|Da Nang']],
    ['Muốn tìm hiểu lịch sử, văn hoá của địa phương, em có thể làm gì?|How can you learn about your local history and culture?','Hỏi ông bà, thăm bảo tàng, di tích|Ask grandparents, visit museums and historic sites',['Chỉ chơi trò chơi|Only play games','Không cần tìm hiểu|No need to learn','Đoán mò|Just guess']],
    ['Đất nước Việt Nam có hình dáng giống chữ gì?|What letter does the shape of Viet Nam look like?','Chữ S|The letter S',['Chữ O|The letter O','Chữ T|The letter T','Chữ A|The letter A']]]),
  bank('Trung du và miền núi Bắc Bộ|The northern midlands and mountains', [
    ['Đỉnh núi cao nhất Việt Nam là đỉnh nào?|What is the highest mountain in Viet Nam?','Phan-xi-păng|Fansipan',['Bà Đen|Ba Den','Ngọc Linh|Ngoc Linh','Ba Vì|Ba Vi']],
    ['Đỉnh Phan-xi-păng thuộc dãy núi nào?|Which mountain range is Fansipan in?','Hoàng Liên Sơn|Hoang Lien Son',['Trường Sơn|Truong Son','Bạch Mã|Bach Ma','Tam Đảo|Tam Dao']],
    ['Người dân miền núi làm ruộng bậc thang để làm gì?|Why do mountain people build terraced fields?','Trồng lúa trên sườn đồi, giữ nước và đất|To grow rice on slopes and keep water and soil',['Để nuôi cá biển|To raise sea fish','Để làm đường xe lửa|To build railways','Để xây nhà cao tầng|To build tall buildings']],
    ['Chợ phiên vùng cao là gì?|What is a highland market fair?','Chợ họp vào những ngày nhất định, vừa mua bán vừa gặp gỡ|A market on set days for trading and meeting',['Chợ mở suốt đêm ngày|A market open all day and night','Siêu thị lớn|A big supermarket','Chợ trên sông|A river market']],
    ['Lễ giỗ Tổ Hùng Vương diễn ra vào ngày nào hằng năm?|When is the Hung Kings\' Commemoration Day each year?','Mùng 10 tháng 3 âm lịch|The 10th day of the 3rd lunar month',['Mùng 1 tháng 1|January 1st','Rằm tháng 8|The 15th of the 8th lunar month','Ngày 2 tháng 9|September 2nd']],
    ['Khu di tích Đền Hùng ở tỉnh nào?|Which province is the Hung Kings\' Temple in?','Phú Thọ|Phu Tho',['Cà Mau|Ca Mau','Khánh Hoà|Khanh Hoa','Lâm Đồng|Lam Dong']],
    ['Đền Hùng là nơi thờ ai?|Who is honoured at the Hung Kings\' Temple?','Các Vua Hùng – người có công dựng nước|The Hung Kings, founders of the nation',['Các nhà thơ|Poets','Các thầy thuốc|Doctors','Các cầu thủ bóng đá|Footballers']],
    ['Dân tộc nào sau đây sống nhiều ở miền núi phía Bắc?|Which group lives mainly in the northern mountains?','Thái, Mông, Dao, Tày, Nùng|Thai, Mong, Dao, Tay, Nung',['Ê-đê, Gia-rai|Ede, Gia Rai','Khơ-me, Chăm|Khmer, Cham','Ba-na, Xơ-đăng|Ba Na, Xo Dang']]]),
  bank('Đồng bằng Bắc Bộ, Thăng Long – Hà Nội|The Northern Delta and Thang Long – Ha Noi', [
    ['Đồng bằng Bắc Bộ do những sông nào bồi đắp?|Which rivers built up the Northern Delta?','Sông Hồng và sông Thái Bình|The Red River and the Thai Binh River',['Sông Mê Công|The Mekong','Sông Hương|The Perfume River','Sông Đồng Nai|The Dong Nai River']],
    ['Người dân đồng bằng Bắc Bộ đắp đê dọc sông để làm gì?|Why do people in the Northern Delta build dykes along rivers?','Ngăn lũ lụt|To hold back floods',['Để nuôi tôm|To raise prawns','Để trồng cà phê|To grow coffee','Để làm chợ nổi|To hold floating markets']],
    ['Vua nào dời đô từ Hoa Lư ra Đại La và đổi tên là Thăng Long?|Which king moved the capital from Hoa Lu to Dai La and named it Thang Long?','Lý Thái Tổ (Lý Công Uẩn)|Ly Thai To',['Quang Trung|Quang Trung','Lê Lợi|Le Loi','Đinh Bộ Lĩnh|Dinh Bo Linh']],
    ['Vua Lý Thái Tổ dời đô ra Thăng Long vào năm nào?|In which year did King Ly Thai To move the capital to Thang Long?','Năm 1010|1010',['Năm 938|938','Năm 1428|1428','Năm 1945|1945']],
    ['Tên "Thăng Long" có nghĩa là gì?|What does "Thang Long" mean?','🐉 Rồng bay lên|🐉 Rising dragon',['🌊 Sông lớn|🌊 Big river','⛰️ Núi cao|⛰️ High mountain','🌾 Đồng lúa|🌾 Rice field']],
    ['Văn Miếu – Quốc Tử Giám được coi là gì?|What is the Temple of Literature known as?','Trường đại học đầu tiên của nước ta|Viet Nam\'s first university',['Chợ lớn nhất|The biggest market','Sân bay đầu tiên|The first airport','Nhà máy đầu tiên|The first factory']],
    ['Các tấm bia đá ở Văn Miếu khắc tên ai?|Whose names are carved on the stone steles at the Temple of Literature?','Những người đỗ Tiến sĩ|Those who passed the doctoral exams',['Các vị vua|The kings','Các thợ xây|The builders','Các nhà buôn|The merchants']],
    ['Loại cây lương thực nào trồng nhiều nhất ở đồng bằng Bắc Bộ?|Which food crop is grown most in the Northern Delta?','🌾 Lúa nước|🌾 Wet rice',['☕ Cà phê|☕ Coffee','🥥 Dừa|🥥 Coconut','🌵 Xương rồng|🌵 Cactus']],
    ['Hồ nào ở trung tâm Hà Nội gắn với sự tích vua Lê trả gươm?|Which lake in central Ha Noi is tied to the legend of King Le returning the sword?','Hồ Gươm (Hồ Hoàn Kiếm)|Hoan Kiem Lake',['Hồ Ba Bể|Ba Be Lake','Hồ Xuân Hương|Xuan Huong Lake','Biển Hồ|Bien Ho Lake']]]),
  bank('Duyên hải miền Trung, Cố đô Huế, Hội An|The Central Coast, Hue and Hoi An', [
    ['Vùng Duyên hải miền Trung có hình dạng thế nào?|What shape is the Central Coast region?','Dải đất hẹp ngang, kéo dài ven biển|A narrow strip along the sea',['Rộng và bằng phẳng nhất nước|The widest and flattest','Toàn núi cao phủ tuyết|All snowy mountains','Không giáp biển|Far from the sea']],
    ['Thiên tai nào thường xảy ra ở miền Trung?|Which natural disasters are common on the Central Coast?','Bão, lũ lụt, hạn hán|Storms, floods and droughts',['Tuyết rơi dày|Heavy snow','Núi lửa phun|Volcanoes','Băng trôi|Icebergs']],
    ['Nghề nào phổ biến ở vùng ven biển miền Trung?|Which job is common on the Central Coast?','🎣 Đánh bắt, nuôi hải sản, làm muối|🎣 Fishing, seafood farming and salt making',['☕ Trồng cà phê|☕ Growing coffee','🐘 Nuôi voi|🐘 Raising elephants','⛏️ Đào than|⛏️ Coal mining']],
    ['Cố đô Huế từng là kinh đô của triều đại nào?|Hue was the capital of which dynasty?','Nhà Nguyễn|The Nguyen dynasty',['Nhà Lý|The Ly dynasty','Nhà Trần|The Tran dynasty','Nhà Đinh|The Dinh dynasty']],
    ['Dòng sông nào chảy qua thành phố Huế?|Which river flows through Hue?','Sông Hương|The Perfume River',['Sông Hồng|The Red River','Sông Tiền|The Tien River','Sông Đà|The Da River']],
    ['Công trình nào là biểu tượng của Phố cổ Hội An?|Which structure is the symbol of Hoi An Ancient Town?','Chùa Cầu|The Japanese Covered Bridge',['Cột cờ Hà Nội|Ha Noi Flag Tower','Chợ Bến Thành|Ben Thanh Market','Nhà rông|The Rong house']],
    ['Ngày xưa Hội An nổi tiếng là gì?|What was Hoi An famous as long ago?','Một thương cảng buôn bán sầm uất|A busy trading port',['Một mỏ than lớn|A big coal mine','Một vùng trồng chè|A tea-growing area','Một sân bay|An airport']],
    ['Em nên làm gì khi đến thăm di tích lịch sử?|What should you do when visiting a historic site?','Giữ gìn, không viết vẽ, không xả rác|Take care, no scribbling, no littering',['Khắc tên lên tường|Carve your name on the wall','Leo trèo lên hiện vật|Climb on the exhibits','Hái hoa, bẻ cành|Pick flowers and break branches']]]),
  bank('Tây Nguyên|The Central Highlands', [
    ['Địa hình Tây Nguyên có đặc điểm gì?|What is the land like in the Central Highlands?','Các cao nguyên xếp tầng cao thấp khác nhau|Plateaus stacked at different heights',['Đồng bằng thấp ven biển|Low coastal plains','Nhiều đảo nhỏ|Many small islands','Sa mạc cát|Sandy desert']],
    ['Đất ở Tây Nguyên chủ yếu là loại đất gì?|What kind of soil is common in the Central Highlands?','Đất đỏ ba-dan|Red basalt soil',['Đất phù sa ngập mặn|Salty silt','Đất cát trắng|White sand','Đất sét băng giá|Frozen clay']],
    ['Cây nào trồng nhiều ở Tây Nguyên?|Which crops are grown widely in the Central Highlands?','☕ Cà phê, cao su, hồ tiêu|☕ Coffee, rubber and pepper',['🌾 Lúa nước là chính|🌾 Mainly wet rice','🥥 Dừa nước|🥥 Nipa palm','🍎 Táo ôn đới|🍎 Apples']],
    ['Khí hậu Tây Nguyên có mấy mùa rõ rệt?|How many clear seasons does the Central Highlands have?','Hai mùa: mùa mưa và mùa khô|Two: rainy and dry',['Bốn mùa: xuân, hạ, thu, đông|Four seasons','Chỉ một mùa lạnh|Only a cold season','Mưa quanh năm|Rain all year']],
    ['Ngôi nhà chung của buôn làng Tây Nguyên gọi là gì?|What is the communal house of a Central Highlands village called?','Nhà rông|The Rong house',['Nhà sàn nổi|A floating house','Đình làng|The communal temple','Nhà ống|A tube house']],
    ['Nhạc cụ nào gắn liền với lễ hội Tây Nguyên?|Which instrument belongs to Central Highlands festivals?','Cồng chiêng|Gongs',['Đàn bầu|The monochord','Đàn pi-a-nô|The piano','Trống cơm|The rice drum']],
    ['Không gian văn hoá cồng chiêng Tây Nguyên được tổ chức nào ghi danh là di sản văn hoá?|Who recognised the Central Highlands gong culture as cultural heritage?','UNESCO|UNESCO',['FIFA|FIFA','WHO|WHO','NASA|NASA']],
    ['Dân tộc nào sau đây sống lâu đời ở Tây Nguyên?|Which groups have long lived in the Central Highlands?','Ê-đê, Gia-rai, Ba-na|Ede, Gia Rai, Ba Na',['Tày, Nùng|Tay, Nung','Khơ-me|Khmer','Mường, Thái|Muong, Thai']]]),
  bank('Nam Bộ, Thành phố Hồ Chí Minh|The South and Ho Chi Minh City', [
    ['Đồng bằng Nam Bộ do hệ thống sông nào bồi đắp là chính?|Which rivers mainly built up the Southern Delta?','Sông Mê Công và sông Đồng Nai|The Mekong and Dong Nai rivers',['Sông Hồng|The Red River','Sông Hương|The Perfume River','Sông Mã|The Ma River']],
    ['Vùng nào là vựa lúa lớn nhất nước ta?|Which region is Viet Nam\'s biggest rice bowl?','Đồng bằng sông Cửu Long|The Mekong Delta',['Tây Nguyên|The Central Highlands','Miền núi phía Bắc|The northern mountains','Duyên hải miền Trung|The Central Coast']],
    ['Chợ nổi là gì?|What is a floating market?','Chợ họp trên sông, mua bán bằng ghe thuyền|A market on the river, trading by boat',['Chợ họp trên núi|A market on a mountain','Chợ trong siêu thị|A market inside a mall','Chợ chỉ bán hoa|A market selling only flowers']],
    ['Phương tiện đi lại quen thuộc của người dân miền Tây Nam Bộ là gì?|What is a familiar way to travel in the Mekong Delta?','🛶 Ghe, xuồng|🛶 Boats',['🐘 Voi|🐘 Elephants','🐎 Ngựa|🐎 Horses','🛷 Xe trượt tuyết|🛷 Sledges']],
    ['Thành phố Hồ Chí Minh trước đây có tên là gì?|What was Ho Chi Minh City called before?','Sài Gòn – Gia Định|Sai Gon – Gia Dinh',['Thăng Long|Thang Long','Phú Xuân|Phu Xuan','Hoa Lư|Hoa Lu']],
    ['Năm 1911, Bác Hồ ra đi tìm đường cứu nước từ đâu?|Where did Uncle Ho leave from in 1911 to find a way to save the country?','Bến Nhà Rồng|Nha Rong Wharf',['Hồ Gươm|Hoan Kiem Lake','Chùa Cầu|The Japanese Covered Bridge','Đền Hùng|The Hung Kings\' Temple']],
    ['Địa đạo Củ Chi là gì?|What are the Cu Chi Tunnels?','Hệ thống đường hầm trong lòng đất thời kháng chiến|A network of underground tunnels from wartime',['Một khu chợ nổi|A floating market','Một ngọn núi cao|A high mountain','Một cây cầu dài|A long bridge']],
    ['Khí hậu Nam Bộ có đặc điểm gì?|What is the climate of the South like?','Nóng quanh năm, có mùa mưa và mùa khô|Hot all year, with a rainy and a dry season',['Có mùa đông lạnh giá|A freezing winter','Có tuyết rơi|It snows','Lạnh quanh năm|Cold all year']],
    ['Nhà ở truyền thống vùng sông nước Nam Bộ thường thế nào?|What are traditional homes in the Mekong Delta like?','Nhà dọc theo kênh rạch, có nhà sàn, nhà nổi|Along canals, some on stilts or floating',['Nhà xây bằng băng|Built of ice','Nhà trong hang đá|In caves','Nhà trên ngọn cây|In treetops']]]),
  bank('Tin học: máy tính, Internet và sáng tạo|Computing: computers, the Internet and making things', [
    ['Thứ nào là phần cứng máy tính?|Which is computer hardware?','⌨️ Bàn phím, chuột, màn hình|⌨️ Keyboard, mouse, screen',['Trò chơi|A game','Phần mềm vẽ|A drawing app','Bài hát trong máy|A song file']],
    ['Thứ nào là phần mềm?|Which is software?','Chương trình soạn thảo, trình duyệt web|A word processor or web browser',['Thân máy|The computer case','Loa|The speakers','Dây cắm điện|The power cable']],
    ['Phần cứng và phần mềm quan hệ thế nào?|How do hardware and software go together?','Phần mềm cần phần cứng để chạy, phần cứng cần phần mềm để làm việc|Software needs hardware to run; hardware needs software to work',['Không liên quan gì|They are unrelated','Chỉ cần phần cứng|Only hardware is needed','Chỉ cần phần mềm|Only software is needed']],
    ['Khi gõ phím, hai ngón trỏ đặt ở hai phím nào?|When typing, where do your two index fingers rest?','Phím F và phím J|F and J',['Phím A và phím L|A and L','Phím Q và phím P|Q and P','Phím cách|The space bar']],
    ['Muốn tìm thông tin trên Internet, em dùng gì?|What do you use to find information on the Internet?','🔎 Máy tìm kiếm và từ khoá|🔎 A search engine and keywords',['Phần mềm vẽ|A drawing app','Máy tính bỏ túi|A calculator','Loa|Speakers']],
    ['Thông tin trên Internet có phải lúc nào cũng đúng không?|Is information on the Internet always true?','Không, cần kiểm tra và hỏi người lớn|No, check it and ask an adult',['Luôn luôn đúng|Always true','Luôn luôn sai|Always false','Chỉ sai vào ban đêm|Only wrong at night']],
    ['Vì sao nên dùng phần mềm có bản quyền?|Why should we use licensed software?','Tôn trọng công sức người làm ra và an toàn cho máy|It respects the makers and keeps the computer safe',['Vì nó đẹp hơn|It looks nicer','Vì nó chạy chậm hơn|It runs slower','Không có lí do gì|No reason']],
    ['Phần mềm trình chiếu dùng để làm gì?|What is presentation software for?','Tạo các trang chiếu có chữ và hình để trình bày|Making slides with text and pictures to present',['Tính tiền|Counting money','Nghe đài|Listening to radio','Diệt vi-rút|Removing viruses']],
    ['Trong lập trình trực quan, em tạo chương trình bằng cách nào?|How do you build a program in visual coding?','Kéo thả và ghép các khối lệnh|Drag and snap command blocks together',['Vẽ tranh bằng bút chì|Draw with a pencil','Gọi điện thoại|Make a phone call','Tắt máy tính|Turn the computer off']],
    ['Em gặp nội dung xấu hoặc người lạ rủ rê trên mạng thì làm gì?|You meet bad content or a stranger inviting you online. What do you do?','Thoát ra và nói ngay với bố mẹ, thầy cô|Leave and tell your parents or teacher at once',['Giữ bí mật|Keep it secret','Cho địa chỉ nhà|Give your address','Hẹn gặp mặt|Arrange to meet']]]),
  bank('Công nghệ: hoa, cây cảnh, lắp ghép và đồ chơi dân gian|Technology: flowers, models and folk toys', [
    ['Hoa và cây cảnh có ích lợi gì?|What are flowers and pot plants good for?','Làm đẹp nhà cửa, cho không khí trong lành|They make homes pretty and freshen the air',['Làm bẩn nhà|They make the house dirty','Không có ích gì|No use at all','Làm tốn điện|They use electricity']],
    ['Trồng hoa trong chậu cần chuẩn bị gì?|What do you need to plant a flower in a pot?','🌱 Chậu có lỗ thoát nước, đất trồng, cây giống|🌱 A pot with holes, soil and a young plant',['Chậu kín đáy và sỏi|A sealed pot and gravel','Chỉ cần nước|Only water','Giấy và keo dán|Paper and glue']],
    ['Vì sao đáy chậu cây cần có lỗ?|Why does a plant pot need holes in the bottom?','Để thoát nước, cây không bị úng|So water drains and the roots do not rot',['Để chậu nhẹ hơn|To make it lighter','Để sâu chui vào|To let bugs in','Để trang trí|For decoration']],
    ['Thứ tự trồng cây con trong chậu là gì?|What is the order for planting a young plant in a pot?','Cho đất vào chậu → đặt cây → lấp đất → tưới nước|Add soil → place plant → cover roots → water',['Tưới nước → đặt cây → bỏ đi|Water → plant → leave','Đặt cây → không cần đất|Plant → no soil','Lấp đất → nhổ cây|Cover → pull out']],
    ['Loài hoa nào thường nở vào dịp Tết ở miền Bắc?|Which flower blooms for Tet in the North?','🌸 Hoa đào|🌸 Peach blossom',['🌻 Hoa hướng dương|🌻 Sunflower','🌷 Hoa tu-líp|🌷 Tulip','🌵 Hoa xương rồng|🌵 Cactus flower']],
    ['Bộ lắp ghép mô hình kĩ thuật gồm những gì?|What is in a technical model kit?','Tấm, thanh, bánh xe, ốc vít, cờ-lê, tua-vít|Plates, bars, wheels, bolts, a spanner and a screwdriver',['Bút màu và giấy|Crayons and paper','Kim và chỉ|Needle and thread','Xẻng và cuốc|Spade and hoe']],
    ['Dụng cụ nào dùng để vặn vít?|Which tool turns a screw?','🔩 Tua-vít|🔩 A screwdriver',['✂️ Kéo|✂️ Scissors','📏 Thước|📏 A ruler','🖌️ Bút lông|🖌️ A brush']],
    ['Lắp ghép xong mô hình, em cần làm gì?|What do you do after finishing a model?','Kiểm tra, rồi tháo và xếp gọn các chi tiết vào hộp|Check it, then take it apart and pack the pieces away',['Để bừa trên sàn|Leave it on the floor','Vứt các chi tiết thừa|Throw away spare parts','Giấu ốc vít|Hide the bolts']],
    ['Thứ nào là đồ chơi dân gian?|Which is a folk toy?','🏮 Diều, chong chóng, đèn ông sao|🏮 Kite, pinwheel, star lantern',['🎮 Máy chơi điện tử|🎮 A game console','🚁 Máy bay điều khiển|🚁 A remote-control drone','📱 Điện thoại|📱 A phone']],
    ['Đèn ông sao thường được chơi vào dịp nào?|When do children play with star lanterns?','🏮 Tết Trung thu|🏮 The Mid-Autumn Festival',['Tết Nguyên đán|Lunar New Year','Ngày khai giảng|The first school day','Giáng sinh|Christmas']],
    ['Khi tự làm đồ chơi, em cần chú ý gì?|What must you remember when making your own toys?','Dùng kéo, dao cẩn thận; chọn vật liệu an toàn|Use scissors carefully and choose safe materials',['Dùng vật sắc nhọn tuỳ thích|Use sharp things freely','Làm ở giữa đường|Work in the road','Không cần người lớn biết|Keep it from adults']]]),
];
SCI[4].push(...SCI4_Y);
/* LỚP 5 bổ sung (CT 2018, TT 101/2026): Khoa học (tuổi dậy thì – chăm sóc sức khoẻ, phòng tránh xâm hại, an toàn – tiết kiệm năng lượng, bảo vệ môi trường),
   Lịch sử và Địa lí (đất nước và con người Việt Nam, các quốc gia đầu tiên, đấu tranh giành độc lập, Lý – Trần – Lê – Nguyễn, thế kỉ XX, láng giềng – ASEAN, châu lục – đại dương, văn minh thế giới),
   Tin học (tìm kiếm, thư mục, bản quyền, soạn thảo, lập trình có biến – lặp – rẽ nhánh), Công nghệ (sáng chế, thiết kế, điện thoại, tủ lạnh, mô hình điện gió – điện mặt trời). */
const SCI5_Y = [
  bank('Tuổi dậy thì, chăm sóc sức khoẻ|Puberty and looking after your health', [
    ['Tuổi dậy thì là giai đoạn thế nào?|What is puberty?','Cơ thể lớn nhanh và thay đổi nhiều để thành người lớn|The body grows fast and changes towards adulthood',['Cơ thể ngừng lớn|The body stops growing','Chỉ có tóc dài ra|Only the hair grows','Giai đoạn của em bé sơ sinh|The newborn stage']],
    ['Ở tuổi dậy thì, em nên giữ vệ sinh cơ thể thế nào?|How should you keep clean during puberty?','Tắm rửa, thay quần áo sạch hằng ngày|Wash and change into clean clothes every day',['Một tuần tắm một lần|Wash once a week','Không cần rửa mặt|No need to wash your face','Mặc quần áo ẩm|Wear damp clothes']],
    ['Những thay đổi của cơ thể ở tuổi dậy thì là điều thế nào?|The changes in your body during puberty are…','Bình thường, ai lớn lên cũng trải qua|Normal, everyone goes through them',['Đáng xấu hổ|Shameful','Một loại bệnh|A kind of illness','Chỉ một số ít người có|Very rare']],
    ['Khi lo lắng về thay đổi của cơ thể, em nên làm gì?|What should you do when you worry about changes in your body?','Chia sẻ với bố mẹ, thầy cô hoặc người lớn tin cậy|Talk to your parents, teacher or a trusted adult',['Giấu kín một mình|Keep it secret','Hỏi người lạ trên mạng|Ask strangers online','Tự uống thuốc|Take medicine by yourself']],
    ['Để phát triển tốt ở tuổi dậy thì, em cần gì?|What helps you grow well during puberty?','Ăn đủ chất, ngủ đủ giấc, vận động đều|Good food, enough sleep and regular exercise',['Thức khuya chơi điện tử|Staying up late gaming','Bỏ bữa sáng|Skipping breakfast','Uống nhiều nước ngọt|Lots of fizzy drinks']],
    ['Việc nào cả bạn nam và bạn nữ đều làm được?|Which can both boys and girls do?','Nấu ăn, đá bóng, làm lớp trưởng|Cook, play football, be class leader',['Chỉ nam mới học giỏi toán|Only boys are good at maths','Chỉ nữ mới làm việc nhà|Only girls do housework','Chỉ nam mới được chơi thể thao|Only boys play sport']],
    ['Bạn nam và bạn nữ nên đối xử với nhau thế nào?|How should boys and girls treat each other?','Tôn trọng, giúp đỡ, không trêu chọc|With respect and help, no teasing',['Trêu chọc nhau|Tease each other','Không chơi chung|Never play together','Coi thường nhau|Look down on each other']]]),
  bank('Phòng tránh bị xâm hại|Staying safe from abuse', [
    ['Những vùng nào trên cơ thể là vùng riêng tư, không ai được tự ý chạm vào?|Which parts of your body are private?','Vùng được che bởi đồ lót, đồ bơi|The parts covered by underwear or swimwear',['Bàn tay|The hands','Mái tóc|The hair','Bàn chân|The feet']],
    ['Có người chạm vào cơ thể làm em khó chịu, em nên làm gì?|Someone touches you in a way that feels wrong. What should you do?','Nói "Không!", bỏ đi và kể ngay với người lớn tin cậy|Say "No!", leave and tell a trusted adult at once',['Im lặng chịu đựng|Stay silent','Giữ bí mật như họ dặn|Keep it secret as told','Tự trách mình|Blame yourself']],
    ['Người lạ cho quà và rủ em đi cùng, em làm gì?|A stranger offers a gift and asks you to go with them. What do you do?','Từ chối, đi về nơi đông người và báo người lớn|Refuse, go to where people are and tell an adult',['Nhận quà rồi đi theo|Take it and go','Lên xe của họ|Get in their car','Cho họ địa chỉ nhà|Give your address']],
    ['Số điện thoại Tổng đài Quốc gia Bảo vệ Trẻ em là số nào?|What is the National Child Protection Hotline in Viet Nam?','111',['113','114','115']],
    ['Nếu một bạn nhỏ bị xâm hại, đó là lỗi của ai?|If a child is abused, whose fault is it?','Của người gây ra, không phải lỗi của bạn nhỏ|The abuser\'s, never the child\'s',['Của bạn nhỏ|The child\'s','Của bạn bè bạn ấy|The child\'s friends\'','Không ai có lỗi|Nobody\'s']],
    ['Ai có thể là người em tin cậy để kể khi gặp chuyện không an toàn?|Who can you tell when something unsafe happens?','Bố mẹ, thầy cô, người thân đáng tin|Parents, teachers, trusted relatives',['Người lạ trên mạng|A stranger online','Không ai cả|Nobody','Người vừa quen ngoài đường|Someone you just met']],
    ['Việc nào giúp em an toàn hơn?|Which keeps you safer?','Không đi một mình nơi vắng, tối; nói cho bố mẹ biết em đi đâu|Avoid lonely dark places and tell your parents where you go',['Đi nhờ xe người lạ|Hitch a ride with strangers','Ở một mình với người lạ trong phòng kín|Be alone with a stranger in a closed room','Giữ kín mọi chuyện|Keep everything secret']]]),
  bank('An toàn và tiết kiệm năng lượng|Using energy safely and wisely', [
    ['Việc nào gây nguy hiểm về điện?|Which is dangerous with electricity?','Chọc que vào ổ điện, chạm dây điện hở|Poking sockets or touching bare wires',['Rút phích cắm khi tay khô|Unplugging with dry hands','Tắt đèn khi ra ngoài|Turning lights off','Báo người lớn khi dây điện đứt|Telling an adult about a broken wire']],
    ['Thấy dây điện đứt rơi xuống đường, em làm gì?|You see a power line fallen on the road. What do you do?','Tránh xa và báo ngay cho người lớn|Keep away and tell an adult at once',['Nhặt lên xem|Pick it up','Lấy que khều chơi|Poke it with a stick','Bước qua nhanh|Step over it quickly']],
    ['Mạch điện đơn giản để bóng đèn sáng cần những gì?|What does a simple circuit need to light a bulb?','Pin, dây dẫn, bóng đèn nối thành mạch kín|A battery, wires and a bulb in a closed loop',['Chỉ cần bóng đèn|Only a bulb','Pin và sợi chỉ|A battery and thread','Bóng đèn và thước nhựa|A bulb and a plastic ruler']],
    ['Cái công tắc trong mạch điện dùng để làm gì?|What does a switch do in a circuit?','Đóng, ngắt dòng điện|Turns the current on and off',['Tạo ra điện|Makes electricity','Làm dây ngắn lại|Shortens the wire','Làm pin đầy lại|Recharges the battery']],
    ['Cách nào là tiết kiệm điện?|Which saves electricity?','💡 Tắt đèn, quạt khi ra khỏi phòng|💡 Switch off lights and fans when you leave',['Mở tủ lạnh thật lâu|Keep the fridge open','Bật ti vi cả ngày|Leave the TV on all day','Bật đèn ban ngày khi phòng đủ sáng|Use lights in a bright room']],
    ['Đun nấu bằng bếp ga, cần chú ý gì?|What must you remember with a gas cooker?','Khoá ga sau khi nấu, không để vật dễ cháy gần bếp|Turn the gas off afterwards and keep things that burn away',['Để bếp cháy rồi đi chơi|Leave it burning and go out','Để giấy vụn cạnh bếp|Keep paper by the cooker','Ngửi thấy mùi ga vẫn bật lửa|Strike a light when you smell gas']],
    ['Năng lượng nào sau đây khi dùng ít gây ô nhiễm?|Which energy causes little pollution?','☀️ Mặt trời, gió, nước chảy|☀️ Sun, wind and flowing water',['Than đá|Coal','Dầu mỏ|Oil','Củi, rơm rạ|Firewood and straw']],
    ['Vì sao phải tiết kiệm than, dầu mỏ, khí đốt?|Why must we save coal, oil and gas?','Vì chúng có hạn và khi đốt gây ô nhiễm|They will run out and burning them pollutes',['Vì chúng vô tận|They never run out','Vì chúng rất nhẹ|They are light','Vì không ai cần dùng|Nobody needs them']]]),
  bank('Con người và môi trường|People and the environment', [
    ['Môi trường cho con người những gì?|What does the environment give people?','Không khí, nước, thức ăn, nơi ở, nguyên liệu|Air, water, food, shelter and materials',['Chỉ có rác|Only rubbish','Không cho gì cả|Nothing','Chỉ có tiếng ồn|Only noise']],
    ['Việc nào làm ô nhiễm không khí?|What pollutes the air?','Khói nhà máy, khói xe, đốt rác|Factory smoke, traffic fumes and burning rubbish',['Trồng cây|Planting trees','Đi xe đạp|Cycling','Dùng điện mặt trời|Using solar power']],
    ['Chặt phá rừng bừa bãi gây hậu quả gì?|What does cutting down forests cause?','Lũ lụt, xói mòn đất, động vật mất nơi ở|Floods, soil erosion and animals losing homes',['Không khí sạch hơn|Cleaner air','Nhiều thú rừng hơn|More wild animals','Đất tốt hơn|Better soil']],
    ['Em có thể làm gì để giảm rác thải nhựa?|How can you cut down plastic waste?','Dùng bình nước, túi vải dùng nhiều lần|Use a refillable bottle and cloth bags',['Dùng túi ni lông một lần|Use throw-away bags','Vứt chai nhựa xuống sông|Throw bottles in the river','Đốt nhựa ở sân|Burn plastic in the yard']],
    ['Phân loại rác tại nhà để làm gì?|Why sort rubbish at home?','Để tái chế và xử lí rác tốt hơn|So it can be recycled and treated properly',['Để rác nhiều thêm|To make more rubbish','Để tốn thời gian|To waste time','Không để làm gì|For no reason']],
    ['Tài nguyên nào có thể cạn kiệt nếu dùng lãng phí?|Which resources may run out if wasted?','Nước sạch, rừng, khoáng sản|Clean water, forests and minerals',['Ánh sáng mặt trời|Sunlight','Gió|Wind','Sóng biển|Sea waves']],
    ['Việc nào góp phần bảo vệ môi trường?|Which helps protect the environment?','🌳 Trồng cây, tiết kiệm nước, đi bộ hoặc đi xe đạp|🌳 Plant trees, save water, walk or cycle',['🔥 Đốt rác|🔥 Burn rubbish','🚯 Xả rác ra đường|🚯 Litter the streets','✂️ Chặt cây|✂️ Cut down trees']]]),
  bank('Đất nước và con người Việt Nam|Viet Nam: the land and its people', [
    ['Việt Nam nằm ở khu vực nào của châu Á?|Which part of Asia is Viet Nam in?','Đông Nam Á|South-East Asia',['Tây Á|West Asia','Bắc Á|North Asia','Trung Á|Central Asia']],
    ['Phần đất liền nước ta giáp những nước nào?|Which countries border Viet Nam on land?','Trung Quốc, Lào, Cam-pu-chia|China, Laos and Cambodia',['Thái Lan, Nhật Bản|Thailand and Japan','Ấn Độ, Mi-an-ma|India and Myanmar','Hàn Quốc, Lào|South Korea and Laos']],
    ['Hai quần đảo lớn của Việt Nam ở Biển Đông là gì?|What are Viet Nam\'s two big archipelagos in the East Sea?','Hoàng Sa và Trường Sa|Hoang Sa and Truong Sa',['Cát Bà và Phú Quốc|Cat Ba and Phu Quoc','Côn Đảo và Lý Sơn|Con Dao and Ly Son','Cô Tô và Bạch Long Vĩ|Co To and Bach Long Vi']],
    ['Quốc kì Việt Nam có đặc điểm gì?|What does the flag of Viet Nam look like?','🇻🇳 Nền đỏ, ở giữa có ngôi sao vàng năm cánh|🇻🇳 Red with a five-pointed yellow star',['Nền xanh, sao trắng|Blue with a white star','Ba sọc ngang|Three stripes','Nền trắng, chấm đỏ|White with a red dot']],
    ['Quốc ca của nước ta là bài hát nào?|What is the national anthem of Viet Nam?','Tiến quân ca|Tien Quan Ca',['Lên đàn|Len Dan','Quốc tế ca|The Internationale','Nối vòng tay lớn|Noi Vong Tay Lon']],
    ['Nước ta có bao nhiêu dân tộc?|How many ethnic groups does Viet Nam have?','54',['45','36','64']],
    ['Dân tộc nào có số dân đông nhất nước ta?|Which ethnic group is the largest in Viet Nam?','Kinh|Kinh',['Tày|Tay','Thái|Thai','Mường|Muong']],
    ['Khí hậu nước ta là khí hậu gì?|What is Viet Nam\'s climate?','Nhiệt đới gió mùa|Tropical monsoon',['Ôn đới lạnh|Cold temperate','Hàn đới|Polar','Hoang mạc|Desert']],
    ['Khoảng mấy phần diện tích đất liền nước ta là đồi núi?|About how much of Viet Nam\'s land is hills and mountains?','Khoảng ba phần tư|About three quarters',['Khoảng một phần tư|About one quarter','Một nửa|Half','Không có đồi núi|None']]]),
  bank('Những quốc gia đầu tiên, đấu tranh giành độc lập|The first states and the fight for independence', [
    ['Nhà nước đầu tiên của nước ta có tên là gì?|What was the first state of Viet Nam called?','Văn Lang|Van Lang',['Đại Việt|Dai Viet','Âu Lạc|Au Lac','Vạn Xuân|Van Xuan']],
    ['Ai đứng đầu nước Văn Lang?|Who ruled Van Lang?','Vua Hùng|The Hung Kings',['An Dương Vương|An Duong Vuong','Ngô Quyền|Ngo Quyen','Lý Thái Tổ|Ly Thai To']],
    ['An Dương Vương lập ra nước nào và xây thành gì?|Which state did An Duong Vuong found and which citadel did he build?','Nước Âu Lạc, thành Cổ Loa|Au Lac and Co Loa citadel',['Nước Văn Lang, thành Thăng Long|Van Lang and Thang Long','Nước Đại Việt, thành Huế|Dai Viet and Hue','Nước Chăm-pa, thành Đồ Bàn|Champa and Do Ban']],
    ['Vương quốc cổ nào từng ở vùng Nam Bộ, nổi tiếng với di chỉ Óc Eo?|Which ancient kingdom in the South is known for the Oc Eo site?','Phù Nam|Funan',['Chăm-pa|Champa','Văn Lang|Van Lang','Âu Lạc|Au Lac']],
    ['Đền tháp Mỹ Sơn là di sản của vương quốc cổ nào?|My Son Sanctuary belongs to which ancient kingdom?','Chăm-pa|Champa',['Phù Nam|Funan','Văn Lang|Van Lang','Đại Việt|Dai Viet']],
    ['Khởi nghĩa Hai Bà Trưng nổ ra vào năm nào?|When did the Trung Sisters rise up?','Năm 40|40 AD',['Năm 938|938','Năm 1010|1010','Năm 248|248']],
    ['Ai lãnh đạo nhân dân đánh tan quân Nam Hán trên sông Bạch Đằng năm 938?|Who defeated the Southern Han on the Bach Dang River in 938?','Ngô Quyền|Ngo Quyen',['Lý Thường Kiệt|Ly Thuong Kiet','Trần Hưng Đạo|Tran Hung Dao','Lê Lợi|Le Loi']],
    ['Ngô Quyền dùng kế gì để thắng giặc trên sông Bạch Đằng?|How did Ngo Quyen win on the Bach Dang River?','Cắm cọc gỗ nhọn dưới lòng sông, lợi dụng thuỷ triều|Sharp stakes in the river bed, using the tide',['Dùng voi chiến|War elephants','Đắp thành đất|Earth walls','Dùng súng thần công|Cannons']],
    ['Chiến thắng Bạch Đằng năm 938 có ý nghĩa gì?|What did the 938 Bach Dang victory mean?','Chấm dứt hơn một nghìn năm Bắc thuộc, mở ra thời kì độc lập|It ended over a thousand years of northern rule',['Mở đầu thời Bắc thuộc|It began northern rule','Lập ra nước Văn Lang|It founded Van Lang','Dời đô ra Thăng Long|It moved the capital']]]),
  bank('Thời Lý, Trần, Lê, Nguyễn|The Ly, Tran, Le and Nguyen dynasties', [
    ['Ai chỉ huy quân dân nhà Lý chống quân Tống trên phòng tuyến sông Như Nguyệt?|Who led the Ly army against the Song on the Nhu Nguyet River?','Lý Thường Kiệt|Ly Thuong Kiet',['Trần Quốc Toản|Tran Quoc Toan','Nguyễn Huệ|Nguyen Hue','Đinh Bộ Lĩnh|Dinh Bo Linh']],
    ['Quân dân nhà Trần mấy lần đánh thắng quân Mông – Nguyên?|How many times did the Tran defeat the Mongol invaders?','Ba lần|Three times',['Một lần|Once','Hai lần|Twice','Năm lần|Five times']],
    ['Ai là tác giả "Hịch tướng sĩ" thời Trần?|Who wrote the "Proclamation to the Officers" in the Tran period?','Trần Hưng Đạo (Trần Quốc Tuấn)|Tran Hung Dao',['Nguyễn Trãi|Nguyen Trai','Lý Thường Kiệt|Ly Thuong Kiet','Chu Văn An|Chu Van An']],
    ['Ai lãnh đạo khởi nghĩa Lam Sơn đánh đuổi quân Minh?|Who led the Lam Son uprising against the Ming?','Lê Lợi|Le Loi',['Quang Trung|Quang Trung','Ngô Quyền|Ngo Quyen','Lý Bí|Ly Bi']],
    ['"Bình Ngô đại cáo" do ai viết?|Who wrote the "Great Proclamation on the Pacification of the Wu"?','Nguyễn Trãi|Nguyen Trai',['Nguyễn Du|Nguyen Du','Trần Hưng Đạo|Tran Hung Dao','Lê Thánh Tông|Le Thanh Tong']],
    ['Mùa xuân năm 1789, vua Quang Trung đại phá quân xâm lược nào?|In spring 1789, which invaders did King Quang Trung defeat?','Quân Thanh|The Qing',['Quân Tống|The Song','Quân Minh|The Ming','Quân Nam Hán|The Southern Han']],
    ['Kinh đô của Triều Nguyễn đặt ở đâu?|Where was the Nguyen dynasty\'s capital?','Phú Xuân (Huế)|Phu Xuan (Hue)',['Thăng Long|Thang Long','Hoa Lư|Hoa Lu','Cổ Loa|Co Loa']],
    ['Thầy giáo nổi tiếng thời Trần, được tôn là "Vạn thế sư biểu", là ai?|Which famous Tran-era teacher is honoured as the "teacher of all ages"?','Chu Văn An|Chu Van An',['Lương Thế Vinh|Luong The Vinh','Mạc Đĩnh Chi|Mac Dinh Chi','Lê Quý Đôn|Le Quy Don']],
    ['Triều đại phong kiến cuối cùng ở nước ta là triều nào?|Which was the last royal dynasty of Viet Nam?','Triều Nguyễn|The Nguyen',['Triều Lý|The Ly','Triều Trần|The Tran','Triều Hậu Lê|The Later Le']]]),
  bank('Việt Nam từ năm 1945 đến nay|Viet Nam from 1945 to today', [
    ['Cách mạng tháng Tám thành công vào năm nào?|In which year did the August Revolution succeed?','Năm 1945|1945',['Năm 1954|1954','Năm 1975|1975','Năm 1930|1930']],
    ['Ngày 2 tháng 9 năm 1945, Bác Hồ đọc Tuyên ngôn Độc lập ở đâu?|Where did Uncle Ho read the Declaration of Independence on 2 September 1945?','Quảng trường Ba Đình, Hà Nội|Ba Dinh Square, Ha Noi',['Bến Nhà Rồng|Nha Rong Wharf','Kinh thành Huế|Hue Citadel','Đền Hùng|The Hung Kings\' Temple']],
    ['Ngày Quốc khánh của nước ta là ngày nào?|When is Viet Nam\'s National Day?','Ngày 2 tháng 9|2 September',['Ngày 30 tháng 4|30 April','Ngày 19 tháng 5|19 May','Ngày 1 tháng 5|1 May']],
    ['Chiến thắng Điện Biên Phủ diễn ra vào năm nào?|When was the victory at Dien Bien Phu?','Năm 1954|1954',['Năm 1945|1945','Năm 1968|1968','Năm 1975|1975']],
    ['Ai là Tổng chỉ huy chiến dịch Điện Biên Phủ?|Who commanded the Dien Bien Phu campaign?','Đại tướng Võ Nguyên Giáp|General Vo Nguyen Giap',['Trần Hưng Đạo|Tran Hung Dao','Lê Lợi|Le Loi','Kim Đồng|Kim Dong']],
    ['Miền Nam được giải phóng, đất nước thống nhất vào ngày nào?|On which day was the South liberated and the country reunified?','Ngày 30 tháng 4 năm 1975|30 April 1975',['Ngày 2 tháng 9 năm 1945|2 September 1945','Ngày 7 tháng 5 năm 1954|7 May 1954','Ngày 19 tháng 8 năm 1945|19 August 1945']],
    ['Công cuộc Đổi mới đất nước bắt đầu từ năm nào?|When did the Doi Moi reforms begin?','Năm 1986|1986',['Năm 1975|1975','Năm 1995|1995','Năm 2000|2000']],
    ['Người anh hùng nhỏ tuổi nào làm liên lạc và là Đội trưởng đầu tiên của Đội?|Which young hero was a messenger and the first leader of the Young Pioneers?','Kim Đồng|Kim Dong',['Trần Quốc Toản|Tran Quoc Toan','Lê Văn Tám|Le Van Tam','Võ Thị Sáu|Vo Thi Sau']]]),
  bank('Láng giềng, châu lục, đại dương, văn minh thế giới|Neighbours, continents, oceans and world civilisations', [
    ['Nước láng giềng nào ở phía bắc Việt Nam?|Which neighbour lies north of Viet Nam?','Trung Quốc|China',['Lào|Laos','Cam-pu-chia|Cambodia','Thái Lan|Thailand']],
    ['Thủ đô của nước Lào là gì?|What is the capital of Laos?','Viêng Chăn|Vientiane',['Phnôm Pênh|Phnom Penh','Băng Cốc|Bangkok','Bắc Kinh|Beijing']],
    ['Đền Ăng-co Vát là công trình nổi tiếng của nước nào?|Angkor Wat is a famous monument in which country?','Cam-pu-chia|Cambodia',['Lào|Laos','Trung Quốc|China','Việt Nam|Viet Nam']],
    ['Vạn Lý Trường Thành là công trình của nước nào?|The Great Wall is in which country?','Trung Quốc|China',['Ấn Độ|India','Nhật Bản|Japan','Ai Cập|Egypt']],
    ['Việt Nam gia nhập Hiệp hội các quốc gia Đông Nam Á (ASEAN) năm nào?|When did Viet Nam join ASEAN?','Năm 1995|1995',['Năm 1975|1975','Năm 1986|1986','Năm 2007|2007']],
    ['Châu lục nào rộng nhất thế giới?|Which is the largest continent?','Châu Á|Asia',['Châu Âu|Europe','Châu Phi|Africa','Châu Đại Dương|Oceania']],
    ['Đại dương nào rộng nhất thế giới?|Which is the largest ocean?','🌊 Thái Bình Dương|🌊 The Pacific',['Đại Tây Dương|The Atlantic','Ấn Độ Dương|The Indian Ocean','Bắc Băng Dương|The Arctic Ocean']],
    ['Châu lục nào lạnh nhất, quanh năm băng tuyết phủ?|Which continent is the coldest, covered in ice all year?','Châu Nam Cực|Antarctica',['Châu Phi|Africa','Châu Mĩ|The Americas','Châu Á|Asia']],
    ['Hoang mạc Xa-ha-ra thuộc châu lục nào?|Which continent is the Sahara Desert in?','Châu Phi|Africa',['Châu Á|Asia','Châu Âu|Europe','Châu Mĩ|The Americas']],
    ['Kim tự tháp là công trình nổi tiếng của nền văn minh nào?|The pyramids belong to which civilisation?','Ai Cập cổ đại|Ancient Egypt',['Hy Lạp cổ đại|Ancient Greece','Chăm-pa|Champa','Phù Nam|Funan']],
    ['Thế vận hội Ô-lim-pích bắt nguồn từ nền văn minh nào?|Where did the Olympic Games begin?','Hy Lạp cổ đại|Ancient Greece',['Ai Cập cổ đại|Ancient Egypt','Trung Quốc cổ đại|Ancient China','Ấn Độ cổ đại|Ancient India']],
    ['Để xây dựng thế giới hoà bình, mỗi người cần làm gì?|What should everyone do to build a peaceful world?','Tôn trọng, đoàn kết, giải quyết bất đồng bằng thương lượng|Respect others, stand together and settle disputes by talking',['Gây gổ, đánh nhau|Fight','Coi thường dân tộc khác|Look down on other peoples','Chỉ lo cho riêng mình|Care only about yourself']]]),
  bank('Tin học: tìm kiếm, tổ chức thông tin và lập trình|Computing: searching, organising and coding', [
    ['Muốn tìm thông tin chính xác hơn trên Internet, em nên làm gì?|How do you get better search results?','Dùng từ khoá rõ ràng, ngắn gọn|Use clear, short keywords',['Gõ thật nhiều chữ bất kì|Type lots of random words','Không gõ gì cả|Type nothing','Chỉ gõ một chữ cái|Type one letter']],
    ['Thư mục trên máy tính dùng để làm gì?|What are folders on a computer for?','📁 Sắp xếp, lưu giữ các tệp cho dễ tìm|📁 Keeping files organised and easy to find',['Làm máy chạy nhanh hơn|Making the computer faster','Phát nhạc|Playing music','Kết nối Internet|Connecting to the Internet']],
    ['Thư mục nằm trong một thư mục khác gọi là gì?|What is a folder inside another folder called?','Thư mục con|A subfolder',['Tệp|A file','Màn hình nền|The desktop','Thùng rác|The recycle bin']],
    ['Chép bài viết, hình ảnh của người khác rồi nhận là của mình là việc thế nào?|Copying someone\'s writing or pictures and saying they are yours is…','Sai, vi phạm bản quyền|Wrong, it breaks copyright',['Đúng, nên làm|Right','Bình thường|Normal','Rất sáng tạo|Very creative']],
    ['Khi dùng hình ảnh, bài viết của người khác trong bài làm, em nên làm gì?|What should you do when you use other people\'s pictures or text?','Ghi rõ nguồn và tên tác giả|Give the source and the author',['Xoá tên tác giả|Remove the author\'s name','Nói là mình làm|Say you made it','Không cần làm gì|Nothing']],
    ['Trong phần mềm soạn thảo, in đậm chữ là làm cho chữ thế nào?|In a word processor, what does bold do?','Nét chữ dày và đậm hơn|Makes the letters thicker and darker',['Chữ nghiêng đi|Slants the letters','Chữ có gạch chân|Underlines them','Chữ biến mất|Hides them']],
    ['Trong lập trình, "lặp" nghĩa là gì?|In coding, what does a "loop" do?','🔁 Làm lại một nhóm lệnh nhiều lần|🔁 Repeats a set of commands',['Xoá chương trình|Deletes the program','Dừng chương trình|Stops the program','Đổi màu nhân vật|Changes a colour']],
    ['Khối lệnh "Nếu … thì …" dùng để làm gì?|What does an "If … then …" block do?','Chỉ thực hiện lệnh khi điều kiện đúng|Runs commands only when a condition is true',['Lặp mãi mãi|Loops forever','Phát âm thanh|Plays a sound','Lưu chương trình|Saves the program']],
    ['Trong chương trình, biến dùng để làm gì?|What is a variable used for in a program?','Lưu một giá trị có thể thay đổi, ví dụ điểm số|Storing a value that can change, such as a score',['Vẽ hình nền|Drawing the background','Tắt máy tính|Shutting down','Nối mạng|Connecting to a network']],
    ['Chương trình chạy sai, em nên làm gì?|Your program does not work. What do you do?','Xem lại từng lệnh để tìm và sửa lỗi|Check each command to find and fix the bug',['Xoá hết làm lại ngay|Delete everything at once','Bỏ luôn|Give up','Tắt máy|Turn off the computer']]]),
  bank('Công nghệ: sáng chế, thiết kế và mô hình|Technology: inventions, design and models', [
    ['Công nghệ giúp gì cho đời sống con người?|How does technology help our lives?','Làm việc nhanh hơn, tiện lợi hơn|It makes work faster and easier',['Làm mọi việc chậm đi|It slows everything down','Không giúp gì|It does not help','Chỉ để trang trí|It is only for decoration']],
    ['Điện thoại được sáng chế bởi ai?|Who invented the telephone?','A-lếch-xan-đơ Gra-ham Beo|Alexander Graham Bell',['Tô-mát Ê-đi-xơn|Thomas Edison','Anh em nhà Rai|The Wright brothers','Giêm Oát|James Watt']],
    ['Anh em nhà Rai nổi tiếng với sáng chế nào?|What are the Wright brothers famous for?','✈️ Máy bay|✈️ The aeroplane',['🚂 Tàu hoả|🚂 The train','💡 Bóng đèn|💡 The light bulb','📞 Điện thoại|📞 The telephone']],
    ['Các bước chính để thiết kế một sản phẩm là gì?|What are the main steps in designing a product?','Hình thành ý tưởng → vẽ phác thảo → làm mẫu → thử và sửa|Idea → sketch → model → test and improve',['Làm ngay không cần nghĩ|Build with no plan','Chỉ vẽ rồi thôi|Only draw','Mua về là xong|Just buy one']],
    ['Khi dùng điện thoại, em cần chú ý gì?|What must you remember when using a phone?','Dùng đúng lúc, đúng chỗ; không dùng khi đang sạc|Use it at the right time and place, not while it is charging',['Dùng suốt đêm|Use it all night','Vừa đi đường vừa xem|Watch while crossing the road','Nghe người lạ gọi rủ đi chơi|Agree to meet unknown callers']],
    ['Cần gọi cấp cứu y tế, em gọi số nào?|Which number do you call for an ambulance in Viet Nam?','115',['113','114','111']],
    ['Tủ lạnh dùng để làm gì?|What is a fridge for?','Bảo quản thực phẩm ở nhiệt độ thấp|Keeping food at a low temperature',['Sưởi ấm thức ăn|Heating food','Giặt quần áo|Washing clothes','Lọc nước|Filtering water']],
    ['Ngăn đá tủ lạnh dùng để làm gì?|What is the freezer for?','Giữ thịt, cá được lâu và làm đá|Keeping meat and fish longer and making ice',['Để rau sống ăn ngay|Fresh salad','Để chai thuỷ tinh đầy nước|Full glass bottles','Để trứng tươi|Fresh eggs']],
    ['Mô hình xe điện chạy bằng pin cần những bộ phận chính nào?|What main parts does a battery car model need?','Pin, động cơ, công tắc, bánh xe|A battery, a motor, a switch and wheels',['Chỉ cần bánh xe|Only wheels','Bóng đèn và giấy|A bulb and paper','Nam châm và đất sét|A magnet and clay']],
    ['Máy phát điện gió biến năng lượng gì thành điện?|What energy does a wind turbine turn into electricity?','Năng lượng gió|Wind energy',['Năng lượng than|Coal energy','Năng lượng xăng|Petrol energy','Năng lượng thức ăn|Food energy']],
    ['Tấm pin mặt trời hoạt động tốt nhất khi nào?|When does a solar panel work best?','☀️ Khi có nắng chiếu trực tiếp|☀️ In direct sunlight',['🌙 Ban đêm|🌙 At night','🌧️ Khi mưa to|🌧️ In heavy rain','Khi đặt trong hộp kín|Inside a closed box']]]),
];
SCI[5].push(...SCI5_Y);
/* LỚP 6 bổ sung (CT 2018): Khoa học tự nhiên (mở đầu – an toàn phòng thực hành, phép đo, oxygen – không khí, vật liệu – nhiên liệu – lương thực, hỗn hợp – tách chất,
   từ tế bào đến cơ thể, đa dạng thế giới sống, lực, năng lượng, Trái Đất và bầu trời), Lịch sử và Địa lí (thời gian lịch sử – xã hội nguyên thuỷ, xã hội cổ đại,
   Văn Lang – Âu Lạc, thời Bắc thuộc, bản đồ, Trái Đất, khí hậu – nước – đất – sinh vật), Tin học, Công nghệ, Giáo dục công dân. */
const SCI6_Y = [
  bank('Mở đầu khoa học tự nhiên, an toàn phòng thực hành|Introducing science and lab safety', [
    ['Khoa học tự nhiên nghiên cứu điều gì?|What does natural science study?','Các sự vật, hiện tượng, quy luật của tự nhiên|Things, phenomena and laws of nature',['Cách viết văn hay|How to write well','Lịch sử các triều đại|The history of dynasties','Luật giao thông|Traffic laws']],
    ['Vật nào là vật sống?|Which one is a living thing?','Cây lúa|A rice plant',['Hòn đá|A stone','Cái bàn|A table','Chiếc xe đạp|A bicycle']],
    ['Dấu hiệu nào chỉ vật sống mới có?|Which feature do only living things have?','Lớn lên và sinh sản|Growing and reproducing',['Có màu sắc|Having a colour','Có khối lượng|Having mass','Chiếm chỗ trong không gian|Taking up space']],
    ['Vào phòng thực hành, em phải làm gì trước tiên?|What must you do first in the laboratory?','Đọc kĩ nội quy và nghe thầy cô hướng dẫn|Read the rules and follow the teacher\'s instructions',['Nếm thử hoá chất|Taste the chemicals','Tự ý trộn các chất|Mix substances as you like','Chạy nhảy cho vui|Run around for fun']],
    ['Vì sao không được ăn uống trong phòng thực hành?|Why must you not eat or drink in the lab?','Thức ăn có thể dính hoá chất độc hại|Food may pick up harmful chemicals',['Vì sẽ bị béo|It makes you fat','Vì tốn thời gian|It wastes time','Vì đồ ăn không ngon|The food is not tasty']],
    ['Muốn quan sát tế bào thực vật, em dùng dụng cụ nào?|Which tool do you use to see plant cells?','Kính hiển vi|A microscope',['Thước kẻ|A ruler','Cân đồng hồ|A dial scale','Nhiệt kế|A thermometer']],
    ['Kính lúp dùng để làm gì?|What is a magnifying glass for?','Nhìn rõ hơn các vật nhỏ như con kiến, vân tay|Seeing small things such as ants and fingerprints more clearly',['Đo nhiệt độ|Measuring temperature','Nhìn các ngôi sao rất xa|Looking at very distant stars','Cân khối lượng|Weighing things']],
    ['Khi hoá chất dính vào tay, em nên làm gì ngay?|What should you do at once if a chemical gets on your hand?','Rửa dưới vòi nước sạch và báo thầy cô|Rinse under clean running water and tell the teacher',['Lau vào áo|Wipe it on your shirt','Để yên cho khô|Let it dry','Giấu không cho ai biết|Hide it from everyone']],
    ['Biển cảnh báo hình tam giác đều, viền đen, nền vàng trong phòng thực hành báo điều gì?|What does a yellow triangle sign with a black border mean in the lab?','Cảnh báo nguy hiểm|A hazard warning',['Chỉ dẫn lối thoát hiểm|An exit direction','Việc bắt buộc phải làm|Something you must do','Nơi được ăn uống|A place for eating']]]),
  bank('Các phép đo: chiều dài, khối lượng, thời gian, nhiệt độ|Measuring length, mass, time and temperature', [
    ['Đơn vị đo chiều dài chính thức ở nước ta là gì?|What is the official unit of length in Viet Nam?','Mét (m)|Metre (m)',['Ki-lô-gam (kg)|Kilogram (kg)','Giây (s)|Second (s)','Lít (l)|Litre (l)']],
    ['Giới hạn đo (GHĐ) của thước là gì?|What is the measuring range of a ruler?','Độ dài lớn nhất ghi trên thước|The greatest length marked on it',['Độ dài giữa hai vạch chia liên tiếp|The length between two neighbouring marks','Chiều rộng của thước|The width of the ruler','Khối lượng của thước|The mass of the ruler']],
    ['Độ chia nhỏ nhất (ĐCNN) của thước là gì?|What is the smallest division of a ruler?','Độ dài giữa hai vạch chia liên tiếp|The length between two neighbouring marks',['Độ dài lớn nhất ghi trên thước|The greatest length marked on it','Độ dày của thước|The thickness of the ruler','Số vạch trên thước|The number of marks']],
    ['Để đo khối lượng một túi gạo, em dùng dụng cụ nào?|Which tool measures the mass of a bag of rice?','Cân|A scale',['Thước dây|A tape measure','Đồng hồ bấm giây|A stopwatch','Nhiệt kế|A thermometer']],
    ['Đơn vị đo thời gian trong hệ đo lường chính thức là gì?|What is the official unit of time?','Giây (s)|Second (s)',['Mét (m)|Metre (m)','Độ C (°C)|Degree Celsius (°C)','Ki-lô-gam (kg)|Kilogram (kg)']],
    ['Để đo thời gian một bạn chạy 60 m, em dùng gì?|What do you use to time a 60 m run?','Đồng hồ bấm giây|A stopwatch',['Lịch treo tường|A wall calendar','Thước cuộn|A tape measure','Cân y tế|A medical scale']],
    ['Nhiệt kế hoạt động dựa trên hiện tượng nào?|What is a liquid thermometer based on?','Chất lỏng nở ra khi nóng lên|Liquids expand when heated',['Chất lỏng đổi màu khi nóng|Liquids change colour when heated','Chất rắn tan trong nước|Solids dissolve in water','Ánh sáng truyền thẳng|Light travels in straight lines']],
    ['Trong thang nhiệt độ Celsius, nước đá đang tan ở bao nhiêu độ?|On the Celsius scale, at what temperature does ice melt?','0 °C',['100 °C','37 °C','10 °C']],
    ['Khi đọc kết quả đo bằng thước, mắt phải đặt thế nào?|How should you place your eye when reading a ruler?','Nhìn vuông góc với cạnh thước ở đầu kia của vật|Look straight at the mark, at right angles to the ruler',['Nhìn chéo từ bên trái|Look at a slant from the left','Nhìn chéo từ bên phải|Look at a slant from the right','Nhìn từ xa|Look from far away']],
    ['Trước khi đo, vì sao cần ước lượng độ dài cần đo?|Why should you estimate the length before measuring?','Để chọn thước có GHĐ và ĐCNN phù hợp|To choose a ruler with a suitable range and division',['Để khỏi phải đo|So you need not measure','Để thước nhẹ hơn|To make the ruler lighter','Để đo nhanh mà sai|To measure fast but wrongly']]]),
  bank('Oxygen và không khí|Oxygen and air', [
    ['Trong không khí, khí nào chiếm thể tích nhiều nhất?|Which gas takes up the most volume in air?','Nitrogen (khoảng 78%)|Nitrogen (about 78%)',['Oxygen|Oxygen','Carbon dioxide|Carbon dioxide','Hơi nước|Water vapour']],
    ['Oxygen chiếm khoảng bao nhiêu phần thể tích không khí?|About what fraction of air by volume is oxygen?','Khoảng 21%|About 21%',['Khoảng 78%|About 78%','Khoảng 1%|About 1%','Khoảng 50%|About 50%']],
    ['Oxygen có vai trò gì với sự sống?|What does oxygen do for living things?','Duy trì sự hô hấp|It supports breathing',['Làm thức ăn có vị ngọt|It makes food sweet','Làm nước đóng băng|It freezes water','Tạo ra ánh sáng|It makes light']],
    ['Oxygen có vai trò gì với sự cháy?|What does oxygen do for burning?','Duy trì sự cháy|It keeps things burning',['Dập tắt sự cháy|It puts fires out','Làm vật không cháy được|It stops things from burning','Không liên quan|Nothing']],
    ['Ở điều kiện thường, oxygen có tính chất nào?|What is oxygen like at room conditions?','Không màu, không mùi, không vị|No colour, no smell, no taste',['Màu vàng, mùi hắc|Yellow with a sharp smell','Màu xanh, vị ngọt|Blue and sweet','Màu nâu, mùi khét|Brown with a burnt smell']],
    ['Việc nào gây ô nhiễm không khí?|Which activity pollutes the air?','Đốt rơm rạ, rác thải ngoài trời|Burning straw and rubbish outdoors',['Trồng thêm cây xanh|Planting more trees','Đi xe đạp|Riding a bike','Dùng năng lượng mặt trời|Using solar energy']],
    ['Việc nào giúp bảo vệ không khí trong lành?|Which action helps keep the air clean?','Trồng và chăm sóc cây xanh|Planting and looking after trees',['Đốt rác trong vườn|Burning rubbish in the garden','Dùng nhiều xe máy cũ, xả khói đen|Using old smoky motorbikes','Chặt rừng|Cutting down forests']],
    ['Vì sao phải mở cửa cho thoáng khi đun bếp than?|Why must a room be well aired when burning coal?','Để đủ oxygen và thoát khí độc|To bring in oxygen and let poisonous gas out',['Để bếp mau tắt|So the stove goes out fast','Để phòng ấm hơn|To make the room warmer','Để tiết kiệm than|To save coal']]]),
  bank('Vật liệu, nhiên liệu, nguyên liệu, lương thực – thực phẩm|Materials, fuels, raw materials and food', [
    ['Vật liệu nào dẫn điện tốt?|Which material conducts electricity well?','Kim loại (đồng, nhôm)|Metals (copper, aluminium)',['Cao su|Rubber','Nhựa|Plastic','Gỗ khô|Dry wood']],
    ['Vì sao tay cầm của nồi, chảo thường làm bằng nhựa hoặc gỗ?|Why are pan handles often made of plastic or wood?','Vì chúng dẫn nhiệt kém, cầm không bị bỏng|They conduct heat poorly, so you do not get burnt',['Vì chúng dẫn nhiệt tốt|They conduct heat well','Vì chúng nặng|They are heavy','Vì chúng dẫn điện tốt|They conduct electricity well']],
    ['Chất nào là nhiên liệu?|Which one is a fuel?','Xăng|Petrol',['Cát|Sand','Thuỷ tinh|Glass','Nước|Water']],
    ['Đá vôi là nguyên liệu chính để sản xuất gì?|Limestone is the main raw material for making…','Xi măng, vôi|Cement and lime',['Giấy|Paper','Vải|Cloth','Xăng|Petrol']],
    ['Vì sao nên dùng nhiên liệu tiết kiệm, hiệu quả?|Why should we use fuel sparingly and well?','Vì nhiên liệu hoá thạch có hạn và gây ô nhiễm khi đốt|Fossil fuels are limited and pollute when burnt',['Vì nhiên liệu không bao giờ hết|Fuel never runs out','Vì nhiên liệu không cháy được|Fuel cannot burn','Vì nhiên liệu rất nhẹ|Fuel is very light']],
    ['Nhóm thức ăn nào giàu tinh bột?|Which foods are rich in starch?','Gạo, ngô, khoai|Rice, maize, potatoes',['Thịt, cá, trứng|Meat, fish, eggs','Dầu, mỡ|Oil and fat','Rau, quả|Vegetables and fruit']],
    ['Chất đạm (protein) có nhiều trong thức ăn nào?|Which foods have plenty of protein?','Thịt, cá, trứng, đậu|Meat, fish, eggs, beans',['Gạo, bánh mì|Rice and bread','Dầu ăn|Cooking oil','Đường|Sugar']],
    ['Cách nào giúp bảo quản thực phẩm tươi lâu hơn?|Which way keeps fresh food longer?','Để trong tủ lạnh|Keeping it in the fridge',['Để ngoài nắng|Leaving it in the sun','Để chỗ ẩm ướt|Keeping it somewhere damp','Mở nắp để ngoài trời|Leaving it uncovered outside']],
    ['Vật liệu nào có thể tái chế?|Which material can be recycled?','Giấy, nhựa, kim loại|Paper, plastic and metal',['Vỏ trứng|Eggshells','Thức ăn thừa|Leftover food','Lá cây khô|Dry leaves']]]),
  bank('Chất tinh khiết, hỗn hợp, tách chất|Pure substances, mixtures and separation', [
    ['Chất tinh khiết là gì?|What is a pure substance?','Chất chỉ gồm một chất duy nhất|A substance made of only one substance',['Hai chất trộn lẫn|Two substances mixed together','Chất có màu trắng|A white substance','Chất tan được trong nước|A substance that dissolves in water']],
    ['Thứ nào là hỗn hợp?|Which one is a mixture?','Nước muối|Salt water',['Nước cất|Distilled water','Khí oxygen|Oxygen gas','Đường tinh luyện|Refined sugar']],
    ['Hoà đường vào nước rồi khuấy đều, ta được gì?|What do you get when sugar is stirred into water?','Dung dịch|A solution',['Huyền phù|A suspension','Nhũ tương|An emulsion','Chất tinh khiết|A pure substance']],
    ['Trong nước đường, chất nào là dung môi?|In sugar water, which is the solvent?','Nước|Water',['Đường|Sugar','Cả hai|Both','Không có|Neither']],
    ['Nước phù sa (bùn lơ lửng trong nước) là gì?|Muddy river water (mud floating in water) is…','Huyền phù|A suspension',['Dung dịch|A solution','Chất tinh khiết|A pure substance','Nhũ tương|An emulsion']],
    ['Muốn tách cát ra khỏi nước, em dùng cách nào?|How do you separate sand from water?','Lọc|Filtering',['Cô cạn|Evaporating','Chiết|Using a separating funnel','Dùng nam châm|Using a magnet']],
    ['Muốn thu muối ăn từ nước muối, em dùng cách nào?|How do you get salt out of salt water?','Cô cạn (làm bay hơi nước)|Evaporating the water',['Lọc|Filtering','Chiết|Using a separating funnel','Dùng nam châm|Using a magnet']],
    ['Muốn tách dầu ăn ra khỏi nước, em dùng cách nào?|How do you separate cooking oil from water?','Chiết|Using a separating funnel',['Lọc|Filtering','Cô cạn|Evaporating','Dùng nam châm|Using a magnet']],
    ['Cách nào làm đường tan trong nước nhanh hơn?|What makes sugar dissolve faster in water?','Khuấy đều, dùng nước nóng, nghiền nhỏ đường|Stirring, using hot water, crushing the sugar',['Dùng nước đá|Using iced water','Để yên không khuấy|Leaving it unstirred','Dùng viên đường to|Using big lumps of sugar']]]),
  bank('Từ tế bào đến cơ thể|From cells to organisms', [
    ['Đơn vị cấu tạo nên mọi cơ thể sống là gì?|What is every living thing made of?','Tế bào|Cells',['Nguyên tử sắt|Iron atoms','Hạt cát|Grains of sand','Giọt nước|Drops of water']],
    ['Thành phần nào điều khiển mọi hoạt động sống của tế bào?|Which part controls the life of a cell?','Nhân (hoặc vùng nhân)|The nucleus (or nuclear region)',['Màng tế bào|The cell membrane','Thành tế bào|The cell wall','Không bào|The vacuole']],
    ['Tế bào thực vật có gì mà tế bào động vật không có?|What do plant cells have that animal cells lack?','Thành tế bào và lục lạp|A cell wall and chloroplasts',['Màng tế bào|A cell membrane','Nhân|A nucleus','Tế bào chất|Cytoplasm']],
    ['Lục lạp giúp cây làm việc gì?|What do chloroplasts help a plant do?','Quang hợp|Photosynthesis',['Hút nước|Take up water','Sinh sản|Reproduce','Rụng lá|Drop leaves']],
    ['Sinh vật nào là cơ thể đơn bào?|Which living thing has only one cell?','Trùng roi|Euglena',['Con mèo|A cat','Cây bàng|An almond tree','Con cá chép|A carp']],
    ['Nhờ đâu cơ thể đa bào lớn lên?|How does a many-celled body grow?','Tế bào lớn lên và phân chia|Cells grow and divide',['Tế bào ngừng hoạt động|Cells stop working','Tế bào biến mất|Cells disappear','Cơ thể hút không khí|The body takes in air']],
    ['Thứ tự nào đúng, từ nhỏ đến lớn?|Which order is right, from small to large?','Tế bào → mô → cơ quan → hệ cơ quan → cơ thể|Cell → tissue → organ → organ system → body',['Mô → tế bào → cơ thể → cơ quan → hệ cơ quan|Tissue → cell → body → organ → organ system','Cơ quan → mô → tế bào → cơ thể → hệ cơ quan|Organ → tissue → cell → body → organ system','Cơ thể → hệ cơ quan → mô → tế bào → cơ quan|Body → organ system → tissue → cell → organ']],
    ['Tim, mạch máu thuộc hệ cơ quan nào?|Which organ system do the heart and blood vessels belong to?','Hệ tuần hoàn|The circulatory system',['Hệ tiêu hoá|The digestive system','Hệ hô hấp|The respiratory system','Hệ thần kinh|The nervous system']],
    ['Tế bào vi khuẩn khác tế bào thực vật ở điểm nào?|How does a bacterial cell differ from a plant cell?','Chưa có nhân hoàn chỉnh (tế bào nhân sơ)|It has no true nucleus (a prokaryotic cell)',['Không có màng tế bào|It has no cell membrane','Lớn hơn rất nhiều|It is much larger','Không có tế bào chất|It has no cytoplasm']]]),
  bank('Đa dạng thế giới sống|The variety of living things', [
    ['Các bậc phân loại sinh vật từ nhỏ đến lớn bắt đầu bằng bậc nào?|Which is the smallest rank in classifying living things?','Loài|Species',['Giới|Kingdom','Ngành|Phylum','Lớp|Class']],
    ['Virus có đặc điểm nào?|What is true of viruses?','Chưa có cấu tạo tế bào, chỉ nhân lên trong tế bào vật chủ|They have no cells and multiply only inside host cells',['Là cơ thể đa bào|They are many-celled','Tự quang hợp được|They make food by photosynthesis','Nhìn thấy bằng mắt thường|They can be seen with the naked eye']],
    ['Bệnh nào do virus gây ra?|Which disease is caused by a virus?','Cúm|Flu',['Lao phổi|Tuberculosis','Sốt rét|Malaria','Hắc lào|Ringworm']],
    ['Vi khuẩn có ích được dùng để làm gì?|What are helpful bacteria used for?','Làm sữa chua, muối dưa|Making yoghurt and pickles',['Làm thức ăn bị ôi|Spoiling food','Gây bệnh lao|Causing tuberculosis','Làm gỉ sắt|Rusting iron']],
    ['Bệnh sốt rét do sinh vật nào gây ra?|What causes malaria?','Trùng sốt rét (nguyên sinh vật), do muỗi truyền|A protist carried by mosquitoes',['Virus cúm|The flu virus','Nấm mốc|Mould','Giun đũa|Roundworms']],
    ['Nấm khác thực vật ở điểm nào?|How do fungi differ from plants?','Không có diệp lục, không tự quang hợp|They have no chlorophyll and cannot photosynthesise',['Có hoa và quả|They have flowers and fruit','Có rễ, thân, lá thật|They have true roots, stems and leaves','Di chuyển được|They can move around']],
    ['Nhóm thực vật nào có hoa và quả?|Which plant group has flowers and fruit?','Hạt kín|Flowering plants (angiosperms)',['Rêu|Mosses','Dương xỉ|Ferns','Hạt trần|Conifers (gymnosperms)']],
    ['Cây thông thuộc nhóm thực vật nào?|Which group does a pine tree belong to?','Hạt trần|Gymnosperms',['Hạt kín|Angiosperms','Rêu|Mosses','Dương xỉ|Ferns']],
    ['Động vật nào là động vật không xương sống?|Which is an invertebrate?','Con mực|A squid',['Con ếch|A frog','Con chim sẻ|A sparrow','Con cá chép|A carp']],
    ['Lớp động vật nào nuôi con bằng sữa mẹ?|Which class of animals feeds its young on milk?','Thú (động vật có vú)|Mammals',['Chim|Birds','Bò sát|Reptiles','Lưỡng cư|Amphibians']],
    ['Việc nào giúp bảo vệ đa dạng sinh học?|What helps protect biodiversity?','Trồng rừng, không săn bắt động vật hoang dã|Planting forests and not hunting wild animals',['Phá rừng làm nương|Clearing forests for fields','Buôn bán thú quý hiếm|Trading rare animals','Xả rác xuống sông|Dumping rubbish in rivers']]]),
  bank('Lực trong đời sống|Forces in everyday life', [
    ['Lực là gì?|What is a force?','Tác dụng đẩy hoặc kéo của vật này lên vật khác|A push or pull of one object on another',['Khối lượng của vật|The mass of an object','Độ dài của vật|The length of an object','Nhiệt độ của vật|The temperature of an object']],
    ['Đơn vị đo lực là gì?|What is the unit of force?','Niutơn (N)|Newton (N)',['Ki-lô-gam (kg)|Kilogram (kg)','Mét (m)|Metre (m)','Giây (s)|Second (s)']],
    ['Dụng cụ nào dùng để đo lực?|Which tool measures force?','Lực kế|A force meter',['Nhiệt kế|A thermometer','Thước dây|A tape measure','Cân đĩa|A pan balance']],
    ['Lực có thể gây ra những kết quả nào?|What can a force do?','Làm vật thay đổi chuyển động hoặc biến dạng|Change an object\'s motion or its shape',['Làm vật đổi màu|Change an object\'s colour','Làm vật biến mất|Make an object vanish','Không gây ra gì|Nothing at all']],
    ['Lực nào là lực không tiếp xúc?|Which is a non-contact force?','Lực hút của nam châm lên đinh sắt|A magnet pulling an iron nail',['Lực tay đẩy xe|A hand pushing a cart','Lực chân đá bóng|A foot kicking a ball','Lực búa đóng đinh|A hammer hitting a nail']],
    ['Trọng lực là gì?|What is gravity (weight force)?','Lực hút của Trái Đất lên vật|The Earth\'s pull on an object',['Lực đẩy của gió|The push of the wind','Lực hút của nam châm|The pull of a magnet','Lực của lò xo|The force of a spring']],
    ['Trọng lực có phương và chiều thế nào?|In which direction does gravity act?','Phương thẳng đứng, chiều từ trên xuống|Vertically downwards',['Phương nằm ngang|Horizontally','Chiều từ dưới lên|Upwards','Theo mọi hướng|In every direction']],
    ['Lực ma sát xuất hiện ở đâu?|Where does friction appear?','Ở bề mặt tiếp xúc giữa hai vật|Where two surfaces touch',['Chỉ ở trong chân không|Only in a vacuum','Chỉ ở trên Mặt Trăng|Only on the Moon','Ở bên trong vật|Inside an object']],
    ['Trường hợp nào ma sát có ích?|When is friction helpful?','Rãnh lốp xe giúp xe bám đường|Tyre grooves help a vehicle grip the road',['Ổ trục xe bị mòn|Axle bearings wearing out','Đế giày bị mòn|Shoe soles wearing thin','Bản lề cửa kêu kẹt|A door hinge squeaking']],
    ['Lò xo treo vật càng nặng thì thế nào?|What happens to a spring as heavier things hang on it?','Dãn ra càng nhiều|It stretches more',['Co lại càng nhiều|It shrinks more','Không thay đổi|It does not change','Đứt ngay|It snaps at once']]]),
  bank('Năng lượng và sự chuyển hoá|Energy and its changes', [
    ['Xe đang chạy có dạng năng lượng nào?|What kind of energy does a moving car have?','Động năng|Kinetic energy',['Quang năng|Light energy','Hoá năng|Chemical energy','Năng lượng âm thanh|Sound energy']],
    ['Quả mít ở trên cành cao có dạng năng lượng nào?|What energy does a jackfruit high on a branch have?','Thế năng hấp dẫn|Gravitational potential energy',['Điện năng|Electrical energy','Quang năng|Light energy','Nhiệt năng|Heat energy']],
    ['Pin, thức ăn, xăng dầu dự trữ dạng năng lượng nào?|Which energy is stored in batteries, food and petrol?','Hoá năng|Chemical energy',['Động năng|Kinetic energy','Quang năng|Light energy','Năng lượng âm thanh|Sound energy']],
    ['Quạt điện chuyển điện năng chủ yếu thành dạng nào?|An electric fan turns electrical energy mainly into…','Động năng|Kinetic energy',['Hoá năng|Chemical energy','Quang năng|Light energy','Thế năng|Potential energy']],
    ['Phát biểu nào đúng với định luật bảo toàn năng lượng?|Which statement fits the law of conservation of energy?','Năng lượng không tự sinh ra, không tự mất đi, chỉ chuyển từ dạng này sang dạng khác|Energy is not created or destroyed, only changed from one form to another',['Năng lượng tự sinh ra khi cần|Energy appears whenever needed','Năng lượng dùng xong thì biến mất hẳn|Used energy vanishes completely','Năng lượng chỉ có ở Mặt Trời|Only the Sun has energy']],
    ['Khi bóng đèn sáng, phần năng lượng nào là hao phí?|When a lamp is on, which energy is wasted?','Nhiệt năng làm nóng bóng đèn|Heat that warms the bulb',['Quang năng chiếu sáng|Light that brightens the room','Không có phần nào|None','Điện năng đi vào|The electricity going in']],
    ['Nguồn nào là năng lượng tái tạo?|Which is a renewable energy source?','Mặt Trời, gió|The Sun and wind',['Than đá|Coal','Dầu mỏ|Oil','Khí thiên nhiên|Natural gas']],
    ['Việc nào giúp tiết kiệm năng lượng?|Which action saves energy?','Tắt đèn, quạt khi ra khỏi phòng|Turning off lights and fans when leaving the room',['Mở tủ lạnh thật lâu|Keeping the fridge open for a long time','Bật ti vi cả ngày không xem|Leaving the TV on all day','Để vòi nước nóng chảy|Leaving hot water running']],
    ['Đơn vị đo năng lượng là gì?|What is the unit of energy?','Jun (J)|Joule (J)',['Niutơn (N)|Newton (N)','Mét (m)|Metre (m)','Ki-lô-gam (kg)|Kilogram (kg)']]]),
  bank('Trái Đất và bầu trời|The Earth and the sky', [
    ['Vì sao ta thấy Mặt Trời mọc ở đằng đông, lặn ở đằng tây?|Why does the Sun seem to rise in the east and set in the west?','Vì Trái Đất tự quay quanh trục từ tây sang đông|Because the Earth spins on its axis from west to east',['Vì Mặt Trời quay quanh Trái Đất|Because the Sun goes round the Earth','Vì Mặt Trăng che Mặt Trời|Because the Moon hides the Sun','Vì mây bay|Because clouds move']],
    ['Vì sao ta nhìn thấy Mặt Trăng?|Why can we see the Moon?','Vì Mặt Trăng phản chiếu ánh sáng Mặt Trời|Because it reflects sunlight',['Vì Mặt Trăng tự phát sáng|Because it gives out its own light','Vì Trái Đất chiếu sáng nó|Because the Earth lights it','Vì các ngôi sao chiếu vào|Because the stars shine on it']],
    ['Mặt Trăng quay một vòng quanh Trái Đất mất khoảng bao lâu?|About how long does the Moon take to go round the Earth?','Khoảng một tháng|About a month',['Một ngày|One day','Một tuần|One week','Một năm|One year']],
    ['Hệ Mặt Trời có bao nhiêu hành tinh?|How many planets are in the Solar System?','8',['7','9','12']],
    ['Hành tinh nào gần Mặt Trời nhất?|Which planet is closest to the Sun?','Thuỷ tinh|Mercury',['Kim tinh|Venus','Trái Đất|Earth','Hoả tinh|Mars']],
    ['Hành tinh nào lớn nhất trong hệ Mặt Trời?|Which is the largest planet in the Solar System?','Mộc tinh|Jupiter',['Thổ tinh|Saturn','Trái Đất|Earth','Hải Vương tinh|Neptune']],
    ['Mặt Trời là gì?|What is the Sun?','Một ngôi sao tự phát sáng|A star that gives out its own light',['Một hành tinh|A planet','Một vệ tinh|A moon','Một sao chổi|A comet']],
    ['Hệ Mặt Trời nằm trong thiên hà nào?|Which galaxy is the Solar System in?','Ngân Hà|The Milky Way',['Tiên Nữ|Andromeda','Tam Giác|Triangulum','Xì Gà|The Cigar Galaxy']],
    ['Trái Đất là hành tinh thứ mấy tính từ Mặt Trời?|Which planet from the Sun is the Earth?','Thứ ba|The third',['Thứ nhất|The first','Thứ hai|The second','Thứ năm|The fifth']]]),
  bank('Lịch sử: thời gian và xã hội nguyên thuỷ|History: time and primitive society', [
    ['Lịch sử là gì?|What is history?','Những gì đã xảy ra trong quá khứ|What happened in the past',['Những gì sắp xảy ra|What will happen soon','Truyện tưởng tượng|Made-up stories','Dự báo thời tiết|The weather forecast']],
    ['Nguồn nào là tư liệu hiện vật?|Which is a material source of history?','Trống đồng, rìu đá|Bronze drums and stone axes',['Truyện truyền thuyết|Legends','Sách sử chép tay|Hand-written chronicles','Lời kể của ông bà|Stories told by grandparents']],
    ['Một thế kỉ có bao nhiêu năm?|How many years are in a century?','100 năm|100 years',['10 năm|10 years','1000 năm|1000 years','50 năm|50 years']],
    ['Một thiên niên kỉ có bao nhiêu năm?|How many years are in a millennium?','1000 năm|1000 years',['100 năm|100 years','10 năm|10 years','10 000 năm|10 000 years']],
    ['Năm 179 TCN cách năm 2021 bao nhiêu năm?|How many years lie between 179 BC and AD 2021?','2200 năm|2200 years',['1842 năm|1842 years','2021 năm|2021 years','2179 năm|2179 years']],
    ['Loài người có nguồn gốc từ đâu?|Where did humans come from?','Từ một loài vượn người|From an ape-like ancestor',['Từ loài cá|From fish','Từ loài chim|From birds','Từ đất sét|From clay']],
    ['Người tối cổ sống thế nào?|How did the earliest humans live?','Thành bầy, săn bắt và hái lượm|In groups, hunting and gathering',['Trong các thành phố lớn|In big cities','Bằng nghề buôn bán|By trading','Trong các lâu đài|In castles']],
    ['Phát minh nào giúp người nguyên thuỷ nướng chín thức ăn, sưởi ấm?|Which discovery let early humans cook food and keep warm?','Lửa|Fire',['Bánh xe|The wheel','Chữ viết|Writing','Giấy|Paper']],
    ['Việc dùng kim loại dẫn tới thay đổi nào trong xã hội nguyên thuỷ?|What did the use of metal bring to primitive society?','Của cải dư thừa, xã hội phân hoá giàu nghèo|Spare goods and a split into rich and poor',['Mọi người hết việc làm|No more work for anyone','Con người ngừng trồng trọt|People stopped farming','Không thay đổi gì|No change at all']]]),
  bank('Xã hội cổ đại|Ancient civilisations', [
    ['Ai Cập cổ đại hình thành bên dòng sông nào?|Ancient Egypt grew up beside which river?','Sông Nin|The Nile',['Sông Hằng|The Ganges','Hoàng Hà|The Yellow River','Sông Ti-grơ|The Tigris']],
    ['Công trình nổi tiếng nhất của Ai Cập cổ đại là gì?|What are the most famous buildings of ancient Egypt?','Kim tự tháp|The pyramids',['Vạn Lí Trường Thành|The Great Wall','Đền Pác-tê-nông|The Parthenon','Đấu trường Cô-li-dê|The Colosseum']],
    ['Lưỡng Hà nằm giữa hai con sông nào?|Mesopotamia lay between which two rivers?','Ti-grơ và Ơ-phrát|The Tigris and the Euphrates',['Sông Ấn và sông Hằng|The Indus and the Ganges','Hoàng Hà và Trường Giang|The Yellow River and the Yangtze','Sông Nin và sông Hồng|The Nile and the Red River']],
    ['Tôn giáo nào ra đời ở Ấn Độ cổ đại?|Which religion began in ancient India?','Phật giáo|Buddhism',['Hồi giáo|Islam','Thiên Chúa giáo|Christianity','Đạo giáo|Taoism']],
    ['Người Ấn Độ cổ đại có đóng góp gì cho toán học?|What did the ancient Indians give to mathematics?','Sáng tạo ra chữ số 0 và hệ mười chữ số|The digit 0 and the ten-digit number system',['Máy tính điện tử|The electronic computer','Bàn tính gỗ|The wooden abacus','Thước đo góc|The protractor']],
    ['Ai thống nhất Trung Quốc vào năm 221 TCN?|Who united China in 221 BC?','Tần Thuỷ Hoàng|Qin Shi Huang',['Khổng Tử|Confucius','Lưu Bang|Liu Bang','Tào Tháo|Cao Cao']],
    ['Thứ nào là phát minh của Trung Quốc cổ – trung đại?|Which was invented in ancient and medieval China?','Giấy, la bàn, thuốc súng, kĩ thuật in|Paper, the compass, gunpowder and printing',['Điện thoại|The telephone','Bóng đèn điện|The light bulb','Máy hơi nước|The steam engine']],
    ['Thế vận hội Ô-lim-pích bắt nguồn từ đâu?|Where did the Olympic Games begin?','Hy Lạp cổ đại|Ancient Greece',['Ai Cập cổ đại|Ancient Egypt','Ấn Độ cổ đại|Ancient India','Trung Quốc cổ đại|Ancient China']],
    ['Hệ chữ cái La-tinh (A, B, C…) ta đang dùng là thành tựu của nền văn minh nào?|Which civilisation gave us the Latin alphabet (A, B, C…)?','La Mã cổ đại|Ancient Rome',['Lưỡng Hà|Mesopotamia','Ai Cập|Egypt','Ấn Độ|India']],
    ['Người Ai Cập cổ đại viết chữ trên vật liệu nào?|What did the ancient Egyptians write on?','Giấy pa-pi-rút|Papyrus',['Mai rùa|Turtle shells','Đất sét nung|Baked clay','Thẻ tre|Bamboo slips']]]),
  bank('Văn Lang – Âu Lạc và các vương quốc cổ|Van Lang – Au Lac and early kingdoms', [
    ['Nhà nước đầu tiên của nước ta tên là gì?|What was the first state in Viet Nam called?','Văn Lang|Van Lang',['Âu Lạc|Au Lac','Vạn Xuân|Van Xuan','Đại Việt|Dai Viet']],
    ['Người đứng đầu nhà nước Văn Lang là ai?|Who ruled Van Lang?','Hùng Vương|The Hung Kings',['An Dương Vương|King An Duong','Lý Nam Đế|Ly Nam De','Ngô Quyền|Ngo Quyen']],
    ['Kinh đô của nước Văn Lang đặt ở đâu?|Where was the capital of Van Lang?','Phong Châu (Phú Thọ ngày nay)|Phong Chau (in Phu Tho today)',['Cổ Loa (Hà Nội ngày nay)|Co Loa (in Ha Noi today)','Hoa Lư|Hoa Lu','Thăng Long|Thang Long']],
    ['Ai lập ra nước Âu Lạc?|Who founded Au Lac?','An Dương Vương (Thục Phán)|King An Duong (Thuc Phan)',['Hùng Vương|A Hung King','Hai Bà Trưng|The Trung Sisters','Đinh Bộ Lĩnh|Dinh Bo Linh']],
    ['Công trình phòng thủ nổi tiếng của nước Âu Lạc là gì?|What was the famous fortress of Au Lac?','Thành Cổ Loa|Co Loa Citadel',['Thành nhà Hồ|The Ho Citadel','Hoàng thành Thăng Long|Thang Long Imperial Citadel','Kinh thành Huế|Hue Citadel']],
    ['Hiện vật tiêu biểu của văn hoá Đông Sơn là gì?|What object stands for Dong Son culture?','Trống đồng|The bronze drum',['Gốm Bát Tràng|Bat Trang ceramics','Tranh Đông Hồ|Dong Ho paintings','Áo dài|The ao dai']],
    ['Nghề chính của cư dân Văn Lang – Âu Lạc là gì?|What was the main work of Van Lang – Au Lac people?','Trồng lúa nước|Growing wet rice',['Đánh bắt cá voi|Whaling','Khai thác dầu mỏ|Drilling for oil','Dệt len|Weaving wool']],
    ['Vương quốc cổ nào hình thành ở vùng ven biển miền Trung nước ta?|Which early kingdom grew up on the central coast of Viet Nam?','Chăm-pa|Champa',['Phù Nam|Funan','Văn Lang|Van Lang','Âu Lạc|Au Lac']],
    ['Vương quốc Phù Nam gắn với nền văn hoá nào ở Nam Bộ?|Which culture in the south is linked to the kingdom of Funan?','Óc Eo|Oc Eo',['Đông Sơn|Dong Son','Sa Huỳnh|Sa Huynh','Hoà Bình|Hoa Binh']]]),
  bank('Thời Bắc thuộc và đấu tranh giành độc lập|Northern rule and the fight for independence', [
    ['Cuộc khởi nghĩa đầu tiên chống ách đô hộ phương Bắc (năm 40) do ai lãnh đạo?|Who led the first uprising against northern rule in AD 40?','Hai Bà Trưng|The Trung Sisters',['Bà Triệu|Lady Trieu','Lý Bí|Ly Bi','Ngô Quyền|Ngo Quyen']],
    ['Câu nói "Tôi muốn cưỡi cơn gió mạnh, đạp luồng sóng dữ…" là của ai?|Who said "I want to ride the strong wind and tread the wild waves…"?','Bà Triệu|Lady Trieu',['Trưng Trắc|Trung Trac','Bùi Thị Xuân|Bui Thi Xuan','Dương Vân Nga|Duong Van Nga']],
    ['Năm 544, Lý Bí lên ngôi và đặt tên nước là gì?|In 544 Ly Bi took the throne and named the country…','Vạn Xuân|Van Xuan',['Đại Cồ Việt|Dai Co Viet','Đại Việt|Dai Viet','Âu Lạc|Au Lac']],
    ['Ai được nhân dân tôn là "Bố Cái Đại Vương"?|Whom did the people call "Bo Cai Dai Vuong"?','Phùng Hưng|Phung Hung',['Mai Thúc Loan|Mai Thuc Loan','Khúc Thừa Dụ|Khuc Thua Du','Triệu Quang Phục|Trieu Quang Phuc']],
    ['Năm 905, ai giành quyền tự chủ cho nước ta?|Who won self-rule for the country in 905?','Khúc Thừa Dụ|Khuc Thua Du',['Dương Đình Nghệ|Duong Dinh Nghe','Ngô Quyền|Ngo Quyen','Lý Bí|Ly Bi']],
    ['Chiến thắng nào năm 938 chấm dứt hơn một nghìn năm Bắc thuộc?|Which victory in 938 ended over a thousand years of northern rule?','Chiến thắng Bạch Đằng của Ngô Quyền|Ngo Quyen\'s victory on the Bach Dang River',['Chiến thắng Chi Lăng|The victory at Chi Lang','Chiến thắng Đống Đa|The victory at Dong Da','Chiến thắng Điện Biên Phủ|The victory at Dien Bien Phu']],
    ['Ngô Quyền dùng cách đánh nào trên sông Bạch Đằng?|How did Ngo Quyen fight on the Bach Dang River?','Đóng cọc nhọn dưới lòng sông, lợi dụng thuỷ triều|Planting sharp stakes in the river and using the tide',['Dùng voi chiến|Using war elephants','Đắp thành đất|Building earth walls','Đốt rừng|Burning forests']],
    ['Trong thời Bắc thuộc, nhân dân ta vẫn giữ được điều gì?|What did our people keep during northern rule?','Tiếng nói và phong tục của dân tộc|Their own language and customs',['Không giữ được gì|Nothing','Chỉ giữ ruộng đất|Only their fields','Chỉ giữ tên nước|Only the country\'s name']],
    ['Khởi nghĩa Mai Thúc Loan nổ ra vào thế kỉ nào?|In which century did the Mai Thuc Loan uprising break out?','Thế kỉ VIII|The 8th century',['Thế kỉ I|The 1st century','Thế kỉ III|The 3rd century','Thế kỉ X|The 10th century']]]),
  bank('Địa lí: bản đồ, kinh tuyến, vĩ tuyến|Geography: maps, meridians and parallels', [
    ['Kinh tuyến gốc đi qua đài thiên văn nào?|The prime meridian passes through which observatory?','Grin-uých (Anh)|Greenwich (England)',['Pa-ri (Pháp)|Paris (France)','Tô-ky-ô (Nhật Bản)|Tokyo (Japan)','Hà Nội (Việt Nam)|Ha Noi (Viet Nam)']],
    ['Vĩ tuyến gốc còn gọi là gì?|What is the 0° parallel also called?','Xích đạo|The Equator',['Chí tuyến Bắc|The Tropic of Cancer','Vòng cực Nam|The Antarctic Circle','Kinh tuyến gốc|The prime meridian']],
    ['Xích đạo chia Trái Đất thành hai nửa cầu nào?|The Equator divides the Earth into which two halves?','Bán cầu Bắc và bán cầu Nam|The Northern and Southern Hemispheres',['Bán cầu Đông và bán cầu Tây|The Eastern and Western Hemispheres','Châu Á và châu Âu|Asia and Europe','Đất liền và biển|Land and sea']],
    ['Bản đồ có tỉ lệ 1 : 100 000. 1 cm trên bản đồ ứng với bao nhiêu trên thực tế?|A map has a scale of 1 : 100 000. What does 1 cm on the map stand for?','1 km',['100 m','10 km','100 km']],
    ['Trên bản đồ không vẽ kinh, vĩ tuyến, phía trên thường là hướng nào?|On a map without grid lines, which direction is usually at the top?','Hướng bắc|North',['Hướng nam|South','Hướng đông|East','Hướng tây|West']],
    ['Kí hiệu bản đồ dùng để làm gì?|What are map symbols for?','Thể hiện các đối tượng địa lí trên bản đồ|Showing geographical features on the map',['Trang trí cho đẹp|Decoration','Che chỗ trống|Filling empty space','Ghi tên người vẽ|Naming the map maker']],
    ['Muốn hiểu các kí hiệu trên bản đồ, em xem ở đâu?|Where do you look to understand the symbols on a map?','Bảng chú giải|The legend',['Tên bản đồ|The title','Tỉ lệ bản đồ|The scale','Mép bản đồ|The edge of the map']],
    ['Toạ độ địa lí của một điểm gồm những gì?|What makes up the geographical coordinates of a point?','Kinh độ và vĩ độ|Longitude and latitude',['Độ cao và độ sâu|Height and depth','Nhiệt độ và lượng mưa|Temperature and rainfall','Chiều dài và chiều rộng|Length and width']],
    ['Tỉ lệ bản đồ càng lớn thì mức độ chi tiết thế nào?|What happens to the detail as the map scale gets larger?','Càng chi tiết|More detail',['Càng sơ lược|Less detail','Không đổi|No change','Không vẽ được|Nothing can be drawn']]]),
  bank('Trái Đất: chuyển động, cấu tạo, địa hình|The Earth: motions, structure and landforms', [
    ['Trái Đất tự quay một vòng quanh trục hết bao lâu?|How long does the Earth take to spin once on its axis?','24 giờ (một ngày đêm)|24 hours (a day and night)',['12 giờ|12 hours','30 ngày|30 days','365 ngày|365 days']],
    ['Hiện tượng nào là do Trái Đất tự quay quanh trục?|What is caused by the Earth spinning on its axis?','Ngày và đêm luân phiên nhau|Day and night following each other',['Các mùa trong năm|The seasons','Động đất|Earthquakes','Núi lửa phun|Volcanic eruptions']],
    ['Trái Đất quay một vòng quanh Mặt Trời hết bao lâu?|How long does the Earth take to go round the Sun?','365 ngày 6 giờ|365 days and 6 hours',['24 giờ|24 hours','30 ngày|30 days','100 ngày|100 days']],
    ['Vì sao trên Trái Đất có các mùa?|Why does the Earth have seasons?','Vì trục Trái Đất nghiêng khi quay quanh Mặt Trời|Because its axis is tilted as it goes round the Sun',['Vì Mặt Trời lúc nóng lúc nguội|Because the Sun heats up and cools down','Vì Mặt Trăng che ánh sáng|Because the Moon blocks the light','Vì gió thổi|Because the wind blows']],
    ['Trái Đất cấu tạo gồm mấy lớp chính?|How many main layers does the Earth have?','3 lớp: vỏ, man-ti, nhân|3: crust, mantle and core',['2 lớp|2 layers','5 lớp|5 layers','1 lớp|1 layer']],
    ['Lớp nào của Trái Đất mỏng nhất?|Which layer of the Earth is the thinnest?','Vỏ Trái Đất|The crust',['Man-ti|The mantle','Nhân|The core','Ba lớp dày bằng nhau|All three are equal']],
    ['Động đất và núi lửa do đâu sinh ra?|What causes earthquakes and volcanoes?','Quá trình nội sinh (lực từ bên trong Trái Đất)|Forces from inside the Earth',['Gió thổi mạnh|Strong winds','Mưa lớn|Heavy rain','Sóng biển|Sea waves']],
    ['Dạng địa hình nào nhô cao rõ rệt, thường cao trên 500 m so với mực nước biển?|Which landform rises clearly, usually over 500 m above sea level?','Núi|Mountains',['Đồng bằng|Plains','Đồi|Hills','Cao nguyên|Plateaus']],
    ['Đồng bằng có đặc điểm nào?|What is a plain like?','Thấp, bề mặt tương đối bằng phẳng|Low and fairly flat',['Đỉnh nhọn, sườn dốc|Sharp peaks and steep slopes','Cao trên 1000 m|Over 1000 m high','Toàn băng tuyết|Covered in ice and snow']],
    ['Khi có động đất mà đang ở trong lớp, em nên làm gì?|What should you do in class during an earthquake?','Chui xuống gầm bàn, che đầu|Get under a desk and cover your head',['Chạy ra thang máy|Run to the lift','Đứng cạnh cửa kính|Stand by a glass window','Nhảy qua cửa sổ|Jump out of the window']]]),
  bank('Khí hậu, nước, đất và sinh vật|Climate, water, soil and living things', [
    ['Tầng khí quyển nào sát mặt đất, nơi sinh ra mây, mưa, sấm chớp?|Which layer of the atmosphere touches the ground and holds clouds, rain and thunder?','Tầng đối lưu|The troposphere',['Tầng bình lưu|The stratosphere','Các tầng cao|The upper layers','Tầng ô-dôn|The ozone layer']],
    ['Thời tiết khác khí hậu ở điểm nào?|How is weather different from climate?','Thời tiết thay đổi trong thời gian ngắn, khí hậu ổn định qua nhiều năm|Weather changes over a short time; climate is the pattern over many years',['Hai thứ giống hệt nhau|They are exactly the same','Khí hậu thay đổi từng giờ|Climate changes every hour','Thời tiết không bao giờ đổi|Weather never changes']],
    ['Việt Nam nằm trong đới khí hậu nào?|Which climate zone is Viet Nam in?','Đới nóng (nhiệt đới)|The hot (tropical) zone',['Đới lạnh|The cold zone','Đới ôn hoà|The temperate zone','Vùng cực|The polar region']],
    ['Biểu hiện nào là của biến đổi khí hậu?|Which is a sign of climate change?','Nhiệt độ Trái Đất tăng, băng tan, nước biển dâng|The Earth warming, ice melting and sea level rising',['Mặt Trời mọc muộn hơn|The Sun rising later','Ngày dài 30 giờ|Days lasting 30 hours','Núi cao thêm mỗi ngày|Mountains growing every day']],
    ['Nước mặn chiếm khoảng bao nhiêu lượng nước trên Trái Đất?|About how much of the Earth\'s water is salty?','Khoảng 97,5%|About 97.5%',['Khoảng 50%|About 50%','Khoảng 10%|About 10%','Khoảng 2,5%|About 2.5%']],
    ['Đại dương nào lớn nhất thế giới?|Which is the largest ocean in the world?','Thái Bình Dương|The Pacific Ocean',['Đại Tây Dương|The Atlantic Ocean','Ấn Độ Dương|The Indian Ocean','Bắc Băng Dương|The Arctic Ocean']],
    ['Sóng biển chủ yếu do đâu sinh ra?|What mainly causes sea waves?','Gió|Wind',['Sức hút của Mặt Trăng|The pull of the Moon','Tàu thuyền|Ships','Cá bơi|Swimming fish']],
    ['Hiện tượng nước biển dâng lên, hạ xuống hằng ngày gọi là gì?|What is the daily rise and fall of the sea called?','Thuỷ triều|The tide',['Sóng thần|A tsunami','Dòng biển|An ocean current','Lũ quét|A flash flood']],
    ['Thành phần nào làm cho đất màu mỡ?|What makes soil fertile?','Chất hữu cơ (mùn)|Organic matter (humus)',['Đá tảng|Boulders','Cát thô|Coarse sand','Nhựa|Plastic']],
    ['Rừng nhiệt đới có đặc điểm nào?|What is a tropical rainforest like?','Nhiều tầng cây, động thực vật rất phong phú|Many layers of trees and a great variety of life',['Chỉ có rêu và địa y|Only mosses and lichens','Cây lá kim là chủ yếu|Mostly conifers','Hầu như không có cây|Almost no plants']]]),
  bank('Tin học: thông tin, mạng máy tính, thuật toán|Computing: information, networks and algorithms', [
    ['Máy tính biểu diễn thông tin bằng gì?|How does a computer represent information?','Dãy bit gồm các kí hiệu 0 và 1|Strings of bits made of 0s and 1s',['Chữ cái A đến Z|The letters A to Z','Hình vẽ tay|Hand drawings','Mười chữ số 0 đến 9|The ten digits 0 to 9']],
    ['1 byte bằng bao nhiêu bit?|How many bits are in 1 byte?','8 bit|8 bits',['2 bit|2 bits','10 bit|10 bits','1024 bit|1024 bits']],
    ['Đơn vị nào lớn nhất?|Which unit is the largest?','Gigabyte (GB)',['Kilobyte (KB)','Megabyte (MB)','Byte (B)']],
    ['Ba hoạt động cơ bản khi máy tính xử lí thông tin là gì?|What are the three basic steps of computer information processing?','Thu nhận, xử lí và lưu trữ, truyền thông tin|Taking in, processing and storing, and passing on information',['Bật, tắt, khởi động lại|Turning on, off and restarting','Gõ, xoá, in|Typing, deleting and printing','Vẽ, tô, cắt|Drawing, colouring and cutting']],
    ['Mạng máy tính đem lại lợi ích gì?|What is the benefit of a computer network?','Chia sẻ dữ liệu và dùng chung thiết bị|Sharing data and devices',['Làm máy tính nặng hơn|Making computers heavier','Làm màn hình to hơn|Making screens bigger','Không cần dùng điện|Needing no electricity']],
    ['Internet là gì?|What is the Internet?','Mạng kết nối các mạng máy tính trên khắp thế giới|A network linking computer networks all over the world',['Một chiếc máy tính rất lớn|One very large computer','Một phần mềm soạn thảo|A word processor','Một loại ổ đĩa|A kind of disk drive']],
    ['Phần mềm nào dùng để truy cập các trang web?|Which software is used to visit websites?','Trình duyệt|A web browser',['Máy tính bỏ túi|A calculator app','Phần mềm vẽ|A drawing program','Trình nghe nhạc|A music player']],
    ['Địa chỉ nào là địa chỉ thư điện tử?|Which one is an email address?','lan.nguyen@truonghoc.vn',['www.truonghoc.vn','lan nguyen truong hoc','#lannguyen']],
    ['Khi nhận được thư điện tử lạ có tệp đính kèm, em nên làm gì?|What should you do with a strange email that has an attachment?','Không mở, báo cho bố mẹ hoặc thầy cô|Do not open it; tell a parent or teacher',['Mở tệp ngay|Open the file at once','Gửi tiếp cho bạn bè|Forward it to friends','Trả lời kèm mật khẩu|Reply with your password']],
    ['Sơ đồ tư duy dùng để làm gì?|What is a mind map for?','Trình bày ý tưởng theo nhánh từ một chủ đề trung tâm|Showing ideas as branches from a central topic',['Tính toán số liệu|Calculating figures','Gửi thư điện tử|Sending email','Diệt virus máy tính|Removing computer viruses']],
    ['Thuật toán là gì?|What is an algorithm?','Dãy các bước rõ ràng để giải quyết một nhiệm vụ|A clear sequence of steps for solving a task',['Một loại máy tính|A kind of computer','Một trò chơi|A game','Một thiết bị lưu trữ|A storage device']],
    ['Ba cấu trúc điều khiển cơ bản của thuật toán là gì?|What are the three basic control structures of an algorithm?','Tuần tự, rẽ nhánh, lặp|Sequence, branching and looping',['Cộng, trừ, nhân|Adding, subtracting and multiplying','Mở, lưu, đóng|Opening, saving and closing','Đọc, viết, vẽ|Reading, writing and drawing']]]),
  bank('Công nghệ: nhà ở, thực phẩm, trang phục, đồ dùng điện|Technology: housing, food, clothing and electrical appliances', [
    ['Nhà ở có vai trò gì với con người?|What does a home do for people?','Che mưa nắng, là nơi sinh hoạt, nghỉ ngơi của gia đình|Shelter from the weather and a place for family life and rest',['Chỉ để chứa đồ|Only for storing things','Chỉ để trang trí|Only for decoration','Chỉ để nuôi thú|Only for keeping animals']],
    ['Kiểu nhà nào phổ biến ở vùng núi nước ta, sàn cao cách mặt đất?|Which house, common in our mountain areas, has a floor raised above the ground?','Nhà sàn|A stilt house',['Nhà nổi|A floating house','Nhà chung cư|A block of flats','Nhà liền kề|A terraced house']],
    ['Vật liệu nào dùng để xây tường nhà?|Which material is used to build walls?','Gạch, cát, xi măng|Bricks, sand and cement',['Vải|Cloth','Giấy|Paper','Cao su|Rubber']],
    ['Đặc điểm nào là của ngôi nhà thông minh?|What is a feature of a smart home?','Thiết bị tự động hoạt động hoặc điều khiển từ xa|Devices that work automatically or by remote control',['Không dùng điện|It uses no electricity','Không có cửa|It has no doors','Làm toàn bằng gỗ|It is all made of wood']],
    ['Nhóm thực phẩm nào cung cấp nhiều vitamin và chất khoáng?|Which food group gives plenty of vitamins and minerals?','Rau, củ, quả|Vegetables and fruit',['Mỡ, dầu ăn|Fat and cooking oil','Đường, bánh kẹo|Sugar and sweets','Nước ngọt có ga|Fizzy drinks']],
    ['Phương pháp nào chế biến thực phẩm không dùng nhiệt?|Which way of preparing food uses no heat?','Trộn hỗn hợp, muối chua|Mixing salads and pickling',['Luộc|Boiling','Rán|Frying','Nướng|Grilling']],
    ['Để bảo đảm an toàn thực phẩm, em nên làm gì?|What should you do for food safety?','Để riêng thực phẩm sống và chín, rửa tay trước khi chế biến|Keep raw and cooked food apart and wash hands before cooking',['Dùng chung thớt cho đồ sống và chín|Use one board for raw and cooked food','Ăn thức ăn đã mốc|Eat mouldy food','Để thức ăn ngoài trời cả ngày|Leave food outdoors all day']],
    ['Vải sợi bông (cotton) có ưu điểm gì?|What is good about cotton cloth?','Thấm mồ hôi, mặc thoáng mát|It soaks up sweat and feels cool',['Không bao giờ nhàu|It never creases','Không thấm nước|It is waterproof','Không cần giặt|It never needs washing']],
    ['Khi chọn trang phục, em nên chú ý điều gì?|What should you think about when choosing clothes?','Hợp vóc dáng, lứa tuổi, hoàn cảnh và thời tiết|Your build, age, the occasion and the weather',['Chỉ cần đắt tiền|Only the high price','Chỉ cần giống bạn|Only copying friends','Chỉ cần màu thật chói|Only very bright colours']],
    ['Loại đèn nào tiết kiệm điện nhất?|Which lamp saves the most electricity?','Đèn LED|An LED lamp',['Đèn sợi đốt|A filament lamp','Đèn dầu|An oil lamp','Nến|A candle']],
    ['Khi dùng đồ dùng điện, việc nào an toàn?|Which is safe when using electrical appliances?','Tay khô khi cắm, rút phích điện|Having dry hands when plugging in or unplugging',['Chạm vào ổ điện khi tay ướt|Touching a socket with wet hands','Cắm rất nhiều thiết bị vào một ổ|Plugging many devices into one socket','Dùng dây điện bị hở|Using a cable with bare wire']],
    ['Thông số "220 V" ghi trên đồ dùng điện cho biết điều gì?|What does "220 V" on an appliance tell you?','Điện áp định mức|The rated voltage',['Khối lượng|The mass','Năm sản xuất|The year it was made','Giá tiền|The price']]]),
  bank('Giáo dục công dân: công dân và quyền trẻ em|Civics: citizens and children\'s rights', [
    ['Căn cứ nào xác định công dân của một nước?|What decides which country a person is a citizen of?','Quốc tịch|Nationality',['Màu da|Skin colour','Nơi đang du lịch|Where they are travelling','Ngôn ngữ đang nói|The language they speak']],
    ['Theo Luật Trẻ em Việt Nam, trẻ em là người dưới bao nhiêu tuổi?|Under Viet Nam\'s Law on Children, a child is a person under what age?','Dưới 16 tuổi|Under 16',['Dưới 10 tuổi|Under 10','Dưới 12 tuổi|Under 12','Dưới 20 tuổi|Under 20']],
    ['Quyền được khai sinh, được chăm sóc sức khoẻ thuộc nhóm quyền nào?|The rights to a birth certificate and health care belong to which group?','Quyền sống còn|Survival rights',['Quyền tham gia|Participation rights','Quyền phát triển|Development rights','Quyền bảo vệ|Protection rights']],
    ['Quyền được học tập, vui chơi, giải trí thuộc nhóm quyền nào?|The rights to learn and to play belong to which group?','Quyền phát triển|Development rights',['Quyền sống còn|Survival rights','Quyền bảo vệ|Protection rights','Quyền tham gia|Participation rights']],
    ['Quyền không bị bóc lột, xâm hại, bỏ rơi thuộc nhóm quyền nào?|The right not to be exploited, abused or abandoned belongs to which group?','Quyền bảo vệ|Protection rights',['Quyền phát triển|Development rights','Quyền tham gia|Participation rights','Quyền sống còn|Survival rights']],
    ['Quyền được bày tỏ ý kiến về việc liên quan đến mình thuộc nhóm quyền nào?|The right to give your opinion on matters about you belongs to which group?','Quyền tham gia|Participation rights',['Quyền sống còn|Survival rights','Quyền bảo vệ|Protection rights','Quyền phát triển|Development rights']],
    ['Số điện thoại nào là Tổng đài quốc gia bảo vệ trẻ em?|Which number is the National Child Protection Hotline?','111',['113','114','115']],
    ['Bên cạnh quyền, trẻ em có bổn phận gì?|Besides rights, what duties do children have?','Kính trọng ông bà, cha mẹ; chăm học; tuân theo pháp luật|Respecting grandparents and parents, studying hard and obeying the law',['Không có bổn phận nào|None at all','Chỉ cần vui chơi|Only to play','Chỉ cần nghe lời bạn|Only to obey friends']],
    ['Việc nào thể hiện tính tự lập?|Which shows self-reliance?','Tự chuẩn bị sách vở, tự làm bài tập của mình|Packing your own bag and doing your own homework',['Nhờ bạn làm bài hộ|Asking a friend to do your work','Đợi bố mẹ nhắc mới học|Studying only when told','Để mẹ soạn cặp|Letting your mum pack your bag']],
    ['Khi gặp hoả hoạn, em gọi số nào?|Which number do you call when there is a fire?','114',['111','113','115']]]),
];
SCI[6].push(...SCI6_Y);
/* LỚP 7 bổ sung (CT 2018): Khoa học tự nhiên (phương pháp học tập, nguyên tử, nguyên tố – bảng tuần hoàn, phân tử – liên kết – hoá trị, tốc độ, âm thanh, ánh sáng, từ,
   trao đổi chất và chuyển hoá năng lượng, cảm ứng – sinh trưởng – sinh sản), Lịch sử và Địa lí (Tây Âu trung đại, Trung Quốc – Ấn Độ – Đông Nam Á, Ngô – Đinh – Tiền Lê – Lý,
   Trần – Hồ – Lam Sơn – Lê sơ, châu Âu – châu Á, châu Phi – châu Mỹ, châu Đại Dương – châu Nam Cực), Tin học, Công nghệ, Giáo dục công dân. */
const SCI7_Y = [
  bank('Phương pháp và kĩ năng học tập khoa học tự nhiên|Methods and skills for learning science', [
    ['Bước đầu tiên của phương pháp tìm hiểu tự nhiên là gì?|What is the first step of scientific enquiry?','Quan sát và đặt câu hỏi|Observing and asking a question',['Viết báo cáo|Writing the report','Rút ra kết luận|Drawing a conclusion','Làm thí nghiệm kiểm tra|Running the test']],
    ['Sau khi đặt câu hỏi nghiên cứu, bước tiếp theo là gì?|After asking the research question, what comes next?','Xây dựng giả thuyết|Forming a hypothesis',['Viết báo cáo|Writing the report','Kết luận ngay|Concluding at once','Bỏ qua câu hỏi|Dropping the question']],
    ['Giả thuyết được kiểm tra bằng cách nào?|How is a hypothesis tested?','Lập kế hoạch và làm thí nghiệm, thu thập số liệu|Planning and doing experiments and collecting data',['Hỏi ý kiến bạn bè rồi tin theo|Asking friends and believing them','Đoán theo cảm tính|Guessing by feeling','Tra tử vi|Checking a horoscope']],
    ['Sắp xếp các con vật thành nhóm có xương sống và không xương sống là kĩ năng gì?|Sorting animals into vertebrates and invertebrates is which skill?','Phân loại|Classifying',['Đo|Measuring','Dự đoán|Predicting','Báo cáo|Reporting']],
    ['Nhìn mây đen kéo đến rồi nói "trời sắp mưa" là kĩ năng gì?|Seeing dark clouds and saying "it will rain soon" is which skill?','Dự đoán|Predicting',['Đo|Measuring','Phân loại|Classifying','Viết báo cáo|Report writing']],
    ['Dụng cụ nào đo thời gian chuyển động chính xác nhất trong phòng thực hành?|Which lab tool times motion most accurately?','Đồng hồ đo thời gian hiện số dùng cổng quang điện|A digital timer with light gates',['Đồng hồ treo tường|A wall clock','Lịch bàn|A desk calendar','Đồng hồ cát|An hourglass']],
    ['Nếu kết quả thí nghiệm không ủng hộ giả thuyết, nhà khoa học làm gì?|If the results do not support the hypothesis, what does a scientist do?','Xem lại, điều chỉnh hoặc đưa ra giả thuyết mới|Review, adjust or form a new hypothesis',['Sửa số liệu cho khớp|Change the data to fit','Giấu kết quả|Hide the results','Bỏ nghiên cứu khoa học|Give up science']],
    ['Một báo cáo thí nghiệm cần có những phần nào?|What should a lab report include?','Mục đích, dụng cụ, cách tiến hành, kết quả, kết luận|Aim, equipment, method, results and conclusion',['Chỉ cần tên người làm|Only the author\'s name','Chỉ cần hình vẽ đẹp|Only nice drawings','Chỉ cần kết luận|Only the conclusion']]]),
  bank('Nguyên tử|Atoms', [
    ['Nguyên tử gồm những phần nào?|What are the parts of an atom?','Hạt nhân và vỏ electron|A nucleus and an electron shell',['Chỉ có hạt nhân|Only a nucleus','Chỉ có electron|Only electrons','Phân tử và ion|Molecules and ions']],
    ['Hạt nào mang điện tích dương?|Which particle has a positive charge?','Proton|Proton',['Electron|Electron','Neutron|Neutron','Phân tử|Molecule']],
    ['Hạt nào mang điện tích âm?|Which particle has a negative charge?','Electron|Electron',['Proton|Proton','Neutron|Neutron','Hạt nhân|Nucleus']],
    ['Hạt nào không mang điện?|Which particle has no charge?','Neutron|Neutron',['Proton|Proton','Electron|Electron','Ion|Ion']],
    ['Vì sao nguyên tử trung hoà về điện?|Why is an atom electrically neutral?','Số proton bằng số electron|It has as many protons as electrons',['Không có hạt mang điện|It has no charged particles','Số neutron bằng số proton|Neutrons equal protons','Electron không mang điện|Electrons have no charge']],
    ['Khối lượng nguyên tử tập trung chủ yếu ở đâu?|Where is most of an atom\'s mass?','Ở hạt nhân|In the nucleus',['Ở vỏ electron|In the electron shell','Chia đều khắp nguyên tử|Spread evenly','Ở khoảng trống|In the empty space']],
    ['Đơn vị khối lượng nguyên tử kí hiệu là gì?|What is the symbol for the atomic mass unit?','amu',['kg','mol','N']],
    ['Theo mô hình Rutherford – Bohr, lớp electron thứ nhất (gần hạt nhân nhất) chứa tối đa mấy electron?|In the Rutherford–Bohr model, how many electrons can the first shell hold?','2',['8','18','1']],
    ['Nguyên tử carbon có 6 proton. Nó có bao nhiêu electron?|A carbon atom has 6 protons. How many electrons does it have?','6',['12','3','8']],
    ['Nguyên tử oxygen có 8 proton và 8 neutron. Khối lượng nguyên tử gần bằng bao nhiêu?|An oxygen atom has 8 protons and 8 neutrons. Its mass is about:','16 amu',['8 amu','24 amu','32 amu']]]),
  bank('Nguyên tố hoá học và bảng tuần hoàn|Chemical elements and the periodic table', [
    ['Nguyên tố hoá học là tập hợp các nguyên tử có cùng số hạt nào?|A chemical element is all the atoms with the same number of…','Proton|Protons',['Neutron|Neutrons','Lớp electron|Electron shells','Phân tử|Molecules']],
    ['Kí hiệu hoá học của nguyên tố sodium (natri) là gì?|What is the chemical symbol for sodium?','Na',['S','So','N']],
    ['Kí hiệu hoá học của nguyên tố sắt (iron) là gì?|What is the chemical symbol for iron?','Fe',['Ir','S','I']],
    ['Kí hiệu Cu chỉ nguyên tố nào?|Which element has the symbol Cu?','Đồng (copper)|Copper',['Carbon|Carbon','Calcium|Calcium','Chlorine|Chlorine']],
    ['Các nguyên tố trong bảng tuần hoàn được xếp theo chiều tăng dần của đại lượng nào?|Elements in the periodic table are arranged in order of increasing…','Điện tích hạt nhân|Nuclear charge',['Khối lượng riêng|Density','Nhiệt độ sôi|Boiling point','Kích thước hạt|Particle size']],
    ['Bảng tuần hoàn hiện nay có bao nhiêu chu kì?|How many periods does the periodic table have?','7',['8','18','4']],
    ['Các nguyên tố trong cùng một chu kì có điểm gì giống nhau?|What do elements in the same period share?','Cùng số lớp electron|The same number of electron shells',['Cùng số electron lớp ngoài cùng|The same number of outer electrons','Cùng khối lượng|The same mass','Cùng kí hiệu|The same symbol']],
    ['Các nguyên tố trong cùng một nhóm A có điểm gì giống nhau?|What do elements in the same main group share?','Cùng số electron lớp ngoài cùng|The same number of outer electrons',['Cùng số lớp electron|The same number of shells','Cùng số neutron|The same number of neutrons','Cùng tên gọi|The same name']],
    ['Nhóm VIIIA gồm các nguyên tố nào?|What are the elements of group VIIIA?','Khí hiếm|Noble gases',['Kim loại kiềm|Alkali metals','Halogen|Halogens','Kim loại chuyển tiếp|Transition metals']],
    ['Phần lớn các nguyên tố trong bảng tuần hoàn là gì?|Most elements in the periodic table are…','Kim loại|Metals',['Phi kim|Non-metals','Khí hiếm|Noble gases','Chất lỏng|Liquids']]]),
  bank('Phân tử, liên kết hoá học, hoá trị|Molecules, chemical bonds and valency', [
    ['Chất nào là đơn chất?|Which is an element (a simple substance)?','Khí oxygen (O₂)|Oxygen gas (O₂)',['Nước (H₂O)|Water (H₂O)','Muối ăn (NaCl)|Table salt (NaCl)','Carbon dioxide (CO₂)|Carbon dioxide (CO₂)']],
    ['Chất nào là hợp chất?|Which is a compound?','Nước (H₂O)|Water (H₂O)',['Khí hydrogen (H₂)|Hydrogen gas (H₂)','Sắt (Fe)|Iron (Fe)','Khí nitrogen (N₂)|Nitrogen gas (N₂)']],
    ['Khối lượng phân tử nước H₂O là bao nhiêu? (H = 1, O = 16)|What is the molecular mass of water, H₂O? (H = 1, O = 16)','18 amu',['17 amu','10 amu','34 amu']],
    ['Khối lượng phân tử carbon dioxide CO₂ là bao nhiêu? (C = 12, O = 16)|What is the molecular mass of CO₂? (C = 12, O = 16)','44 amu',['28 amu','40 amu','32 amu']],
    ['Liên kết trong phân tử muối ăn NaCl là loại liên kết nào?|What kind of bond is in table salt, NaCl?','Liên kết ion|An ionic bond',['Liên kết cộng hoá trị|A covalent bond','Liên kết kim loại|A metallic bond','Không có liên kết|No bond']],
    ['Liên kết trong phân tử nước H₂O được tạo thành thế nào?|How are the bonds in a water molecule formed?','Các nguyên tử dùng chung electron (liên kết cộng hoá trị)|Atoms share electrons (covalent bonds)',['Kim loại nhường electron cho phi kim|A metal gives electrons to a non-metal','Các nguyên tử đẩy nhau|Atoms push each other apart','Các hạt nhân dính vào nhau|The nuclei stick together']],
    ['Trong hợp chất, hydrogen thường có hoá trị mấy?|What is the usual valency of hydrogen in compounds?','I',['II','III','IV']],
    ['Trong hợp chất, oxygen thường có hoá trị mấy?|What is the usual valency of oxygen in compounds?','II',['I','III','IV']],
    ['Công thức hoá học của hợp chất tạo bởi Al (hoá trị III) và O (hoá trị II) là gì?|What is the formula of the compound of Al (valency III) and O (valency II)?','Al₂O₃',['AlO','Al₃O₂','AlO₃']],
    ['Công thức H₂SO₄ cho biết phân tử có bao nhiêu nguyên tử oxygen?|How many oxygen atoms does the formula H₂SO₄ show?','4',['2','1','7']]]),
  bank('Tốc độ chuyển động|Speed', [
    ['Tốc độ cho biết điều gì?|What does speed tell us?','Mức độ nhanh hay chậm của chuyển động|How fast or slow something moves',['Quãng đường dài hay ngắn|How long the journey is','Vật nặng hay nhẹ|How heavy the object is','Hướng chuyển động|The direction of motion']],
    ['Công thức tính tốc độ là gì?|What is the formula for speed?','v = s / t',['v = s · t','v = t / s','v = s + t']],
    ['36 km/h bằng bao nhiêu m/s?|How many m/s is 36 km/h?','10 m/s',['36 m/s','3,6 m/s|3.6 m/s','100 m/s']],
    ['Một bạn đi bộ 600 m trong 5 phút. Tốc độ của bạn là bao nhiêu?|A pupil walks 600 m in 5 minutes. What is the speed?','2 m/s',['120 m/s','3 m/s','0,5 m/s|0.5 m/s']],
    ['Trên đồ thị quãng đường – thời gian, đoạn thẳng nằm ngang cho biết điều gì?|On a distance–time graph, what does a flat line mean?','Vật đứng yên|The object is not moving',['Vật chuyển động nhanh dần|It is speeding up','Vật chuyển động rất nhanh|It is moving very fast','Vật đi lùi|It is going backwards']],
    ['Trên đồ thị quãng đường – thời gian, đường càng dốc thì sao?|On a distance–time graph, a steeper line means…','Tốc độ càng lớn|A greater speed',['Tốc độ càng nhỏ|A smaller speed','Vật đứng yên|No motion','Quãng đường bằng 0|Zero distance']],
    ['Thiết bị "bắn tốc độ" dùng để làm gì?|What is a speed gun used for?','Kiểm tra tốc độ phương tiện giao thông|Checking the speed of vehicles',['Đo khối lượng xe|Weighing vehicles','Đo chiều dài đường|Measuring road length','Đếm số xe|Counting vehicles']],
    ['Vì sao xe đi càng nhanh càng phải giữ khoảng cách xa xe trước?|Why must a faster vehicle keep a greater distance from the one in front?','Vì cần quãng đường dài hơn để dừng lại|It needs a longer distance to stop',['Vì xe nhẹ hơn|It is lighter','Vì đường hẹp hơn|The road is narrower','Vì tốn ít xăng hơn|It uses less petrol']]]),
  bank('Âm thanh|Sound', [
    ['Âm thanh được tạo ra từ đâu?|What makes sound?','Các vật dao động|Vibrating objects',['Các vật đứng yên|Still objects','Ánh sáng|Light','Chân không|A vacuum']],
    ['Âm thanh không truyền được trong môi trường nào?|Through which can sound not travel?','Chân không|A vacuum',['Không khí|Air','Nước|Water','Thép|Steel']],
    ['Âm truyền nhanh nhất trong môi trường nào?|In which does sound travel fastest?','Chất rắn|Solids',['Chất lỏng|Liquids','Chất khí|Gases','Chân không|A vacuum']],
    ['Tần số là gì?|What is frequency?','Số dao động trong một giây|The number of vibrations in one second',['Độ lệch lớn nhất của dao động|The largest swing of a vibration','Thời gian nghe được âm|How long a sound lasts','Khoảng cách âm truyền đi|How far sound travels']],
    ['Đơn vị của tần số là gì?|What is the unit of frequency?','Héc (Hz)|Hertz (Hz)',['Đề-xi-ben (dB)|Decibel (dB)','Mét (m)|Metre (m)','Giây (s)|Second (s)']],
    ['Biên độ dao động càng lớn thì âm thế nào?|The greater the amplitude, the… the sound.','Càng to|Louder',['Càng nhỏ|Quieter','Càng cao|Higher','Càng thấp|Lower']],
    ['Tần số dao động càng lớn thì âm thế nào?|The greater the frequency, the… the sound.','Càng cao (bổng)|Higher in pitch',['Càng thấp (trầm)|Lower in pitch','Càng to|Louder','Càng nhỏ|Quieter']],
    ['Vật nào phản xạ âm tốt?|Which reflects sound well?','Tường gạch nhẵn, cứng|A hard, smooth brick wall',['Rèm vải dày|A thick curtain','Tấm xốp|A foam sheet','Thảm len|A woollen carpet']],
    ['Cách nào giúp giảm tiếng ồn từ đường phố vào nhà?|What reduces street noise coming into a house?','Trồng cây xanh, đóng cửa kính, treo rèm|Planting trees, closing windows and hanging curtains',['Mở hết cửa|Opening every door','Bật nhạc thật to|Playing loud music','Dùng tường kim loại mỏng|Using thin metal walls']],
    ['Tiếng vang là gì?|What is an echo?','Âm phản xạ nghe được tách biệt với âm trực tiếp|A reflected sound heard separately from the direct sound',['Âm rất nhỏ|A very quiet sound','Âm có tần số rất cao|A very high-pitched sound','Âm truyền trong nước|Sound moving through water']]]),
  bank('Ánh sáng|Light', [
    ['Ánh sáng là gì?|What is light?','Một dạng năng lượng|A form of energy',['Một loại chất lỏng|A kind of liquid','Một loại chất khí|A kind of gas','Một loại lực|A kind of force']],
    ['Đường truyền của ánh sáng được biểu diễn bằng gì?|How do we draw the path of light?','Tia sáng: đường thẳng có mũi tên chỉ hướng|A light ray: a straight line with an arrow',['Đường cong|A curved line','Đường gấp khúc không có hướng|A zigzag with no arrow','Một chấm tròn|A dot']],
    ['Bóng tối là vùng thế nào?|What is a shadow (umbra)?','Vùng phía sau vật cản, không nhận được ánh sáng từ nguồn sáng|The region behind an object that receives no light from the source',['Vùng nhận được toàn bộ ánh sáng|A region receiving all the light','Vùng có nhiều màu|A multicoloured region','Vùng trước vật cản|The region in front of the object']],
    ['Theo định luật phản xạ ánh sáng, góc phản xạ thế nào so với góc tới?|By the law of reflection, how does the angle of reflection compare with the angle of incidence?','Bằng góc tới|Equal to it',['Lớn hơn góc tới|Greater','Nhỏ hơn góc tới|Smaller','Gấp đôi góc tới|Double']],
    ['Tia sáng tới gương phẳng với góc tới 30°. Góc phản xạ bằng bao nhiêu?|A ray hits a plane mirror at an angle of incidence of 30°. The angle of reflection is:','30°',['60°','90°','15°']],
    ['Ảnh của vật tạo bởi gương phẳng có tính chất gì?|What is the image in a plane mirror like?','Ảnh ảo, lớn bằng vật|Virtual and the same size as the object',['Ảnh thật, nhỏ hơn vật|Real and smaller','Ảnh thật, lớn hơn vật|Real and larger','Ảnh ảo, nhỏ hơn vật|Virtual and smaller']],
    ['Một bạn đứng cách gương phẳng 2 m. Ảnh của bạn cách gương bao xa?|A pupil stands 2 m from a plane mirror. How far is the image from the mirror?','2 m',['1 m','4 m','0 m']],
    ['Vì sao ta đọc được chữ trên trang giấy từ nhiều phía?|Why can we read a page from many directions?','Vì giấy phản xạ khuếch tán ánh sáng|Because paper scatters light (diffuse reflection)',['Vì giấy tự phát sáng|Because paper gives out light','Vì giấy là gương phẳng|Because paper is a plane mirror','Vì giấy hút hết ánh sáng|Because paper absorbs all the light']],
    ['Thiết bị nào biến năng lượng ánh sáng thành điện năng?|Which device turns light energy into electricity?','Pin mặt trời|A solar cell',['Bóng đèn|A lamp','Quạt điện|An electric fan','Bàn là|An iron']]]),
  bank('Từ: nam châm, từ trường|Magnetism: magnets and magnetic fields', [
    ['Nam châm hút được vật liệu nào?|Which materials does a magnet attract?','Sắt, thép, cobalt, nickel|Iron, steel, cobalt and nickel',['Nhôm, đồng|Aluminium and copper','Gỗ, nhựa|Wood and plastic','Thuỷ tinh|Glass']],
    ['Mỗi nam châm có mấy cực?|How many poles does a magnet have?','Hai cực: cực Bắc (N) và cực Nam (S)|Two: north (N) and south (S)',['Một cực|One','Ba cực|Three','Không có cực|None']],
    ['Đưa hai cực cùng tên của hai nam châm lại gần nhau thì sao?|What happens when like poles of two magnets come close?','Chúng đẩy nhau|They repel',['Chúng hút nhau|They attract','Không có gì xảy ra|Nothing happens','Chúng nóng lên|They heat up']],
    ['Vùng không gian quanh nam châm có khả năng tác dụng lực từ lên kim nam châm gọi là gì?|What is the space around a magnet that can act on a compass needle called?','Từ trường|A magnetic field',['Điện trường|An electric field','Trọng trường|A gravitational field','Chân không|A vacuum']],
    ['Hình ảnh các đường mạt sắt sắp xếp quanh nam châm gọi là gì?|What is the pattern of iron filings around a magnet called?','Từ phổ|A magnetic field pattern',['Quang phổ|A spectrum','Biểu đồ|A chart','Bản đồ|A map']],
    ['La bàn dùng để làm gì?|What is a compass used for?','Xác định phương hướng|Finding direction',['Đo nhiệt độ|Measuring temperature','Đo tốc độ|Measuring speed','Đo khối lượng|Measuring mass']],
    ['Vì sao kim la bàn luôn chỉ hướng bắc – nam?|Why does a compass needle point north–south?','Vì Trái Đất có từ trường|Because the Earth has a magnetic field',['Vì gió thổi|Because of the wind','Vì trọng lực|Because of gravity','Vì ánh sáng Mặt Trời|Because of sunlight']],
    ['Nam châm điện gồm những gì?|What is an electromagnet made of?','Cuộn dây dẫn có dòng điện chạy qua quấn quanh lõi sắt non|A coil carrying a current wound round a soft-iron core',['Một thanh nhựa|A plastic bar','Hai cục pin|Two batteries','Một miếng gỗ|A piece of wood']],
    ['Cách nào làm tăng lực hút của nam châm điện?|How can an electromagnet be made stronger?','Tăng cường độ dòng điện hoặc số vòng dây|Increasing the current or the number of turns',['Ngắt dòng điện|Switching off the current','Rút lõi sắt ra|Taking out the iron core','Giảm số vòng dây|Using fewer turns']]]),
  bank('Trao đổi chất và chuyển hoá năng lượng ở sinh vật|Metabolism and energy in living things', [
    ['Quang hợp diễn ra ở bào quan nào của tế bào lá?|In which part of a leaf cell does photosynthesis happen?','Lục lạp|Chloroplasts',['Ti thể|Mitochondria','Nhân|The nucleus','Không bào|The vacuole']],
    ['Nguyên liệu của quang hợp là gì?|What are the raw materials of photosynthesis?','Nước và carbon dioxide|Water and carbon dioxide',['Oxygen và glucose|Oxygen and glucose','Nitrogen và muối|Nitrogen and salt','Đường và tinh bột|Sugar and starch']],
    ['Sản phẩm của quang hợp là gì?|What are the products of photosynthesis?','Glucose (chất hữu cơ) và oxygen|Glucose and oxygen',['Nước và carbon dioxide|Water and carbon dioxide','Nitrogen|Nitrogen','Muối khoáng|Mineral salts']],
    ['Hô hấp tế bào diễn ra chủ yếu ở đâu?|Where does cellular respiration mainly take place?','Ti thể|Mitochondria',['Lục lạp|Chloroplasts','Thành tế bào|The cell wall','Màng tế bào|The cell membrane']],
    ['Hô hấp tế bào có vai trò gì?|What does cellular respiration do?','Giải phóng năng lượng cho hoạt động sống|It releases energy for life processes',['Tạo ra oxygen|It makes oxygen','Hút nước cho cây|It takes up water','Tạo ra ánh sáng|It makes light']],
    ['Ở lá cây, khí trao đổi qua bộ phận nào?|Through which part do leaves exchange gases?','Khí khổng|Stomata',['Lông hút|Root hairs','Mạch gỗ|Xylem','Vỏ cây|Bark']],
    ['Mạch gỗ vận chuyển gì trong cây?|What does xylem carry in a plant?','Nước và muối khoáng từ rễ lên|Water and minerals up from the roots',['Chất hữu cơ từ lá xuống|Food down from the leaves','Không khí|Air','Ánh sáng|Light']],
    ['Mạch rây vận chuyển gì trong cây?|What does phloem carry in a plant?','Chất hữu cơ từ lá đến các bộ phận|Food from the leaves to other parts',['Nước từ rễ lên lá|Water from the roots to the leaves','Khí oxygen|Oxygen gas','Đất|Soil']],
    ['Vì sao nên trồng nhiều cây xanh?|Why should we plant many trees?','Cây hấp thụ carbon dioxide và thải oxygen khi quang hợp|Trees take in carbon dioxide and give out oxygen in photosynthesis',['Cây làm không khí nóng hơn|Trees heat the air','Cây thải khí độc|Trees give out poisonous gas','Cây hút hết nước|Trees use up all the water']],
    ['Ở người, cơ quan nào hấp thụ phần lớn chất dinh dưỡng?|In humans, which organ absorbs most nutrients?','Ruột non|The small intestine',['Dạ dày|The stomach','Thực quản|The oesophagus','Ruột già|The large intestine']]]),
  bank('Cảm ứng, sinh trưởng và sinh sản ở sinh vật|Responses, growth and reproduction', [
    ['Ngọn cây mọc hướng về phía ánh sáng là hiện tượng gì?|A shoot growing towards light shows…','Cảm ứng (tính hướng sáng)|A response to light (phototropism)',['Sinh sản|Reproduction','Hô hấp|Respiration','Tiêu hoá|Digestion']],
    ['Tập tính nào là tập tính bẩm sinh?|Which behaviour is inborn?','Nhện giăng tơ|A spider spinning a web',['Chó làm xiếc|A dog doing circus tricks','Vẹt nói tiếng người|A parrot talking','Học sinh đi xe đạp|A pupil riding a bike']],
    ['Tập tính nào là tập tính học được?|Which behaviour is learned?','Dừng xe khi thấy đèn đỏ|Stopping at a red light',['Em bé khóc khi đói|A baby crying when hungry','Chim di cư|Birds migrating','Ếch kêu mùa sinh sản|Frogs calling in the breeding season']],
    ['Sinh trưởng ở sinh vật là gì?|What is growth in living things?','Sự tăng kích thước và khối lượng cơ thể|An increase in the size and mass of the body',['Sự thay đổi màu sắc|A change of colour','Sự di chuyển|Movement','Sự hô hấp|Breathing']],
    ['Mô phân sinh đỉnh giúp cây làm gì?|What does the tip (apical) meristem help a plant do?','Dài ra (cao lên)|Grow longer (taller)',['To ra về bề ngang|Grow wider','Rụng lá|Shed leaves','Ra hoa ngay|Flower at once']],
    ['Vòng đời của ếch trải qua các giai đoạn nào?|What are the stages in a frog\'s life cycle?','Trứng → nòng nọc → ếch con → ếch trưởng thành|Egg → tadpole → froglet → adult frog',['Trứng → ếch trưởng thành|Egg → adult frog','Nòng nọc → trứng → ếch|Tadpole → egg → frog','Ếch con → trứng → nòng nọc|Froglet → egg → tadpole']],
    ['Giâm cành, chiết cành, ghép cây là hình thức sinh sản nào?|Cuttings, layering and grafting are which kind of reproduction?','Sinh sản vô tính (sinh dưỡng)|Asexual (vegetative) reproduction',['Sinh sản hữu tính|Sexual reproduction','Thụ phấn|Pollination','Nảy mầm từ hạt|Seed germination']],
    ['Sinh sản hữu tính có sự kết hợp của những gì?|What joins together in sexual reproduction?','Giao tử đực và giao tử cái|A male gamete and a female gamete',['Hai chiếc lá|Two leaves','Rễ và thân|A root and a stem','Hai tế bào da|Two skin cells']],
    ['Thụ phấn là gì?|What is pollination?','Hạt phấn được chuyển đến đầu nhuỵ|Pollen is carried to the stigma',['Hạt nảy mầm|A seed sprouts','Quả chín|A fruit ripens','Lá rụng|Leaves fall']],
    ['Yếu tố bên ngoài nào ảnh hưởng đến sinh trưởng của cây?|Which outside factor affects plant growth?','Ánh sáng, nước, nhiệt độ, chất dinh dưỡng|Light, water, temperature and nutrients',['Màu chậu cây|The colour of the pot','Tên của cây|The plant\'s name','Tiếng nhạc|Music']]]),
  bank('Tây Âu thời trung đại|Medieval Western Europe', [
    ['Hai giai cấp chính của xã hội phong kiến Tây Âu là gì?|What were the two main classes of feudal Western Europe?','Lãnh chúa và nông nô|Lords and serfs',['Tư sản và vô sản|Capitalists and workers','Chủ nô và nô lệ|Slave owners and slaves','Vua và thương nhân|Kings and merchants']],
    ['Đơn vị kinh tế, chính trị cơ bản thời phong kiến phân quyền ở Tây Âu là gì?|What was the basic economic and political unit of feudal Western Europe?','Lãnh địa phong kiến|The feudal manor',['Thành phố cảng|The port city','Nhà máy|The factory','Hợp tác xã|The co-operative']],
    ['Thành thị trung đại Tây Âu xuất hiện từ khoảng thế kỉ nào?|From about which century did medieval towns appear in Western Europe?','Thế kỉ XI|The 11th century',['Thế kỉ I|The 1st century','Thế kỉ V|The 5th century','Thế kỉ XVIII|The 18th century']],
    ['Năm 1492, ai đã tìm ra châu Mỹ?|Who reached the Americas in 1492?','C. Cô-lôm-bô|Christopher Columbus',['Ph. Ma-gien-lăng|Ferdinand Magellan','V. Ga-ma|Vasco da Gama','B. Đi-a-xơ|Bartolomeu Dias']],
    ['Đoàn thám hiểm của ai lần đầu tiên đi vòng quanh thế giới bằng đường biển (1519 – 1522)?|Whose expedition first sailed round the world (1519–1522)?','Ph. Ma-gien-lăng|Ferdinand Magellan',['C. Cô-lôm-bô|Christopher Columbus','V. Ga-ma|Vasco da Gama','Mác-cô Pô-lô|Marco Polo']],
    ['Phong trào Văn hoá Phục hưng bắt đầu ở nước nào?|In which country did the Renaissance begin?','I-ta-li-a|Italy',['Anh|England','Đức|Germany','Nga|Russia']],
    ['Ai là tác giả bức tranh "Nàng Mô-na Li-da"?|Who painted the "Mona Lisa"?','Lê-ô-na đờ Vanh-xi|Leonardo da Vinci',['Sếch-xpia|Shakespeare','Cô-péc-ních|Copernicus','Ga-li-lê|Galileo']],
    ['Ai khởi xướng phong trào Cải cách tôn giáo ở Đức năm 1517?|Who started the Reformation in Germany in 1517?','Mác-tin Lu-thơ|Martin Luther',['Can-vanh|Calvin','Ga-li-lê|Galileo','Sếch-xpia|Shakespeare']],
    ['Hệ quả tích cực của các cuộc phát kiến địa lí là gì?|What was a positive result of the voyages of discovery?','Mở ra những con đường mới, thúc đẩy thương nghiệp phát triển|New routes were opened and trade grew',['Làm thương nghiệp suy tàn|Trade declined','Không ai biết thêm vùng đất nào|No new lands became known','Chấm dứt mọi cuộc chiến|All wars ended']]]),
  bank('Trung Quốc, Ấn Độ, Đông Nam Á thời trung đại|Medieval China, India and Southeast Asia', [
    ['Triều đại nào được coi là thời thịnh vượng nhất của phong kiến Trung Quốc?|Which dynasty is seen as the height of feudal China?','Nhà Đường|The Tang dynasty',['Nhà Tần|The Qin dynasty','Nhà Nguyên|The Yuan dynasty','Nhà Thanh|The Qing dynasty']],
    ['Lý Bạch, Đỗ Phủ là những nhà thơ nổi tiếng của thời nào?|Li Bai and Du Fu were famous poets of which period?','Thời Đường|The Tang period',['Thời Minh|The Ming period','Thời Hán|The Han period','Thời Thanh|The Qing period']],
    ['Tử Cấm Thành (Cố cung) ở Bắc Kinh được xây dựng dưới triều đại nào?|Under which dynasty was the Forbidden City in Beijing built?','Nhà Minh|The Ming dynasty',['Nhà Đường|The Tang dynasty','Nhà Tống|The Song dynasty','Nhà Hán|The Han dynasty']],
    ['Tư tưởng nào giữ vai trò chính thống trong xã hội phong kiến Trung Quốc?|Which school of thought was the official one in feudal China?','Nho giáo|Confucianism',['Hồi giáo|Islam','Thiên Chúa giáo|Christianity','Hin-đu giáo|Hinduism']],
    ['Vương triều nào được coi là thời kì hoàng kim của Ấn Độ thời phong kiến?|Which dynasty is called the golden age of feudal India?','Vương triều Gúp-ta|The Gupta dynasty',['Vương triều Mô-gôn|The Mughal dynasty','Vương triều Đê-li|The Delhi Sultanate','Vương triều Ăng-co|The Angkor dynasty']],
    ['Lăng Ta-giơ Ma-han ở Ấn Độ được xây dựng dưới vương triều nào?|Under which dynasty was the Taj Mahal built?','Vương triều Mô-gôn|The Mughal dynasty',['Vương triều Gúp-ta|The Gupta dynasty','Vương triều Hác-sa|The Harsha dynasty','Nhà Đường|The Tang dynasty']],
    ['Đền Ăng-co Vát là công trình của nước nào?|Angkor Wat belongs to which country?','Cam-pu-chia|Cambodia',['Lào|Laos','Thái Lan|Thailand','Mi-an-ma|Myanmar']],
    ['Vương quốc Lan Xang là tên gọi của nước nào thời trung đại?|The kingdom of Lan Xang was the medieval name of which country?','Lào|Laos',['Cam-pu-chia|Cambodia','Việt Nam|Viet Nam','In-đô-nê-xi-a|Indonesia']],
    ['Thạt Luổng là công trình kiến trúc Phật giáo nổi tiếng của nước nào?|That Luang is a famous Buddhist monument in which country?','Lào|Laos',['Cam-pu-chia|Cambodia','Thái Lan|Thailand','Ma-lai-xi-a|Malaysia']],
    ['Đền tháp Bô-rô-bu-đua nằm ở nước nào?|Where is the Borobudur temple?','In-đô-nê-xi-a|Indonesia',['Mi-an-ma|Myanmar','Phi-líp-pin|The Philippines','Lào|Laos']]]),
  bank('Việt Nam thời Ngô, Đinh, Tiền Lê, Lý|Viet Nam under the Ngo, Dinh, Early Le and Ly', [
    ['Năm 939, Ngô Quyền xưng vương và đóng đô ở đâu?|In 939 Ngo Quyen became king. Where was his capital?','Cổ Loa|Co Loa',['Hoa Lư|Hoa Lu','Thăng Long|Thang Long','Phú Xuân|Phu Xuan']],
    ['Ai dẹp loạn 12 sứ quân, thống nhất đất nước?|Who defeated the twelve warlords and united the country?','Đinh Bộ Lĩnh|Dinh Bo Linh',['Lê Hoàn|Le Hoan','Ngô Quyền|Ngo Quyen','Lý Công Uẩn|Ly Cong Uan']],
    ['Đinh Bộ Lĩnh đặt tên nước là gì?|What did Dinh Bo Linh name the country?','Đại Cồ Việt|Dai Co Viet',['Đại Việt|Dai Viet','Vạn Xuân|Van Xuan','Đại Ngu|Dai Ngu']],
    ['Kinh đô của nước ta thời Đinh – Tiền Lê đặt ở đâu?|Where was the capital under the Dinh and Early Le?','Hoa Lư (Ninh Bình)|Hoa Lu (Ninh Binh)',['Cổ Loa|Co Loa','Thăng Long|Thang Long','Tây Đô|Tay Do']],
    ['Ai lãnh đạo cuộc kháng chiến chống quân Tống năm 981?|Who led the resistance against the Song in 981?','Lê Hoàn|Le Hoan',['Lý Thường Kiệt|Ly Thuong Kiet','Trần Hưng Đạo|Tran Hung Dao','Ngô Quyền|Ngo Quyen']],
    ['Năm 1010, vua Lý Thái Tổ dời đô về đâu?|In 1010, where did King Ly Thai To move the capital?','Đại La, đổi tên là Thăng Long|Dai La, renamed Thang Long',['Hoa Lư|Hoa Lu','Cổ Loa|Co Loa','Phú Xuân|Phu Xuan']],
    ['Bộ luật thành văn đầu tiên của nước ta, ban hành năm 1042, tên là gì?|What was our first written law code, issued in 1042?','Hình thư|Hinh thu',['Quốc triều hình luật|Quoc trieu hinh luat','Hoàng Việt luật lệ|Hoang Viet luat le','Luật Hồng Đức|The Hong Duc Code']],
    ['Năm 1070, nhà Lý cho xây công trình nào để thờ Khổng Tử và dạy học?|What did the Ly build in 1070 to honour Confucius and teach?','Văn Miếu|The Temple of Literature',['Chùa Một Cột|The One Pillar Pagoda','Thành Cổ Loa|Co Loa Citadel','Thành Tây Đô|Tay Do Citadel']],
    ['Ai chỉ huy cuộc kháng chiến chống Tống (1075 – 1077) với phòng tuyến sông Như Nguyệt?|Who commanded the war against the Song (1075–1077) with the Nhu Nguyet defence line?','Lý Thường Kiệt|Ly Thuong Kiet',['Lê Hoàn|Le Hoan','Trần Quốc Tuấn|Tran Quoc Tuan','Lê Lợi|Le Loi']],
    ['Năm 1054, nhà Lý đổi tên nước thành gì?|In 1054 the Ly renamed the country…','Đại Việt|Dai Viet',['Đại Cồ Việt|Dai Co Viet','Đại Nam|Dai Nam','Việt Nam|Viet Nam']]]),
  bank('Việt Nam thời Trần, Hồ, khởi nghĩa Lam Sơn, Lê sơ|Viet Nam under the Tran, Ho, the Lam Son uprising and Early Le', [
    ['Nhà Trần được thành lập vào năm nào?|When was the Tran dynasty founded?','Năm 1226|1226',['Năm 1010|1010','Năm 1400|1400','Năm 1428|1428']],
    ['Quân dân nhà Trần mấy lần kháng chiến thắng lợi chống quân Mông – Nguyên?|How many times did the Tran defeat the Mongol–Yuan invaders?','Ba lần|Three times',['Một lần|Once','Hai lần|Twice','Năm lần|Five times']],
    ['Ai là tác giả "Hịch tướng sĩ"?|Who wrote the "Proclamation to the Officers"?','Trần Quốc Tuấn (Trần Hưng Đạo)|Tran Quoc Tuan (Tran Hung Dao)',['Lý Thường Kiệt|Ly Thuong Kiet','Nguyễn Trãi|Nguyen Trai','Trần Quang Khải|Tran Quang Khai']],
    ['Chiến thắng nào năm 1288 kết thúc cuộc kháng chiến chống quân Nguyên?|Which victory in 1288 ended the war against the Yuan?','Bạch Đằng|Bach Dang',['Chi Lăng|Chi Lang','Như Nguyệt|Nhu Nguyet','Đống Đa|Dong Da']],
    ['Tại hội nghị Diên Hồng, các bô lão đồng thanh hô gì?|What did the elders shout together at the Dien Hong conference?','"Đánh!"|"Fight!"',['"Hoà!"|"Make peace!"','"Rút lui!"|"Retreat!"','"Đầu hàng!"|"Surrender!"']],
    ['Năm 1400, Hồ Quý Ly lập ra nhà Hồ và đặt tên nước là gì?|In 1400 Ho Quy Ly founded the Ho dynasty and named the country…','Đại Ngu|Dai Ngu',['Đại Việt|Dai Viet','Đại Cồ Việt|Dai Co Viet','Đại Nam|Dai Nam']],
    ['Ai lãnh đạo cuộc khởi nghĩa Lam Sơn (1418 – 1427)?|Who led the Lam Son uprising (1418–1427)?','Lê Lợi|Le Loi',['Nguyễn Huệ|Nguyen Hue','Trần Hưng Đạo|Tran Hung Dao','Hồ Quý Ly|Ho Quy Ly']],
    ['Ai viết "Bình Ngô đại cáo"?|Who wrote the "Great Proclamation upon the Pacification of the Wu"?','Nguyễn Trãi|Nguyen Trai',['Lê Lợi|Le Loi','Lê Thánh Tông|Le Thanh Tong','Trần Quốc Tuấn|Tran Quoc Tuan']],
    ['Trận đánh nào năm 1427 quyết định thắng lợi của khởi nghĩa Lam Sơn?|Which battle in 1427 decided the Lam Son victory?','Chi Lăng – Xương Giang|Chi Lang – Xuong Giang',['Bạch Đằng|Bach Dang','Như Nguyệt|Nhu Nguyet','Rạch Gầm – Xoài Mút|Rach Gam – Xoai Mut']],
    ['Bộ luật nổi tiếng thời vua Lê Thánh Tông tên là gì?|What is the famous law code of King Le Thanh Tong\'s reign?','Luật Hồng Đức (Quốc triều hình luật)|The Hong Duc Code',['Hình thư|Hinh thu','Luật Gia Long|The Gia Long Code','Hiến pháp|The Constitution']]]),
  bank('Địa lí: châu Âu và châu Á|Geography: Europe and Asia', [
    ['Dãy núi nào là ranh giới tự nhiên giữa châu Âu và châu Á?|Which mountains form the natural border between Europe and Asia?','Dãy U-ran|The Urals',['Dãy An-pơ|The Alps','Dãy Hi-ma-lay-a|The Himalayas','Dãy An-đét|The Andes']],
    ['Phần lớn châu Âu nằm trong đới khí hậu nào?|Most of Europe lies in which climate zone?','Đới ôn hoà|The temperate zone',['Đới nóng|The hot zone','Đới lạnh|The cold zone','Xích đạo|The equatorial zone']],
    ['Dân cư châu Âu có đặc điểm nổi bật nào?|What is a key feature of Europe\'s population?','Cơ cấu dân số già|An ageing population',['Dân số rất trẻ|A very young population','Hầu hết sống ở nông thôn|Mostly rural','Tăng rất nhanh|Growing very fast']],
    ['Liên minh châu Âu viết tắt là gì?|What is the short name of the European Union?','EU',['ASEAN','UN','WTO']],
    ['Châu lục nào có diện tích lớn nhất thế giới?|Which continent is the largest?','Châu Á|Asia',['Châu Phi|Africa','Châu Mỹ|The Americas','Châu Âu|Europe']],
    ['Đỉnh núi cao nhất thế giới Ê-vơ-rét nằm ở dãy núi nào?|Mount Everest, the highest peak, is in which range?','Hi-ma-lay-a|The Himalayas',['An-pơ|The Alps','U-ran|The Urals','An-đét|The Andes']],
    ['Khí hậu nào đặc trưng cho Đông Nam Á và Nam Á?|Which climate is typical of Southeast and South Asia?','Khí hậu gió mùa|The monsoon climate',['Khí hậu hàn đới|The polar climate','Khí hậu địa trung hải|The Mediterranean climate','Khí hậu núi cao|The alpine climate']],
    ['Hai quốc gia đông dân nhất thế giới đều thuộc châu lục nào?|The two most populous countries are both on which continent?','Châu Á|Asia',['Châu Phi|Africa','Châu Âu|Europe','Châu Mỹ|The Americas']],
    ['Hồ nước ngọt sâu nhất thế giới là hồ nào?|Which is the deepest freshwater lake in the world?','Hồ Bai-can|Lake Baikal',['Hồ Tây|West Lake','Biển Hồ (Tôn-lê Sáp)|Tonle Sap','Hồ Vích-to-ri-a|Lake Victoria']],
    ['Việt Nam thuộc khu vực nào của châu Á?|Which part of Asia is Viet Nam in?','Đông Nam Á|Southeast Asia',['Tây Á|West Asia','Trung Á|Central Asia','Bắc Á|North Asia']]]),
  bank('Địa lí: châu Phi và châu Mỹ|Geography: Africa and the Americas', [
    ['Hoang mạc lớn nhất thế giới ở châu Phi là hoang mạc nào?|Which is the largest hot desert in the world, in Africa?','Xa-ha-ra|The Sahara',['Gô-bi|The Gobi','Ca-la-ha-ri|The Kalahari','A-ta-ca-ma|The Atacama']],
    ['Con sông dài nhất châu Phi là sông nào?|Which is the longest river in Africa?','Sông Nin|The Nile',['Sông Công-gô|The Congo','Sông Ni-giê|The Niger','Sông Dăm-be-di|The Zambezi']],
    ['Khí hậu châu Phi có đặc điểm chung nào?|What is Africa\'s climate like in general?','Nóng và khô bậc nhất thế giới|Among the hottest and driest in the world',['Lạnh quanh năm|Cold all year','Mưa đều khắp nơi|Rainy everywhere','Bốn mùa rõ rệt|Four clear seasons everywhere']],
    ['Kênh đào nào nối Địa Trung Hải với Biển Đỏ?|Which canal links the Mediterranean and the Red Sea?','Kênh Xuy-ê|The Suez Canal',['Kênh Pa-na-ma|The Panama Canal','Kênh Ki-en|The Kiel Canal','Kênh Vĩnh Tế|The Vinh Te Canal']],
    ['Châu Mỹ nằm hoàn toàn ở bán cầu nào?|The Americas lie entirely in which hemisphere?','Bán cầu Tây|The Western Hemisphere',['Bán cầu Đông|The Eastern Hemisphere','Bán cầu Nam|The Southern Hemisphere','Bán cầu Bắc|The Northern Hemisphere']],
    ['Kênh đào nào nối Thái Bình Dương với Đại Tây Dương ở châu Mỹ?|Which canal links the Pacific and the Atlantic in the Americas?','Kênh Pa-na-ma|The Panama Canal',['Kênh Xuy-ê|The Suez Canal','Kênh Ki-en|The Kiel Canal','Kênh Ê-ri|The Erie Canal']],
    ['Rừng nhiệt đới lớn nhất thế giới nằm ở đâu?|Where is the world\'s largest tropical rainforest?','Lưu vực sông A-ma-dôn (Nam Mỹ)|The Amazon basin (South America)',['Bắc Phi|North Africa','Bắc Mỹ|North America','Châu Âu|Europe']],
    ['Dãy núi nào chạy dọc phía tây Nam Mỹ?|Which range runs down the west of South America?','An-đét|The Andes',['Cooc-đi-e|The Cordillera of North America','A-pa-lát|The Appalachians','An-pơ|The Alps']],
    ['Vì sao cần bảo vệ rừng A-ma-dôn?|Why must the Amazon rainforest be protected?','Vì là "lá phổi xanh" điều hoà khí hậu và rất đa dạng sinh học|It is the "green lung" that steadies the climate and is rich in life',['Vì rừng không có giá trị|Because it has no value','Vì rừng gây lũ lụt|Because it causes floods','Vì rừng quá nhỏ|Because it is too small']],
    ['Dân cư Trung và Nam Mỹ chủ yếu nói ngôn ngữ thuộc nhóm nào?|Most people in Central and South America speak languages of which group?','Ngữ hệ La-tinh (Tây Ban Nha, Bồ Đào Nha)|Latin languages (Spanish and Portuguese)',['Tiếng Trung|Chinese','Tiếng Nga|Russian','Tiếng Ả Rập|Arabic']]]),
  bank('Địa lí: châu Đại Dương và châu Nam Cực|Geography: Oceania and Antarctica', [
    ['Lục địa nào thuộc châu Đại Dương?|Which continent-sized land belongs to Oceania?','Ô-xtrây-li-a|Australia',['Nam Cực|Antarctica','Nam Mỹ|South America','Phi|Africa']],
    ['Phần lớn lục địa Ô-xtrây-li-a có khí hậu thế nào?|What is the climate of most of Australia?','Khô hạn|Dry',['Ẩm ướt quanh năm|Wet all year','Băng giá|Icy','Ôn đới mát mẻ khắp nơi|Cool temperate everywhere']],
    ['Loài thú có túi nào là biểu tượng của Ô-xtrây-li-a?|Which marsupial is a symbol of Australia?','Căng-gu-ru|The kangaroo',['Gấu trúc|The panda','Sư tử|The lion','Lạc đà|The camel']],
    ['Dân cư Ô-xtrây-li-a tập trung chủ yếu ở đâu?|Where do most Australians live?','Ven biển phía đông và đông nam|Along the east and south-east coast',['Trung tâm lục địa|The centre of the continent','Vùng hoang mạc|The deserts','Phía tây bắc|The north-west']],
    ['Châu lục nào lạnh nhất thế giới?|Which continent is the coldest?','Châu Nam Cực|Antarctica',['Châu Âu|Europe','Châu Á|Asia','Châu Mỹ|The Americas']],
    ['Loài chim nào tiêu biểu cho châu Nam Cực?|Which bird is typical of Antarctica?','Chim cánh cụt|The penguin',['Đà điểu|The ostrich','Vẹt|The parrot','Chim công|The peacock']],
    ['Châu Nam Cực có dân cư sinh sống thường xuyên không?|Does anyone live permanently in Antarctica?','Không, chỉ có các nhà khoa học đến nghiên cứu|No, only visiting scientists',['Có, hàng triệu người|Yes, millions','Có, vài thành phố lớn|Yes, in several big cities','Có, chủ yếu là nông dân|Yes, mostly farmers']],
    ['Băng ở Nam Cực tan nhiều sẽ gây ra hậu quả gì?|What happens if much of Antarctica\'s ice melts?','Mực nước biển dâng cao|Sea levels rise',['Mực nước biển hạ thấp|Sea levels fall','Trái Đất lạnh đi|The Earth cools','Không có gì thay đổi|Nothing changes']],
    ['Hiệp ước Nam Cực (1959) quy định châu Nam Cực được dùng vào mục đích gì?|The Antarctic Treaty (1959) says Antarctica is to be used for…','Hoà bình và nghiên cứu khoa học|Peace and scientific research',['Khai thác khoáng sản tự do|Free mining','Xây căn cứ quân sự|Military bases','Xây thành phố du lịch|Tourist cities']]]),
  bank('Tin học: thiết bị, mạng xã hội, bảng tính, thuật toán|Computing: devices, social networks, spreadsheets and algorithms', [
    ['Thiết bị nào là thiết bị vào?|Which is an input device?','Bàn phím|A keyboard',['Loa|A speaker','Máy in|A printer','Máy chiếu|A projector']],
    ['Thiết bị nào là thiết bị ra?|Which is an output device?','Màn hình|A monitor',['Chuột|A mouse','Micro|A microphone','Máy quét|A scanner']],
    ['Thiết bị nào vừa là thiết bị vào vừa là thiết bị ra?|Which is both an input and an output device?','Màn hình cảm ứng|A touchscreen',['Bàn phím|A keyboard','Loa|A speaker','Chuột|A mouse']],
    ['Phần mềm nào là hệ điều hành?|Which software is an operating system?','Windows',['Word','Excel','PowerPoint']],
    ['Tệp có phần mở rộng .xlsx thường là loại tệp gì?|A file ending in .xlsx is usually a…','Bảng tính|Spreadsheet',['Tệp âm thanh|Sound file','Tệp ảnh|Picture file','Tệp video|Video file']],
    ['Mật khẩu nào mạnh nhất?|Which password is the strongest?','T7#mQ9!xLp',['123456','matkhau','ngaysinh2012']],
    ['Khi dùng mạng xã hội, việc nào nên làm?|What should you do on social networks?','Không chia sẻ thông tin cá nhân với người lạ|Not share personal details with strangers',['Kết bạn với mọi người lạ|Accept every stranger','Đăng địa chỉ nhà công khai|Post your home address publicly','Chia sẻ tin chưa kiểm chứng|Share unchecked news']],
    ['Trong bảng tính, ô ở cột B hàng 3 có địa chỉ là gì?|In a spreadsheet, what is the address of the cell in column B, row 3?','B3',['3B','BB3','B-3']],
    ['Trong bảng tính, công thức phải bắt đầu bằng kí tự nào?|In a spreadsheet, a formula must begin with…','=',['#','@','&']],
    ['Hàm nào tính tổng các số trong vùng A1:A5?|Which function adds the numbers in A1:A5?','=SUM(A1:A5)',['=MAX(A1:A5)','=AVERAGE(A1:A5)','=COUNT(A1:A5)']],
    ['Hàm nào tính trung bình cộng?|Which function finds the mean?','AVERAGE',['SUM','MIN','COUNT']],
    ['Thuật toán tìm kiếm nhị phân chỉ dùng được với dãy thế nào?|Binary search only works on a list that is…','Đã được sắp xếp|Sorted',['Chưa sắp xếp|Unsorted','Chỉ có một phần tử|One item long','Toàn số âm|All negative']]]),
  bank('Công nghệ: trồng trọt, lâm nghiệp, chăn nuôi, thuỷ sản|Technology: crops, forestry, livestock and fish farming', [
    ['Trồng trọt có vai trò gì?|What is crop growing for?','Cung cấp lương thực, thực phẩm và nguyên liệu cho công nghiệp|Providing food and raw materials for industry',['Cung cấp than đá|Providing coal','Cung cấp sắt thép|Providing steel','Cung cấp xăng dầu|Providing petrol']],
    ['Bước nào thực hiện trước khi gieo trồng?|Which step comes before sowing?','Làm đất và bón lót|Preparing the soil and applying base fertiliser',['Thu hoạch|Harvesting','Bảo quản|Storing','Chế biến|Processing']],
    ['Biện pháp nào phòng trừ sâu bệnh an toàn với môi trường?|Which pest control is safe for the environment?','Dùng thiên địch, bẫy đèn, bắt sâu bằng tay|Natural enemies, light traps and hand-picking',['Phun thật nhiều thuốc hoá học|Spraying lots of chemicals','Đốt cả cánh đồng|Burning the field','Bỏ mặc không chăm sóc|Leaving the crop alone']],
    ['Giâm cành là gì?|What is taking a cutting?','Cắt một đoạn cành cắm xuống đất ẩm cho ra rễ|Cutting a piece of stem and planting it in damp soil to root',['Gieo hạt xuống đất|Sowing seeds','Bọc đất quanh cành trên cây mẹ|Wrapping soil round a branch on the tree','Ghép mắt vào cây khác|Joining a bud to another plant']],
    ['Rừng phòng hộ có chức năng chính là gì?|What is the main job of a protection forest?','Bảo vệ đất, nguồn nước, chống xói mòn, chắn gió, chắn cát|Protecting soil and water, stopping erosion, wind and sand',['Lấy gỗ để bán|Selling timber','Làm khu vui chơi|Being a playground','Nuôi gia súc|Raising cattle']],
    ['Vườn quốc gia thuộc loại rừng nào?|What kind of forest is a national park?','Rừng đặc dụng|Special-use forest',['Rừng sản xuất|Production forest','Rừng phòng hộ|Protection forest','Rừng trồng lấy gỗ|Timber plantation']],
    ['Chăn nuôi có vai trò gì?|What is livestock farming for?','Cung cấp thịt, trứng, sữa và phân bón|Providing meat, eggs, milk and manure',['Cung cấp gạo|Providing rice','Cung cấp gỗ|Providing timber','Cung cấp muối|Providing salt']],
    ['Biện pháp quan trọng nhất để phòng bệnh cho vật nuôi là gì?|What matters most in preventing animal diseases?','Tiêm vắc-xin, giữ chuồng trại sạch, cho ăn đủ chất|Vaccinating, clean housing and good feed',['Nhốt kín không cho ánh sáng|Keeping animals in the dark','Cho ăn thức ăn ôi thiu|Feeding spoiled food','Không bao giờ dọn chuồng|Never cleaning the pen']],
    ['Khi nuôi cá trong ao, cần chú ý điều gì về nước?|What about the water matters when raising fish in a pond?','Nước sạch, đủ oxygen, nhiệt độ phù hợp|Clean water, enough oxygen and a suitable temperature',['Nước càng đục càng tốt|The muddier the better','Nước có nhiều rác|Lots of rubbish','Nước nóng 50 °C|Water at 50 °C']],
    ['Việc nào giúp bảo vệ nguồn lợi thuỷ sản?|What protects fish stocks?','Không đánh bắt bằng thuốc nổ, xung điện; thả lại cá nhỏ|No explosives or electric fishing; release small fish',['Đánh bắt cả cá con|Catching baby fish','Xả nước thải ra sông|Dumping waste water in rivers','Dùng lưới mắt thật nhỏ|Using very fine nets']]]),
  bank('Giáo dục công dân: di sản văn hoá, kĩ năng sống, pháp luật|Civics: heritage, life skills and the law', [
    ['Vịnh Hạ Long được UNESCO công nhận là gì?|What did UNESCO recognise Ha Long Bay as?','Di sản thiên nhiên thế giới|A World Natural Heritage Site',['Di sản văn hoá phi vật thể|An intangible cultural heritage','Di sản tư liệu|A documentary heritage','Kì quan nhân tạo|A man-made wonder']],
    ['Nhã nhạc cung đình Huế thuộc loại di sản nào?|What kind of heritage is Hue royal court music?','Di sản văn hoá phi vật thể|Intangible cultural heritage',['Di sản thiên nhiên|Natural heritage','Di sản văn hoá vật thể|Tangible cultural heritage','Danh lam thắng cảnh|A scenic spot']],
    ['Việc nào góp phần bảo vệ di sản văn hoá?|Which action helps protect cultural heritage?','Không viết, vẽ lên di tích; tham gia giới thiệu di sản|Not writing on monuments and helping to share their story',['Khắc tên mình lên tường di tích|Carving your name on the wall','Lấy cổ vật mang về nhà|Taking relics home','Xả rác ở khu di tích|Littering at the site']],
    ['Giữ chữ tín là gì?|What does keeping your word mean?','Coi trọng lòng tin của mọi người, giữ đúng lời hứa|Valuing people\'s trust and keeping promises',['Hứa cho xong chuyện|Promising just to end the talk','Chỉ giữ lời khi có lợi|Keeping your word only when it pays','Không bao giờ hứa điều gì|Never promising anything']],
    ['Khi bị căng thẳng kéo dài, em nên làm gì?|What should you do about long-lasting stress?','Chia sẻ với người tin cậy, nghỉ ngơi, vận động|Talk to someone you trust, rest and exercise',['Thức khuya chơi điện tử|Stay up playing games','Giữ kín một mình|Keep it all to yourself','Bỏ ăn, bỏ học|Stop eating and skip school']],
    ['Hành vi nào là bạo lực học đường?|Which is school violence?','Đánh, đe doạ, lăng mạ, cô lập bạn|Hitting, threatening, insulting or isolating a classmate',['Góp ý chân thành cho bạn|Giving a friend honest advice','Giúp bạn học bài|Helping a friend study','Cùng bạn chơi thể thao|Playing sport together']],
    ['Khi bị bắt nạt ở trường, em nên làm gì?|What should you do if you are bullied at school?','Bình tĩnh, rời đi và báo ngay cho thầy cô, bố mẹ|Stay calm, walk away and tell a teacher or parent at once',['Im lặng chịu đựng|Suffer in silence','Rủ người đánh lại|Get others to hit back','Nghỉ học luôn|Quit school']],
    ['Cách quản lí tiền hợp lí là gì?|What is a sensible way to manage money?','Lập kế hoạch chi tiêu, ưu tiên thứ cần thiết, có tiết kiệm|Plan spending, put needs first and save',['Có bao nhiêu tiêu hết|Spend everything you have','Vay tiền để mua đồ chơi|Borrow to buy toys','Mua theo bạn bè|Buy whatever friends buy']],
    ['Hành vi nào là tệ nạn xã hội?|Which is a social evil?','Đánh bạc, sử dụng ma tuý|Gambling and using drugs',['Chơi cờ vua|Playing chess','Đọc sách|Reading','Tập thể dục|Exercising']],
    ['Trong gia đình, con cháu có bổn phận gì?|What duty do children have in the family?','Yêu quý, kính trọng, chăm sóc ông bà, cha mẹ|To love, respect and care for grandparents and parents',['Chỉ nhận, không cần làm gì|Only to receive','Quyết định mọi việc trong nhà|To decide everything at home','Không cần nghe lời ai|To obey no one']]]),
];
SCI[7].push(...SCI7_Y);
/* LỚP 8 bổ sung (CT 2018): Khoa học tự nhiên (phản ứng hoá học, mol – dung dịch – tốc độ phản ứng, acid – base – oxide – muối, khối lượng riêng – áp suất – lực đẩy Archimedes,
   đòn bẩy – moment lực, điện, nhiệt, cơ thể người, sinh vật và môi trường), Lịch sử và Địa lí (cách mạng tư sản – cách mạng công nghiệp, thế giới cuối XIX – đầu XX, châu Á,
   Việt Nam thế kỉ XVI – XVIII, Việt Nam thế kỉ XIX – đầu XX, vị trí – địa hình, khí hậu – thuỷ văn, đất – sinh vật – biển đảo Việt Nam), Tin học, Công nghệ, Giáo dục công dân. */
const SCI8_Y = [
  bank('Phản ứng hoá học|Chemical reactions', [
    ['Hiện tượng nào là biến đổi hoá học?|Which is a chemical change?','Đốt cháy tờ giấy|Burning a sheet of paper',['Nước đá tan|Ice melting','Xé vụn tờ giấy|Tearing paper','Hoà tan muối vào nước|Dissolving salt in water']],
    ['Hiện tượng nào là biến đổi vật lí?|Which is a physical change?','Nước sôi bay hơi|Water boiling into steam',['Sắt bị gỉ|Iron rusting','Thức ăn bị ôi thiu|Food going off','Đốt than|Burning coal']],
    ['Dấu hiệu nào cho biết có phản ứng hoá học xảy ra?|Which sign shows a chemical reaction has happened?','Có chất mới tạo thành (đổi màu, có khí, kết tủa…)|A new substance forms (colour change, gas, precipitate…)',['Chất chỉ đổi hình dạng|Only the shape changes','Chất chỉ đổi thể|Only the state changes','Chất bị nghiền nhỏ|The substance is crushed']],
    ['Phản ứng đốt cháy than là phản ứng gì?|Burning coal is which kind of reaction?','Phản ứng toả nhiệt|An exothermic reaction',['Phản ứng thu nhiệt|An endothermic reaction','Không phải phản ứng|Not a reaction','Biến đổi vật lí|A physical change']],
    ['Theo định luật bảo toàn khối lượng, tổng khối lượng các chất sản phẩm thế nào so với tổng khối lượng các chất tham gia?|By the law of conservation of mass, how does the total mass of products compare with that of reactants?','Bằng nhau|They are equal',['Lớn hơn|Greater','Nhỏ hơn|Smaller','Không so sánh được|It cannot be compared']],
    ['Đốt cháy 12 g carbon cần 32 g oxygen. Khối lượng carbon dioxide tạo thành là:|12 g of carbon burns with 32 g of oxygen. The mass of carbon dioxide formed is:','44 g',['20 g','32 g','12 g']],
    ['Phương trình hoá học nào đã cân bằng?|Which chemical equation is balanced?','2H₂ + O₂ → 2H₂O',['H₂ + O₂ → H₂O','H₂ + O₂ → 2H₂O','2H₂ + 2O₂ → H₂O']],
    ['Trong phản ứng hoá học, điều gì thay đổi?|What changes in a chemical reaction?','Liên kết giữa các nguyên tử|The bonds between atoms',['Số nguyên tử mỗi nguyên tố|The number of atoms of each element','Loại nguyên tố|The kinds of element','Tổng khối lượng|The total mass']],
    ['Chất tham gia phản ứng còn gọi là gì?|What is another name for the starting substances of a reaction?','Chất phản ứng|Reactants',['Sản phẩm|Products','Chất xúc tác|Catalysts','Dung môi|Solvents']]]),
  bank('Mol, dung dịch, tốc độ phản ứng|Moles, solutions and reaction rates', [
    ['Một mol chất chứa bao nhiêu nguyên tử hoặc phân tử?|How many atoms or molecules are in one mole?','6,022 × 10²³|6.022 × 10²³',['6,022 × 10²|6.022 × 10²','1000','1 triệu|1 million']],
    ['Khối lượng mol của nước H₂O là bao nhiêu? (H = 1, O = 16)|What is the molar mass of water, H₂O? (H = 1, O = 16)','18 g/mol',['17 g/mol','10 g/mol','34 g/mol']],
    ['Ở điều kiện chuẩn (25 °C, 1 bar), 1 mol khí bất kì chiếm thể tích bao nhiêu?|At standard conditions (25 °C, 1 bar), what volume does 1 mole of any gas take up?','24,79 lít|24.79 litres',['1 lít|1 litre','100 lít|100 litres','2,479 lít|2.479 litres']],
    ['Hoà tan 10 g muối vào 90 g nước. Nồng độ phần trăm của dung dịch là:|10 g of salt is dissolved in 90 g of water. The percentage concentration is:','10%',['90%','11%','100%']],
    ['Nồng độ mol cho biết điều gì?|What does molar concentration tell us?','Số mol chất tan trong 1 lít dung dịch|The moles of solute in 1 litre of solution',['Số gam chất tan trong 100 g nước|The grams of solute in 100 g of water','Khối lượng dung dịch|The mass of the solution','Thể tích dung môi|The volume of solvent']],
    ['Dung dịch không thể hoà tan thêm chất tan ở nhiệt độ đó gọi là gì?|A solution that can dissolve no more solute at that temperature is:','Dung dịch bão hoà|A saturated solution',['Dung dịch loãng|A dilute solution','Dung môi|A solvent','Huyền phù|A suspension']],
    ['Yếu tố nào làm tăng tốc độ phản ứng?|Which factor speeds up a reaction?','Tăng nhiệt độ|Raising the temperature',['Giảm nhiệt độ|Lowering the temperature','Giảm nồng độ|Lowering the concentration','Dùng chất rắn dạng khối to|Using large lumps of solid']],
    ['Chất xúc tác là gì?|What is a catalyst?','Chất làm tăng tốc độ phản ứng nhưng không bị biến đổi sau phản ứng|A substance that speeds up a reaction without being used up',['Chất bị tiêu hao hết|A substance that is used up','Sản phẩm của phản ứng|A product of the reaction','Chất làm phản ứng dừng lại|A substance that stops the reaction']],
    ['Vì sao bảo quản thức ăn trong tủ lạnh lâu hỏng hơn?|Why does food keep longer in the fridge?','Nhiệt độ thấp làm phản ứng phân huỷ chậm lại|Low temperature slows the reactions of decay',['Tủ lạnh không có không khí|There is no air in a fridge','Thức ăn nặng hơn|Food gets heavier','Ánh sáng trong tủ diệt khuẩn|The fridge light kills germs']],
    ['Khí nào nhẹ hơn không khí?|Which gas is lighter than air?','Hydrogen (H₂)|Hydrogen (H₂)',['Carbon dioxide (CO₂)|Carbon dioxide (CO₂)','Oxygen (O₂)|Oxygen (O₂)','Chlorine (Cl₂)|Chlorine (Cl₂)']]]),
  bank('Acid, base, oxide, muối|Acids, bases, oxides and salts', [
    ['Dung dịch acid làm quỳ tím chuyển sang màu gì?|What colour does an acid turn litmus?','Đỏ|Red',['Xanh|Blue','Vàng|Yellow','Không đổi màu|No change']],
    ['Dung dịch base làm quỳ tím chuyển sang màu gì?|What colour does a base turn litmus?','Xanh|Blue',['Đỏ|Red','Tím đậm hơn|Darker purple','Trắng|White']],
    ['Dung dịch có pH = 2 có môi trường gì?|A solution with pH = 2 is:','Acid|Acidic',['Base|Basic','Trung tính|Neutral','Không xác định|Unknown']],
    ['Nước tinh khiết có pH bằng bao nhiêu?|What is the pH of pure water?','7',['0','14','1']],
    ['Chất nào là acid?|Which is an acid?','HCl',['NaOH','NaCl','CaO']],
    ['Chất nào là base?|Which is a base?','NaOH',['HCl','CO₂','NaCl']],
    ['Chất nào là oxide?|Which is an oxide?','CaO',['HCl','NaOH','NaCl']],
    ['Acid tác dụng với base tạo thành gì?|An acid reacting with a base gives:','Muối và nước|A salt and water',['Chỉ có khí hydrogen|Only hydrogen gas','Oxide và acid|An oxide and an acid','Kim loại|A metal']],
    ['Muối ăn có công thức hoá học là gì?|What is the formula of table salt?','NaCl',['HCl','NaOH','CaCO₃']],
    ['Phân bón NPK cung cấp cho cây những nguyên tố nào?|Which elements does NPK fertiliser supply?','Nitrogen, phosphorus, potassium|Nitrogen, phosphorus and potassium',['Sodium, lead, krypton|Sodium, lead and krypton','Nickel, platinum, calcium|Nickel, platinum and calcium','Neon, oxygen, carbon|Neon, oxygen and carbon']],
    ['Đất chua (acid) thường được cải tạo bằng cách nào?|How is acidic soil usually improved?','Bón vôi|Adding lime',['Bón thêm acid|Adding more acid','Tưới nước muối|Watering with salt water','Phủ cát|Covering with sand']]]),
  bank('Khối lượng riêng, áp suất, lực đẩy Archimedes|Density, pressure and upthrust', [
    ['Công thức tính khối lượng riêng là gì?|What is the formula for density?','D = m / V',['D = m · V','D = V / m','D = m + V']],
    ['Đơn vị của khối lượng riêng là gì?|What is the unit of density?','kg/m³',['N/m²','kg','m³']],
    ['Áp suất được tính bằng công thức nào?|Which formula gives pressure?','p = F / S',['p = F · S','p = S / F','p = F + S']],
    ['Đơn vị của áp suất là gì?|What is the unit of pressure?','Pascal (Pa)|Pascal (Pa)',['Newton (N)|Newton (N)','Joule (J)|Joule (J)','Watt (W)|Watt (W)']],
    ['Muốn tăng áp suất, ta làm thế nào?|How can pressure be increased?','Tăng áp lực, giảm diện tích bị ép|Increase the force and reduce the area',['Giảm áp lực, tăng diện tích|Reduce the force and increase the area','Giữ nguyên tất cả|Change nothing','Tăng diện tích bị ép|Increase the area']],
    ['Vì sao lưỡi dao càng mỏng càng sắc?|Why is a thinner blade sharper?','Diện tích tiếp xúc nhỏ nên áp suất lớn|The small contact area gives a large pressure',['Dao nhẹ hơn|The knife is lighter','Dao dài hơn|The knife is longer','Lực tay lớn hơn|The hand pushes harder']],
    ['Áp suất chất lỏng phụ thuộc thế nào vào độ sâu?|How does liquid pressure depend on depth?','Càng sâu áp suất càng lớn|The deeper, the greater',['Càng sâu áp suất càng nhỏ|The deeper, the smaller','Không phụ thuộc độ sâu|It does not depend on depth','Chỉ có ở mặt thoáng|Only at the surface']],
    ['Lực đẩy Archimedes có phương và chiều thế nào?|In which direction does upthrust act?','Thẳng đứng, hướng từ dưới lên|Vertically upwards',['Thẳng đứng, hướng xuống|Vertically downwards','Nằm ngang|Horizontally','Theo mọi hướng|In all directions']],
    ['Vật nổi trên mặt nước khi nào?|When does an object float on water?','Khối lượng riêng của vật nhỏ hơn của nước|Its density is less than that of water',['Khối lượng riêng của vật lớn hơn của nước|Its density is greater than that of water','Vật có màu sáng|It is light-coloured','Vật có dạng tròn|It is round']],
    ['Hiện tượng nào chứng tỏ có áp suất khí quyển?|Which shows that air pressure exists?','Hút bớt không khí trong hộp sữa giấy thì hộp bị bẹp|A carton collapses when air is sucked out of it',['Quả táo rơi xuống đất|An apple falls to the ground','Nam châm hút đinh sắt|A magnet attracts a nail','Nước chảy xuống chỗ thấp|Water flows downhill']]]),
  bank('Đòn bẩy, moment lực|Levers and turning effects', [
    ['Tác dụng làm quay của lực được đặc trưng bằng đại lượng nào?|Which quantity measures the turning effect of a force?','Moment lực|The moment of a force',['Khối lượng|Mass','Áp suất|Pressure','Nhiệt độ|Temperature']],
    ['Mỗi đòn bẩy đều có một điểm cố định gọi là gì?|What is the fixed point of a lever called?','Điểm tựa|The pivot (fulcrum)',['Điểm cuối|The end point','Trọng tâm|The centre of gravity','Điểm treo|The hanging point']],
    ['Dụng cụ nào là đòn bẩy?|Which tool is a lever?','Cái kéo|Scissors',['Cái thước dây|A tape measure','Cái bút chì|A pencil','Quả bóng|A ball']],
    ['Muốn bẩy vật nặng dễ hơn bằng xà beng, ta nên đặt tay ở đâu?|Where should you hold a crowbar to lift a load more easily?','Xa điểm tựa|Far from the pivot',['Sát điểm tựa|Right at the pivot','Ở ngay vật nặng|At the load','Ở đâu cũng như nhau|Anywhere, it makes no difference']],
    ['Mở cửa dễ nhất khi đẩy vào vị trí nào?|Where is a door easiest to push open?','Mép cửa xa bản lề|At the edge far from the hinges',['Sát bản lề|Next to the hinges','Giữa bản lề|On the hinge','Ở khung cửa|On the frame']],
    ['Lực có giá đi qua trục quay thì thế nào?|What happens when a force acts through the axis of rotation?','Không làm vật quay|It does not turn the object',['Làm vật quay nhanh nhất|It turns the object fastest','Làm vật quay ngược|It turns the object backwards','Làm vật nóng lên|It heats the object']],
    ['Bập bênh cân bằng khi một bạn nặng hơn ngồi thế nào?|A see-saw balances when the heavier child sits:','Gần điểm tựa hơn|Closer to the pivot',['Xa điểm tựa hơn|Further from the pivot','Cùng khoảng cách với bạn nhẹ|At the same distance as the lighter child','Ở đầu mút|At the very end']],
    ['Trong cơ thể người, bộ phận nào hoạt động như một đòn bẩy?|Which part of the body works as a lever?','Cánh tay (khớp khuỷu là điểm tựa)|The arm (with the elbow as pivot)',['Lá phổi|The lungs','Dạ dày|The stomach','Mái tóc|The hair']]]),
  bank('Điện|Electricity', [
    ['Cọ xát thước nhựa vào vải khô, thước có thể hút các vụn giấy. Thước đã thế nào?|A plastic ruler rubbed on dry cloth picks up bits of paper. The ruler has become:','Nhiễm điện|Charged',['Nóng chảy|Melted','Có từ tính|Magnetic','Nặng hơn|Heavier']],
    ['Hai vật nhiễm điện cùng loại đặt gần nhau thì thế nào?|Two objects with the same kind of charge:','Đẩy nhau|Repel',['Hút nhau|Attract','Không tương tác|Do not interact','Dính vào nhau|Stick together']],
    ['Dòng điện là gì?|What is an electric current?','Dòng chuyển dời có hướng của các hạt mang điện|A directed flow of charged particles',['Dòng nước chảy|A flow of water','Dòng không khí|A flow of air','Ánh sáng|Light']],
    ['Vật liệu nào dẫn điện?|Which material conducts electricity?','Đồng|Copper',['Nhựa|Plastic','Cao su|Rubber','Sứ|Porcelain']],
    ['Đơn vị đo cường độ dòng điện là gì?|What is the unit of electric current?','Ampe (A)|Ampere (A)',['Vôn (V)|Volt (V)','Oát (W)|Watt (W)','Ôm (Ω)|Ohm (Ω)']],
    ['Đơn vị đo hiệu điện thế là gì?|What is the unit of potential difference?','Vôn (V)|Volt (V)',['Ampe (A)|Ampere (A)','Jun (J)|Joule (J)','Niutơn (N)|Newton (N)']],
    ['Ampe kế được mắc thế nào trong mạch điện?|How is an ammeter connected in a circuit?','Nối tiếp với dụng cụ cần đo|In series with the component',['Song song với dụng cụ cần đo|In parallel with the component','Không cần nối|It is not connected','Nối trực tiếp vào hai cực pin|Straight across the battery']],
    ['Vôn kế được mắc thế nào để đo hiệu điện thế giữa hai đầu bóng đèn?|How is a voltmeter connected to measure the voltage across a lamp?','Song song với bóng đèn|In parallel with the lamp',['Nối tiếp với bóng đèn|In series with the lamp','Thay cho bóng đèn|In place of the lamp','Thay cho công tắc|In place of the switch']],
    ['Bàn là, nồi cơm điện hoạt động dựa vào tác dụng nào của dòng điện?|An iron and a rice cooker use which effect of electric current?','Tác dụng nhiệt|The heating effect',['Tác dụng hoá học|The chemical effect','Tác dụng sinh lí|The effect on the body','Tác dụng từ|The magnetic effect']],
    ['Cầu chì có tác dụng gì?|What does a fuse do?','Tự ngắt mạch khi dòng điện quá lớn|It breaks the circuit when the current is too large',['Làm đèn sáng hơn|It makes lamps brighter','Tăng hiệu điện thế|It raises the voltage','Tích trữ điện|It stores electricity']],
    ['Việc nào an toàn khi dùng điện?|Which is safe when using electricity?','Ngắt nguồn điện trước khi sửa chữa|Switching off the supply before repairs',['Chạm tay ướt vào ổ điện|Touching a socket with wet hands','Thả diều gần đường dây điện|Flying a kite near power lines','Dùng dây điện hở lõi|Using wires with bare cores']]]),
  bank('Nhiệt|Heat', [
    ['Nội năng của vật là gì?|What is the internal energy of an object?','Tổng động năng và thế năng của các phân tử cấu tạo nên vật|The total kinetic and potential energy of its molecules',['Khối lượng của vật|Its mass','Thể tích của vật|Its volume','Màu sắc của vật|Its colour']],
    ['Khi nhiệt độ của vật tăng, các phân tử cấu tạo nên vật thế nào?|When an object gets hotter, its molecules:','Chuyển động nhanh hơn|Move faster',['Chuyển động chậm lại|Move more slowly','Đứng yên|Stop moving','Biến mất|Disappear']],
    ['Hình thức truyền nhiệt chủ yếu của chất rắn là gì?|How is heat mainly transferred in solids?','Dẫn nhiệt|Conduction',['Đối lưu|Convection','Bức xạ nhiệt|Radiation','Bay hơi|Evaporation']],
    ['Hình thức truyền nhiệt chủ yếu của chất lỏng và chất khí là gì?|How is heat mainly transferred in liquids and gases?','Đối lưu|Convection',['Dẫn nhiệt|Conduction','Bức xạ nhiệt|Radiation','Đông đặc|Freezing']],
    ['Nhiệt từ Mặt Trời truyền đến Trái Đất bằng hình thức nào?|How does heat from the Sun reach the Earth?','Bức xạ nhiệt|Radiation',['Dẫn nhiệt|Conduction','Đối lưu|Convection','Dòng điện|Electric current']],
    ['Chất nào dẫn nhiệt tốt nhất?|Which conducts heat best?','Đồng|Copper',['Gỗ|Wood','Không khí|Air','Nước|Water']],
    ['Vì sao mùa hè nên mặc áo màu sáng?|Why wear light-coloured clothes in summer?','Màu sáng hấp thụ bức xạ nhiệt kém|Light colours absorb less heat radiation',['Màu sáng hấp thụ nhiệt tốt|Light colours absorb heat well','Màu sáng nặng hơn|Light colours are heavier','Màu sáng dẫn điện|Light colours conduct electricity']],
    ['Trong ba thể, chất nào nở vì nhiệt nhiều nhất?|Which state expands most when heated?','Chất khí|Gases',['Chất rắn|Solids','Chất lỏng|Liquids','Như nhau|All the same']],
    ['Vì sao giữa các thanh ray đường tàu có khe hở?|Why are there gaps between railway rails?','Để thanh ray có chỗ nở ra khi trời nóng|So the rails have room to expand in hot weather',['Để tiết kiệm thép|To save steel','Để thoát nước mưa|To drain rainwater','Để tàu chạy êm|To make the ride smoother']],
    ['Hiệu ứng nhà kính làm Trái Đất thế nào?|What does the greenhouse effect do to the Earth?','Giữ nhiệt, làm Trái Đất ấm lên|It traps heat and warms the Earth',['Làm Trái Đất lạnh đi|It cools the Earth','Làm Trái Đất quay nhanh|It speeds up the Earth\'s spin','Không ảnh hưởng gì|Nothing']]]),
  bank('Cơ thể người: vận động, tiêu hoá, tuần hoàn, hô hấp|The human body: movement, digestion, circulation and breathing', [
    ['Hệ vận động gồm những cơ quan nào?|What makes up the system for movement?','Bộ xương và hệ cơ|The skeleton and muscles',['Tim và mạch máu|The heart and blood vessels','Phổi và khí quản|The lungs and windpipe','Dạ dày và ruột|The stomach and intestines']],
    ['Tập thể dục thường xuyên giúp gì cho hệ vận động?|What does regular exercise do for bones and muscles?','Cơ khoẻ, xương chắc|Stronger muscles and bones',['Cơ teo lại|Muscles waste away','Xương giòn hơn|Bones get more brittle','Khớp cứng lại|Joints stiffen']],
    ['Thức ăn đi qua ống tiêu hoá theo thứ tự nào?|In what order does food pass through the gut?','Miệng → thực quản → dạ dày → ruột non → ruột già|Mouth → oesophagus → stomach → small intestine → large intestine',['Miệng → dạ dày → thực quản → ruột già → ruột non|Mouth → stomach → oesophagus → large intestine → small intestine','Miệng → ruột non → dạ dày → ruột già|Mouth → small intestine → stomach → large intestine','Thực quản → miệng → dạ dày → ruột|Oesophagus → mouth → stomach → intestines']],
    ['Tế bào máu nào vận chuyển oxygen?|Which blood cells carry oxygen?','Hồng cầu|Red blood cells',['Bạch cầu|White blood cells','Tiểu cầu|Platelets','Huyết tương|Plasma']],
    ['Bạch cầu có vai trò gì?|What do white blood cells do?','Bảo vệ cơ thể, tiêu diệt vi khuẩn|Defend the body and destroy germs',['Vận chuyển oxygen|Carry oxygen','Làm đông máu|Clot the blood','Tiêu hoá thức ăn|Digest food']],
    ['Tiểu cầu có vai trò gì?|What do platelets do?','Giúp máu đông khi bị thương|Help blood clot at a wound',['Vận chuyển khí|Carry gases','Tạo kháng thể|Make antibodies','Lọc máu|Filter the blood']],
    ['Tim người có mấy ngăn?|How many chambers does the human heart have?','4',['2','3','5']],
    ['Người có nhóm máu O có thể truyền máu cho những nhóm nào?|People with blood group O can give blood to:','Tất cả các nhóm máu|All blood groups',['Chỉ nhóm O|Only group O','Chỉ nhóm AB|Only group AB','Không nhóm nào|No group']],
    ['Sự trao đổi khí ở phổi diễn ra ở đâu?|Where does gas exchange happen in the lungs?','Phế nang|The alveoli',['Khí quản|The windpipe','Thanh quản|The voice box','Mũi|The nose']],
    ['Hút thuốc lá gây hại gì cho hệ hô hấp?|How does smoking harm the breathing system?','Gây viêm phế quản, ung thư phổi|It causes bronchitis and lung cancer',['Làm phổi khoẻ hơn|It strengthens the lungs','Tăng lượng oxygen|It adds oxygen','Không gây hại|No harm']]]),
  bank('Cơ thể người: bài tiết, thần kinh, nội tiết, da|The human body: excretion, nerves, hormones and skin', [
    ['Cơ quan nào lọc máu và tạo nước tiểu?|Which organ filters the blood and makes urine?','Thận|The kidneys',['Gan|The liver','Tim|The heart','Phổi|The lungs']],
    ['Để bảo vệ thận, em nên làm gì?|What should you do to protect your kidneys?','Uống đủ nước, không nhịn tiểu, ăn bớt mặn|Drink enough water, do not hold your urine and eat less salt',['Ăn thật mặn|Eat very salty food','Uống ít nước|Drink little water','Nhịn tiểu lâu|Hold your urine for long']],
    ['Hệ thần kinh trung ương gồm những gì?|What makes up the central nervous system?','Não và tuỷ sống|The brain and spinal cord',['Tim và phổi|The heart and lungs','Dây thần kinh và cơ|Nerves and muscles','Mắt và tai|The eyes and ears']],
    ['Rụt tay lại khi chạm vào vật nóng là gì?|Pulling your hand away from something hot is:','Phản xạ|A reflex',['Thói quen|A habit','Suy nghĩ|A thought','Giấc mơ|A dream']],
    ['Tật cận thị là gì?|What is short-sightedness?','Chỉ nhìn rõ vật ở gần|Seeing only near things clearly',['Chỉ nhìn rõ vật ở xa|Seeing only far things clearly','Không phân biệt được màu|Not telling colours apart','Mù hoàn toàn|Total blindness']],
    ['Để phòng cận thị, em nên làm gì?|How can you prevent short-sightedness?','Ngồi học đủ ánh sáng, giữ khoảng cách khi đọc, cho mắt nghỉ|Study in good light, keep your distance when reading and rest your eyes',['Đọc sách trong bóng tối|Read in the dark','Xem điện thoại liên tục|Look at your phone non-stop','Nằm đọc truyện|Read lying down']],
    ['Hormone insulin do tuyến nào tiết ra?|Which gland makes the hormone insulin?','Tuyến tuỵ|The pancreas',['Tuyến giáp|The thyroid','Tuyến yên|The pituitary','Tuyến mồ hôi|The sweat glands']],
    ['Thiếu iodine trong khẩu phần ăn dễ gây bệnh gì?|A lack of iodine in the diet can cause:','Bướu cổ|Goitre',['Tiểu đường|Diabetes','Cận thị|Short-sightedness','Sâu răng|Tooth decay']],
    ['Da có chức năng gì?|What does the skin do?','Bảo vệ cơ thể, điều hoà thân nhiệt, cảm giác|Protect the body, control temperature and sense touch',['Tiêu hoá thức ăn|Digest food','Vận chuyển máu|Carry blood','Trao đổi khí chính|Do most of the breathing']],
    ['Ở tuổi dậy thì, em nên làm gì để bảo vệ sức khoẻ sinh sản?|How should you look after your reproductive health at puberty?','Giữ vệ sinh cơ thể, tìm hiểu kiến thức đúng, chia sẻ với người lớn tin cậy|Keep clean, learn accurate facts and talk to a trusted adult',['Giấu mọi thắc mắc|Hide all your questions','Tin mọi điều trên mạng|Believe everything online','Không cần giữ vệ sinh|Skip hygiene']]]),
  bank('Sinh vật và môi trường|Living things and the environment', [
    ['Quần thể sinh vật là gì?|What is a population?','Tập hợp các cá thể cùng loài, cùng sống trong một khu vực|A group of the same species living in one area',['Tập hợp nhiều loài khác nhau|A group of many species','Một cá thể duy nhất|A single individual','Môi trường sống|A habitat']],
    ['Quần xã sinh vật là gì?|What is a community?','Tập hợp nhiều quần thể khác loài cùng sống trong một khu vực|Many populations of different species living in one area',['Một quần thể|One population','Các nhân tố vô sinh|Non-living factors','Một cá thể|One individual']],
    ['Hệ sinh thái gồm những gì?|What makes up an ecosystem?','Quần xã sinh vật và môi trường sống của chúng|A community and its habitat',['Chỉ có động vật|Only animals','Chỉ có thực vật|Only plants','Chỉ có đất và nước|Only soil and water']],
    ['Nhân tố nào là nhân tố vô sinh?|Which is a non-living factor?','Ánh sáng|Light',['Cây cỏ|Plants','Vi khuẩn|Bacteria','Động vật|Animals']],
    ['Trong chuỗi thức ăn: Cỏ → Thỏ → Cáo, cỏ là gì?|In the food chain Grass → Rabbit → Fox, grass is the:','Sinh vật sản xuất|Producer',['Sinh vật tiêu thụ|Consumer','Sinh vật phân giải|Decomposer','Động vật ăn thịt|Carnivore']],
    ['Vi khuẩn và nấm trong đất thuộc nhóm sinh vật nào?|Which group do soil bacteria and fungi belong to?','Sinh vật phân giải|Decomposers',['Sinh vật sản xuất|Producers','Sinh vật tiêu thụ bậc 1|Primary consumers','Sinh vật tiêu thụ bậc 2|Secondary consumers']],
    ['Sinh quyển là gì?|What is the biosphere?','Toàn bộ sinh vật trên Trái Đất cùng môi trường sống của chúng|All living things on Earth together with their habitats',['Lớp không khí bao quanh Trái Đất|The layer of air round the Earth','Lớp đất đá|The layer of rock','Toàn bộ nước|All the water']],
    ['Nguyên nhân chính gây ô nhiễm môi trường là gì?|What is the main cause of pollution?','Hoạt động của con người|Human activity',['Động đất|Earthquakes','Nhật thực|Solar eclipses','Thuỷ triều|Tides']],
    ['Biện pháp nào giúp bảo vệ môi trường?|Which helps protect the environment?','Phân loại rác, trồng cây, tiết kiệm năng lượng|Sorting rubbish, planting trees and saving energy',['Đốt rác thải nhựa|Burning plastic waste','Xả nước thải ra sông|Dumping waste water in rivers','Chặt phá rừng|Cutting down forests']],
    ['Cân bằng tự nhiên là gì?|What is the balance of nature?','Trạng thái ổn định tự nhiên của các cấp độ tổ chức sống|The natural steady state of living systems',['Mọi loài đều biến mất|Every species vanishes','Chỉ còn một loài|Only one species remains','Số lượng tăng mãi|Numbers grow for ever']]]),
  bank('Cách mạng tư sản và cách mạng công nghiệp|Bourgeois revolutions and the Industrial Revolution', [
    ['Sau Cách mạng tư sản Anh thế kỉ XVII, nước Anh theo thể chế nào?|After the English Revolution of the 17th century, England became a:','Quân chủ lập hiến|Constitutional monarchy',['Cộng hoà xã hội chủ nghĩa|Socialist republic','Quân chủ chuyên chế|Absolute monarchy','Thuộc địa|Colony']],
    ['Tuyên ngôn Độc lập của nước Mỹ được công bố vào ngày nào?|When was the American Declaration of Independence issued?','4 – 7 – 1776|4 July 1776',['14 – 7 – 1789|14 July 1789','2 – 9 – 1945|2 September 1945','1 – 1 – 1800|1 January 1800']],
    ['Tổng thống đầu tiên của nước Mỹ là ai?|Who was the first President of the United States?','Gioóc-giơ Oa-sinh-tơn|George Washington',['A-bra-ham Lin-côn|Abraham Lincoln','Tô-mát Giép-phéc-xơn|Thomas Jefferson','Na-pô-lê-ông|Napoleon']],
    ['Sự kiện nào mở đầu Cách mạng tư sản Pháp ngày 14 – 7 – 1789?|Which event began the French Revolution on 14 July 1789?','Quần chúng phá ngục Ba-xti|The storming of the Bastille',['Vua lên ngôi|The king\'s coronation','Ban hành hiến pháp|A constitution was issued','Trận Oa-téc-lô|The Battle of Waterloo']],
    ['Khẩu hiệu nổi tiếng của Cách mạng tư sản Pháp là gì?|What was the famous motto of the French Revolution?','Tự do – Bình đẳng – Bác ái|Liberty – Equality – Fraternity',['Độc lập – Tự do – Hạnh phúc|Independence – Freedom – Happiness','Hoà bình – Hữu nghị|Peace – Friendship','Đoàn kết – Kỉ cương|Unity – Discipline']],
    ['Cách mạng công nghiệp bắt đầu ở nước nào?|In which country did the Industrial Revolution begin?','Anh|Britain',['Pháp|France','Mỹ|The USA','Đức|Germany']],
    ['Ai chế tạo thành công máy hơi nước năm 1784?|Who built the successful steam engine of 1784?','Giêm Oát|James Watt',['Xti-phen-xơn|George Stephenson','Ê-đi-xơn|Thomas Edison','Niu-tơn|Isaac Newton']],
    ['Cách mạng công nghiệp tạo ra hai giai cấp cơ bản nào?|Which two basic classes did the Industrial Revolution create?','Tư sản và vô sản|Capitalists and workers',['Lãnh chúa và nông nô|Lords and serfs','Chủ nô và nô lệ|Slave owners and slaves','Vua và quý tộc|Kings and nobles']],
    ['Tác động tích cực của cách mạng công nghiệp là gì?|What was a good effect of the Industrial Revolution?','Năng suất lao động tăng cao, nhiều thành phố và trung tâm công nghiệp ra đời|Much higher productivity and new cities and industrial centres',['Sản xuất thủ công phát triển hơn máy móc|Handicraft overtook machines','Dân số thành thị giảm|Urban population fell','Giao thông chậm lại|Transport slowed']]]),
  bank('Thế giới cuối thế kỉ XIX – đầu thế kỉ XX|The world in the late 19th and early 20th centuries', [
    ['Ai soạn thảo "Tuyên ngôn của Đảng Cộng sản" (1848)?|Who wrote the "Communist Manifesto" (1848)?','C. Mác và Ph. Ăng-ghen|Karl Marx and Friedrich Engels',['V. I. Lê-nin|V. I. Lenin','Na-pô-lê-ông|Napoleon','Rút-xô|Rousseau']],
    ['Công xã Pa-ri ra đời năm nào?|When was the Paris Commune set up?','Năm 1871|1871',['Năm 1789|1789','Năm 1917|1917','Năm 1848|1848']],
    ['Chiến tranh thế giới thứ nhất diễn ra trong thời gian nào?|When did the First World War take place?','1914 – 1918',['1939 – 1945','1900 – 1905','1870 – 1871']],
    ['Cách mạng tháng Mười Nga năm 1917 do ai lãnh đạo?|Who led the Russian October Revolution of 1917?','V. I. Lê-nin|V. I. Lenin',['C. Mác|Karl Marx','Xta-lin|Stalin','Nga hoàng Ni-cô-lai II|Tsar Nicholas II']],
    ['Cuộc Duy tân Minh Trị (1868) diễn ra ở nước nào?|In which country did the Meiji Restoration (1868) take place?','Nhật Bản|Japan',['Trung Quốc|China','Ấn Độ|India','Xiêm|Siam']],
    ['Cách mạng Tân Hợi (1911) ở Trung Quốc do ai lãnh đạo?|Who led the Xinhai Revolution (1911) in China?','Tôn Trung Sơn|Sun Yat-sen',['Mao Trạch Đông|Mao Zedong','Khang Hữu Vi|Kang Youwei','Từ Hi Thái hậu|Empress Dowager Cixi']],
    ['Cuối thế kỉ XIX, nước nào ở Đông Nam Á giữ được độc lập?|Which Southeast Asian country stayed independent in the late 19th century?','Xiêm (Thái Lan)|Siam (Thailand)',['Việt Nam|Viet Nam','Lào|Laos','In-đô-nê-xi-a|Indonesia']],
    ['Cuối thế kỉ XIX, Ấn Độ là thuộc địa của nước nào?|In the late 19th century India was a colony of:','Anh|Britain',['Pháp|France','Hà Lan|The Netherlands','Tây Ban Nha|Spain']],
    ['Ai phát minh ra bóng đèn điện dùng được trong đời sống?|Who invented the practical electric light bulb?','Ê-đi-xơn|Thomas Edison',['Giêm Oát|James Watt','Đác-uyn|Charles Darwin','Men-đê-lê-ép|Dmitri Mendeleev']],
    ['Ai là tác giả thuyết tiến hoá?|Who proposed the theory of evolution?','Đác-uyn|Charles Darwin',['Niu-tơn|Isaac Newton','Men-đê-lê-ép|Dmitri Mendeleev','Lô-mô-nô-xốp|Mikhail Lomonosov']]]),
  bank('Việt Nam từ thế kỉ XVI đến thế kỉ XVIII|Viet Nam from the 16th to the 18th century', [
    ['Con sông nào là ranh giới chia đất nước thành Đàng Trong và Đàng Ngoài?|Which river divided the country into Dang Trong and Dang Ngoai?','Sông Gianh|The Gianh River',['Sông Hồng|The Red River','Sông Hương|The Perfume River','Sông Bến Hải|The Ben Hai River']],
    ['Thời Trịnh – Nguyễn phân tranh, ai cai quản Đàng Trong?|During the Trinh–Nguyen conflict, who ruled Dang Trong?','Chúa Nguyễn|The Nguyen lords',['Chúa Trịnh|The Trinh lords','Nhà Mạc|The Mac','Vua Quang Trung|King Quang Trung']],
    ['Các chúa Nguyễn lập ra đội nào để khai thác và thực thi chủ quyền ở quần đảo Hoàng Sa?|Which team did the Nguyen lords set up to work in and assert sovereignty over the Paracel Islands?','Đội Hoàng Sa|The Hoang Sa team',['Đội Cờ Đen|The Black Flag team','Nghĩa quân Lam Sơn|The Lam Son army','Đội Thiếu sinh quân|The cadet corps']],
    ['Thương cảng nào ở Đàng Trong nổi tiếng thế kỉ XVII?|Which trading port in Dang Trong was famous in the 17th century?','Hội An|Hoi An',['Phố Hiến|Pho Hien','Vân Đồn|Van Don','Hải Phòng|Hai Phong']],
    ['Ba anh em nào lãnh đạo phong trào Tây Sơn?|Which three brothers led the Tay Son movement?','Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ|Nguyen Nhac, Nguyen Hue and Nguyen Lu',['Lê Lợi, Lê Lai, Nguyễn Trãi|Le Loi, Le Lai and Nguyen Trai','Trịnh Kiểm, Trịnh Tùng, Trịnh Tráng|Trinh Kiem, Trinh Tung and Trinh Trang','Nguyễn Hoàng, Nguyễn Ánh, Nguyễn Kim|Nguyen Hoang, Nguyen Anh and Nguyen Kim']],
    ['Năm 1785, Nguyễn Huệ đánh tan quân Xiêm ở trận nào?|In 1785, in which battle did Nguyen Hue defeat the Siamese?','Rạch Gầm – Xoài Mút|Rach Gam – Xoai Mut',['Ngọc Hồi – Đống Đa|Ngoc Hoi – Dong Da','Bạch Đằng|Bach Dang','Chi Lăng|Chi Lang']],
    ['Tết Kỷ Dậu 1789, vua Quang Trung đại phá quân nào?|At Tet 1789, whom did King Quang Trung crush?','Quân Thanh|The Qing army',['Quân Minh|The Ming army','Quân Xiêm|The Siamese army','Quân Nguyên|The Yuan army']],
    ['Chiến thắng nào gắn với Tết Kỷ Dậu 1789?|Which victory belongs to Tet 1789?','Ngọc Hồi – Đống Đa|Ngoc Hoi – Dong Da',['Rạch Gầm – Xoài Mút|Rach Gam – Xoai Mut','Chi Lăng – Xương Giang|Chi Lang – Xuong Giang','Như Nguyệt|Nhu Nguyet']],
    ['Chữ viết nào dùng chữ cái La-tinh ghi âm tiếng Việt, ra đời trong thế kỉ XVII?|Which script, using Latin letters for Vietnamese, appeared in the 17th century?','Chữ Quốc ngữ|The Quoc ngu script',['Chữ Nôm|The Nom script','Chữ Hán|Chinese characters','Chữ Phạn|Sanskrit']],
    ['Vua Quang Trung đề cao loại chữ nào trong thi cử và văn bản?|Which script did King Quang Trung promote in exams and documents?','Chữ Nôm|The Nom script',['Chữ La-tinh|Latin','Chữ Phạn|Sanskrit','Chữ Pháp|French']]]),
  bank('Việt Nam từ thế kỉ XIX đến đầu thế kỉ XX|Viet Nam from the 19th to the early 20th century', [
    ['Nhà Nguyễn được thành lập năm nào?|When was the Nguyen dynasty founded?','Năm 1802|1802',['Năm 1789|1789','Năm 1858|1858','Năm 1884|1884']],
    ['Kinh đô của nhà Nguyễn đặt ở đâu?|Where was the Nguyen capital?','Phú Xuân (Huế)|Phu Xuan (Hue)',['Thăng Long|Thang Long','Gia Định|Gia Dinh','Hoa Lư|Hoa Lu']],
    ['Năm 1858, thực dân Pháp nổ súng mở đầu xâm lược nước ta ở đâu?|Where did the French open their invasion in 1858?','Đà Nẵng|Da Nang',['Hà Nội|Ha Noi','Gia Định|Gia Dinh','Huế|Hue']],
    ['Ai nói câu: "Bao giờ người Tây nhổ hết cỏ nước Nam thì mới hết người Nam đánh Tây"?|Who said: "Only when the French have pulled up all the grass in the South will there be no southerners left to fight them"?','Nguyễn Trung Trực|Nguyen Trung Truc',['Trương Định|Truong Dinh','Phan Đình Phùng|Phan Dinh Phung','Hoàng Hoa Thám|Hoang Hoa Tham']],
    ['Hiệp ước nào năm 1884 đánh dấu nước ta trở thành thuộc địa của Pháp?|Which treaty of 1884 marked our country becoming a French colony?','Hiệp ước Pa-tơ-nốt|The Patenotre Treaty',['Hiệp ước Nhâm Tuất|The Treaty of Saigon (1862)','Hiệp định Giơ-ne-vơ|The Geneva Accords','Hiệp định Pa-ri|The Paris Accords']],
    ['Ai thay mặt vua Hàm Nghi ra Chiếu Cần vương năm 1885?|Who issued the Can Vuong edict in King Ham Nghi\'s name in 1885?','Tôn Thất Thuyết|Ton That Thuyet',['Phan Thanh Giản|Phan Thanh Gian','Nguyễn Tri Phương|Nguyen Tri Phuong','Hoàng Diệu|Hoang Dieu']],
    ['Khởi nghĩa Hương Khê do ai lãnh đạo?|Who led the Huong Khe uprising?','Phan Đình Phùng|Phan Dinh Phung',['Hoàng Hoa Thám|Hoang Hoa Tham','Nguyễn Thiện Thuật|Nguyen Thien Thuat','Đinh Công Tráng|Dinh Cong Trang']],
    ['Ai lãnh đạo khởi nghĩa nông dân Yên Thế?|Who led the Yen The peasant uprising?','Hoàng Hoa Thám|Hoang Hoa Tham',['Phan Bội Châu|Phan Boi Chau','Phan Châu Trinh|Phan Chau Trinh','Lương Văn Can|Luong Van Can']],
    ['Phong trào Đông Du đưa thanh niên sang nước nào học tập, do ai khởi xướng?|The Dong Du movement sent young people to study where, and who started it?','Sang Nhật Bản, do Phan Bội Châu khởi xướng|To Japan, started by Phan Boi Chau',['Sang Pháp, do Phan Châu Trinh khởi xướng|To France, started by Phan Chau Trinh','Sang Trung Quốc, do Lương Văn Can khởi xướng|To China, started by Luong Van Can','Sang Nga, do Nguyễn Ái Quốc khởi xướng|To Russia, started by Nguyen Ai Quoc']],
    ['Năm 1911, Nguyễn Tất Thành ra đi tìm đường cứu nước từ đâu?|From where did Nguyen Tat Thanh leave to seek a way to save the country in 1911?','Bến Nhà Rồng (Sài Gòn)|Nha Rong Wharf (Saigon)',['Cảng Hải Phòng|Hai Phong Port','Cảng Đà Nẵng|Da Nang Port','Ga Hà Nội|Ha Noi Station']]]),
  bank('Châu Á thế kỉ XIX: Nhật Bản, Trung Quốc, Ấn Độ, Đông Nam Á|Asia in the 19th century', [
    ['Cuộc Duy tân Minh Trị đưa Nhật Bản trở thành nước thế nào?|What did the Meiji Restoration make Japan?','Nước tư bản công nghiệp hùng mạnh|A strong industrial capitalist country',['Thuộc địa của phương Tây|A Western colony','Nước nông nghiệp lạc hậu|A backward farming country','Nước bị chia cắt|A divided country']],
    ['Nội dung nào thuộc cải cách giáo dục thời Minh Trị?|Which was part of the Meiji education reform?','Thi hành giáo dục bắt buộc, chú trọng khoa học – kĩ thuật|Compulsory schooling with a focus on science and technology',['Cấm học khoa học|A ban on science','Chỉ dạy cho quý tộc|Schools only for nobles','Đóng cửa trường học|Closing schools']],
    ['Cuộc Chiến tranh thuốc phiện (1840 – 1842) là cuộc chiến giữa Trung Quốc với nước nào?|The Opium War (1840–1842) was between China and:','Anh|Britain',['Nhật Bản|Japan','Nga|Russia','Mỹ|The USA']],
    ['Cách mạng Tân Hợi (1911) có kết quả gì?|What did the Xinhai Revolution (1911) achieve?','Lật đổ triều đình Mãn Thanh, lập ra Trung Hoa Dân quốc|It overthrew the Qing and set up the Republic of China',['Khôi phục nhà Minh|It restored the Ming','Biến Trung Quốc thành thuộc địa|It made China a colony','Thống nhất với Nhật Bản|It united China with Japan']],
    ['Đảng Quốc đại là chính đảng của giai cấp tư sản nước nào?|The Congress Party was the bourgeois party of which country?','Ấn Độ|India',['Trung Quốc|China','Nhật Bản|Japan','Việt Nam|Viet Nam']],
    ['Cuối thế kỉ XIX, ba nước Việt Nam, Lào, Cam-pu-chia bị nước nào xâm chiếm?|In the late 19th century, which country took Viet Nam, Laos and Cambodia?','Pháp|France',['Anh|Britain','Hà Lan|The Netherlands','Tây Ban Nha|Spain']],
    ['In-đô-nê-xi-a từng là thuộc địa của nước nào?|Indonesia was once a colony of:','Hà Lan|The Netherlands',['Pháp|France','Anh|Britain','Mỹ|The USA']],
    ['Vì sao Xiêm giữ được độc lập?|Why did Siam keep its independence?','Nhờ cải cách và chính sách ngoại giao khôn khéo|Through reforms and skilful diplomacy',['Vì không ai muốn xâm chiếm|Because no one wanted it','Vì có quân đội mạnh nhất thế giới|Because it had the world\'s strongest army','Vì nằm trên đảo xa|Because it was a remote island']],
    ['Phi-líp-pin cuối thế kỉ XIX chuyển từ thuộc địa của Tây Ban Nha sang phụ thuộc nước nào?|In the late 19th century the Philippines passed from Spain to:','Mỹ|The USA',['Anh|Britain','Pháp|France','Nhật Bản|Japan']]]),
  bank('Địa lí Việt Nam: vị trí, lãnh thổ, địa hình, khoáng sản|Geography of Viet Nam: location, territory, landforms and minerals', [
    ['Việt Nam nằm ở khu vực nào?|Where is Viet Nam?','Đông Nam Á|Southeast Asia',['Đông Bắc Á|Northeast Asia','Nam Á|South Asia','Tây Á|West Asia']],
    ['Trên đất liền, Việt Nam giáp những nước nào?|Which countries border Viet Nam on land?','Trung Quốc, Lào, Cam-pu-chia|China, Laos and Cambodia',['Thái Lan, Mi-an-ma, Lào|Thailand, Myanmar and Laos','Trung Quốc, Thái Lan, Ma-lai-xi-a|China, Thailand and Malaysia','Lào, Thái Lan, Cam-pu-chia|Laos, Thailand and Cambodia']],
    ['Đường bờ biển nước ta dài khoảng bao nhiêu?|About how long is Viet Nam\'s coastline?','3260 km',['1000 km','10 000 km','500 km']],
    ['Lãnh thổ phần đất liền nước ta có hình dạng thế nào?|What shape is Viet Nam\'s mainland?','Kéo dài theo chiều bắc – nam, hẹp ngang|Long from north to south and narrow',['Hình tròn|Round','Rộng theo chiều đông – tây|Wide from east to west','Hình vuông|Square']],
    ['Đồi núi chiếm khoảng bao nhiêu diện tích phần đất liền nước ta?|About how much of Viet Nam\'s mainland is hills and mountains?','Khoảng 3/4|About three quarters',['Khoảng 1/4|About one quarter','Khoảng 1/2|About half','Khoảng 1/10|About one tenth']],
    ['Đỉnh núi cao nhất nước ta là đỉnh nào?|Which is the highest peak in Viet Nam?','Phan-xi-păng|Fansipan',['Ngọc Linh|Ngoc Linh','Bà Đen|Ba Den','Bạch Mã|Bach Ma']],
    ['Hai đồng bằng lớn nhất nước ta là gì?|Which are Viet Nam\'s two largest plains?','Đồng bằng sông Hồng và đồng bằng sông Cửu Long|The Red River Delta and the Mekong Delta',['Đồng bằng Thanh Hoá và Nghệ An|The Thanh Hoa and Nghe An plains','Đồng bằng Tuy Hoà và Phan Rang|The Tuy Hoa and Phan Rang plains','Cao nguyên Mộc Châu và Di Linh|The Moc Chau and Di Linh plateaus']],
    ['Than đá ở nước ta tập trung nhiều nhất ở tỉnh nào?|Where is most of Viet Nam\'s coal found?','Quảng Ninh|Quang Ninh',['Cà Mau|Ca Mau','Đắk Lắk|Dak Lak','Bến Tre|Ben Tre']],
    ['Dầu mỏ và khí tự nhiên ở nước ta phân bố chủ yếu ở đâu?|Where are Viet Nam\'s oil and gas mainly found?','Thềm lục địa phía nam|The southern continental shelf',['Vùng núi Tây Bắc|The north-western mountains','Tây Nguyên|The Central Highlands','Đồng bằng sông Hồng|The Red River Delta']],
    ['Bô-xít (quặng nhôm) có nhiều ở vùng nào?|Where is bauxite (aluminium ore) plentiful?','Tây Nguyên|The Central Highlands',['Đồng bằng sông Cửu Long|The Mekong Delta','Đồng bằng sông Hồng|The Red River Delta','Duyên hải miền Trung|The central coast']]]),
  bank('Địa lí Việt Nam: khí hậu, sông ngòi|Geography of Viet Nam: climate and rivers', [
    ['Khí hậu nước ta có tính chất gì?|What is Viet Nam\'s climate?','Nhiệt đới ẩm gió mùa|Tropical, humid and monsoonal',['Ôn đới lục địa|Temperate continental','Hàn đới|Polar','Hoang mạc|Desert']],
    ['Gió mùa mùa đông ở miền Bắc thổi theo hướng nào?|From which direction does the winter monsoon blow in the north?','Đông bắc|North-east',['Tây nam|South-west','Đông nam|South-east','Tây bắc|North-west']],
    ['Miền Bắc nước ta có mùa đông thế nào?|What is winter like in northern Viet Nam?','Lạnh|Cold',['Nóng quanh năm|Hot all year','Có tuyết phủ khắp nơi|Snow everywhere','Không có mùa đông|No winter']],
    ['Khí hậu miền Nam chia thành hai mùa nào?|Which two seasons does southern Viet Nam have?','Mùa mưa và mùa khô|The rainy and the dry season',['Mùa xuân và mùa thu|Spring and autumn','Mùa đông và mùa hè|Winter and summer','Mùa tuyết và mùa nắng|The snowy and the sunny season']],
    ['Bão ở nước ta thường xảy ra vào thời gian nào?|When do typhoons usually hit Viet Nam?','Mùa hạ và mùa thu (khoảng tháng 6 đến tháng 11)|Summer and autumn (about June to November)',['Tháng 1 đến tháng 3|January to March','Quanh năm như nhau|Equally all year','Chỉ tháng 12|Only in December']],
    ['Sông ngòi nước ta có đặc điểm nào?|What are Viet Nam\'s rivers like?','Mạng lưới dày đặc, nhiều nước, chế độ nước theo mùa|A dense network, plenty of water and a seasonal flow',['Rất ít sông|Very few rivers','Đóng băng mùa đông|Frozen in winter','Không có mùa lũ|No flood season']],
    ['Hai hệ thống sông lớn nhất nước ta là gì?|Which are Viet Nam\'s two largest river systems?','Sông Hồng và sông Mê Công (Cửu Long)|The Red River and the Mekong',['Sông Hương và sông Hàn|The Perfume and the Han','Sông Gianh và sông Bến Hải|The Gianh and the Ben Hai','Sông Mã và sông Cả|The Ma and the Ca']],
    ['Sông ngòi nước ta chảy theo hai hướng chính nào?|In which two main directions do Viet Nam\'s rivers flow?','Tây bắc – đông nam và vòng cung|North-west to south-east, and in arcs',['Đông – tây và nam – bắc|East to west and south to north','Chỉ bắc – nam|Only north to south','Không theo hướng nào|No direction']],
    ['Biến đổi khí hậu ảnh hưởng thế nào đến đồng bằng sông Cửu Long?|How does climate change affect the Mekong Delta?','Hạn hán, xâm nhập mặn tăng|More drought and salt-water intrusion',['Tuyết rơi nhiều|Heavy snow','Đất cao lên|The land rises','Không ảnh hưởng|No effect']],
    ['Hồ, đầm có vai trò gì?|What are lakes and lagoons good for?','Điều hoà dòng chảy, cung cấp nước, nuôi thuỷ sản|Steadying river flow, supplying water and fish farming',['Gây ra bão|Causing typhoons','Làm đất khô cằn|Drying out the land','Không có vai trò|Nothing']]]),
  bank('Địa lí Việt Nam: đất, sinh vật, biển đảo|Geography of Viet Nam: soil, wildlife, seas and islands', [
    ['Nhóm đất nào chiếm diện tích lớn nhất ở vùng đồi núi nước ta?|Which soil covers most of Viet Nam\'s hills and mountains?','Đất feralit|Feralit soil',['Đất phù sa|Alluvial soil','Đất mặn|Saline soil','Đất cát|Sandy soil']],
    ['Đất phù sa thích hợp nhất để trồng cây gì?|Alluvial soil is best for growing:','Lúa nước|Wet rice',['Cà phê|Coffee','Cao su|Rubber','Thông|Pine']],
    ['Đất feralit trên đá ba-dan ở Tây Nguyên thích hợp trồng cây gì?|Feralit soil on basalt in the Central Highlands suits:','Cà phê, cao su, hồ tiêu|Coffee, rubber and pepper',['Lúa nước|Wet rice','Rừng ngập mặn|Mangroves','Rong biển|Seaweed']],
    ['Sinh vật nước ta có đặc điểm nổi bật nào?|What stands out about Viet Nam\'s wildlife?','Rất phong phú, đa dạng|It is very rich and varied',['Rất nghèo nàn|It is very poor','Chỉ có ở biển|It is only in the sea','Chỉ có vài loài|Only a few species']],
    ['Vườn quốc gia đầu tiên của nước ta là vườn nào?|Which was Viet Nam\'s first national park?','Cúc Phương|Cuc Phuong',['Cát Tiên|Cat Tien','Phong Nha – Kẻ Bàng|Phong Nha – Ke Bang','Tràm Chim|Tram Chim']],
    ['Vùng biển nước ta là một phần của biển nào?|Viet Nam\'s sea is part of which sea?','Biển Đông|The East Sea (South China Sea)',['Biển Đỏ|The Red Sea','Biển Đen|The Black Sea','Địa Trung Hải|The Mediterranean Sea']],
    ['Quần đảo Hoàng Sa thuộc thành phố nào?|The Paracel Islands belong to which city?','Đà Nẵng|Da Nang',['Hải Phòng|Hai Phong','Nha Trang|Nha Trang','Vũng Tàu|Vung Tau']],
    ['Quần đảo Trường Sa thuộc tỉnh nào?|The Spratly Islands belong to which province?','Khánh Hoà|Khanh Hoa',['Quảng Ninh|Quang Ninh','Kiên Giang|Kien Giang','Bình Thuận|Binh Thuan']],
    ['Lãnh hải nước ta rộng bao nhiêu hải lí tính từ đường cơ sở?|How wide is Viet Nam\'s territorial sea from the baseline?','12 hải lí|12 nautical miles',['200 hải lí|200 nautical miles','24 hải lí|24 nautical miles','3 hải lí|3 nautical miles']],
    ['Vùng đặc quyền kinh tế rộng bao nhiêu hải lí tính từ đường cơ sở?|How wide is the exclusive economic zone from the baseline?','200 hải lí|200 nautical miles',['12 hải lí|12 nautical miles','24 hải lí|24 nautical miles','1000 hải lí|1000 nautical miles']]]),
  bank('Tin học: thông tin số, bảng tính, lập trình|Computing: digital information, spreadsheets and programming', [
    ['Thông tin số có đặc điểm nào?|What is true of digital information?','Dễ sao chép, lan truyền nhanh, khó xoá bỏ hoàn toàn|Easy to copy, fast to spread and hard to erase completely',['Không thể sao chép|It cannot be copied','Tự biến mất sau một ngày|It vanishes after a day','Luôn luôn chính xác|It is always accurate']],
    ['Trước khi chia sẻ một tin trên mạng, em nên làm gì?|What should you do before sharing a news item online?','Kiểm tra nguồn tin có đáng tin cậy không|Check whether the source is reliable',['Chia sẻ ngay cho nhanh|Share it at once','Thêm thắt cho hấp dẫn|Spice it up','Hỏi người lạ trên mạng|Ask a stranger online']],
    ['Hành vi nào vi phạm đạo đức, pháp luật khi dùng công nghệ số?|Which breaks ethics and the law when using digital technology?','Dùng phần mềm lậu, chép bài của người khác mà không ghi nguồn|Using pirated software or copying work without credit',['Ghi rõ nguồn khi trích dẫn|Citing your sources','Xin phép trước khi đăng ảnh bạn|Asking before posting a friend\'s photo','Dùng phần mềm miễn phí hợp pháp|Using legal free software']],
    ['Trong bảng tính, địa chỉ $A$1 là loại địa chỉ gì?|In a spreadsheet, $A$1 is which kind of address?','Địa chỉ tuyệt đối|An absolute address',['Địa chỉ tương đối|A relative address','Địa chỉ hỗn hợp|A mixed address','Địa chỉ thư điện tử|An email address']],
    ['Khi sao chép công thức =A1+B1 từ ô C1 xuống ô C2, công thức trở thành gì?|When =A1+B1 is copied from C1 down to C2, it becomes:','=A2+B2',['=A1+B1','=B1+C1','=A1+B2']],
    ['Muốn chỉ hiện những hàng thoả mãn một điều kiện trong bảng tính, em dùng công cụ nào?|Which tool shows only the rows that meet a condition?','Lọc dữ liệu (Filter)|Filter',['Sắp xếp (Sort)|Sort','Tô màu ô|Cell fill','Gộp ô|Merge cells']],
    ['Muốn so sánh doanh thu các tháng một cách trực quan, em nên làm gì?|How can you compare monthly sales clearly?','Tạo biểu đồ từ bảng dữ liệu|Make a chart from the table',['Xoá bớt số liệu|Delete some figures','Đổi phông chữ|Change the font','Ẩn các cột|Hide the columns']],
    ['Trong lập trình, biến dùng để làm gì?|What is a variable for in programming?','Lưu trữ giá trị có thể thay đổi khi chương trình chạy|Storing a value that can change while the program runs',['Trang trí giao diện|Decorating the screen','Tắt máy tính|Shutting down the computer','Kết nối mạng|Connecting to the network']],
    ['Giá trị "Hà Nội" thuộc kiểu dữ liệu nào?|What type of data is "Ha Noi"?','Xâu kí tự (văn bản)|String (text)',['Số nguyên|Integer','Số thực|Real number','Lôgic|Boolean']],
    ['Cấu trúc "nếu … thì … nếu không thì …" là cấu trúc gì?|"If … then … else …" is which structure?','Rẽ nhánh|Branching',['Lặp|Looping','Tuần tự|Sequence','Khai báo biến|Variable declaration']],
    ['Gỡ lỗi chương trình là gì?|What is debugging?','Tìm và sửa lỗi để chương trình chạy đúng|Finding and fixing errors so the program works',['Xoá chương trình|Deleting the program','Đổi tên chương trình|Renaming the program','In chương trình ra giấy|Printing the program']]]),
  bank('Công nghệ: vẽ kĩ thuật, cơ khí, kĩ thuật điện|Technology: technical drawing, mechanics and electrical engineering', [
    ['Hình chiếu đứng là hình chiếu có hướng chiếu từ đâu?|The front view is projected from:','Từ trước tới|The front',['Từ trên xuống|Above','Từ trái sang|The left','Từ dưới lên|Below']],
    ['Hình chiếu bằng có hướng chiếu từ đâu?|The top view is projected from:','Từ trên xuống|Above',['Từ trước tới|The front','Từ trái sang|The left','Từ sau tới|The back']],
    ['Khổ giấy A4 có kích thước bao nhiêu?|What size is A4 paper?','297 mm × 210 mm',['420 mm × 297 mm','594 mm × 420 mm','210 mm × 148 mm']],
    ['Trên bản vẽ kĩ thuật, nét liền đậm dùng để vẽ gì?|On a technical drawing, a thick continuous line shows:','Đường bao thấy, cạnh thấy|Visible outlines and edges',['Đường kích thước|Dimension lines','Đường tâm, đường trục|Centre lines and axes','Cạnh khuất|Hidden edges']],
    ['Tỉ lệ 1 : 2 trên bản vẽ là tỉ lệ gì?|A scale of 1 : 2 on a drawing is a:','Tỉ lệ thu nhỏ|Reduction scale',['Tỉ lệ phóng to|Enlargement scale','Tỉ lệ nguyên hình|Full-size scale','Không phải tỉ lệ|Not a scale']],
    ['Vật liệu nào là kim loại đen?|Which is a ferrous metal?','Gang, thép|Cast iron and steel',['Đồng, nhôm|Copper and aluminium','Nhựa, cao su|Plastic and rubber','Gỗ, tre|Wood and bamboo']],
    ['Xe đạp truyền chuyển động từ đĩa đến líp bằng bộ truyền nào?|How is motion passed from the chainring to the rear sprocket of a bike?','Truyền động xích|Chain drive',['Truyền động đai|Belt drive','Truyền động bánh răng trực tiếp|Direct gear drive','Truyền động ma sát|Friction drive']],
    ['Cơ cấu tay quay – con trượt biến đổi chuyển động gì?|A crank–slider mechanism changes:','Chuyển động quay thành tịnh tiến và ngược lại|Rotation into straight-line motion and back',['Chuyển động thẳng thành đứng yên|Straight motion into rest','Nhiệt thành điện|Heat into electricity','Điện thành ánh sáng|Electricity into light']],
    ['Nguyên nhân nào gây tai nạn điện?|What causes electrical accidents?','Chạm vào vật mang điện, vi phạm khoảng cách an toàn với lưới điện cao áp|Touching live parts or going too close to high-voltage lines',['Dùng bút thử điện|Using a tester screwdriver','Ngắt cầu dao khi sửa|Switching off before repairs','Đi dép cách điện|Wearing insulating shoes']],
    ['Khi thấy người bị điện giật, việc đầu tiên cần làm là gì?|What is the first thing to do when someone is being electrocuted?','Ngắt nguồn điện hoặc dùng vật cách điện tách nạn nhân ra|Cut the power or use an insulator to free the person',['Dùng tay kéo nạn nhân|Pull the person with bare hands','Dội nước vào|Throw water on them','Bỏ chạy|Run away']],
    ['Cảm biến ánh sáng trong mạch điện điều khiển dùng để làm gì?|What is a light sensor in a control circuit used for?','Tự động bật, tắt đèn theo độ sáng|Switching lamps on and off by brightness',['Đo khối lượng|Measuring mass','Phát ra âm thanh|Making sound','Làm mát động cơ|Cooling a motor']]]),
  bank('Giáo dục công dân: lao động, lẽ phải, phòng ngừa nguy hiểm|Civics: work, standing up for what is right and staying safe', [
    ['Tôn trọng sự đa dạng của các dân tộc là gì?|What does respecting the diversity of peoples mean?','Tôn trọng tính cách, truyền thống, văn hoá của các dân tộc khác|Respecting other peoples\' character, traditions and cultures',['Coi dân tộc mình là nhất|Believing your own people are the best','Chê bai phong tục khác|Mocking other customs','Chỉ học văn hoá nước ngoài|Learning only foreign cultures']],
    ['Lao động cần cù, sáng tạo đem lại điều gì?|What does hard, creative work bring?','Nâng cao hiệu quả công việc, hoàn thiện bản thân|Better results and personal growth',['Chỉ thêm mệt mỏi|Only tiredness','Không ích lợi gì|No benefit','Làm mất thời gian|A waste of time']],
    ['Bảo vệ lẽ phải là gì?|What does standing up for what is right mean?','Công nhận, ủng hộ, làm theo điều đúng đắn; không chấp nhận điều sai trái|Accepting and backing what is right, and rejecting what is wrong',['Bênh người thân dù sai|Siding with relatives even when wrong','Im lặng trước cái sai|Staying silent about wrongdoing','Theo số đông|Following the crowd']],
    ['Hành vi nào là bạo lực gia đình?|Which is domestic violence?','Đánh đập, lăng mạ, xúc phạm thành viên trong gia đình|Beating, insulting or humiliating family members',['Góp ý nhẹ nhàng|Giving gentle advice','Cùng nhau làm việc nhà|Doing housework together','Hỏi han, chăm sóc|Asking after and caring for each other']],
    ['Khi chứng kiến bạo lực gia đình, em nên làm gì?|What should you do if you see domestic violence?','Tìm sự giúp đỡ của người lớn tin cậy, gọi 111 hoặc 113|Get help from a trusted adult and call 111 or 113',['Im lặng vì là chuyện riêng|Stay silent because it is private','Quay video đăng mạng|Film it and post it online','Cổ vũ|Cheer it on']],
    ['Lập kế hoạch chi tiêu giúp gì?|What does a spending plan help you do?','Chủ động, cân đối thu chi, tránh lãng phí|Stay in control, balance income and spending and avoid waste',['Tiêu được nhiều hơn|Spend more','Không cần tiết kiệm|Stop saving','Vay nợ dễ hơn|Borrow more easily']],
    ['Vật nào thuộc nhóm dễ gây cháy, nổ?|Which can easily cause fire or explosion?','Xăng, bình ga, pháo|Petrol, gas cylinders and firecrackers',['Sách vở|Books','Nước lọc|Drinking water','Gạch, đá|Bricks and stones']],
    ['Khi phát hiện vật lạ nghi là bom, mìn, em nên làm gì?|What should you do if you find something that may be a bomb or mine?','Không chạm vào, tránh xa và báo ngay cho người lớn, công an|Do not touch it, keep away and tell adults or the police at once',['Nhặt về xem thử|Pick it up for a look','Dùng que chọc vào|Poke it with a stick','Ném cho bạn|Throw it to a friend']],
    ['Theo pháp luật Việt Nam, độ tuổi lao động tối thiểu nói chung là bao nhiêu?|Under Vietnamese law, what is the general minimum working age?','Đủ 15 tuổi|15',['Đủ 10 tuổi|10','Đủ 12 tuổi|12','Đủ 21 tuổi|21']],
    ['Xác định mục tiêu cá nhân rõ ràng giúp em điều gì?|What does a clear personal goal do for you?','Có định hướng và động lực để hoàn thiện bản thân|It gives direction and motivation to improve',['Thêm áp lực vô ích|Pointless extra pressure','Không cần học nữa|No need to study','Phụ thuộc người khác|Dependence on others']]]),
];
SCI[8].push(...SCI8_Y);
/* LỚP 9 bổ sung (CT 2018): Khoa học tự nhiên (năng lượng cơ học, ánh sáng, điện, điện từ – năng lượng với cuộc sống, kim loại – phi kim, hợp chất hữu cơ – nhiên liệu,
   ethylic alcohol – acetic acid – lipid – carbohydrate – protein – polymer, di truyền, tiến hoá), Lịch sử và Địa lí (thế giới 1918 – 1945, Việt Nam 1918 – 1945, 1945 – 1954, 1954 – 1975,
   từ 1975 đến nay, thế giới từ 1945 đến nay, dân cư – kinh tế Việt Nam, các vùng kinh tế, biển đảo), Tin học, Công nghệ – định hướng nghề nghiệp, Giáo dục công dân. */
const SCI9_Y = [
  bank('Năng lượng cơ học: động năng, thế năng, công, công suất|Mechanical energy: kinetic and potential energy, work and power', [
    ['Động năng của một vật phụ thuộc vào những yếu tố nào?|What does an object\'s kinetic energy depend on?','Khối lượng và tốc độ của vật|Its mass and speed',['Độ cao và màu sắc|Its height and colour','Thể tích và nhiệt độ|Its volume and temperature','Hình dạng của vật|Its shape']],
    ['Thế năng trọng trường của một vật phụ thuộc vào những yếu tố nào?|What does gravitational potential energy depend on?','Trọng lượng và độ cao của vật|Its weight and height',['Tốc độ của vật|Its speed','Màu sắc của vật|Its colour','Nhiệt độ của vật|Its temperature']],
    ['Cơ năng của một vật là gì?|What is an object\'s mechanical energy?','Tổng động năng và thế năng của vật|The sum of its kinetic and potential energy',['Hiệu động năng và thế năng|Kinetic minus potential energy','Chỉ là động năng|Only its kinetic energy','Nhiệt năng của vật|Its thermal energy']],
    ['Khi quả bóng rơi từ trên cao xuống, năng lượng chuyển hoá thế nào?|How does energy change as a ball falls?','Thế năng chuyển hoá thành động năng|Potential energy turns into kinetic energy',['Động năng chuyển hoá thành thế năng|Kinetic energy turns into potential energy','Không có sự chuyển hoá|Nothing changes','Điện năng thành quang năng|Electrical energy turns into light']],
    ['Công cơ học được tính bằng công thức nào?|Which formula gives mechanical work?','A = F · s',['A = F / s','A = F + s','A = s / F']],
    ['Đơn vị của công là gì?|What is the unit of work?','Jun (J)|Joule (J)',['Oát (W)|Watt (W)','Niutơn (N)|Newton (N)','Pascal (Pa)|Pascal (Pa)']],
    ['Công suất cho biết điều gì?|What does power tell us?','Tốc độ thực hiện công|How fast work is done',['Độ lớn của lực|The size of a force','Quãng đường đi được|The distance travelled','Khối lượng của vật|The mass of an object']],
    ['Đơn vị của công suất là gì?|What is the unit of power?','Oát (W)|Watt (W)',['Jun (J)|Joule (J)','Niutơn (N)|Newton (N)','Vôn (V)|Volt (V)']],
    ['Một người kéo vật với lực 50 N đi được 4 m theo hướng của lực. Công thực hiện là:|A person pulls with a 50 N force for 4 m along the force. The work done is:','200 J',['12,5 J|12.5 J','54 J','46 J']],
    ['Một máy thực hiện công 600 J trong 20 s. Công suất của máy là:|A machine does 600 J of work in 20 s. Its power is:','30 W',['12 000 W|12,000 W','620 W','580 W']],
    ['Trường hợp nào có công cơ học?|In which case is mechanical work done?','Người đẩy xe hàng chuyển động|A person pushes a moving trolley',['Người đứng yên xách cặp|A person stands still holding a bag','Quyển sách nằm yên trên bàn|A book lies on a table','Người đẩy bức tường không dịch chuyển|A person pushes a wall that does not move']]]),
  bank('Ánh sáng: khúc xạ, lăng kính, thấu kính|Light: refraction, prisms and lenses', [
    ['Hiện tượng khúc xạ ánh sáng là gì?|What is refraction?','Tia sáng bị gãy khúc khi truyền xiên góc qua mặt phân cách hai môi trường trong suốt|A ray bends as it passes at an angle between two transparent media',['Tia sáng bị hắt lại môi trường cũ|A ray bounces back','Ánh sáng bị hấp thụ hết|Light is fully absorbed','Ánh sáng truyền thẳng|Light travels straight']],
    ['Chiếc đũa cắm nghiêng vào cốc nước trông như bị gãy là do hiện tượng gì?|A chopstick in a glass of water looks bent because of:','Khúc xạ ánh sáng|Refraction',['Phản xạ ánh sáng|Reflection','Tán sắc ánh sáng|Dispersion','Nhiễm điện|Electric charge']],
    ['Phản xạ toàn phần xảy ra khi ánh sáng truyền thế nào?|Total internal reflection happens when light travels:','Từ môi trường chiết suất lớn sang môi trường chiết suất nhỏ hơn với góc tới đủ lớn|From a denser to a less dense medium at a large enough angle',['Từ không khí vào nước|From air into water','Vuông góc với mặt phân cách|Straight through at 90°','Trong chân không|In a vacuum']],
    ['Cáp quang truyền tín hiệu dựa vào hiện tượng nào?|Optical fibres carry signals using:','Phản xạ toàn phần|Total internal reflection',['Khúc xạ qua lăng kính|Refraction in a prism','Nhiễm điện do cọ xát|Charging by rubbing','Dẫn nhiệt|Heat conduction']],
    ['Chiếu ánh sáng trắng qua lăng kính, ta thu được gì?|What do we get when white light passes through a prism?','Dải màu từ đỏ đến tím|A band of colours from red to violet',['Chỉ ánh sáng trắng|Only white light','Chỉ ánh sáng đỏ|Only red light','Bóng tối|Darkness']],
    ['Thấu kính hội tụ có đặc điểm gì?|What is a converging lens like?','Phần rìa mỏng hơn phần giữa|Thinner at the edge than in the middle',['Phần rìa dày hơn phần giữa|Thicker at the edge than in the middle','Hai mặt phẳng song song|Two flat parallel faces','Không cho ánh sáng đi qua|It blocks light']],
    ['Chùm tia tới song song với trục chính của thấu kính hội tụ cho chùm tia ló thế nào?|Rays parallel to the axis of a converging lens come out:','Hội tụ tại tiêu điểm|Meeting at the focus',['Phân kì|Spreading apart','Song song|Parallel','Bị phản xạ lại|Reflected back']],
    ['Thấu kính phân kì luôn cho ảnh của vật thật thế nào?|What image of a real object does a diverging lens always give?','Ảnh ảo, cùng chiều, nhỏ hơn vật|A virtual, upright, smaller image',['Ảnh thật, ngược chiều|A real, inverted image','Ảnh ảo, lớn hơn vật|A virtual, larger image','Không có ảnh|No image']],
    ['Kính lúp là loại thấu kính nào?|What kind of lens is a magnifying glass?','Thấu kính hội tụ có tiêu cự ngắn|A converging lens with a short focal length',['Thấu kính phân kì|A diverging lens','Gương phẳng|A plane mirror','Lăng kính|A prism']],
    ['Người bị cận thị đeo kính gì?|What glasses do short-sighted people wear?','Kính phân kì|Diverging lenses',['Kính hội tụ|Converging lenses','Kính lúp|A magnifying glass','Kính râm|Sunglasses']],
    ['Vật màu đỏ dưới ánh sáng trắng có màu đỏ vì sao?|Why does a red object look red in white light?','Nó phản xạ (tán xạ) tốt ánh sáng đỏ và hấp thụ các màu khác|It reflects red light well and absorbs the other colours',['Nó hấp thụ ánh sáng đỏ|It absorbs red light','Nó tự phát ra ánh sáng đỏ|It gives out red light','Nó hấp thụ mọi ánh sáng|It absorbs all light']]]),
  bank('Điện: điện trở, định luật Ohm, năng lượng điện|Electricity: resistance, Ohm\'s law and electrical energy', [
    ['Định luật Ohm được viết bằng công thức nào?|Which formula states Ohm\'s law?','I = U / R',['I = U · R','I = R / U','I = U + R']],
    ['Đơn vị của điện trở là gì?|What is the unit of resistance?','Ôm (Ω)|Ohm (Ω)',['Ampe (A)|Ampere (A)','Vôn (V)|Volt (V)','Oát (W)|Watt (W)']],
    ['Điện trở của dây dẫn phụ thuộc vào những yếu tố nào?|What does the resistance of a wire depend on?','Chiều dài, tiết diện và vật liệu làm dây|Its length, cross-section and material',['Màu của vỏ dây|The colour of its coating','Hình dạng cuộn dây|How it is coiled','Khối lượng của nguồn điện|The mass of the battery']],
    ['Dây dẫn càng dài thì điện trở thế nào?|The longer a wire, the:','Càng lớn|Greater its resistance',['Càng nhỏ|Smaller its resistance','Không đổi|Resistance stays the same','Bằng 0|Resistance is zero']],
    ['Trong đoạn mạch nối tiếp, cường độ dòng điện thế nào?|In a series circuit, the current is:','Bằng nhau tại mọi điểm|The same everywhere',['Khác nhau ở mỗi điện trở|Different in each resistor','Bằng 0|Zero','Lớn nhất ở điện trở lớn nhất|Greatest in the largest resistor']],
    ['Hai điện trở 4 Ω và 6 Ω mắc nối tiếp. Điện trở tương đương là:|Resistors of 4 Ω and 6 Ω are in series. The total resistance is:','10 Ω',['2,4 Ω|2.4 Ω','24 Ω','2 Ω']],
    ['Hai điện trở 6 Ω và 3 Ω mắc song song. Điện trở tương đương là:|Resistors of 6 Ω and 3 Ω are in parallel. The total resistance is:','2 Ω',['9 Ω','18 Ω','3 Ω']],
    ['Trong đoạn mạch song song, hiệu điện thế giữa hai đầu các nhánh thế nào?|In a parallel circuit, the voltage across each branch is:','Bằng nhau|The same',['Khác nhau|Different','Bằng 0|Zero','Tỉ lệ với điện trở|Proportional to the resistance']],
    ['Công suất điện được tính bằng công thức nào?|Which formula gives electrical power?','P = U · I',['P = U / I','P = U + I','P = I / U']],
    ['Số đếm của công tơ điện cho biết điều gì?|What does an electricity meter show?','Lượng điện năng đã sử dụng (kWh)|The electrical energy used (kWh)',['Cường độ dòng điện|The current','Hiệu điện thế|The voltage','Điện trở của dây|The wire\'s resistance']],
    ['Bóng đèn 220 V – 40 W hoạt động bình thường trong 5 giờ tiêu thụ bao nhiêu điện năng?|A 220 V – 40 W lamp runs normally for 5 hours. How much energy does it use?','0,2 kWh|0.2 kWh',['200 kWh','8 kWh','45 kWh']],
    ['Việc nào giúp tiết kiệm điện?|Which saves electricity?','Tắt thiết bị khi không dùng, chọn thiết bị hiệu suất cao|Switching off unused devices and choosing efficient ones',['Bật đèn cả ngày|Leaving lights on all day','Để tủ lạnh mở cửa|Leaving the fridge open','Dùng bóng đèn sợi đốt công suất lớn|Using high-power filament lamps']]]),
  bank('Điện từ và năng lượng với cuộc sống|Electromagnetism and energy for life', [
    ['Hiện tượng cảm ứng điện từ là gì?|What is electromagnetic induction?','Xuất hiện dòng điện cảm ứng khi số đường sức từ xuyên qua cuộn dây kín biến thiên|A current appears when the magnetic field lines through a closed coil change',['Nam châm hút sắt|A magnet attracts iron','Dây dẫn nóng lên|A wire heats up','Vật nhiễm điện hút giấy|A charged object attracts paper']],
    ['Ai phát hiện ra hiện tượng cảm ứng điện từ?|Who discovered electromagnetic induction?','Michael Faraday',['Isaac Newton','Albert Einstein','Alessandro Volta']],
    ['Dòng điện xoay chiều là dòng điện thế nào?|What is alternating current?','Luân phiên đổi chiều|Current that keeps changing direction',['Không bao giờ đổi chiều|Current that never changes direction','Chỉ có trong pin|Current found only in batteries','Không có tác dụng nhiệt|Current with no heating effect']],
    ['Thiết bị nào tạo ra dòng điện xoay chiều?|Which device produces alternating current?','Máy phát điện xoay chiều|An AC generator',['Pin|A battery','Acquy|An accumulator','Pin mặt trời|A solar cell']],
    ['Mạng điện sinh hoạt ở Việt Nam có hiệu điện thế và tần số bao nhiêu?|What are the voltage and frequency of Viet Nam\'s household supply?','220 V – 50 Hz',['110 V – 60 Hz','12 V – 50 Hz','380 V – 100 Hz']],
    ['Nguồn năng lượng nào là năng lượng tái tạo?|Which is a renewable energy source?','Năng lượng mặt trời, gió, nước|Solar, wind and water power',['Than đá|Coal','Dầu mỏ|Oil','Khí tự nhiên|Natural gas']],
    ['Nhiên liệu hoá thạch gồm những gì?|What are the fossil fuels?','Than đá, dầu mỏ, khí tự nhiên|Coal, oil and natural gas',['Gió và nắng|Wind and sunlight','Nước và sóng biển|Water and waves','Gỗ và rơm|Wood and straw']],
    ['Đốt nhiên liệu hoá thạch gây ra vấn đề gì?|What problem does burning fossil fuels cause?','Phát thải khí nhà kính, gây ô nhiễm không khí|Greenhouse gas emissions and air pollution',['Làm sạch không khí|It cleans the air','Tăng lượng oxygen|It adds oxygen','Không ảnh hưởng gì|Nothing']],
    ['Năng lượng trên Trái Đất chủ yếu có nguồn gốc từ đâu?|Where does most of the Earth\'s energy come from?','Mặt Trời|The Sun',['Mặt Trăng|The Moon','Các vì sao xa|Distant stars','Lòng đất|Underground']],
    ['Nhà máy thuỷ điện chuyển hoá năng lượng nào thành điện năng?|A hydroelectric plant turns which energy into electricity?','Cơ năng của dòng nước|The mechanical energy of water',['Hoá năng của than|The chemical energy of coal','Năng lượng hạt nhân|Nuclear energy','Quang năng|Light energy']]]),
  bank('Kim loại và phi kim|Metals and non-metals', [
    ['Tính chất vật lí chung của kim loại là gì?|What physical properties do metals share?','Dẫn điện, dẫn nhiệt, có ánh kim, tính dẻo|They conduct electricity and heat, are shiny and can be shaped',['Không dẫn điện|They do not conduct electricity','Giòn, dễ vỡ|They are brittle','Trong suốt|They are transparent']],
    ['Kim loại nào dẫn điện tốt nhất?|Which metal conducts electricity best?','Bạc|Silver',['Sắt|Iron','Chì|Lead','Nhôm|Aluminium']],
    ['Kim loại nào là chất lỏng ở nhiệt độ thường?|Which metal is liquid at room temperature?','Thuỷ ngân|Mercury',['Sắt|Iron','Đồng|Copper','Vàng|Gold']],
    ['Trong dãy hoạt động hoá học, kim loại nào hoạt động mạnh nhất trong các kim loại sau?|Which of these metals is the most reactive?','K (potassium)|K (potassium)',['Cu (đồng)|Cu (copper)','Ag (bạc)|Ag (silver)','Au (vàng)|Au (gold)']],
    ['Kim loại nào không tác dụng với dung dịch HCl?|Which metal does not react with HCl solution?','Cu (đồng)|Cu (copper)',['Zn (kẽm)|Zn (zinc)','Fe (sắt)|Fe (iron)','Mg (magnesium)|Mg (magnesium)']],
    ['Cho đinh sắt vào dung dịch CuSO₄, hiện tượng gì xảy ra?|What happens when an iron nail is put in CuSO₄ solution?','Đồng màu đỏ bám vào đinh sắt, dung dịch nhạt màu xanh|Red copper coats the nail and the blue solution fades',['Không có hiện tượng gì|Nothing','Có khí bay lên mạnh|Gas bubbles off strongly','Đinh sắt tan hết ngay|The nail dissolves at once']],
    ['Hợp kim là gì?|What is an alloy?','Vật liệu kim loại chứa một kim loại cơ bản và một số kim loại hoặc phi kim khác|A metallic material made of a base metal with other metals or non-metals',['Một kim loại nguyên chất|A pure metal','Một loại nhựa|A plastic','Một loại khí|A gas']],
    ['Gang và thép là hợp kim của sắt với nguyên tố nào là chính?|Cast iron and steel are alloys of iron mainly with:','Carbon|Carbon',['Oxygen|Oxygen','Vàng|Gold','Helium|Helium']],
    ['Biện pháp nào chống gỉ cho đồ vật bằng sắt?|Which protects iron objects from rust?','Sơn, mạ, bôi dầu mỡ, để nơi khô ráo|Painting, plating, oiling and keeping them dry',['Ngâm trong nước muối|Soaking in salt water','Để ngoài mưa|Leaving them in the rain','Rửa bằng acid|Washing with acid']],
    ['Phi kim nào duy trì sự cháy và sự sống?|Which non-metal supports burning and life?','Oxygen|Oxygen',['Nitrogen|Nitrogen','Chlorine|Chlorine','Sulfur|Sulfur']],
    ['Chlorine được dùng để làm gì trong đời sống?|What is chlorine used for?','Khử trùng nước sinh hoạt|Disinfecting water',['Làm bóng bay|Filling balloons','Hàn cắt kim loại|Welding metal','Làm dây điện|Making wires']],
    ['Kim cương và than chì đều được tạo nên từ nguyên tố nào?|Diamond and graphite are both made of which element?','Carbon|Carbon',['Silicon|Silicon','Sulfur|Sulfur','Sắt|Iron']]]),
  bank('Hợp chất hữu cơ, hydrocarbon, nhiên liệu|Organic compounds, hydrocarbons and fuels', [
    ['Hợp chất hữu cơ là hợp chất của nguyên tố nào?|Organic compounds are compounds of which element?','Carbon (trừ CO, CO₂, muối carbonate…)|Carbon (except CO, CO₂, carbonates…)',['Sắt|Iron','Sodium|Sodium','Chlorine|Chlorine']],
    ['Chất nào là hợp chất hữu cơ?|Which is an organic compound?','CH₄',['CO₂','NaCl','CaCO₃']],
    ['Hydrocarbon là hợp chất chỉ chứa những nguyên tố nào?|Hydrocarbons contain only which elements?','Carbon và hydrogen|Carbon and hydrogen',['Carbon và oxygen|Carbon and oxygen','Hydrogen và oxygen|Hydrogen and oxygen','Carbon và nitrogen|Carbon and nitrogen']],
    ['Methane có công thức phân tử là gì?|What is the molecular formula of methane?','CH₄',['C₂H₄','C₂H₆O','C₆H₁₂O₆']],
    ['Ethylene có công thức phân tử là gì?|What is the molecular formula of ethylene?','C₂H₄',['CH₄','C₂H₆','C₂H₂']],
    ['Alkane là hydrocarbon mà phân tử chỉ có loại liên kết nào?|Alkanes are hydrocarbons whose molecules have only:','Liên kết đơn|Single bonds',['Liên kết đôi|Double bonds','Liên kết ba|Triple bonds','Liên kết ion|Ionic bonds']],
    ['Ethylene làm mất màu dung dịch bromine vì phân tử có gì?|Ethylene decolourises bromine solution because its molecule has:','Một liên kết đôi C=C|A C=C double bond',['Toàn liên kết đơn|Only single bonds','Nguyên tử oxygen|An oxygen atom','Nguyên tử kim loại|A metal atom']],
    ['Thành phần chính của khí thiên nhiên là gì?|What is the main component of natural gas?','Methane|Methane',['Ethylene|Ethylene','Oxygen|Oxygen','Carbon dioxide|Carbon dioxide']],
    ['Dầu mỏ là gì?|What is crude oil?','Hỗn hợp tự nhiên của nhiều hydrocarbon|A natural mixture of many hydrocarbons',['Một đơn chất|A single element','Một kim loại lỏng|A liquid metal','Nước lẫn muối|Salty water']],
    ['Đốt cháy hoàn toàn hydrocarbon thu được sản phẩm gì?|What are the products when a hydrocarbon burns completely?','CO₂ và H₂O|CO₂ and H₂O',['Chỉ có CO₂|Only CO₂','H₂ và O₂|H₂ and O₂','C và H₂|C and H₂']],
    ['Để sử dụng nhiên liệu hiệu quả, cần làm gì?|How can fuel be used efficiently?','Cung cấp đủ không khí, tăng diện tích tiếp xúc của nhiên liệu với không khí|Supply enough air and increase the contact between fuel and air',['Đậy kín không cho không khí vào|Shut out all the air','Để nhiên liệu thật ướt|Keep the fuel wet','Dùng càng nhiều càng tốt|Use as much as possible']]]),
  bank('Ethylic alcohol, acetic acid, lipid, carbohydrate, protein, polymer|Ethanol, acetic acid, lipids, carbohydrates, proteins and polymers', [
    ['Ethylic alcohol (ethanol) có công thức là gì?|What is the formula of ethanol?','C₂H₅OH',['CH₃COOH','CH₄','C₆H₁₂O₆']],
    ['Acetic acid có công thức là gì?|What is the formula of acetic acid?','CH₃COOH',['C₂H₅OH','C₂H₄','NaOH']],
    ['Giấm ăn là dung dịch của chất nào?|Vinegar is a solution of:','Acetic acid nồng độ 2 – 5%|Acetic acid at 2–5%',['Ethylic alcohol|Ethanol','Sodium chloride|Sodium chloride','Glucose|Glucose']],
    ['Độ rượu (độ cồn) là gì?|What does the alcohol strength of a drink mean?','Số mL ethylic alcohol nguyên chất có trong 100 mL dung dịch ở 20 °C|The mL of pure ethanol in 100 mL of solution at 20 °C',['Nhiệt độ sôi của rượu|The boiling point','Khối lượng của chai rượu|The mass of the bottle','Số gam đường trong rượu|The grams of sugar in it']],
    ['Vì sao học sinh không được uống rượu bia?|Why must pupils not drink alcohol?','Gây hại cho não, gan và sự phát triển của cơ thể|It harms the brain, the liver and growth',['Vì đắt tiền|It is expensive','Vì làm tăng chiều cao|It makes you taller','Vì không có mùi|It has no smell']],
    ['Glucose có công thức phân tử là gì?|What is the molecular formula of glucose?','C₆H₁₂O₆',['C₁₂H₂₂O₁₁','C₂H₅OH','CH₄']],
    ['Tinh bột có nhiều trong loại thực phẩm nào?|Which food is rich in starch?','Gạo, ngô, khoai|Rice, maize and potatoes',['Thịt, cá|Meat and fish','Dầu ăn|Cooking oil','Muối|Salt']],
    ['Dung dịch iodine làm hồ tinh bột chuyển sang màu gì?|What colour does iodine turn starch?','Xanh tím|Blue-black',['Đỏ|Red','Vàng|Yellow','Không màu|Colourless']],
    ['Chất béo (lipid) có vai trò gì với cơ thể?|What do fats do for the body?','Cung cấp và dự trữ năng lượng|Supply and store energy',['Vận chuyển oxygen|Carry oxygen','Tạo xương|Build bones','Không có vai trò|Nothing']],
    ['Protein được cấu tạo từ các đơn vị nào?|What are proteins built from?','Amino acid|Amino acids',['Glucose|Glucose','Acid béo|Fatty acids','Nucleotide|Nucleotides']],
    ['Polymer là gì?|What is a polymer?','Chất có phân tử khối rất lớn, do nhiều mắt xích liên kết với nhau|A substance with very large molecules made of many linked units',['Một nguyên tử đơn lẻ|A single atom','Một loại muối|A kind of salt','Một kim loại nhẹ|A light metal']],
    ['Để giảm ô nhiễm rác thải nhựa, em nên làm gì?|How can you cut plastic pollution?','Hạn chế đồ nhựa dùng một lần, phân loại và tái chế|Use fewer single-use plastics, sort and recycle',['Đốt nhựa ngoài trời|Burn plastic outdoors','Vứt xuống sông|Throw it in the river','Chôn lẫn với rác hữu cơ|Bury it with food waste']]]),
  bank('Di truyền học: Mendel, gene, nhiễm sắc thể|Genetics: Mendel, genes and chromosomes', [
    ['Ai được coi là người đặt nền móng cho di truyền học?|Who is seen as the founder of genetics?','Gregor Mendel',['Charles Darwin','Louis Pasteur','Robert Hooke']],
    ['Mendel đã thí nghiệm chủ yếu trên đối tượng nào?|What did Mendel mainly experiment on?','Cây đậu hà lan|Pea plants',['Ruồi giấm|Fruit flies','Chuột bạch|White mice','Cây ngô|Maize']],
    ['Lai hai cây đậu thuần chủng hoa đỏ và hoa trắng, F1 toàn hoa đỏ. Tính trạng hoa đỏ là gì?|Pure red-flowered and white-flowered peas are crossed and all F1 are red. Red flowers are:','Tính trạng trội|The dominant trait',['Tính trạng lặn|The recessive trait','Tính trạng trung gian|An intermediate trait','Đột biến|A mutation']],
    ['Cho F1 (Aa) tự thụ phấn, tỉ lệ kiểu hình ở F2 theo Mendel là bao nhiêu?|When F1 (Aa) self-pollinates, what phenotype ratio did Mendel find in F2?','3 trội : 1 lặn|3 dominant : 1 recessive',['1 trội : 1 lặn|1 dominant : 1 recessive','1 trội : 3 lặn|1 dominant : 3 recessive','Toàn trội|All dominant']],
    ['DNA có cấu trúc không gian thế nào?|What is the shape of DNA?','Chuỗi xoắn kép gồm hai mạch|A double helix of two strands',['Một mạch thẳng|A single straight strand','Hình cầu|A sphere','Hình khối lập phương|A cube']],
    ['Trong DNA, A liên kết với loại nucleotide nào?|In DNA, A pairs with which nucleotide?','T',['G','C','U']],
    ['Gene là gì?|What is a gene?','Một đoạn DNA mang thông tin quy định một sản phẩm nhất định|A piece of DNA that carries the information for a product',['Một loại protein|A kind of protein','Một tế bào|A cell','Một loại đường|A kind of sugar']],
    ['Bộ nhiễm sắc thể lưỡng bội của người có bao nhiêu chiếc?|How many chromosomes are in a human body cell?','46',['23','48','92']],
    ['Cặp nhiễm sắc thể giới tính ở nam giới là gì?|What are the sex chromosomes of a human male?','XY',['XX','YY','XO']],
    ['Nguyên phân tạo ra hai tế bào con có bộ nhiễm sắc thể thế nào?|Mitosis gives two daughter cells whose chromosome number is:','Giống hệt tế bào mẹ (2n)|The same as the parent cell (2n)',['Giảm đi một nửa (n)|Half (n)','Gấp đôi (4n)|Double (4n)','Không có nhiễm sắc thể|Zero']],
    ['Giảm phân tạo ra giao tử có bộ nhiễm sắc thể thế nào?|Meiosis gives gametes whose chromosome number is:','Đơn bội (n)|Haploid (n)',['Lưỡng bội (2n)|Diploid (2n)','Tứ bội (4n)|Tetraploid (4n)','Tam bội (3n)|Triploid (3n)']],
    ['Hội chứng Down ở người do đâu?|What causes Down syndrome?','Thừa một nhiễm sắc thể số 21|An extra chromosome 21',['Thiếu vitamin|A lack of vitamins','Nhiễm vi khuẩn|A bacterial infection','Thừa một nhiễm sắc thể X|An extra X chromosome']]]),
  bank('Đột biến, công nghệ di truyền, tiến hoá|Mutation, genetic technology and evolution', [
    ['Đột biến gene là gì?|What is a gene mutation?','Những biến đổi trong cấu trúc của gene|A change in the structure of a gene',['Sự thay đổi thời tiết|A change in the weather','Sự lớn lên của cơ thể|Growth of the body','Sự thay lông theo mùa|Seasonal moulting']],
    ['Tác nhân nào có thể gây đột biến?|What can cause mutations?','Tia phóng xạ, tia tử ngoại, một số hoá chất|Radiation, ultraviolet rays and some chemicals',['Nước sạch|Clean water','Giấc ngủ|Sleep','Tập thể dục|Exercise']],
    ['Vì sao pháp luật cấm kết hôn giữa những người có họ hàng gần?|Why does the law ban marriage between close relatives?','Con sinh ra dễ mắc bệnh, tật di truyền|Their children are more likely to have inherited disorders',['Vì khác phong tục|Customs differ','Vì tốn kém|It costs too much','Vì khác nhóm máu|Blood groups differ']],
    ['Công nghệ di truyền được ứng dụng để làm gì?|What is genetic technology used for?','Tạo giống cây trồng biến đổi gene, sản xuất insulin, vaccine|Making GM crops, insulin and vaccines',['Dự báo thời tiết|Forecasting weather','Xây cầu|Building bridges','Luyện kim|Smelting metal']],
    ['Tiến hoá sinh học là gì?|What is biological evolution?','Sự thay đổi các đặc tính di truyền của quần thể sinh vật qua các thế hệ|Change in the inherited traits of populations over generations',['Sự lớn lên của một cá thể|Growth of one individual','Sự di cư theo mùa|Seasonal migration','Sự thay đổi thời tiết|A change in weather']],
    ['Ai là tác giả của học thuyết chọn lọc tự nhiên?|Who proposed natural selection?','Charles Darwin',['Gregor Mendel','Louis Pasteur','Isaac Newton']],
    ['Theo Darwin, chọn lọc tự nhiên là gì?|According to Darwin, natural selection means:','Cá thể mang biến dị thích nghi hơn sẽ sống sót và sinh sản nhiều hơn|Individuals with better-adapted variations survive and reproduce more',['Con người chọn giống vật nuôi|People choosing breeds','Mọi cá thể đều giống nhau|All individuals are alike','Loài mạnh nhất luôn thắng|The strongest species always wins']],
    ['Chọn lọc nhân tạo là gì?|What is artificial selection?','Con người chọn giữ những cá thể có đặc điểm mong muốn để nhân giống|People keep individuals with wanted traits for breeding',['Thiên nhiên đào thải cá thể yếu|Nature removes the weak','Sinh vật tự thay đổi|Living things change themselves','Lai ngẫu nhiên|Random crossing']],
    ['Bằng chứng nào cho thấy các loài có chung nguồn gốc?|Which evidence shows that species share ancestors?','Hoá thạch và sự tương đồng về cấu tạo, DNA|Fossils and similarities in structure and DNA',['Màu sắc giống nhau|Similar colours','Sống cùng một nơi|Living in the same place','Ăn cùng loại thức ăn|Eating the same food']],
    ['Loài người hiện đại có tên khoa học là gì?|What is the scientific name of modern humans?','Homo sapiens',['Homo erectus','Homo habilis','Australopithecus']]]),
  bank('Thế giới từ 1918 đến 1945|The world from 1918 to 1945', [
    ['Liên bang Cộng hoà xã hội chủ nghĩa Xô viết (Liên Xô) được thành lập năm nào?|When was the Soviet Union founded?','Năm 1922|1922',['Năm 1917|1917','Năm 1945|1945','Năm 1930|1930']],
    ['Cuộc đại suy thoái kinh tế thế giới 1929 – 1933 bắt đầu từ nước nào?|In which country did the Great Depression of 1929–1933 begin?','Mỹ|The USA',['Anh|Britain','Đức|Germany','Nhật Bản|Japan']],
    ['Tổng thống Mỹ nào thực hiện Chính sách mới để đưa nước Mỹ ra khỏi khủng hoảng?|Which US president brought in the New Deal?','Ph. Ru-dơ-ven|Franklin D. Roosevelt',['A. Lin-côn|Abraham Lincoln','G. Oa-sinh-tơn|George Washington','H. Tru-man|Harry Truman']],
    ['Chủ nghĩa phát xít lên nắm quyền ở Đức năm 1933 do ai đứng đầu?|Who led the fascists who took power in Germany in 1933?','Hít-le|Hitler',['Mút-xô-li-ni|Mussolini','Xta-lin|Stalin','Sớc-sin|Churchill']],
    ['Chiến tranh thế giới thứ hai diễn ra trong thời gian nào?|When did the Second World War take place?','1939 – 1945',['1914 – 1918','1929 – 1933','1945 – 1954']],
    ['Sự kiện nào mở đầu Chiến tranh thế giới thứ hai?|Which event began the Second World War?','Đức tấn công Ba Lan (1 – 9 – 1939)|Germany attacked Poland (1 September 1939)',['Nhật tấn công Trân Châu Cảng|Japan attacked Pearl Harbor','Mỹ ném bom nguyên tử|The USA dropped atomic bombs','Đức đầu hàng|Germany surrendered']],
    ['Trận đánh nào tạo bước ngoặt của Chiến tranh thế giới thứ hai?|Which battle was the turning point of the Second World War?','Trận Xta-lin-grát|The Battle of Stalingrad',['Trận Oa-téc-lô|The Battle of Waterloo','Trận Véc-đoong|The Battle of Verdun','Trận Điện Biên Phủ|The Battle of Dien Bien Phu']],
    ['Tháng 8 – 1945, Mỹ ném bom nguyên tử xuống hai thành phố nào của Nhật Bản?|In August 1945 the USA dropped atomic bombs on which two Japanese cities?','Hi-rô-si-ma và Na-ga-xa-ki|Hiroshima and Nagasaki',['Tô-ky-ô và Ô-xa-ca|Tokyo and Osaka','Ky-ô-tô và Na-ra|Kyoto and Nara','Na-gôi-a và Cô-bê|Nagoya and Kobe']],
    ['Chiến tranh thế giới thứ hai kết thúc với thắng lợi của lực lượng nào?|Who won the Second World War?','Phe Đồng minh chống phát xít|The Allies against fascism',['Phe phát xít|The fascist Axis','Không bên nào|No one','Các nước trung lập|The neutral countries']],
    ['Phong trào bất bạo động chống thực dân Anh ở Ấn Độ do ai lãnh đạo?|Who led the non-violent movement against British rule in India?','M. Gan-đi|Mahatma Gandhi',['G. Nê-ru|Jawaharlal Nehru','Tôn Trung Sơn|Sun Yat-sen','Xu-các-nô|Sukarno']]]),
  bank('Việt Nam từ 1918 đến 1945|Viet Nam from 1918 to 1945', [
    ['Năm 1919, Nguyễn Ái Quốc gửi đến Hội nghị Véc-xai văn bản nào?|In 1919, what did Nguyen Ai Quoc send to the Versailles Conference?','Bản yêu sách của nhân dân An Nam|The Demands of the Annamese People',['Tuyên ngôn Độc lập|The Declaration of Independence','Lời kêu gọi toàn quốc kháng chiến|The Appeal for National Resistance','Bản án chế độ thực dân Pháp|French Colonialism on Trial']],
    ['Năm 1925, Nguyễn Ái Quốc thành lập tổ chức nào ở Quảng Châu (Trung Quốc)?|Which organisation did Nguyen Ai Quoc found in Guangzhou in 1925?','Hội Việt Nam Cách mạng Thanh niên|The Viet Nam Revolutionary Youth League',['Việt Nam Quốc dân đảng|The Vietnamese Nationalist Party','Mặt trận Việt Minh|The Viet Minh Front','Đông Kinh nghĩa thục|The Tonkin Free School']],
    ['Đảng Cộng sản Việt Nam được thành lập vào thời gian nào?|When was the Communist Party of Viet Nam founded?','Đầu năm 1930|Early 1930',['Năm 1925|1925','Năm 1941|1941','Năm 1945|1945']],
    ['Đỉnh cao của phong trào cách mạng 1930 – 1931 là gì?|What was the peak of the 1930–1931 revolutionary movement?','Xô viết Nghệ – Tĩnh|The Nghe–Tinh Soviets',['Khởi nghĩa Yên Bái|The Yen Bai uprising','Khởi nghĩa Bắc Sơn|The Bac Son uprising','Phong trào Đông Du|The Dong Du movement']],
    ['Năm 1941, Nguyễn Ái Quốc về nước và thành lập mặt trận nào?|Which front did Nguyen Ai Quoc set up after returning home in 1941?','Mặt trận Việt Minh|The Viet Minh Front',['Mặt trận Liên Việt|The Lien Viet Front','Mặt trận Tổ quốc Việt Nam|The Viet Nam Fatherland Front','Mặt trận Dân chủ Đông Dương|The Indochinese Democratic Front']],
    ['Đội Việt Nam Tuyên truyền Giải phóng quân được thành lập ngày 22 – 12 – 1944 do ai chỉ huy?|Who commanded the Viet Nam Propaganda Liberation Army, founded on 22 December 1944?','Võ Nguyên Giáp|Vo Nguyen Giap',['Phạm Văn Đồng|Pham Van Dong','Trường Chinh|Truong Chinh','Hoàng Văn Thụ|Hoang Van Thu']],
    ['Cách mạng tháng Tám năm 1945 giành chính quyền ở Hà Nội vào ngày nào?|On which day did the August Revolution of 1945 take power in Ha Noi?','19 – 8 – 1945|19 August 1945',['2 – 9 – 1945|2 September 1945','23 – 8 – 1945|23 August 1945','25 – 8 – 1945|25 August 1945']],
    ['Ngày 2 – 9 – 1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ở đâu?|Where did President Ho Chi Minh read the Declaration of Independence on 2 September 1945?','Quảng trường Ba Đình, Hà Nội|Ba Dinh Square, Ha Noi',['Bến Nhà Rồng, Sài Gòn|Nha Rong Wharf, Saigon','Kinh thành Huế|The Hue Citadel','Tân Trào, Tuyên Quang|Tan Trao, Tuyen Quang']],
    ['Vị vua cuối cùng của triều Nguyễn thoái vị tháng 8 – 1945 là ai?|Who was the last Nguyen king, who abdicated in August 1945?','Bảo Đại|Bao Dai',['Khải Định|Khai Dinh','Duy Tân|Duy Tan','Hàm Nghi|Ham Nghi']],
    ['Cách mạng tháng Tám năm 1945 có ý nghĩa gì?|What did the August Revolution of 1945 mean?','Lật đổ ách thống trị của thực dân, phát xít và phong kiến, lập nên nước Việt Nam Dân chủ Cộng hoà|It ended colonial, fascist and feudal rule and founded the Democratic Republic of Viet Nam',['Mở đầu thời kì Bắc thuộc|It began Chinese rule','Chấm dứt Chiến tranh thế giới thứ nhất|It ended the First World War','Thống nhất Đàng Trong và Đàng Ngoài|It united Dang Trong and Dang Ngoai']]]),
  bank('Việt Nam từ 1945 đến 1954|Viet Nam from 1945 to 1954', [
    ['Sau Cách mạng tháng Tám, nước ta phải đối mặt với ba thứ "giặc" nào?|After the August Revolution, which three "enemies" did the country face?','Giặc đói, giặc dốt, giặc ngoại xâm|Hunger, illiteracy and foreign invaders',['Giặc lửa, giặc nước, giặc gió|Fire, flood and wind','Giặc Minh, giặc Thanh, giặc Nguyên|The Ming, Qing and Yuan','Giặc lười, giặc tham, giặc dối|Laziness, greed and lies']],
    ['Phong trào nào được phát động để diệt "giặc dốt"?|Which movement was launched to wipe out illiteracy?','Bình dân học vụ|The Popular Education movement',['Hũ gạo cứu đói|The rice-jar campaign','Tuần lễ vàng|Gold Week','Nam tiến|The March South']],
    ['Cuộc Tổng tuyển cử bầu Quốc hội đầu tiên của nước ta diễn ra ngày nào?|When was the first general election for the National Assembly held?','6 – 1 – 1946|6 January 1946',['2 – 9 – 1945|2 September 1945','19 – 12 – 1946|19 December 1946','7 – 5 – 1954|7 May 1954']],
    ['Lời kêu gọi toàn quốc kháng chiến của Chủ tịch Hồ Chí Minh được phát đi ngày nào?|When was President Ho Chi Minh\'s Appeal for National Resistance issued?','19 – 12 – 1946|19 December 1946',['2 – 9 – 1945|2 September 1945','22 – 12 – 1944|22 December 1944','21 – 7 – 1954|21 July 1954']],
    ['Chiến thắng nào năm 1947 làm thất bại âm mưu "đánh nhanh thắng nhanh" của Pháp?|Which victory of 1947 defeated France\'s plan for a quick war?','Chiến dịch Việt Bắc thu – đông|The Viet Bac autumn–winter campaign',['Chiến dịch Biên giới|The Border campaign','Chiến dịch Điện Biên Phủ|The Dien Bien Phu campaign','Chiến dịch Hồ Chí Minh|The Ho Chi Minh campaign']],
    ['Chiến dịch Biên giới thu – đông diễn ra năm nào?|When was the Border campaign?','Năm 1950|1950',['Năm 1947|1947','Năm 1954|1954','Năm 1945|1945']],
    ['Chiến dịch Điện Biên Phủ kết thúc thắng lợi vào ngày nào?|When did the Dien Bien Phu campaign end in victory?','7 – 5 – 1954|7 May 1954',['30 – 4 – 1975|30 April 1975','2 – 9 – 1945|2 September 1945','19 – 8 – 1945|19 August 1945']],
    ['Ai là Tổng tư lệnh chỉ huy chiến dịch Điện Biên Phủ?|Who was commander-in-chief of the Dien Bien Phu campaign?','Đại tướng Võ Nguyên Giáp|General Vo Nguyen Giap',['Đại tướng Văn Tiến Dũng|General Van Tien Dung','Đại tướng Nguyễn Chí Thanh|General Nguyen Chi Thanh','Đại tướng Hoàng Văn Thái|General Hoang Van Thai']],
    ['Hiệp định nào được kí năm 1954, chấm dứt chiến tranh, lập lại hoà bình ở Đông Dương?|Which agreement of 1954 ended the war and restored peace in Indochina?','Hiệp định Giơ-ne-vơ|The Geneva Accords',['Hiệp định Pa-ri|The Paris Accords','Hiệp định Sơ bộ|The Preliminary Agreement','Hiệp ước Pa-tơ-nốt|The Patenotre Treaty']],
    ['Theo Hiệp định Giơ-ne-vơ, giới tuyến quân sự tạm thời ở Việt Nam là vĩ tuyến nào?|Under the Geneva Accords, which parallel was the temporary military line in Viet Nam?','Vĩ tuyến 17|The 17th parallel',['Vĩ tuyến 16|The 16th parallel','Vĩ tuyến 38|The 38th parallel','Vĩ tuyến 20|The 20th parallel']]]),
  bank('Việt Nam từ 1954 đến 1975|Viet Nam from 1954 to 1975', [
    ['Sau năm 1954, đất nước ta ở trong tình trạng nào?|What was the country\'s situation after 1954?','Tạm thời bị chia cắt làm hai miền|Temporarily divided into two zones',['Thống nhất hoàn toàn|Fully united','Bị chia làm ba kì|Divided into three regions','Trở thành thuộc địa của Pháp|A French colony again']],
    ['Phong trào nào bùng nổ ở miền Nam năm 1959 – 1960, mở đầu ở Bến Tre?|Which movement broke out in the South in 1959–1960, beginning in Ben Tre?','Phong trào Đồng khởi|The Dong Khoi (General Uprising) movement',['Phong trào Cần vương|The Can Vuong movement','Phong trào Duy tân|The Reform movement','Phong trào Đông Du|The Dong Du movement']],
    ['Tuyến đường chi viện chiến lược từ Bắc vào Nam mang tên gì?|What was the strategic supply route from North to South called?','Đường Trường Sơn – đường Hồ Chí Minh|The Truong Son Road – the Ho Chi Minh Trail',['Đường số 4|Route 4','Đường 9 – Nam Lào|Route 9 – Southern Laos','Quốc lộ 1|National Highway 1']],
    ['Cuộc Tổng tiến công và nổi dậy nào diễn ra đồng loạt ở các đô thị miền Nam năm 1968?|Which general offensive hit the cities of the South in 1968?','Xuân Mậu Thân 1968|The Tet Offensive of 1968',['Chiến dịch Việt Bắc|The Viet Bac campaign','Chiến dịch Biên giới|The Border campaign','Đồng khởi|Dong Khoi']],
    ['Trận "Điện Biên Phủ trên không" cuối năm 1972 diễn ra chủ yếu ở đâu?|Where did the "Dien Bien Phu in the air" of late 1972 mainly take place?','Hà Nội, Hải Phòng|Ha Noi and Hai Phong',['Sài Gòn|Saigon','Huế|Hue','Tây Nguyên|The Central Highlands']],
    ['Hiệp định nào kí ngày 27 – 1 – 1973 buộc Mỹ rút quân khỏi Việt Nam?|Which agreement of 27 January 1973 made the USA withdraw its troops from Viet Nam?','Hiệp định Pa-ri|The Paris Peace Accords',['Hiệp định Giơ-ne-vơ|The Geneva Accords','Hiệp định Sơ bộ|The Preliminary Agreement','Hiệp ước Véc-xai|The Treaty of Versailles']],
    ['Chiến dịch mở đầu cuộc Tổng tiến công và nổi dậy Xuân 1975 là chiến dịch nào?|Which campaign opened the Spring 1975 General Offensive?','Chiến dịch Tây Nguyên|The Central Highlands campaign',['Chiến dịch Hồ Chí Minh|The Ho Chi Minh campaign','Chiến dịch Huế – Đà Nẵng|The Hue – Da Nang campaign','Chiến dịch Biên giới|The Border campaign']],
    ['Chiến dịch Hồ Chí Minh toàn thắng vào ngày nào?|When did the Ho Chi Minh campaign end in complete victory?','30 – 4 – 1975|30 April 1975',['7 – 5 – 1954|7 May 1954','27 – 1 – 1973|27 January 1973','2 – 9 – 1945|2 September 1945']],
    ['Thắng lợi ngày 30 – 4 – 1975 có ý nghĩa gì?|What did the victory of 30 April 1975 mean?','Giải phóng hoàn toàn miền Nam, thống nhất đất nước|It fully liberated the South and reunified the country',['Kết thúc kháng chiến chống Pháp|It ended the war against France','Thành lập Đảng|It founded the Party','Mở đầu công cuộc Đổi mới|It began Doi Moi']],
    ['Trong những năm 1954 – 1975, miền Bắc giữ vai trò gì?|What role did the North play in 1954–1975?','Hậu phương lớn chi viện cho tiền tuyến miền Nam|The great rear supplying the front in the South',['Tiền tuyến duy nhất|The only front line','Vùng trung lập|A neutral zone','Thuộc địa|A colony']]]),
  bank('Việt Nam từ 1975 đến nay|Viet Nam from 1975 to the present', [
    ['Năm 1976, nước ta lấy tên là gì?|What name did the country take in 1976?','Cộng hoà xã hội chủ nghĩa Việt Nam|The Socialist Republic of Viet Nam',['Việt Nam Dân chủ Cộng hoà|The Democratic Republic of Viet Nam','Đại Việt|Dai Viet','Đại Nam|Dai Nam']],
    ['Năm 1976, thành phố Sài Gòn – Gia Định được đổi tên thành gì?|What was Saigon – Gia Dinh renamed in 1976?','Thành phố Hồ Chí Minh|Ho Chi Minh City',['Thành phố Thủ Đức|Thu Duc City','Thành phố Biên Hoà|Bien Hoa City','Thành phố Cần Thơ|Can Tho City']],
    ['Công cuộc Đổi mới đất nước bắt đầu từ năm nào?|When did the Doi Moi reforms begin?','Năm 1986|1986',['Năm 1975|1975','Năm 1995|1995','Năm 2000|2000']],
    ['Đường lối Đổi mới chuyển nền kinh tế nước ta sang mô hình nào?|What kind of economy did Doi Moi move the country towards?','Kinh tế thị trường định hướng xã hội chủ nghĩa|A socialist-oriented market economy',['Kinh tế tự cung tự cấp|A self-sufficient economy','Kinh tế kế hoạch hoá tập trung bao cấp|A centrally planned subsidy economy','Kinh tế đóng cửa|A closed economy']],
    ['Việt Nam gia nhập ASEAN năm nào?|When did Viet Nam join ASEAN?','Năm 1995|1995',['Năm 1967|1967','Năm 1986|1986','Năm 2007|2007']],
    ['Việt Nam trở thành thành viên Liên hợp quốc năm nào?|When did Viet Nam become a member of the United Nations?','Năm 1977|1977',['Năm 1945|1945','Năm 1995|1995','Năm 2007|2007']],
    ['Việt Nam gia nhập Tổ chức Thương mại Thế giới (WTO) năm nào?|When did Viet Nam join the World Trade Organization (WTO)?','Năm 2007|2007',['Năm 1995|1995','Năm 1986|1986','Năm 2015|2015']],
    ['Năm 1995, Việt Nam bình thường hoá quan hệ ngoại giao với nước nào?|With which country did Viet Nam normalise relations in 1995?','Mỹ|The USA',['Lào|Laos','Cu-ba|Cuba','Nga|Russia']],
    ['Thành tựu nổi bật của nông nghiệp nước ta sau Đổi mới là gì?|What was a key farming achievement after Doi Moi?','Từ thiếu lương thực trở thành nước xuất khẩu gạo hàng đầu|From food shortage to a leading rice exporter',['Ngừng trồng lúa|It stopped growing rice','Phải nhập toàn bộ lương thực|It imported all its food','Chỉ trồng cây công nghiệp|It grew only cash crops']],
    ['Chủ quyền biển đảo của Việt Nam được khẳng định trong văn bản luật nào năm 2012?|Which 2012 law affirms Viet Nam\'s sovereignty over its seas and islands?','Luật Biển Việt Nam|The Law of the Sea of Viet Nam',['Luật Giáo dục|The Education Law','Luật Giao thông đường bộ|The Road Traffic Law','Luật Đất đai|The Land Law']]]),
  bank('Thế giới từ 1945 đến nay|The world from 1945 to the present', [
    ['Liên hợp quốc được thành lập năm nào?|When was the United Nations founded?','Năm 1945|1945',['Năm 1919|1919','Năm 1967|1967','Năm 1991|1991']],
    ['Mục đích quan trọng nhất của Liên hợp quốc là gì?|What is the United Nations\' most important aim?','Duy trì hoà bình và an ninh thế giới|Keeping world peace and security',['Tổ chức thi đấu thể thao|Running sports events','Buôn bán vũ khí|Trading weapons','Chia lại thuộc địa|Sharing out colonies']],
    ['Chiến tranh lạnh là cuộc đối đầu giữa hai siêu cường nào?|The Cold War was a stand-off between which two superpowers?','Mỹ và Liên Xô|The USA and the Soviet Union',['Anh và Pháp|Britain and France','Đức và Nhật Bản|Germany and Japan','Trung Quốc và Ấn Độ|China and India']],
    ['Liên Xô tan rã năm nào?|When did the Soviet Union break up?','Năm 1991|1991',['Năm 1945|1945','Năm 1975|1975','Năm 2001|2001']],
    ['Nước Cộng hoà Nhân dân Trung Hoa được thành lập năm nào?|When was the People\'s Republic of China founded?','Năm 1949|1949',['Năm 1911|1911','Năm 1978|1978','Năm 1945|1945']],
    ['Hiệp hội các quốc gia Đông Nam Á (ASEAN) được thành lập năm nào?|When was ASEAN founded?','Năm 1967|1967',['Năm 1945|1945','Năm 1995|1995','Năm 1975|1975']],
    ['Năm 1961, ai là người đầu tiên bay vào vũ trụ?|Who was the first person in space, in 1961?','I. Ga-ga-rin|Yuri Gagarin',['N. Am-xtơ-rông|Neil Armstrong','Phạm Tuân|Pham Tuan','A. Anh-xtanh|Albert Einstein']],
    ['Năm 1969, người đầu tiên đặt chân lên Mặt Trăng là ai?|Who was the first person on the Moon, in 1969?','N. Am-xtơ-rông|Neil Armstrong',['I. Ga-ga-rin|Yuri Gagarin','B. On-đrin|Buzz Aldrin','Phạm Tuân|Pham Tuan']],
    ['Cu-ba gắn liền với tên tuổi nhà lãnh đạo nào?|Which leader is Cuba associated with?','Phi-đen Ca-xtơ-rô|Fidel Castro',['Nen-xơn Man-đê-la|Nelson Mandela','M. Gan-đi|Mahatma Gandhi','Xu-các-nô|Sukarno']],
    ['Ai lãnh đạo cuộc đấu tranh chống chế độ phân biệt chủng tộc A-pác-thai ở Nam Phi?|Who led the struggle against apartheid in South Africa?','Nen-xơn Man-đê-la|Nelson Mandela',['Phi-đen Ca-xtơ-rô|Fidel Castro','G. Nê-ru|Jawaharlal Nehru','Hô-xê Mác-ti|Jose Marti']],
    ['Toàn cầu hoá là gì?|What is globalisation?','Quá trình tăng cường liên kết, phụ thuộc lẫn nhau giữa các quốc gia|The growing links and interdependence between countries',['Các nước đóng cửa với nhau|Countries shutting each other out','Chỉ một nước phát triển|Only one country developing','Chấm dứt mọi buôn bán|The end of all trade']]]),
  bank('Địa lí Việt Nam: dân cư và các ngành kinh tế|Geography of Viet Nam: population and economic sectors', [
    ['Việt Nam có bao nhiêu dân tộc cùng sinh sống?|How many ethnic groups live in Viet Nam?','54',['45','64','36']],
    ['Dân tộc nào có số dân đông nhất nước ta?|Which ethnic group is the largest in Viet Nam?','Kinh|Kinh',['Tày|Tay','Thái|Thai','Khơ-me|Khmer']],
    ['Dân cư nước ta phân bố thế nào?|How is Viet Nam\'s population spread?','Đông ở đồng bằng, ven biển; thưa ở miền núi|Dense in the plains and on the coast, sparse in the mountains',['Đều khắp cả nước|Evenly everywhere','Đông ở miền núi|Dense in the mountains','Chỉ sống ở thành phố|Only in cities']],
    ['Nguồn lao động nước ta có đặc điểm gì?|What is Viet Nam\'s workforce like?','Dồi dào, cần cù, tiếp thu nhanh khoa học – kĩ thuật|Large, hard-working and quick to learn technology',['Rất ít|Very small','Không có kinh nghiệm sản xuất|No farming experience','Chỉ làm nông nghiệp|Only in farming']],
    ['Cây lương thực chính của nước ta là cây gì?|What is Viet Nam\'s main food crop?','Lúa|Rice',['Lúa mì|Wheat','Khoai tây|Potatoes','Cao lương|Sorghum']],
    ['Hai vùng trọng điểm lúa lớn nhất nước ta là gì?|Which are Viet Nam\'s two biggest rice-growing areas?','Đồng bằng sông Cửu Long và đồng bằng sông Hồng|The Mekong Delta and the Red River Delta',['Tây Nguyên và Đông Nam Bộ|The Central Highlands and the South-East','Tây Bắc và Đông Bắc|The North-West and the North-East','Bắc Trung Bộ và Tây Nguyên|The North Central Coast and the Central Highlands']],
    ['Cây cà phê được trồng nhiều nhất ở vùng nào?|Where is most coffee grown?','Tây Nguyên|The Central Highlands',['Đồng bằng sông Hồng|The Red River Delta','Đồng bằng sông Cửu Long|The Mekong Delta','Bắc Trung Bộ|The North Central Coast']],
    ['Nhà máy thuỷ điện nào có công suất lớn nhất nước ta?|Which is Viet Nam\'s largest hydroelectric plant?','Sơn La|Son La',['Thác Bà|Thac Ba','Trị An|Tri An','Đa Nhim|Da Nhim']],
    ['Hai trung tâm công nghiệp, dịch vụ lớn nhất nước ta là gì?|Which are Viet Nam\'s two biggest centres of industry and services?','Hà Nội và Thành phố Hồ Chí Minh|Ha Noi and Ho Chi Minh City',['Huế và Đà Lạt|Hue and Da Lat','Sa Pa và Hạ Long|Sa Pa and Ha Long','Điện Biên và Cà Mau|Dien Bien and Ca Mau']],
    ['Loại hình giao thông nào chuyên chở nhiều hàng hoá và hành khách nhất ở nước ta?|Which form of transport carries the most goods and passengers in Viet Nam?','Đường bộ|Road',['Đường hàng không|Air','Đường ống|Pipeline','Đường sắt|Rail']],
    ['Ngành dịch vụ gồm những hoạt động nào?|Which activities are services?','Thương mại, du lịch, giao thông, giáo dục, y tế|Trade, tourism, transport, education and health care',['Trồng lúa, nuôi cá|Growing rice and farming fish','Khai thác than|Mining coal','Luyện thép|Making steel']]]),
  bank('Địa lí Việt Nam: các vùng kinh tế và biển đảo|Geography of Viet Nam: regions, seas and islands', [
    ['Vùng nào có diện tích lớn, nhiều khoáng sản và tiềm năng thuỷ điện lớn nhất nước ta?|Which region is large, rich in minerals and has the greatest hydroelectric potential?','Trung du và miền núi Bắc Bộ|The Northern Midlands and Mountains',['Đồng bằng sông Cửu Long|The Mekong Delta','Đông Nam Bộ|The South-East','Đồng bằng sông Hồng|The Red River Delta']],
    ['Vùng nào có mật độ dân số cao nhất nước ta?|Which region has the highest population density?','Đồng bằng sông Hồng|The Red River Delta',['Tây Nguyên|The Central Highlands','Trung du và miền núi Bắc Bộ|The Northern Midlands and Mountains','Bắc Trung Bộ|The North Central Coast']],
    ['Di sản nào thuộc Bắc Trung Bộ?|Which heritage site is in the North Central Coast?','Cố đô Huế, Phong Nha – Kẻ Bàng|Hue Imperial City and Phong Nha – Ke Bang',['Vịnh Hạ Long|Ha Long Bay','Phố cổ Hội An|Hoi An Ancient Town','Thánh địa Mỹ Sơn|My Son Sanctuary']],
    ['Duyên hải Nam Trung Bộ có thế mạnh nổi bật nào?|What is the South Central Coast strong in?','Kinh tế biển: đánh bắt, nuôi trồng hải sản, du lịch, cảng biển|The sea economy: fishing, aquaculture, tourism and seaports',['Trồng lúa nước quy mô lớn nhất|The biggest wet-rice farming','Khai thác than đá|Coal mining','Trồng chè|Tea growing']],
    ['Tây Nguyên là vùng duy nhất của nước ta có đặc điểm gì?|What is unique about the Central Highlands?','Không giáp biển|It has no coastline',['Không có rừng|It has no forest','Không có sông|It has no rivers','Không có đồi núi|It has no hills']],
    ['Vùng nào dẫn đầu cả nước về công nghiệp và thu hút đầu tư nước ngoài?|Which region leads in industry and foreign investment?','Đông Nam Bộ|The South-East',['Tây Nguyên|The Central Highlands','Bắc Trung Bộ|The North Central Coast','Trung du và miền núi Bắc Bộ|The Northern Midlands and Mountains']],
    ['Đồng bằng sông Cửu Long dẫn đầu cả nước về sản phẩm nào?|What does the Mekong Delta lead the country in?','Lúa gạo, thuỷ sản, trái cây|Rice, seafood and fruit',['Than đá|Coal','Cà phê|Coffee','Chè|Tea']],
    ['Khó khăn lớn về tự nhiên của đồng bằng sông Cửu Long là gì?|What is the Mekong Delta\'s big natural problem?','Xâm nhập mặn, thiếu nước ngọt mùa khô, sạt lở|Salt intrusion, dry-season water shortage and erosion',['Rét đậm, sương muối|Severe cold and frost','Động đất thường xuyên|Frequent earthquakes','Tuyết rơi|Snow']],
    ['Đảo nào lớn nhất nước ta?|Which is Viet Nam\'s largest island?','Phú Quốc|Phu Quoc',['Cát Bà|Cat Ba','Lý Sơn|Ly Son','Côn Đảo|Con Dao']],
    ['Phát triển tổng hợp kinh tế biển gồm những ngành nào?|Which industries make up the integrated sea economy?','Khai thác, nuôi trồng hải sản; du lịch biển; khai thác khoáng sản biển; giao thông vận tải biển|Fishing and aquaculture, sea tourism, sea minerals and shipping',['Chỉ đánh bắt cá|Only fishing','Trồng rừng và làm thuỷ điện|Forestry and hydroelectricity','Khai thác than và trồng chè|Coal mining and tea growing']],
    ['Vì sao phải bảo vệ môi trường biển đảo?|Why must we protect the marine environment?','Để giữ gìn tài nguyên, phát triển bền vững và góp phần bảo vệ chủ quyền|To keep resources, develop sustainably and help protect sovereignty',['Vì biển không có giá trị|Because the sea is worthless','Để ngừng đánh bắt hoàn toàn|To stop all fishing','Để nước biển ngọt hơn|To make the sea less salty']]]),
  bank('Tin học: mô phỏng, bảng tính nâng cao, giải quyết vấn đề|Computing: simulation, advanced spreadsheets and problem solving', [
    ['Phần mềm mô phỏng dùng để làm gì?|What is simulation software for?','Tái hiện hiện tượng, quá trình thực tế trên máy tính để quan sát và thử nghiệm|Recreating real processes on a computer to observe and test them',['Chỉ để soạn thảo văn bản|Only for typing text','Chỉ để nghe nhạc|Only for music','Diệt virus|Removing viruses']],
    ['Chất lượng thông tin được đánh giá qua những tiêu chí nào?|How is the quality of information judged?','Tính mới, tính chính xác, tính đầy đủ, tính sử dụng được|Whether it is up to date, accurate, complete and usable',['Độ dài của bài viết|Its length','Màu sắc trang web|The site\'s colours','Số lượt chia sẻ|The number of shares']],
    ['Trong bảng tính, hàm COUNTIF dùng để làm gì?|What does COUNTIF do in a spreadsheet?','Đếm số ô thoả mãn một điều kiện|Count the cells that meet a condition',['Tính tổng tất cả các ô|Add up all the cells','Tìm giá trị lớn nhất|Find the largest value','Sắp xếp dữ liệu|Sort the data']],
    ['Hàm SUMIF dùng để làm gì?|What does SUMIF do?','Tính tổng các ô thoả mãn một điều kiện|Add up the cells that meet a condition',['Đếm số ô có dữ liệu|Count the cells with data','Tính trung bình cộng|Find the mean','Làm tròn số|Round a number']],
    ['Hàm IF trong bảng tính hoạt động thế nào?|How does IF work in a spreadsheet?','Kiểm tra điều kiện, trả về một giá trị nếu đúng và giá trị khác nếu sai|It tests a condition and returns one value if true and another if false',['Luôn trả về 0|It always returns 0','Xoá dữ liệu trong ô|It deletes cell data','Vẽ biểu đồ|It draws a chart']],
    ['Công cụ xác thực dữ liệu (Data Validation) giúp gì?|What does Data Validation do?','Hạn chế kiểu dữ liệu, giá trị được nhập vào ô|Limit the type and values that can be entered in a cell',['Tô màu cho ô|Colour cells','In bảng tính|Print the sheet','Gộp các trang tính|Merge sheets']],
    ['Khi làm sản phẩm số (video, bài trình chiếu) có dùng ảnh, nhạc của người khác, em cần làm gì?|When your video or slides use someone else\'s pictures or music, you must:','Tôn trọng bản quyền, xin phép hoặc ghi rõ nguồn|Respect copyright: ask permission or credit the source',['Xoá tên tác giả|Remove the author\'s name','Nói là của mình|Say it is yours','Không cần quan tâm|Not care']],
    ['Bước đầu tiên khi giải quyết một vấn đề bằng máy tính là gì?|What is the first step in solving a problem with a computer?','Xác định bài toán: đầu vào và đầu ra|Define the problem: its input and output',['Viết chương trình ngay|Write the program at once','Chạy thử|Test it','Sửa lỗi|Debug']],
    ['Chia bài toán lớn thành các bài toán nhỏ hơn để giải gọi là gì?|Breaking a big problem into smaller ones is called:','Phân rã bài toán|Decomposition',['Gỡ lỗi|Debugging','Sao lưu|Backing up','Mã hoá|Encryption']],
    ['Hành vi nào vi phạm pháp luật trên không gian mạng?|Which is illegal online?','Phát tán tin giả, xúc phạm, lừa đảo người khác|Spreading fake news, insulting or scamming people',['Học trực tuyến|Learning online','Gửi thư điện tử cho thầy cô|Emailing teachers','Tra cứu tài liệu|Looking up information']],
    ['Nghề nào thuộc lĩnh vực tin học?|Which job is in computing?','Lập trình viên, quản trị mạng, phân tích dữ liệu|Programmer, network administrator, data analyst',['Thợ mộc|Carpenter','Đầu bếp|Chef','Thợ may|Tailor']]]),
  bank('Công nghệ và định hướng nghề nghiệp|Technology and career guidance', [
    ['Nghề nghiệp là gì?|What is an occupation?','Công việc được xã hội công nhận, đem lại thu nhập, cần được đào tạo|Work that society recognises, that earns an income and needs training',['Một sở thích lúc rảnh|A spare-time hobby','Việc làm không cần kĩ năng|Work needing no skill','Một môn học|A school subject']],
    ['Sau khi tốt nghiệp trung học cơ sở, học sinh có những hướng đi nào?|What paths are open after lower secondary school?','Học trung học phổ thông, học nghề, hoặc vừa học vừa làm|Upper secondary school, vocational training, or working while studying',['Chỉ có thể học đại học ngay|Only university at once','Không được học tiếp|No further study','Chỉ được ở nhà|Only staying at home']],
    ['Khi chọn nghề, em nên dựa vào những yếu tố nào?|What should you base a career choice on?','Sở thích, năng lực của bản thân và nhu cầu của xã hội|Your interests, your abilities and what society needs',['Chỉ theo ý bạn bè|Only what friends say','Chỉ chọn nghề đang "hot"|Only what is trendy','Chọn ngẫu nhiên|At random']],
    ['Thị trường lao động là gì?|What is the labour market?','Nơi người lao động và người sử dụng lao động thoả thuận về việc làm, tiền lương|Where workers and employers agree on jobs and pay',['Nơi bán rau quả|Where fruit and vegetables are sold','Một loại chợ đêm|A kind of night market','Nơi vui chơi|A place to play']],
    ['Người làm nghề trong lĩnh vực kĩ thuật, công nghệ cần phẩm chất nào?|What quality do people in technical jobs need?','Cẩn thận, kiên trì, tuân thủ quy trình và an toàn lao động|Care, patience and keeping to procedures and safety rules',['Làm ẩu cho nhanh|Rushing the job','Bỏ qua quy định an toàn|Ignoring safety rules','Không cần học hỏi|Never learning']],
    ['Aptomat (cầu dao tự động) có chức năng gì?|What does a circuit breaker do?','Tự động ngắt mạch khi quá tải hoặc ngắn mạch|It cuts the circuit on overload or short circuit',['Đo điện năng tiêu thụ|It measures energy used','Tăng điện áp|It raises the voltage','Làm sáng đèn|It lights lamps']],
    ['Khi lắp mạng điện trong nhà, công tắc phải được lắp ở dây nào?|In house wiring, which wire should the switch be on?','Dây pha, trước thiết bị điện|The live wire, before the device',['Dây trung tính|The neutral wire','Dây nối đất|The earth wire','Dây nào cũng được|Any wire']],
    ['Dụng cụ nào dùng để kiểm tra ổ điện có điện hay không?|Which tool checks whether a socket is live?','Bút thử điện|A tester screwdriver',['Thước dây|A tape measure','Cái búa|A hammer','Cái kìm cắt|Wire cutters']],
    ['Bữa ăn hợp lí cần đảm bảo điều gì?|What should a balanced meal provide?','Đủ các nhóm chất dinh dưỡng với tỉ lệ cân đối|All the nutrient groups in balance',['Chỉ có thịt|Only meat','Thật nhiều đường|Lots of sugar','Chỉ có tinh bột|Only starch']],
    ['Phương pháp chế biến nào giữ được nhiều vitamin trong rau nhất?|Which cooking method keeps most vitamins in vegetables?','Hấp hoặc luộc nhanh, không nấu quá lâu|Steaming or quick boiling, not overcooking',['Ninh thật lâu|Stewing for hours','Chiên ngập dầu|Deep-frying','Nướng cháy|Burning on a grill']]]),
  bank('Giáo dục công dân: lí tưởng sống, khoan dung, pháp luật|Civics: ideals, tolerance and the law', [
    ['Sống có lí tưởng là gì?|What does living with ideals mean?','Xác định được mục đích cao đẹp và nỗ lực phấn đấu để đạt được|Having a worthy purpose and striving for it',['Sống không cần mục đích|Living with no aim','Chỉ lo hưởng thụ|Only seeking pleasure','Làm theo người khác|Copying others']],
    ['Khoan dung là gì?|What is tolerance?','Rộng lòng tha thứ, tôn trọng sự khác biệt của người khác|Forgiving generously and respecting others\' differences',['Bỏ qua mọi sai trái nghiêm trọng|Ignoring every serious wrong','Ghi thù thật lâu|Holding a grudge','Luôn cho mình là đúng|Always thinking you are right']],
    ['Việc nào là tích cực tham gia hoạt động cộng đồng?|Which is taking an active part in the community?','Tham gia dọn vệ sinh khu phố, hiến sách, giúp đỡ người khó khăn|Joining a street clean-up, giving books, helping people in need',['Chỉ làm khi có thưởng|Only helping for a reward','Trốn tránh việc chung|Dodging shared work','Chê bai người tham gia|Mocking those who join in']],
    ['Khách quan là gì?|What is being objective?','Nhìn nhận sự việc đúng như nó có, không thiên vị|Seeing things as they are, without bias',['Đánh giá theo cảm tính|Judging by feelings','Bênh người mình quý|Siding with people you like','Nói theo số đông|Saying what the crowd says']],
    ['Hành động nào góp phần bảo vệ hoà bình?|Which helps protect peace?','Giải quyết mâu thuẫn bằng đối thoại, tôn trọng người khác|Settling conflicts by talking and respecting others',['Dùng bạo lực để thắng|Winning by violence','Kì thị dân tộc khác|Discriminating against other peoples','Kích động thù hận|Stirring up hatred']],
    ['Quản lí thời gian hiệu quả là gì?|What is good time management?','Lập kế hoạch, sắp xếp việc theo thứ tự ưu tiên và thực hiện đúng hạn|Planning, putting tasks in order of priority and finishing on time',['Để nước đến chân mới nhảy|Leaving everything to the last minute','Làm nhiều việc cùng lúc cho rối|Doing many things at once in a muddle','Không cần kế hoạch|No plan at all']],
    ['Người tiêu dùng thông minh là người thế nào?|What is a smart consumer?','Mua thứ thật sự cần, tìm hiểu thông tin, chất lượng và giá cả trước khi mua|Buying what is really needed after checking information, quality and price',['Mua theo quảng cáo|Buying because of adverts','Mua thứ đắt nhất|Buying the dearest thing','Mua theo bạn bè|Buying what friends buy']],
    ['Vi phạm pháp luật là gì?|What is breaking the law?','Hành vi trái pháp luật, có lỗi, do người có năng lực trách nhiệm pháp lí thực hiện|An unlawful, culpable act by a legally responsible person',['Mọi suy nghĩ xấu|Any bad thought','Mọi việc làm khác người|Anything unusual','Việc quên làm bài tập|Forgetting homework']],
    ['Trộm cắp tài sản có giá trị lớn là loại vi phạm pháp luật nào?|Stealing property of great value is which kind of offence?','Vi phạm pháp luật hình sự|A criminal offence',['Vi phạm kỉ luật|A disciplinary offence','Vi phạm dân sự|A civil offence','Không vi phạm|No offence']],
    ['Điều khiển xe vượt đèn đỏ là loại vi phạm nào?|Running a red light is which kind of offence?','Vi phạm pháp luật hành chính|An administrative offence',['Vi phạm hình sự|A criminal offence','Vi phạm dân sự|A civil offence','Vi phạm kỉ luật|A disciplinary offence']],
    ['Đóng thuế là gì đối với công dân và doanh nghiệp?|For citizens and businesses, paying tax is:','Nghĩa vụ theo quy định của pháp luật|A duty under the law',['Việc tự nguyện, không bắt buộc|Voluntary','Chỉ dành cho người giàu|Only for the rich','Một hình thức phạt|A kind of fine']],
    ['Công dân có quyền tự do kinh doanh nghĩa là gì?|What does a citizen\'s freedom of business mean?','Được lựa chọn hình thức, ngành nghề kinh doanh mà pháp luật không cấm|Being free to choose any form and line of business the law does not ban',['Được kinh doanh bất cứ thứ gì|Selling anything at all','Không cần đăng kí|No need to register','Không cần nộp thuế|No need to pay tax']]]),
];
SCI[9].push(...SCI9_Y);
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
    labMix, ...SCI2_TASKS,
    () => sGroup('Đẻ trứng hay đẻ con?|Eggs or babies?', 'Bé kéo con vật đẻ trứng và con vật đẻ con vào đúng giỏ nhé!|Sort the animals that lay eggs and the ones that have babies!',
      [['Đẻ trứng|Lay eggs', EGG, '🥚'], ['Đẻ con|Have babies', LIVE, '🍼']]),
    () => sOrder('Cây lớn lên|How a plant grows', 'Bé chạm theo thứ tự cây lớn lên nhé: từ hạt tới cây lớn.|Tap in order how a plant grows: from seed to big tree.',
      ['🌰 Hạt|🌰 Seed', '🌱 Nảy mầm|🌱 Sprout', '🌿 Cây con|🌿 Young plant', '🌳 Cây lớn|🌳 Big tree'])
  ],
  3: [
    () => sMatch('Cơ quan trong cơ thể|Organs', 'Bé nối mỗi cơ quan với việc nó làm nhé!|Match each organ with its job!',
      [['Phổi|Lungs','Thở|Breathing'],['❤️ Tim|❤️ Heart','Bơm máu|Pumping blood'],['🧠 Não|🧠 Brain','Điều khiển cơ thể|Controlling the body'],
       ['Dạ dày|Stomach','Tiêu hoá thức ăn|Digesting food'],['Thận|Kidneys','Lọc máu, tạo nước tiểu|Cleaning the blood']]),
    () => sOrder('Một ngày của em|My day', 'Bé chạm theo thứ tự trong một ngày nhé: sáng, trưa, chiều, tối.|Tap the parts of the day in order.',
      ['🌅 Sáng|🌅 Morning', '☀️ Trưa|☀️ Noon', '🌇 Chiều|🌇 Afternoon', '🌙 Tối|🌙 Night'])
  ],
  4: [
    () => { const gs=shuffle([['Chất bột đường|Carbohydrates',['🍚','🍞','🥔','🍝','🌽']],['Chất đạm|Protein',['🥩','🐟','🥚','🍗','🦐']],['Chất béo|Fats',['🥓','🥜','🥑']],['Vitamin, khoáng chất|Vitamins & minerals',['🥦','🍊','🥕','🍎','🥬']]]).slice(0,3);
      return sGroup('Nhóm chất dinh dưỡng|Food groups', 'Bé kéo mỗi thức ăn vào đúng nhóm chất nhé!|Drag each food into its food group!', gs, 2); },
    () => sOrder('Chuyển thể của nước|States of water', 'Bé chạm theo thứ tự khi đun nóng: nước đá, nước, hơi nước.|Tap in order as it heats up: ice, water, steam.',
      ['❄️ Nước đá|❄️ Ice', '💧 Nước|💧 Water', '♨️ Hơi nước|♨️ Steam'])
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
    say: (q,g) => (g==='mn'||g<=3) ? plain(q.q) : '',
    sayRight: (q,g) => (g==='mn'||g<=3) && !isEmo(q.a) ? [q.a] : ''});
}
GAMES.science = {ic:'🔬', vi:'Khoa học', en:'Science', bg:'#66bb6a', start:startScience};
