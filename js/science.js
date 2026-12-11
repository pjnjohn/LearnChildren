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
    ['Đi thuyền, đi đò, em cần làm gì?|What must you do on a boat?','🦺 Mặc áo phao, ngồi yên|🦺 Wear a life jacket and sit still',['Đứng lên nhảy múa|Stand up and dance','Thò tay nghịch nước|Lean out to play with water','Chen lấn lên trước|Push to the front']],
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
