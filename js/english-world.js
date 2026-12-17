'use strict';
/* =========================================================
   🌍 THẾ GIỚI TIẾNG ANH (bản 181) – một nơi trên bản đồ, ba cửa dùng chung kho chủ đề EN_TOPICS
   🎧 Nghe: truyện chữ sáng theo giọng (js/stories.js) + chant có bạn nhảy làm động tác theo phách
   🎮 Chơi: "Bạn nói nhầm" (bé dạy lại bạn đồng hành) + trò Tiếng Anh đã có
   🎤 Nói: thẻ Bé nói tiếng Anh của Studio với từ của chủ đề
   Không chấm điểm, không chuỗi, không phạt. Sổ từ đã gặp (EnSeen) chỉ có số đếm, chỉ bố mẹ xem.
   Nội dung truyện/chant: AI viết, kiểm bằng tools/en_check.mjs (CEFR-J), chủ dự án duyệt. Emoji ≤ Unicode 12.
   Thêm chủ đề: thêm một mục vào EN_TOPICS (từ phải có trong EN_RAW để có IPA và nghĩa; từ mới thì chạy tools/ipa_us.mjs), chạy tools/en_check.mjs, đưa chủ dự án duyệt.
   Không có tệp giọng: mọi câu đọc bằng giọng AI Piper trong máy (bản 180).
   ========================================================= */
/* từ: [hình, từ, cụm cho câu "This is …"/"These are …", số nhiều] – hình là emoji, hoặc '#màu' cho chủ đề màu */
const EN_TOPICS = [
  { id:'animals', ic:'🐶', vi:'Con vật', en:'Animals', lvl:'mn', c:'#f6c98a', from:'g1-animals',
    words:[['🐱','cat','a cat',0,['🐾','Vuốt râu mèo','Cat whiskers']],['🐶','dog','a dog',0,['🐕','Vẫy đuôi','Wag your tail']],['🦆','duck','a duck',0,['🦆','Vỗ cánh','Flap your wings']],['🐟','fish','a fish',0,['🌊','Tay bơi như cá','Swim like a fish']],
           ['🐮','cow','a cow',0,['🐂','Làm sừng bò','Cow horns']],['🐷','pig','a pig',0,['🐽','Đẩy mũi heo','Push up your nose']],['🐸','frog','a frog',0,'bounce'],['🐦','bird','a bird',0,['🕊️','Tay bay như chim','Fly like a bird']]],
    story:{ id:'enw-animals', ic:'🐾', vi:'Mình thấy các con vật', en:'I See Animals', color:'#f6c98a',
      tips:[[1,'Hỏi con: “Con chỉ cho mẹ con chó đâu? Tiếng Anh gọi là gì nhỉ?”'],[4,'Bố mẹ cố tình nói sai: “Con này là con mèo, đúng không con?” – để con sửa “frog!”']],
      pages:[
        ['garden',[['🐱',50,62,1.9]],'Mình thấy một con mèo. Meo meo!','I see a cat. Meow!'],
        ['garden',[['🐶',50,62,1.9]],'Mình thấy một con chó. Gâu gâu!','I see a dog. Woof!'],
        ['river', [['🦆',50,60,1.9]],'Mình thấy một con vịt. Cạp cạp!','I see a duck. Quack!'],
        ['mountain',[['🐮',50,62,1.9]],'Mình thấy một con bò. Ò ò!','I see a cow. Moo!'],
        ['river', [['🐸',50,64,1.9]],'Mình thấy một con ếch. Ộp ộp!','I see a frog. Ribbit!'],
        ['garden',[['🐱',20,66,1.1],['🐶',38,66,1.1],['🦆',56,66,1.1],['🐮',74,62,1.1],['🐸',90,70,0.9]],'Mèo, chó, vịt, bò, ếch. Mình yêu các con vật!','Cat, dog, duck, cow, frog. I love animals!']
      ] },
    chant:{ vi:'Con vật kêu', en:'Animal sounds', lines:[
      ['Cat, cat, meow, meow!','Mèo ơi, meo meo!','clap'],
      ['Dog, dog, woof, woof!','Chó ơi, gâu gâu!','stomp'],
      ['Duck, duck, quack, quack!','Vịt ơi, cạp cạp!','wave'],
      ['Frog, frog, jump, jump!','Ếch ơi, nhảy nhảy!','bounce'] ] } },
  { id:'colors', ic:'🎨', vi:'Màu sắc', en:'Colors', lvl:'mn', c:'#c6b6f0', from:'g1-colours',
    words:[['#e53935','red','red',0,['🍎','Chỉ quả táo','Point to an apple']],['#1e88e5','blue','blue',0,['🌊','Tay sóng biển','Make waves']],['#fdd835','yellow','yellow',0,['☀️','Tay mặt trời','Make a sun']],['#43a047','green','green',0,['🌳','Tay làm cây','Be a tree']],
           ['#fb8c00','orange','orange',0,['🍊','Ôm quả cam tròn','Hold a round orange']],['#f48fb1','pink','pink',0,['🌸','Tay nở hoa','Bloom like a flower']],['#8e24aa','purple','purple',0,['🍇','Hái chùm nho','Pick some grapes']]],
    story:{ id:'enw-colors', ic:'🌈', vi:'Màu của mình', en:'My Colors', color:'#c6b6f0',
      tips:[[0,'Hỏi con: “Trong nhà mình có gì màu đỏ? Con chỉ cho mẹ xem!”'],[3,'Bố mẹ cố tình nói sai: “Con cá này màu đỏ, đúng không con?” – để con sửa “blue!”']],
      pages:[
        ['garden',[['🍎',50,60,1.9]],'Mình thấy một quả táo màu đỏ. Đỏ!','I see a red apple. Red!'],
        ['home',  [['🍌',50,60,1.9]],'Mình thấy một quả chuối màu vàng. Vàng!','I see a yellow banana. Yellow!'],
        ['garden',[['🐸',50,64,1.9]],'Mình thấy một con ếch màu xanh lá. Xanh lá!','I see a green frog. Green!'],
        ['sea',   [['🐟',50,66,1.9]],'Mình thấy một con cá màu xanh dương. Xanh dương!','I see a blue fish. Blue!'],
        ['garden',[['🐷',50,62,1.9]],'Mình thấy một con heo màu hồng. Hồng!','I see a pink pig. Pink!'],
        ['garden',[['🍎',18,64,1],['🍌',36,64,1],['🐸',54,66,1],['🐟',72,66,1],['🐷',88,64,1]],'Đỏ, vàng, xanh lá, xanh dương, hồng. Mình yêu màu sắc!','Red, yellow, green, blue, pink. I love colors!']
      ] },
    chant:{ vi:'Màu ơi màu', en:'Color chant', lines:[
      ['Red and blue, red and blue,','Đỏ và xanh dương, đỏ và xanh dương,','clap'],
      ['Yellow, green, and orange too!','Vàng, xanh lá, và cả cam nữa!','wave'],
      ['Pink and purple, look at me!','Hồng và tím, nhìn mình này!','raise'],
      ['Colors, colors, one, two, three!','Màu ơi màu, một, hai, ba!','stomp'] ] } },
  { id:'body', ic:'🙂', vi:'Từ đầu tới chân', en:'Head to toes', lvl:'mn', c:'#9fd8c4',
    words:[['🙂','head','my head',0,['🙆','Hai tay chạm đầu','Touch your head']],['👀','eyes','my eyes',1,['👀','Chỉ vào mắt','Point to your eyes']],['👂','ears','my ears',1,['👂','Kéo nhẹ tai','Touch your ears']],['👃','nose','my nose',0,['👃','Chạm mũi','Touch your nose']],
           ['👄','mouth','my mouth',0,['😮','Há miệng to','Open wide']],['👐','hands','my hands',1,'clap'],['🦶','feet','my feet',1,'stomp']],
    story:{ id:'enw-body', ic:'🧒', vi:'Đây là mình', en:'This Is Me', color:'#9fd8c4',
      tips:[[3,'Chơi chỉ nhanh: bố mẹ nói “nose”, con chạm mũi; bố mẹ nói “ears”, con chạm tai.'],[5,'Bố mẹ cố tình nói sai: chỉ vào tay mình và nói “feet!” – để con sửa “hands!”']],
      pages:[
        ['home',[['🙂',50,58,2]],'Đây là cái đầu của mình.','This is my head.'],
        ['home',[['👀',50,58,2]],'Đây là đôi mắt của mình. Mình nhìn!','These are my eyes. I see!'],
        ['home',[['👂',50,58,2]],'Đây là đôi tai của mình. Mình nghe!','These are my ears. I hear!'],
        ['home',[['👃',50,58,2]],'Đây là cái mũi của mình.','This is my nose.'],
        ['home',[['👄',50,58,2]],'Đây là cái miệng của mình. Mình ăn!','This is my mouth. I eat!'],
        ['garden',[['👐',50,58,2]],'Đây là đôi tay của mình. Vỗ tay, vỗ tay!','These are my hands. Clap, clap!']
      ] },
    chant:{ vi:'Vỗ tay, dậm chân', en:'Clap your hands', lines:[
      ['Clap, clap, clap your hands,','Vỗ, vỗ, vỗ tay nào,','clap'],
      ['Stamp, stamp, stamp your feet,','Dậm, dậm, dậm chân nào,','stomp'],
      ['Shake, shake, shake your hands,','Lắc, lắc, lắc tay nào,','shake'],
      ['Pat, pat, pat your head!','Vỗ, vỗ, vỗ đầu nào!',['🙆','Vỗ đầu','Pat your head']] ] } },
  /* ===== LỚP 1 – HỌC KỲ 1 (bản 182): nghe và nói, chưa có chữ cái. Tên chủ đề do app đặt – màn của bé KHÔNG hiện tên/số Unit sách (ref chỉ ở khu bố mẹ).
     frame = khung câu một chỗ trống (bé chạm hình để điền), slip = cáo nói nhầm [hình đúng, câu nhầm], recycle = chủ đề trước để ôn ===== */
  { id:'g1-hello', ic:'👋', vi:'Chào nhau nào', en:'Hello, friends!', lvl:1, term:1, c:'#ffd59e',
    words:[['👋','hello','Hello!',0,'wave'],['🙋','hi','Hi!',0,'raise'],['🚶','goodbye','Goodbye!',0,'wave'],['🙏','thank you','Thank you!',0,['🙏','Chắp tay','Hands together']],
           ['👍','yes','Yes!',0,['👍','Gật đầu','Nod your head']],['🙅','no','No!',0,['🙅','Lắc đầu','Shake your head']],['👦','boy','a boy',0,['👦','Chỉ bạn trai','Point to a boy']],['👧','girl','a girl',0,['👧','Chỉ bạn gái','Point to a girl']]],
    patterns:['Hi, I\'m Nam.','Goodbye, Mai.'], frame:{q:'Are you a boy or a girl?', s:'I\'m a ___.', fill:['boy','girl']},
    slip:['👋','Goodbye!'], ref:{gs:[1], ss:['Getting Started']}, recycle:[],
    story:{ id:'enw-g1-hello', rep:"Hi, I'm", ic:'🐻', vi:'Bạn mới của Gấu', en:'Bear\'s New Friends', color:'#ffd59e',
      tips:[[1,'Hỏi con: “Con là boy hay girl?” rồi chào con: “Hi, I\'m Mẹ!”'],[5,'Bố mẹ vẫy tay lúc đi ngủ mà cố tình nói “Hello!” – để con sửa “Goodbye!”']],
      pages:[
        ['garden',[['🐻',50,62,1.9]],'Xin chào, mình là Gấu.','Hello, I\'m Bear.'],
        ['garden',[['🐻',28,64,1.2],['👦',68,62,1.6]],'Chào bạn, mình là Nam.','Hi, I\'m Nam.'],
        ['garden',[['🐻',28,64,1.2],['👧',68,62,1.6]],'Chào bạn, mình là Mai.','Hi, I\'m Mai.'],
        ['garden',[['🐻',28,64,1.2],['🐰',68,64,1.6]],'Chào bạn, mình là Thỏ.','Hi, I\'m Bunny.'],
        ['garden',[['👦',20,64,1.1],['👧',40,64,1.1],['🐰',60,66,1.1],['🐻',80,64,1.2]],'Cảm ơn các bạn nhé!','Thank you, friends!'],
        ['night',[['🐻',50,62,1.6],['👋',72,40,1]],'Tạm biệt các bạn!','Goodbye, friends!']
      ] },
    chant:{ vi:'Chào nhau', en:'Hello song', lines:[
      ['Hello, hello, hi, hi, hi!','Xin chào, xin chào, chào, chào, chào!','wave'],
      ['Hello, friends, hi, hi, hi!','Chào các bạn, chào, chào, chào!','raise'],
      ['Goodbye, goodbye, bye, bye, bye!','Tạm biệt, tạm biệt, bai, bai, bai!','wave'],
      ['Goodbye, friends, bye, bye, bye!','Tạm biệt các bạn, bai, bai, bai!','clap'] ] } },
  { id:'g1-school', ic:'🎒', vi:'Cặp sách của mình', en:'My school bag', lvl:1, term:1, c:'#bfe3ff',
    words:[['📖','book','a book',0,['📖','Mở sách','Open a book']],['🖊️','pen','a pen',0,['✍️','Viết trên không','Write in the air']],['✏️','pencil','a pencil',0,['✍️','Viết trên không','Write in the air']],
           ['🎒','bag','a bag',0,['🎒','Đeo cặp','Put on your bag']],['📏','ruler','a ruler',0,['📏','Dang tay đo dài','Show how long']],['🖍️','crayon','a crayon',0,['🖍️','Tô màu trên không','Colour in the air']],['💺','chair','a chair',0,['💺','Ngồi xuống','Sit down']]],
    patterns:['What\'s this? It\'s a pen.','Open your book.'], frame:{q:'What\'s this?', s:'It\'s a ___.', fill:['book','pen','pencil','bag','ruler','crayon','chair']},
    slip:['✏️','It\'s a ruler!'], ref:{gs:[1,3,4,6], ss:[2]}, recycle:['g1-hello'], fetch:'bag',
    story:{ id:'enw-g1-school', rep:"It's a", ic:'🐰', vi:'Cặp của Thỏ đâu rồi?', en:'Where Is My Bag?', color:'#bfe3ff',
      tips:[[2,'Hỏi con (cầm bút chì thật): “Cái này tiếng Anh gọi là gì?”'],[4,'Bố mẹ cầm bút chì mà nói “It\'s a ruler!” – để con sửa.']],
      pages:[
        ['home',[['🐰',50,62,1.8]],'Cặp của mình đâu rồi?','Where is my bag?'],
        ['home',[['🐰',30,64,1.2],['📖',66,56,1.5]],'Cái gì đây? Là quyển sách.','What\'s this? It\'s a book.'],
        ['home',[['🐰',30,64,1.2],['✏️',66,56,1.5]],'Cái gì đây? Là bút chì.','What\'s this? It\'s a pencil.'],
        ['home',[['🐰',30,64,1.2],['📏',66,56,1.5]],'Cái gì đây? Là cái thước.','What\'s this? It\'s a ruler.'],
        ['home',[['🐰',30,64,1.2],['🖊️',66,56,1.5]],'Cái gì đây? Là cây bút.','What\'s this? It\'s a pen.'],
        ['home',[['🐰',34,64,1.4],['🎒',66,58,1.6]],'Nhìn kìa, cặp của mình đây rồi!','Look, it\'s my bag!']
      ] },
    chant:{ vi:'Cặp sách', en:'School bag chant', lines:[
      ['Book, pen, pencil, bag,','Sách, bút, bút chì, cặp,','clap'],
      ['Open, open, open your bag!','Mở, mở, mở cặp ra!',['🎒','Mở cặp','Open your bag']],
      ['Ruler, pencil, pen, and book,','Thước, bút chì, bút và sách,','pat'],
      ['Look, look, look at my book!','Nhìn, nhìn, nhìn sách của mình!',['📖','Giơ sách','Show your book']] ] } },
  { id:'g1-colours', ic:'🌈', vi:'Cầu vồng', en:'Rainbow colours', lvl:1, term:1, c:'#e5d4ff',
    words:[['#e53935','red','It\'s red!',0,['🍎','Chỉ quả táo','Point to an apple']],['#1e88e5','blue','It\'s blue!',0,['🌊','Tay sóng biển','Make waves']],['#fdd835','yellow','It\'s yellow!',0,['☀️','Tay mặt trời','Make a sun']],
           ['#43a047','green','It\'s green!',0,['🌳','Tay làm cây','Be a tree']],['#f48fb1','pink','It\'s pink!',0,['🌸','Tay nở hoa','Bloom like a flower']],['#fb8c00','orange','It\'s orange!',0,['🍊','Ôm quả cam tròn','Hold a round orange']],
           ['#263238','black','It\'s black!',0,['🌑','Nhắm mắt – tối thui','Close your eyes']],['#f5f5f5','white','It\'s white!',0,['☁️','Tay đám mây','Make a cloud']]],
    patterns:['What colour is it? It\'s red.','I like blue.'], frame:{q:'What colour do you like?', s:'I like ___.', fill:['red','blue','yellow','green','pink','orange','black','white']},
    slip:['#e53935','It\'s blue!'], ref:{gs:[6], ss:[3]}, recycle:['g1-hello','g1-school'],
    story:{ id:'enw-g1-colours', rep:"Look, it's", ic:'🐟', vi:'Cá nhỏ đổi màu', en:'Little Fish', color:'#e5d4ff',
      tips:[[1,'Hỏi con: “Trong phòng mình có gì màu red?”'],[5,'Bố mẹ chỉ quả táo đỏ mà nói “It\'s blue!” – để con sửa.']],
      pages:[
        ['sea',[['🐟',50,62,1.8]],'Đây là Cá Nhỏ.','This is Little Fish.'],
        ['sea',[['🐟',42,64,1.6],['🍓',72,36,1]],'Nhìn kìa, màu đỏ!','Look, it\'s red!'],
        ['sea',[['🐟',42,64,1.6],['🍋',72,36,1]],'Nhìn kìa, màu vàng!','Look, it\'s yellow!'],
        ['sea',[['🐟',42,64,1.6],['🍀',72,36,1]],'Nhìn kìa, màu xanh lá!','Look, it\'s green!'],
        ['sea',[['🐟',42,64,1.6],['💧',72,36,1]],'Nhìn kìa, màu xanh dương!','Look, it\'s blue!'],
        ['sea',[['🐟',50,62,1.8],['💙',74,36,0.9]],'Mình thích màu xanh dương!','I like blue!']
      ] },
    chant:{ vi:'Cầu vồng', en:'Rainbow chant', lines:[
      ['Red and blue and yellow, too,','Đỏ, xanh dương và cả vàng nữa,','clap'],
      ['Green and pink, I like you!','Xanh lá và hồng, mình thích bạn!','wave'],
      ['Orange, black, and white, I see,','Cam, đen và trắng, mình thấy,','raise'],
      ['Colours, colours, look at me!','Màu ơi màu, nhìn mình này!','stomp'] ] } },
  { id:'g1-family', ic:'👪', vi:'Người thân trong nhà', en:'People I love', lvl:1, term:1, c:'#ffd1dc',
    words:[['👩','mother','my mother',0,['🤗','Ôm mẹ','Hug mum']],['👨','father','my father',0,['💪','Gồng tay khoẻ','Strong arms']],['👦','brother','my brother',0,['🤝','Bắt tay','Shake hands']],
           ['👧','sister','my sister',0,['🤝','Bắt tay','Shake hands']],['👶','baby','my baby',0,['👶','Ru em bé','Rock a baby']],['👵','grandma','my grandma',0,['👓','Đeo kính','Put on glasses']],['👴','grandpa','my grandpa',0,['👴','Chống gậy','Walk with a stick']]],
    patterns:['This is my mother.','Nice to meet you.'], frame:{q:'Who is this?', s:'This is my ___.', fill:['mother','father','brother','sister','baby','grandma','grandpa']},
    slip:['👶','This is my grandpa!'], ref:{gs:[10,15], ss:[1]}, recycle:['g1-school','g1-colours'],
    story:{ id:'enw-g1-family', rep:"This is my", ic:'🐱', vi:'Album ảnh của Mèo', en:'Cat\'s Photos', color:'#ffd1dc',
      tips:[[1,'Hỏi con: “Mother là ai nhỉ? Con chỉ cho mẹ xem!”'],[4,'Bố mẹ chỉ em bé mà nói “This is my grandpa!” – để con sửa.']],
      pages:[
        ['home',[['🐱',50,62,1.8]],'Xem ảnh của mình nhé.','Look at my photos.'],
        ['home',[['🐱',28,66,1.1],['👩',66,58,1.6]],'Đây là mẹ của mình.','This is my mother.'],
        ['home',[['🐱',28,66,1.1],['👨',66,58,1.6]],'Đây là bố của mình.','This is my father.'],
        ['home',[['🐱',28,66,1.1],['👧',66,58,1.6]],'Đây là chị của mình.','This is my sister.'],
        ['home',[['👵',36,60,1.4],['👴',66,60,1.4]],'Đây là ông bà của mình.','This is my grandma and grandpa.'],
        ['home',[['👩',18,60,1],['👨',36,60,1],['👧',54,62,0.9],['👶',70,66,0.8],['🐱',86,66,0.9]],'Mình yêu gia đình mình!','I love my family!']
      ] },
    chant:{ vi:'Gia đình vui', en:'Family chant', lines:[
      ['Mother, father, sister, me,','Mẹ, bố, chị và mình,','clap'],
      ['We are a happy family!','Cả nhà mình vui ghê!','raise'],
      ['Grandma, grandpa, brother, too,','Bà, ông, và cả anh nữa,','wave'],
      ['Baby, baby, I love you!','Em bé ơi, mình yêu em!',['🤗','Ôm thật chặt','Big hug']] ] } },
  { id:'g1-numbers', ic:'🔢', vi:'Đếm cùng bé', en:'Count with me', lvl:1, term:1, c:'#c8f0d0',
    words:[['1️⃣','one','One!',0,['☝️','Giơ một ngón','One finger']],['2️⃣','two','Two!',0,['✌️','Giơ hai ngón','Two fingers']],['3️⃣','three','Three!',0,['🖐️','Đếm ngón tay','Count your fingers']],['4️⃣','four','Four!',0,['🖐️','Đếm ngón tay','Count your fingers']],
           ['5️⃣','five','Five!',0,['🖐️','Xoè cả bàn tay','Show five']],['6️⃣','six','Six!',0,['🖐️','Đếm ngón tay','Count your fingers']],['7️⃣','seven','Seven!',0,['🖐️','Đếm ngón tay','Count your fingers']],['8️⃣','eight','Eight!',0,['🖐️','Đếm ngón tay','Count your fingers']],
           ['9️⃣','nine','Nine!',0,['🖐️','Đếm ngón tay','Count your fingers']],['🔟','ten','Ten!',0,['🙌','Xoè hai bàn tay','Show ten']]],
    patterns:['How many? Three.','I\'m six.'], frame:{q:'How old are you?', s:'I\'m ___.', fill:['five','six','seven']},
    slip:['3️⃣','Two!'], ref:{gs:[9,16], ss:[7]}, recycle:['g1-colours','g1-family'], rhymes:['en-buckle'],
    story:{ id:'enw-g1-numbers', rep:"How many fish?", ic:'🐟', vi:'Mấy bạn cá?', en:'How Many Fish?', color:'#c8f0d0',
      tips:[[2,'Đếm cùng con bằng tiếng Anh: “one, two, three!” – chạm từng bạn cá.'],[5,'Bố mẹ đếm thiếu một (“one, two, four…”) – để con sửa.']],
      pages:[
        ['sea',[['🐟',50,62,1.6]],'Có mấy bạn cá? Một!','How many fish? One!'],
        ['sea',[['🐟',38,62,1.4],['🐟',62,62,1.4]],'Có mấy bạn cá? Hai!','How many fish? Two!'],
        ['sea',[['🐟',28,62,1.3],['🐟',50,56,1.3],['🐟',72,64,1.3]],'Có mấy bạn cá? Ba!','How many fish? Three!'],
        ['sea',[['🐟',20,60,1.1],['🐟',38,66,1.1],['🐟',56,58,1.1],['🐟',74,66,1.1],['🐟',88,58,1.1]],'Có mấy bạn cá? Bốn, năm!','How many fish? Four, five!'],
        ['sea',[['🐟',14,58,0.9],['🐟',28,68,0.9],['🐟',40,56,0.9],['🐟',52,68,0.9],['🐟',64,56,0.9],['🐟',76,68,0.9],['🐟',86,56,0.9],['🐟',92,70,0.9]],'Có mấy bạn cá? Sáu, bảy, tám!','How many fish? Six, seven, eight!'],
        ['sea',[['🐟',12,58,0.8],['🐟',22,68,0.8],['🐟',32,56,0.8],['🐟',42,68,0.8],['🐟',52,56,0.8],['🐟',62,68,0.8],['🐟',72,56,0.8],['🐟',80,68,0.8],['🐟',88,56,0.8],['🐟',94,70,0.8]],'Chín, mười, mình thấy mười bạn cá!','Nine, ten, I see ten fish!']
      ] },
    chant:{ vi:'Đếm và nhảy', en:'Counting chant', lines:[
      ['One, two, three, jump with me!','Một, hai, ba, nhảy cùng mình!','bounce'],
      ['Four, five, six, clap, clap, clap!','Bốn, năm, sáu, vỗ, vỗ, vỗ!','clap'],
      ['Seven, eight, nine, stamp in line!','Bảy, tám, chín, dậm chân theo hàng!','stomp'],
      ['Ten, ten, ten, let\'s count again!','Mười, mười, mười, mình đếm lại nào!','raise'] ] } }
];
/* từ chức năng cơ bản mầm non được dùng thêm trong truyện/chant (tools/en_check.mjs đọc danh sách này) */
/* lớp 1: từ chức năng A1 + tên nhân vật của app (tools/en_check.mjs) */
const EN_G1_FUNC = ['what','where','who','how','many','old','am','i\'m','it\'s','what\'s','let\'s','we','you','are','do','like','have','can','with','in','of','for','to','now','open','close','bye','friends','family','happy','photos','little','count','again','line','nice','meet','bear','bunny','nam','mai','cat','fish','oh','up','down','sit','stand'];
const EN_MN_FUNC = ['i','see','a','the','is','it','my','your','this','these','are','and','too','look','at','me','love','hear','eat','one','two','three','clap','stamp','shake','pat','jump','hello','yes','no'];
const enwStory = t => Object.assign({lang:'en', grp:'enworld', glossTap:true, enTopic:t.id}, t.story, { pages:t.story.pages.map(([bg, pic, vi, en])=>({bg, pic, vi, en:enSp(en)})) });   // enSp: colour/color theo giọng
const enwPic = (w, cls) => w[0][0]==='#' ? `<span class="${cls||'ewpic'} ewsw" style="background:${w[0]}"></span>` : `<span class="${cls||'ewpic'}">${w[0]}</span>`;
const enwSay = w => /[.!?]$/.test(w[2]) ? w[2] : (w[3] ? 'These are ' : 'This is ')+w[2]+'!';

/* 📒 sổ từ đã gặp – theo từng bé (KID_KEYS), chỉ số nguyên: {n lần, d số ngày khác nhau, last ngày gặp cuối, f:[đúng ngay lần đầu, số lần hỏi], fd số ngày chọn đúng ngay, fl ngày đúng cuối}
   "Quen rồi" = khoảng 10 lần VÀ ≥ 3 ngày (mầm non) / ≥ 4 ngày (lớp 1+). Không hiện cho bé. */
const EnSeen = {
  KNOWN:10, MAX:600,
  day(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); },
  all(){ const o=store.get('enSeen', {}); return o && typeof o==='object' ? o : {}; },
  save(o){ const ks=Object.keys(o); if(ks.length>this.MAX) ks.sort((a, b)=>String(o[a].last).localeCompare(String(o[b].last))).slice(0, ks.length-this.MAX).forEach(k=>delete o[k]); store.set('enSeen', o); },
  rec(o, w){ w=String(w||'').toLowerCase(); if(!w) return null; let r=o[w]; if(typeof r==='number') r={n:r, d:1, last:''}; if(!r) r={n:0, d:0, last:''}; o[w]=r; return r; },
  add(ws){ const o=this.all(), t=this.day(); [].concat(ws).forEach(w=>{ const r=this.rec(o, w); if(!r) return; r.n++; if(r.last!==t){ r.d++; r.last=t; } }); this.save(o); },
  /* bé được hỏi từ này (nghe rồi chọn): ok = đúng ngay lần đầu */
  ask(w, ok){ const o=this.all(), t=this.day(), r=this.rec(o, w); if(!r) return; r.f=r.f||[0, 0]; r.f[1]++;
    if(ok){ r.f[0]++; if(r.fl!==t){ r.fd=(r.fd||0)+1; r.fl=t; if(r.fd===3) this.moment(w); } } this.save(o); },
  moment(w){ const m=store.get('enMoments', []) || []; m.unshift({w, t:Date.now()}); store.set('enMoments', m.slice(0, 12)); },
  get(w){ const r=this.all()[String(w).toLowerCase()]; return typeof r==='number' ? {n:r, d:1} : (r || {n:0, d:0}); },
  n(w){ return this.get(w).n; }, days(w){ return this.get(w).d; },
  known(w, lv){ const r=this.get(w); return r.n>=this.KNOWN && r.d>=((lv==null ? levelNum() : lv)>=1 ? 4 : 3); },
  /* từ trong câu thuộc chủ đề (truyện, chant) */
  inText(t, text){ const toks=String(text).toLowerCase().match(/[a-z]+/g)||[]; return t.words.map(w=>w[1]).filter(w=>toks.includes(w)); },
  /* sắp từ để chơi: ít ngày gặp trước, rồi tỉ lệ đúng lần đầu thấp */
  order(ws){ return ws.map(w=>{ const r=this.get(w[1]), f=r.f||[0, 0]; return [w, r.d*10 + (f[1] ? f[0]/f[1] : 0.5)*5 + Math.random()]; }).sort((a, b)=>a[1]-b[1]).map(x=>x[0]); },
  list(){ const o=this.all(); return Object.keys(o).map(w=>[w, this.get(w)]).sort((a, b)=>b[1].n-a[1].n || a[0].localeCompare(b[0])); }
};
/* 🌙 truyện tiếng Anh hôm nay (Giờ đi ngủ): cùng một truyện của chủ đề đang học trong 4 tối khác nhau rồi mới đổi chủ đề */
const EnBed = {
  NIGHTS:4,
  on(){ return settings.bedEn!==false && EN_TOPICS.length>0; },
  pick(){ const st=store.get('enBed', null) || {}, ok=t=>t.lvl==='mn' || levelNum()>=+t.lvl, T=EN_TOPICS.filter(ok); if(!T.length) return null;
    let t=T.find(x=>x.id===st.id);
    if(!t || (st.days||[]).length>=this.NIGHTS && !(st.days||[]).includes(EnSeen.day())){ const cur=store.get('enwTopic', ''), i=t ? T.indexOf(t) : -1;
      t=!t && T.find(x=>x.id===cur) || T[(i+1) % T.length]; store.set('enBed', {id:t.id, days:[]}); }
    return t; },
  story(){ const t=this.pick(); return t ? enwStory(t) : null; },
  told(id){ const st=store.get('enBed', null) || {id, days:[]}, d=EnSeen.day(); if(st.id!==id) return; st.days=st.days||[]; if(!st.days.includes(d)) st.days.push(d); store.set('enBed', st); }
};
/* gợi ý mỗi tuần cho bố mẹ (khu bố mẹ) */
const EN_WEEK_TIPS = [
  'Tối nay nghe lại đúng truyện tiếng Anh hôm qua – bé nhớ từ tốt hơn khi nghe cùng một truyện nhiều tối.',
  'Bố mẹ không cần nói tiếng Anh: app đọc, bố mẹ hỏi bằng tiếng Việt “Con chỉ cho mẹ … đâu?”.',
  'Thử cố tình nói sai một từ (“Con mèo này là dog hả con?”) để con sửa – bé rất thích làm cô giáo.',
  'Làm cử chỉ cùng con khi nghe từ (đẩy mũi khi nghe “pig”) – cử chỉ giúp bé nhớ từ.',
  'Mỗi ngày vài phút là đủ. Gặp lại từ ở nhiều ngày khác nhau quan trọng hơn chơi lâu một lần.',
  'Khen cụ thể (“Con nói ‘frog’ rõ ghê!”), không sửa phát âm – bé sẽ tự chỉnh dần khi nghe nhiều.'
];
const enGest = g => !g ? null : Array.isArray(g) ? g : (typeof DANCE_MOVES==='object' && DANCE_MOVES[g]) ? DANCE_MOVES[g].slice(0, 3) : null;

function startEnWorld(stage){
  stage.innerHTML='';
  const root=el('div','ew'); stage.appendChild(root);
  let gen=0, topic=EN_TOPICS.find(t=>t.id===store.get('enwTopic', ''))||null, chantStop=null;
  /* bản 182: mầm non chỉ thấy chủ đề mầm non; lớp 1+ thấy chủ đề lớp 1 đã tới học kỳ (settings.enTerm), rồi chủ đề mầm non để ôn */
  /* bản 183: theo đúng lớp – chủ đề của lớp bé (lớp 1 thì theo học kỳ) đứng trước, chủ đề các lớp dưới để ôn; không hiện chủ đề lớp trên */
  const LV=levelNum(), tl=t=>t.lvl==='mn' ? 0 : +t.lvl, own=t=>tl(t)===LV, g1=LV>=1;
  const lvOk=t=>own(t) ? (LV!==1 || (t.term||1)<=enTerm()) : tl(t)<LV;
  const quiet=LV===1 && enTerm()===1;   // chỉ lớp 1 học kỳ 1: nghe – nói là chính, chữ tiếng Anh nhỏ (en-quiet); bố mẹ tắt hẳn được
  root.classList.toggle('en-quiet', quiet); root.classList.toggle('en-hide', settings.enShowText===false);
  const head=(txt, back)=>{ const h=el('div','ewhead'); if(back){ const b=el('button','ewback','⬅️'); b.setAttribute('aria-label', tr('Quay lại','Back')); b.onclick=()=>{ sfx.tap(); back(); }; h.appendChild(b); } h.appendChild(el('div','ewtitle', txt)); return h; };
  const pal=(vi, en, speak=true, enLine)=>{ const p=el('div','ewpal'), bub=el('div','ewbub', tr(vi, en)+(enLine ? `<b class="ewen">${enLine}</b>` : '')); p.append(el('span','ewbuddy','🦊'), bub);
    if(speak && !Grown.on()) say(enLine ? [tr(vi, en), {lang:'en', text:enLine}] : tr(vi, en)); return p; };
  const clear=()=>{ gen++; if(chantStop){ chantStop(); chantStop=null; } stopSpeech(); root.innerHTML=''; };

  /* 1. chọn chủ đề – bạn đồng hành dẫn vào */
  function topics(){
    clear(); root.append(head('🌍 '+tr('Thế giới tiếng Anh','English world')), pal('Hello! Mình là cáo. Bé chọn một chủ đề để mình cùng khám phá nhé!','Hello! I\'m Fox. Pick a topic to explore together!', true));
    const g=el('div','ewtopics');
    const L=EN_TOPICS.filter(lvOk), mine=L.filter(own), rev=L.filter(t=>!own(t)).sort((a, b)=>tl(b)-tl(a));   // ôn: lớp gần nhất trước
    mine.concat(rev).forEach((t, i)=>{ if(rev.length && i===mine.length) g.appendChild(el('div','ewsep', '🔁 '+tr('Ôn lại','Warm-up')));
      const b=el('button','ewtopic'+(!own(t) ? ' ewrev' : ''), `<span class="ewti">${t.ic}</span><b class="ewen">${enSp(t.en)}</b><small>${LANG==='vi' ? t.vi : ''}</small>`);
      b.dataset.id=t.id; b.style.setProperty('--tc', t.c); b.onclick=()=>{ sfx.boing(); topic=t; store.set('enwTopic', t.id); doors(); }; g.appendChild(b); });
    root.appendChild(g);
  }
  /* 2. ba cửa của chủ đề */
  function doors(){
    clear(); const t=topic;
    root.append(head(`${t.ic} ${enSp(t.en)}${LANG==='vi' ? ' · '+t.vi : ''}`, topics), pal(`${t.vi}! Bé muốn nghe, chơi hay nói?`, `${enSp(t.en)}! Listen, play or talk?`, true, enSp(t.en)));
    const D=[['listen','🎧','Nghe','Listen', listen],['play','🎮','Chơi','Play', play],['talk','🎤','Nói','Talk', talk]], g=el('div','ewdoors');
    D.forEach(([id, ic, vi, en, fn])=>{ const b=el('button','ewdoor ewd-'+id, `<span class="ewdi">${ic}</span><b>${tr(vi, en)}</b><small>${LANG==='vi' ? en : ''}</small>`);
      b.dataset.door=id; b.onclick=()=>{ sfx.boing(); fn(); }; g.appendChild(b); });
    const strip=el('div','ewwords'); t.words.forEach(w=>{ const b=el('button','ewword', enwPic(w)+`<b class="ewen">${w[1]}</b>`); b.onclick=()=>{ sfx.tap(); stopSpeech(); speakRaw(w[1], 'en'); EnSeen.add(w[1]); }; strip.appendChild(b); });
    root.append(g, strip);
  }
  /* 🎧 Nghe: truyện hoặc chant */
  function listen(){
    clear(); const t=topic;
    root.append(head('🎧 '+tr('Nghe','Listen'), doors), pal('Bé nghe truyện hay hát chant cùng mình?','A story or a chant?', true));
    const g=el('div','ewdoors ewtwo');
    const bs=el('button','ewdoor ewd-story', `<span class="ewdi">📖</span><b>${t.story.en}</b><small>${LANG==='vi' ? t.story.vi : ''}</small>`); bs.dataset.go='story'; bs.onclick=()=>{ sfx.boing(); story(); };
    const bc=el('button','ewdoor ewd-chant', `<span class="ewdi">🎵</span><b>${t.chant.en}</b><small>${LANG==='vi' ? t.chant.vi : ''}</small>`); bc.dataset.go='chant'; bc.onclick=()=>{ sfx.boing(); chant(); };
    g.append(bs, bc);
    (t.rhymes || []).forEach(id=>{ const S=typeof STORIES!=='undefined' && STORIES.find(x=>x.id===id); if(!S) return;   // đồng dao đã có (vd. Buckle My Shoe ở chủ đề Đếm)
      const br=el('button','ewdoor ewd-rhyme', `<span class="ewdi">${S.ic}</span><b>${S.en}</b><small>${LANG==='vi' ? S.vi : ''}</small>`); br.dataset.go='rhyme';
      br.onclick=()=>{ sfx.boing(); clear(); const box=el('div','ewstory'); root.appendChild(box); const stop=startStories(box, {story:S, back:()=>{ chantStop=null; if(stop) stop(); listen(); }, noQuiz:true}); chantStop=stop; };
      g.appendChild(br); g.classList.remove('ewtwo'); });
    root.appendChild(g);
  }
  function story(){
    clear(); const box=el('div','ewstory'); root.appendChild(box);
    const stop=startStories(box, {story:enwStory(topic), back:()=>{ chantStop=null; if(stop) stop(); listen(); }, noQuiz:true}); chantStop=stop;
  }
  /* chant: 4 dòng theo nhịp nhạc chậm, bạn nhảy làm động tác (thẻ động tác của 💃 Nhảy cùng bạn), đếm 4 phách mỗi dòng. Không chấm điểm */
  function chant(){
    clear(); const t=topic, my=gen, L=t.chant.lines;
    root.append(head('🎵 '+t.chant.en, listen));
    const stagec=el('div','ewchant'), dancer=el('div','ewdancer','<span class="ewbody">🦊</span><span class="ewmove"></span>'), card=el('div','ewmcard'), beats=el('div','ewbeats','<i></i><i></i><i></i><i></i>'), lines=el('div','ewlines');
    L.forEach(([en, vi])=>{ const d=el('div','ewline', `<b>${enSp(en)}</b>${LANG==='vi' ? `<small>${vi}</small>` : ''}`); lines.appendChild(d); });
    const play=el('button','btn ewplay','▶️ '+tr('Hát cùng nhau','Chant together'));
    stagec.append(dancer, card, beats); root.append(stagec, lines, play);
    const moveOf=k=>enGest(k) || ['👏','Vỗ tay','Clap'];
    const show=k=>{ const m=moveOf(k); dancer.className='ewdancer ewm-'+(typeof k==='string' ? k : 'own'); dancer.querySelector('.ewmove').textContent=m[0]; card.innerHTML=`<span>${m[0]}</span><b>${tr(m[1], m[2])}</b>`; };
    show(L[0][2]);
    const prevTheme=Music.theme;
    chantStop=()=>{ gen++; stopSpeech(); try{ Music.setTheme(prevTheme && prevTheme!=='snow' ? prevTheme : 'calm'); }catch(e){} };
    let running=false;
    const run=async()=>{
      if(running) return; running=true; play.disabled=true; unlockAudio(); try{ Music.setTheme('snow'); }catch(e){}
      for(let round=0; round<2; round++){
        if(round===1){ if(my!==gen) return; await say(tr('Giờ bé hát và làm cùng mình nhé!','Now you chant and move with me!')); }
        for(let i=0;i<L.length;i++){ if(my!==gen) return;
          const [en, , mv]=L[i]; show(mv); lines.querySelectorAll('.ewline').forEach((d, j)=>d.classList.toggle('on', j===i));
          const bt=[...beats.children], beat=650; bt.forEach(b=>b.classList.remove('on'));
          const tick=k=>{ if(my===gen && k<4){ bt.forEach((b, j)=>b.classList.toggle('on', j<=k)); animateOnce(dancer, 'ewbeat'); setTimeout(()=>tick(k+1), beat); } }; tick(0);
          EnSeen.add(EnSeen.inText(t, en));
          await Promise.all([speakRaw(en, 'en'), new Promise(r=>setTimeout(r, beat*4))]);
        }
      }
      if(my!==gen) return; lines.querySelectorAll('.ewline').forEach(d=>d.classList.remove('on'));
      running=false; play.disabled=false; play.textContent='🔁 '+tr('Hát lại','Again'); sfx.good(); say(tr('Hay quá! Mình cùng làm động tác vui ghê!','Great moves! That was fun!'));
      if(typeof markToday==='function') markToday('enworld');
    };
    play.onclick=()=>{ sfx.tap(); run(); };
    say([tr('Bé xem bạn cáo làm động tác rồi làm theo nhé!','Watch Fox move, then copy!')]);
  }
  /* 🎮 Chơi */
  function play(){
    clear(); const t=topic;
    root.append(head('🎮 '+tr('Chơi','Play'), doors), pal('Bé chọn trò nhé!','Pick a game!', true));
    const g=el('div','ewdoors');
    const b0=el('button','ewdoor ewd-meet', `<span class="ewdi">🌟</span><b>${tr('Gặp từ','Meet words')}</b><small>${tr('Nhìn, làm, nói cùng cáo','Look, move, say with Fox')}</small>`); b0.dataset.go='meet'; b0.onclick=()=>{ sfx.boing(); meet(); }; g.appendChild(b0);
    const b1=el('button','ewdoor ewd-oops', `<span class="ewdi">🙊</span><b>${tr('Bạn cáo nói nhầm','Silly Fox')}</b><small>${tr('Bé dạy lại bạn cáo','Teach Fox the words')}</small>`); b1.dataset.go='oops'; b1.onclick=()=>{ sfx.boing(); oops(); };
    const b2=el('button','ewdoor ewd-eng', `<span class="ewdi">🌍</span><b>${tr('Trò Tiếng Anh','English games')}</b><small>${tr('Nghe và chọn hình','Listen and pick')}</small>`); b2.dataset.go='english'; b2.onclick=()=>{ sfx.boing(); window.EN_FOCUS=t.id; openGame('english'); };
    g.append(b1, b2);
    const FS=t.fetch && typeof FE_SCENES!=='undefined' && FE_SCENES.find(x=>x.id===t.fetch);   // bản 182: Nghe và đưa chỉ với đồ của chủ đề
    if(FS){ const b3=el('button','ewdoor ewd-fetch', `<span class="ewdi">${FS.ic}</span><b>${tr('Nghe và đưa','Listen and bring')}</b><small>${tr(FS.vi, FS.en)}</small>`); b3.dataset.go='fetch';
      b3.onclick=()=>{ sfx.boing(); window.FE_FOCUS={scene:FS.id, words:t.words.map(w=>w[1])}; openGame('fetch'); }; g.appendChild(b3); }
    root.appendChild(g);
  }
  /* 🌟 Vòng gặp từ năm bước (dùng chung mọi chủ đề): (1) tranh to + tiếng → (2) cử chỉ cố định, cáo làm mẫu → (3) nói cùng (thang nói: chạm → nói cùng → nói sau)
     → (4) cáo nói đúng trước rồi mới nói nhầm, bé sửa → (5) phút cuối: "Cáo quên tên con này rồi", chờ rồi cáo nói. 3 từ ít ngày gặp nhất (mầm non 2–3 từ mới). Không âm báo sai */
  function meet(){
    clear(); const t=topic, my=gen, W=EnSeen.order(t.words).slice(0, 3), ok=()=>my===gen && root.isConnected;
    const wait=ms=>new Promise(r=>setTimeout(r, ms));
    root.append(head('🌟 '+tr('Gặp từ','Meet words'), play));
    const area=el('div','ewmeet'), dots=el('div','ewdots'); root.append(dots, area);
    W.forEach(()=>dots.appendChild(el('i'))); const dot=i=>[...dots.children].forEach((d, j)=>d.classList.toggle('on', j<=i));
    const fox=(vi, en, enLine)=>{ const b=area.querySelector('.ewfox'); if(b){ b.innerHTML=`<span class="ewbuddy">🦊</span><span>${tr(vi, en)}${enLine ? ` <b class="ewen">${enLine}</b>` : ''}</span>`; animateOnce(b, 'mg-pop'); }
      return say(enLine ? [tr(vi, en), {lang:'en', text:enLine}] : tr(vi, en)); };
    const pic=w=>{ area.innerHTML=''; const b=el('div','ewbub ewfox','<span class="ewbuddy">🦊</span><span></span>'), p=el('button','ewbig', enwPic(w, 'ewbigpic')+`<b class="ewbigw">${w[1]}</b>`);
      p.onclick=()=>{ sfx.tap(); stopSpeech(); speakRaw(w[1], 'en'); EnSeen.add(w[1]); animateOnce(p, 'pulse1'); }; area.append(b, p); return p; };
    (async()=>{
      for(let i=0;i<W.length;i++){ const w=W[i]; if(!ok()) return; dot(i);
        const p=pic(w); animateOnce(p, 'ewpeek'); EnSeen.add(w[1]);
        await fox('Nhìn này!','Look!', w[1]); if(!ok()) return; await wait(300); await speakRaw(w[1], 'en'); if(!ok()) return;
        const g=enGest(w[4]); if(g){ const c=el('div','ewmcard ewgest', `<span>${g[0]}</span><b>${tr(g[1], g[2])}</b>`); area.appendChild(c); animateOnce(c, 'ewbeat');
          await fox('Làm cùng mình nhé!','Do it with me!', w[1]); if(!ok()) return; await wait(1200); }
        if(!ok()) return; await fox('Cùng nói nào!','Say it together!', w[1]); if(!ok()) return;
        await wait(1800); if(!ok()) return; await speakRaw(enwSay(w), 'en'); if(!ok()) return; await wait(900);
      }
      if(!ok()) return; dot(W.length);
      const w=pick(W), other=pick(t.words.filter(x=>x!==w)); pic(w);
      await fox('Ơ, con gì đây nhỉ…','Hmm, what is this…', enwSay(other).replace('!','?')); if(!ok()) return;
      await new Promise(done=>{ const row=el('div','ewyn'), no=el('button','btn ewno','🙅 '+tr('Không phải!','No!')); row.appendChild(no); area.appendChild(row);
        no.onclick=()=>{ sfx.tap(); row.remove(); const opts=el('div','ewopts'); let tries=0;
          [w, other].sort(()=>Math.random()-0.5).forEach(c=>{ const b=el('button','ewopt', `<b>${c[1]}</b>`); b.dataset.w=c[1];
            b.onclick=()=>{ if(opts.dataset.done) return; tries++;
              if(c===w){ opts.dataset.done='1'; sfx.good(); burstAt(b, 10); area.dataset.thanks='1'; EnSeen.ask(w[1], tries===1); EnSeen.add(w[1]); fox('Cảm ơn bạn đã dạy mình!','Thank you for teaching me!', enwSay(w)).then(done); }
              else { b.classList.add('dim'); b.disabled=true; speakRaw(c[1], 'en'); fox('Hmm, chưa phải. Thử cái kia nhé!','Hmm, try the other one!'); } }; opts.appendChild(b); });
          area.appendChild(opts); fox('Mình nhầm à? Vậy là gì? Bé chỉ mình với!','Oops! What is it then?'); }; });
      if(!ok()) return; await wait(600);
      const r=W[0], r2=pick(t.words.filter(x=>x!==r)); pic(r); area.querySelector('.ewbigw').textContent='?'; area.dataset.recall='1';
      await fox('Ơ, mình quên tên con này rồi… Bé nhớ không?','Oh, I forgot this one… Do you remember?'); if(!ok()) return;
      const opts=el('div','ewopts'); let tapped=false, tries=0; area.appendChild(opts);
      [r, r2].sort(()=>Math.random()-0.5).forEach(c=>{ const b=el('button','ewopt', `<b>${c[1]}</b>`); b.dataset.w=c[1];
        b.onclick=()=>{ if(tapped) return; tries++; if(c===r){ tapped=true; sfx.good(); EnSeen.ask(r[1], tries===1); } else { b.classList.add('dim'); b.disabled=true; } }; opts.appendChild(b); });
      await wait(2600); if(!ok()) return; area.querySelector('.ewbigw').textContent=r[1];
      await fox(tapped ? 'Đúng rồi, bé nhớ giỏi ghê!' : 'À nhớ rồi!', tapped ? 'Yes! Great memory!' : 'Oh, I remember!', enwSay(r)); EnSeen.add(r[1]); if(!ok()) return;
      area.dataset.done='1'; if(typeof markToday==='function') markToday('enworld'); if(typeof Metrics!=='undefined') Metrics.mark();
      await wait(1200); if(ok()) play();
    })();
  }
  /* 🙊 Bạn cáo nói nhầm: cáo gọi tên một hình (thường là sai), bé chạm "Không phải!" rồi chỉ từ đúng – cáo cảm ơn. Không phạt, không lượt */
  function oops(){
    clear(); const t=topic, my=gen;
    root.append(head('🙊 '+tr('Bạn cáo nói nhầm','Silly Fox'), play));
    const area=el('div','ewoops'); root.appendChild(area);
    let last=null;
    const pickWord=()=>EnSeen.order(t.words.filter(w=>w!==last))[0];   // ưu tiên từ gặp ít ngày
    const round=()=>{ if(my!==gen) return;
      const w=pickWord(); last=w; EnSeen.add(w[1]);
      const silly=Math.random()<0.7, other=pick(t.words.filter(x=>x!==w)), said=silly ? other : w;
      area.innerHTML=''; area.dataset.word=w[1]; area.dataset.said=said[1];
      const pic=el('div','ewbig', enwPic(w, 'ewbigpic'));
      const bub=el('div','ewbub ewfox', `<span class="ewbuddy">🦊</span><span><b class="ewen">${enwSay(said)}</b></span>`);
      const row=el('div','ewyn'), yes=el('button','btn ewyes','👍 '+tr('Đúng rồi!','Yes!')), no=el('button','btn ewno','🙅 '+tr('Không phải!','No!'));
      row.append(yes, no); area.append(bub, pic, row);
      const foxSays=(vi, en, enLine)=>{ bub.innerHTML=`<span class="ewbuddy">🦊</span><span>${tr(vi, en)}${enLine ? ` <b class="ewen">${enLine}</b>` : ''}</span>`; animateOnce(bub, 'mg-pop'); return say(enLine ? [tr(vi, en), {lang:'en', text:enLine}] : tr(vi, en)); };
      speakRaw(enwSay(said), 'en');
      const next=()=>setTimeout(()=>{ if(my===gen) round(); }, 1800);
      yes.onclick=()=>{ sfx.tap();
        if(!silly){ sfx.good(); burstAt(pic, 10); area.dataset.thanks='1'; foxSays('Đúng rồi! Cảm ơn bạn!','Yes! Thank you!', enwSay(w)).then(next); }
        else foxSays('Ơ… bé nhìn kỹ lại giúp mình nhé. Có đúng không?','Hmm… look again. Is that right?'); };
      no.onclick=()=>{ sfx.tap();
        if(!silly){ foxSays('Ơ, lần này mình nói đúng mà!','Oh, this time I was right!', enwSay(w)).then(next); return; }
        row.remove(); const opts=el('div','ewopts'), choices=[w, said, pick(t.words.filter(x=>x!==w && x!==said))].filter(Boolean).sort(()=>Math.random()-0.5);
        let tries=0;
        choices.forEach(c=>{ const b=el('button','ewopt', `<b>${c[1]}</b>`); b.dataset.w=c[1];
          b.onclick=()=>{ if(opts.dataset.done) return; tries++;
            if(c===w){ opts.dataset.done='1'; EnSeen.ask(w[1], tries===1); sfx.good(); burstAt(b, 12); b.classList.add('right'); area.dataset.thanks='1'; EnSeen.add(w[1]);
              foxSays('Cảm ơn bạn đã dạy mình! Đây là…','Thank you for teaching me! It\'s…', enwSay(w)).then(next); }
            else { b.classList.add('dim'); b.disabled=true; speakRaw(c[1], 'en'); foxSays('Hmm, chưa phải đâu. Mình thử từ khác nhé!','Hmm, not that one. Let\'s try another!'); } };
          opts.appendChild(b); });
        area.appendChild(opts); foxSays('Mình nói nhầm à? Vậy đây là gì? Bé chỉ mình với!','Oops! Then what is it? Show me!'); };
    };
    say(tr('Bạn cáo hay nói nhầm lắm. Bé nghe cáo nói, sai thì chạm Không phải nhé!','Fox makes silly mistakes. If Fox is wrong, tap No!')).then(round);
  }
  /* 🎤 Nói: mở thẻ Bé nói tiếng Anh của Studio với từ của chủ đề */
  function talk(){
    const t=topic; EnSeen.add(t.words.map(w=>w[1]));
    const cv=w=>w[0][0]==='#' ? {c:w[0], w:w[1]} : {e:w[0], w:w[1]};
    let pat=null; if(t.frame){ const f=pick(t.frame.fill), w=t.words.find(x=>x[1]===f); pat=Object.assign(w ? cv(w) : {e:t.ic}, {w:enSp(t.frame.s.replace(/_+/, f)), pat:true}); }   // lớp 1: thêm một mẫu câu
    window.EN_WORLD_TOPIC=[t.id, t.ic, t.words.map(cv), pat];
    openGame('studio');
  }
  if(topic && lvOk(topic)) doors(); else topics();
  return ()=>{ gen++; if(chantStop) chantStop(); stopSpeech(); };
}
GAMES.enworld = {ic:'🌍', vi:'Thế giới tiếng Anh', en:'English world', bg:'#7b8fd6', start:startEnWorld, mascot:false};   // bạn đồng hành là cáo – không hiện thêm gấu
