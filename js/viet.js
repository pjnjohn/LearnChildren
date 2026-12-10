'use strict';
/* =========================================================
   TIẾNG VIỆT / NGỮ VĂN LỚP 1 → 12 (bám chương trình GDPT 2018)
   ========================================================= */
/* ---- chính tả lớp 1: c/k, g/gh, ng/ngh (k, gh, ngh đứng trước e, ê, i) ---- */
const CT_RULES = [
  ['c','k',[['🐟','cá'],['🍵','cốc'],['🦀','cua'],['🌳','cây'],['🦉','cú'],['🌿','cỏ']],[['🍬','kẹo'],['🐜','kiến'],['🍦','kem'],['✂️','kéo'],['📖','kể chuyện']]],
  ['g','gh',[['🐔','gà'],['🐻','gấu'],['🍚','gạo'],['🛏️','gối'],['🎁','gói quà']],[['🪑','ghế'],['✍️','ghi chép'],['🚣','ghe']]],
  ['ng','ngh',[['🐴','ngựa'],['🌽','ngô'],['😴','ngủ'],['⭐','ngôi sao'],['🏠','ngôi nhà']],[['👂','nghe'],['🛋️','nghỉ ngơi'],['🐃','nghé']]]
];
function ctFill(){
  const [a,b,A,B]=pick(CT_RULES), useB=Math.random()<0.5, [e,w]=pick(useB?B:A), ans=useB?b:a;
  const blank=w.replace(ans,'<u>&nbsp;?&nbsp;</u>');
  return {topic:'Chính tả: '+a+' hay '+b+'?', q:`<span class="emo">${e}</span> ${blank}`, a:ans, opts:[a,b],
    ex:`"${b}" đứng trước e, ê, i — "${a}" đứng trước các âm còn lại`};
}
function ctRight(){
  const [a,b,A,B]=pick(CT_RULES), useB=Math.random()<0.5, [e,w]=pick(useB?B:A);
  const wrong = useB ? w.replace(b,a) : w.replace(a,b);
  return {topic:'Chính tả', q:`<span class="emo">${e}</span> Từ nào viết đúng?`, a:w, opts:[w,wrong]};
}
/* ---- dấu thanh ---- */
const TONES = [['ngang',['ba','ca','me','xe','hoa','mưa']],['huyền',['bà','gà','nhà','mèo','dừa','bàn']],['sắc',['bố','cá','lá','sách','mắt','tóc']],
  ['hỏi',['cỏ','thỏ','mỏ','giỏ','bảng','vở']],['ngã',['mũ','võ','đỗ','gỗ','sữa','vẽ']],['nặng',['mẹ','cụ','vịt','kẹo','bạn','lọ']]];
const toneQ = classify('Dấu thanh', w=>`Tiếng <b>"${w}"</b> mang thanh gì?`, TONES);
/* ---- đếm tiếng ---- */
const SENT1 = ['Bé đi học.','Mẹ nấu cơm.','Bà kể chuyện cổ tích.','Chú mèo ngủ trên ghế.','Em yêu cô giáo.','Trời hôm nay rất đẹp.','Bố em là bác sĩ.','Đàn gà con kêu chíp chíp.','Hoa hồng nở đỏ thắm.','Em chăm chỉ học bài.'];
function countWords(){ const s=pick(SENT1), n=s.replace(/[.,!?]/g,'').trim().split(/\s+/).length;
  return {topic:'Đếm tiếng', q:`Câu <b>"${s}"</b> có mấy tiếng?`, a:String(n), opts:[n,n-1,n+1,n+2].map(String)}; }
/* ---- đọc tên hình ---- */
function readName(){
  const pool=[...ANIMALS,...FRUITS,...VEHICLES], it=pick(pool);
  const others=shuffle(pool.filter(x=>x[1]!==it[1])).slice(0,3).map(x=>x[1]);
  return {topic:'Tập đọc', q:`<span class="emo">${it[0]}</span> Đâu là tên của hình này?`, a:it[1], opts:[it[1],...others]};
}
/* ---- từ loại ---- */
const W_SV=['bàn','ghế','cây','sách','mây','con mèo','cái bút','dòng sông','ngôi nhà','bông hoa','quyển vở','học sinh'];
const W_HD=['chạy','nhảy','đọc','viết','hát','ăn','bơi','quét nhà','tưới cây','vẽ','đá bóng','nấu cơm'];
const W_DD=['xanh','cao','đẹp','chăm chỉ','ngoan','ngọt','nhanh','thơm','mềm mại','hiền lành','tròn','trắng'];
const wordKind2 = classify('Từ chỉ sự vật, hoạt động, đặc điểm', w=>`<b>"${w}"</b> là từ chỉ gì?`, [['sự vật',W_SV],['hoạt động',W_HD],['đặc điểm',W_DD]]);
const wordKind4 = classify('Danh từ, động từ, tính từ', w=>`<b>"${w}"</b> là từ loại gì?`, [['danh từ',W_SV],['động từ',W_HD],['tính từ',W_DD]]);
const sentType2 = classify('Câu giới thiệu, nêu hoạt động, nêu đặc điểm', s=>`<b>${s}</b>`, [
  ['Ai là gì?',['Bé là học sinh lớp Hai.','Bố em là kĩ sư.','Lan là bạn thân của em.','Đây là chiếc cặp mới.']],
  ['Ai làm gì?',['Mẹ đang nấu cơm.','Các bạn chơi nhảy dây.','Ông tưới cây trong vườn.','Chú chó đuổi bắt con bướm.']],
  ['Ai thế nào?',['Bông hoa rất đẹp.','Bầu trời trong xanh.','Chú mèo nhà em rất lười.','Cô giáo em hiền dịu.']]]);
const punct2 = bank('Dấu câu', [
  ['Bạn tên là gì <u>&nbsp;?&nbsp;</u>','?',['.','!']],['Ôi, bông hoa đẹp quá <u>&nbsp;?&nbsp;</u>','!',['.','?']],
  ['Em đi học lúc bảy giờ <u>&nbsp;?&nbsp;</u>','.',['?','!']],['Nhà bạn ở đâu <u>&nbsp;?&nbsp;</u>','?',['.','!']],
  ['Chao ôi, biển rộng quá <u>&nbsp;?&nbsp;</u>','!',['.','?']],['Hôm nay trời nắng <u>&nbsp;?&nbsp;</u>','.',['?','!']]]);
/* ---- trái nghĩa / đồng nghĩa ---- */
const ANTONYM=[['cao','thấp'],['to','nhỏ'],['nóng','lạnh'],['nhanh','chậm'],['vui','buồn'],['sáng','tối'],['dài','ngắn'],['mới','cũ'],['khoẻ','yếu'],['xa','gần'],['trắng','đen'],['giàu','nghèo'],['chăm chỉ','lười biếng'],['dũng cảm','hèn nhát'],['mở','đóng'],['thắng','thua'],['trên','dưới'],['đầy','vơi']];
const antoQ = () => { const g=pairs('Từ trái nghĩa', w=>`Từ trái nghĩa với <b>"${w}"</b> là?`, ANTONYM, Math.random()<0.5)(); return g; };
const SYNONYM=[['siêng năng','chăm chỉ'],['to lớn','khổng lồ'],['đất nước','tổ quốc'],['bao la','mênh mông'],['hạnh phúc','sung sướng'],['dũng cảm','gan dạ'],['xinh đẹp','xinh xắn'],['nhanh nhẹn','hoạt bát'],['thông minh','sáng dạ'],['yên tĩnh','tĩnh lặng'],['chết','qua đời'],['ăn','xơi']];
const synoQ = () => pairs('Từ đồng nghĩa', w=>`Từ đồng nghĩa với <b>"${w}"</b> là?`, SYNONYM, Math.random()<0.5)();
/* ---- so sánh, nhân hoá ---- */
const COMPARE_S=['Mặt trăng tròn như quả bóng.','Trẻ em như búp trên cành.','Mắt bé sáng như sao.','Tóc bà trắng như mây.','Lá cờ đỏ như lửa.','Tiếng suối trong như tiếng hát xa.'];
const PERSON_S=['Chị gió hát vi vu.','Ông mặt trời thức dậy.','Bác chim sẻ kể chuyện.','Cô mây dạo chơi trên trời.','Chú ếch con ngồi học bài.','Cây bàng giơ tay đón nắng.'];
const PLAIN_S=['Em đi học lúc bảy giờ.','Mẹ mua cho em chiếc áo mới.','Sân trường có nhiều cây xanh.','Bố em đi làm bằng xe máy.','Chiều nay lớp em lao động.','Bạn Nam học rất giỏi.','Em tưới nước cho cây.'];
const findCompare = oneOf('Biện pháp so sánh','Câu nào có hình ảnh <b>so sánh</b>?', COMPARE_S, PLAIN_S);
const findPerson = oneOf('Biện pháp nhân hoá','Câu nào dùng biện pháp <b>nhân hoá</b>?', PERSON_S, PLAIN_S);
/* ---- thành ngữ, tục ngữ ---- */
const PROVERB=[['Ăn quả nhớ kẻ trồng cây','Lòng biết ơn'],['Uống nước nhớ nguồn','Lòng biết ơn'],['Có công mài sắt, có ngày nên kim','Kiên trì, nhẫn nại'],
  ['Kiến tha lâu cũng đầy tổ','Kiên trì, nhẫn nại'],['Lá lành đùm lá rách','Đùm bọc, giúp đỡ nhau'],['Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao','Đoàn kết'],
  ['Gần mực thì đen, gần đèn thì rạng','Môi trường ảnh hưởng tới con người'],['Đói cho sạch, rách cho thơm','Giữ phẩm giá trong sạch'],['Thương người như thể thương thân','Yêu thương con người']];
const proverbQ = pairs('Thành ngữ, tục ngữ', w=>`<b>"${w}"</b> nói về điều gì?`, PROVERB);
/* ---- chủ ngữ ---- */
const SUBJ=[['Đàn chim','bay về tổ.'],['Mẹ em','là cô giáo.'],['Những bông hoa hồng','nở rộ trong vườn.'],['Bạn Lan','đang đọc sách.'],['Con mèo nhà em','rất lười.'],['Cánh đồng lúa','vàng óng.'],['Các bạn học sinh','chăm chú nghe giảng.']];
function subjQ(){ const [S,P]=pick(SUBJ); const w=P.replace('.','').split(' ');
  return {topic:'Chủ ngữ và vị ngữ', q:`Chủ ngữ của câu <b>"${S} ${P}"</b> là?`, a:S, opts:[S, P.replace('.',''), S.split(' ')[0]+' '+w[0], w.slice(-2).join(' ')]}; }
/* ---- quan hệ từ ---- */
const LINKW=['và','nên','nhưng','thì','của','bằng'];
const linkQ = bank('Quan hệ từ', [
  ['Em học giỏi ___ ngoan ngoãn.','và',['nhưng','của','bằng']],['Vì trời mưa ___ đường trơn.','nên',['và','của','bằng']],
  ['Tuy nhà xa ___ bạn Lan vẫn đi học đúng giờ.','nhưng',['và','của','nên']],['Nếu chăm học ___ em sẽ tiến bộ.','thì',['nhưng','của','bằng']],
  ['Quyển sách ___ bạn Nam rất hay.','của',['và','nên','thì']],['Em đến trường ___ xe đạp.','bằng',['của','nhưng','thì']]].map(x=>[x[0].replace('___','<u>&nbsp;?&nbsp;</u>'),x[1],x[2]]));
/* ---- nghĩa gốc / nghĩa chuyển ---- */
const POLY = classify('Từ nhiều nghĩa', w=>`Từ in đậm trong <b>${w}</b> mang nghĩa gì?`, [
  ['nghĩa gốc',['"<u>chân</u> em bé"','"<u>mắt</u> của bà"','"<u>miệng</u> bé cười"','"<u>đầu</u> em đội mũ"','"<u>răng</u> sữa của bé"','"<u>mũi</u> của em"']],
  ['nghĩa chuyển',['"<u>chân</u> bàn"','"<u>mắt</u> na"','"<u>miệng</u> chén"','"<u>đầu</u> làng"','"<u>răng</u> lược"','"<u>mũi</u> thuyền"']]]);
const SIMPLE_C=['Em đi học.','Bầu trời trong xanh.','Những bông hoa nở rộ trong vườn.','Sáng nay, em dậy sớm.','Chú mèo nằm ngủ trên ghế.'];
const COMPOUND_C=['Mưa rơi, gió thổi.','Trời nắng nhưng gió vẫn mát.','Vì em chăm học nên em đạt điểm cao.','Mẹ nấu cơm, bố quét nhà.','Mặt trời mọc, sương tan dần.'];
const compoundQ = oneOf('Câu ghép','Câu nào là <b>câu ghép</b>?', COMPOUND_C, SIMPLE_C);
/* ---- THCS ---- */
const RHET = [['So sánh',['"Trẻ em như búp trên cành"','"Mặt trời xuống biển như hòn lửa"','"Quê hương là chùm khế ngọt"']],
  ['Nhân hoá',['"Trâu ơi, ta bảo trâu này"','"Ông trời mặc áo giáp đen ra trận"','"Sông Đuống trôi đi / Một dòng lấp lánh / Nằm nghiêng nghiêng trong kháng chiến trường kì"']],
  ['Ẩn dụ',['"Người cha mái tóc bạc / Đốt lửa cho anh nằm"','"Thuyền về có nhớ bến chăng / Bến thì một dạ khăng khăng đợi thuyền"','"Ngày ngày mặt trời đi qua trên lăng / Thấy một mặt trời trong lăng rất đỏ"']],
  ['Hoán dụ',['"Áo nâu liền với áo xanh / Nông thôn cùng với thị thành đứng lên"','"Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm"','"Một trái tim lớn lao đã giã từ cuộc đời"']],
  ['Nói quá',['"Lỗ mũi mười tám gánh lông"','"Mồ hôi mà đổ xuống đồng / Lúa mọc trùng trùng sáng cả đồi nương"','"Đẹp nghiêng nước nghiêng thành"']],
  ['Điệp ngữ',['"Học, học nữa, học mãi"','"Nhớ sao lớp học i tờ / Đồng khuya đuốc sáng những giờ liên hoan / Nhớ sao ngày tháng cơ quan"']]];
const rhetQ = classify('Biện pháp tu từ', s=>`${s}<br><small>dùng biện pháp tu từ nào?</small>`, RHET);
const LAY=['lung linh','long lanh','xinh xắn','lao xao','rì rào','khúc khích','lấp lánh','thoăn thoắt','lom khom','mênh mông'];
const GHEP=['bàn ghế','quần áo','sách vở','nhà cửa','xe đạp','hoa hồng','học sinh','đường phố','bánh mì','máy bay'];
const layGhep = classify('Từ ghép và từ láy', w=>`<b>"${w}"</b> là từ ghép hay từ láy?`, [['từ láy',LAY],['từ ghép',GHEP]]);
const HANVIET=[['thiên (thiên nhiên)','trời'],['hải (hải quân)','biển'],['sơn (giang sơn)','núi'],['giang (giang sơn)','sông'],['phụ (phụ huynh)','cha'],['mẫu (mẫu thân)','mẹ'],
  ['nhân (nhân loại)','người'],['quốc (quốc kì)','nước'],['gia (gia đình)','nhà'],['điền (điền chủ)','ruộng'],['thảo (thảo nguyên)','cỏ'],['mộc (mộc nhĩ)','cây, gỗ'],['thủ (thủ môn)','giữ'],['hoả (hoả hoạn)','lửa']];
const hanViet = pairs('Từ Hán Việt', w=>`Yếu tố Hán Việt <b>${w}</b> có nghĩa là?`, HANVIET);
const SENT_PURPOSE = classify('Kiểu câu theo mục đích nói', s=>`<b>${s}</b>`, [
  ['Câu nghi vấn',['Bạn đã làm bài tập chưa?','Sao hôm nay cậu đến muộn thế?','Mấy giờ thì tàu chạy?']],
  ['Câu cầu khiến',['Hãy đóng cửa lại!','Các em giữ trật tự nhé!','Đừng hút thuốc lá!']],
  ['Câu cảm thán',['Ôi, cảnh đẹp quá!','Than ôi, thời oanh liệt nay còn đâu!','Chao ôi, buồn quá!']],
  ['Câu trần thuật',['Hôm nay trời nắng.','Lan là lớp trưởng lớp em.','Mùa thu, lá vàng rơi đầy ngõ.']]]);
const MAXIM = classify('Phương châm hội thoại', s=>`<b>"${s}"</b> liên quan đến phương châm nào?`, [
  ['Phương châm về chất',['Nói có sách, mách có chứng','Ăn không nói có','Ăn ốc nói mò']],
  ['Phương châm quan hệ',['Ông nói gà, bà nói vịt','Trống đánh xuôi, kèn thổi ngược']],
  ['Phương châm cách thức',['Dây cà ra dây muống','Lúng búng như ngậm hột thị']],
  ['Phương châm lịch sự',['Lời chào cao hơn mâm cỗ','Lời nói chẳng mất tiền mua, lựa lời mà nói cho vừa lòng nhau']]]);
const POEM_FORM = pairs('Thể thơ', w=>`Bài thơ <b>«${w}»</b> được viết theo thể thơ nào?`, [
  ['Bánh trôi nước','Thất ngôn tứ tuyệt'],['Qua Đèo Ngang','Thất ngôn bát cú'],['Bạn đến chơi nhà','Thất ngôn bát cú'],['Truyện Kiều','Lục bát'],
  ['Lượm','Thơ bốn chữ'],['Đêm nay Bác không ngủ','Thơ năm chữ'],['Mùa xuân nho nhỏ','Thơ năm chữ'],['Nhớ rừng','Thơ tám chữ'],['Đồng chí','Thơ tự do']]);
const MODE = classify('Phương thức biểu đạt', s=>`<b>"${s}"</b><br><small>Phương thức biểu đạt chính?</small>`, [
  ['Tự sự',['Ngày xưa, có hai vợ chồng nghèo đi ở cho nhà phú ông.','Hôm ấy, tôi theo mẹ ra chợ, rồi bị lạc giữa dòng người.']],
  ['Miêu tả',['Bầu trời xanh ngắt, mây trắng bồng bềnh trôi.','Dòng sông uốn lượn mềm mại như dải lụa giữa cánh đồng.']],
  ['Biểu cảm',['Ôi, quê hương tôi, sao mà thương nhớ đến thế!','Con nhớ mẹ, nhớ những trưa hè mẹ ngồi quạt cho con ngủ.']],
  ['Nghị luận',['Nước là tài nguyên quý giá; vì vậy, mỗi người cần sử dụng nước tiết kiệm.','Đọc sách giúp con người mở mang hiểu biết, do đó cần hình thành thói quen đọc.']],
  ['Thuyết minh',['Hồ Gươm nằm ở trung tâm thủ đô Hà Nội.','Áo dài là trang phục truyền thống của phụ nữ Việt Nam.']]]);
/* ---- tác giả – tác phẩm ---- */
const WORKS = {
  6:[['Bài học đường đời đầu tiên','Tô Hoài'],['Sông nước Cà Mau','Đoàn Giỏi'],['Lượm','Tố Hữu'],['Đêm nay Bác không ngủ','Minh Huệ'],['Cô Tô','Nguyễn Tuân'],['Mây và sóng','Ta-go']],
  7:[['Bánh trôi nước','Hồ Xuân Hương'],['Qua Đèo Ngang','Bà Huyện Thanh Quan'],['Bạn đến chơi nhà','Nguyễn Khuyến'],['Ông lão đánh cá và con cá vàng','Pu-skin'],['Cố hương','Lỗ Tấn'],['Chiếu dời đô','Lý Công Uẩn']],
  8:[['Lão Hạc','Nam Cao'],['Tắt đèn','Ngô Tất Tố'],['Trong lòng mẹ','Nguyên Hồng'],['Tôi đi học','Thanh Tịnh'],['Nhớ rừng','Thế Lữ'],['Quê hương','Tế Hanh'],['Hịch tướng sĩ','Trần Quốc Tuấn'],['Bình Ngô đại cáo','Nguyễn Trãi']],
  9:[['Truyện Kiều','Nguyễn Du'],['Đồng chí','Chính Hữu'],['Bài thơ về tiểu đội xe không kính','Phạm Tiến Duật'],['Làng','Kim Lân'],['Lặng lẽ Sa Pa','Nguyễn Thành Long'],['Chiếc lược ngà','Nguyễn Quang Sáng'],
     ['Sang thu','Hữu Thỉnh'],['Mùa xuân nho nhỏ','Thanh Hải'],['Viếng lăng Bác','Viễn Phương'],['Bếp lửa','Bằng Việt'],['Ánh trăng','Nguyễn Duy'],['Đoàn thuyền đánh cá','Huy Cận'],['Những ngôi sao xa xôi','Lê Minh Khuê'],['Chuyện người con gái Nam Xương','Nguyễn Dữ']],
  10:[['Bình Ngô đại cáo','Nguyễn Trãi'],['Phú sông Bạch Đằng','Trương Hán Siêu'],['Thuật hoài','Phạm Ngũ Lão'],['Cảnh ngày hè','Nguyễn Trãi'],['Nhàn','Nguyễn Bỉnh Khiêm'],['Độc Tiểu Thanh kí','Nguyễn Du'],['Chinh phụ ngâm (nguyên tác chữ Hán)','Đặng Trần Côn'],['Truyện Kiều','Nguyễn Du']],
  11:[['Chí Phèo','Nam Cao'],['Hai đứa trẻ','Thạch Lam'],['Chữ người tử tù','Nguyễn Tuân'],['Số đỏ','Vũ Trọng Phụng'],['Vội vàng','Xuân Diệu'],['Tràng giang','Huy Cận'],['Đây thôn Vĩ Dạ','Hàn Mặc Tử'],
      ['Từ ấy','Tố Hữu'],['Tự tình','Hồ Xuân Hương'],['Câu cá mùa thu','Nguyễn Khuyến'],['Thương vợ','Trần Tế Xương'],['Người trong bao','Sê-khốp']],
  12:[['Tây Tiến','Quang Dũng'],['Việt Bắc','Tố Hữu'],['Sóng','Xuân Quỳnh'],['Đất Nước (trích Mặt đường khát vọng)','Nguyễn Khoa Điềm'],['Người lái đò sông Đà','Nguyễn Tuân'],['Ai đã đặt tên cho dòng sông?','Hoàng Phủ Ngọc Tường'],
      ['Vợ chồng A Phủ','Tô Hoài'],['Vợ nhặt','Kim Lân'],['Rừng xà nu','Nguyễn Trung Thành'],['Những đứa con trong gia đình','Nguyễn Thi'],['Chiếc thuyền ngoài xa','Nguyễn Minh Châu'],
      ['Hồn Trương Ba, da hàng thịt','Lưu Quang Vũ'],['Tuyên ngôn Độc lập','Hồ Chí Minh'],['Đàn ghi ta của Lor-ca','Thanh Thảo'],['Ông già và biển cả','Hê-minh-uê'],['Số phận con người','Sô-lô-khốp']]
};
const ALL_AUTHORS=[...new Set(Object.values(WORKS).flat().map(w=>w[1]))];
const worksQ = g => () => { const [w,a]=pick(WORKS[g]);
  const same=new Set(Object.values(WORKS).flat().filter(x=>x[0]===w).map(x=>x[1]));
  return {topic:'Tác giả – tác phẩm', q:`Tác phẩm <b>«${w}»</b> là của ai?`, a, opts:[a,...shuffle(ALL_AUTHORS.filter(x=>!same.has(x))).slice(0,3)]}; };

const VIET = {
  1:[ctFill, ctFill, ctRight, toneQ, countWords, readName],
  2:[ctRight, wordKind2, sentType2, punct2, antoQ, readName],
  3:[antoQ, findCompare, wordKind2, sentType2, punct2],
  4:[wordKind4, proverbQ, findPerson, subjQ, findCompare, antoQ],
  5:[synoQ, linkQ, POLY, compoundQ, wordKind4, proverbQ],
  6:[worksQ(6), rhetQ, layGhep, hanViet, synoQ],
  7:[worksQ(7), POEM_FORM, rhetQ, hanViet, layGhep],
  8:[worksQ(8), SENT_PURPOSE, rhetQ, hanViet, POEM_FORM],
  9:[worksQ(9), MAXIM, rhetQ, SENT_PURPOSE, POEM_FORM],
  10:[worksQ(10), MODE, rhetQ, POEM_FORM],
  11:[worksQ(11), MODE, rhetQ, MAXIM],
  12:[worksQ(12), MODE, rhetQ, worksQ(11)]
};
/* =========================================================
   KIỂU CÂU MỚI CHO TIẾNG VIỆT 1–5 (js/formats.js)
   ========================================================= */
const SENT5=['Em tưới cây mỗi buổi sáng.','Bà em kể chuyện rất hay.','Mùa xuân hoa đào nở rộ.','Chú chim nhỏ hót líu lo.','Cả lớp em chăm chỉ học.','Mẹ mua cho em cái áo.'];
const vWords=s=>s.replace(/[.,!?]/g,'').trim().split(/\s+/);
const vUniq=a=>new Set(a).size===a.length;
const vOrder=(words, key, ask)=>({fmt:'order', topic:'Sắp xếp thành câu', key:'order:'+key, items:words,
  ask:ask||'Bé chạm các tiếng theo đúng thứ tự để thành câu nhé!'});
const vSent=(list, max=6)=>()=>{ const s=pick(list.filter(x=>{ const w=vWords(x); return vUniq(w) && w.length>=3 && w.length<=max; })); return vOrder(vWords(s), s); };
const vGroup=fGroup, vMatch=fMatch;

/* ghép vần lớp 1: [tiếng, hình, âm đầu, vần, dấu ('' = thanh ngang)] */
const SPELL_WORDS = [
  ['bà','👵','b','a','huyền'], ['cá','🐟','c','a','sắc'], ['mẹ','👩','m','e','nặng'], ['bé','👶','b','e','sắc'], ['gà','🐔','g','a','huyền'],
  ['hổ','🐯','h','ô','hỏi'], ['cờ','🚩','c','ơ','huyền'], ['nho','🍇','nh','o',''], ['xe','🚗','x','e',''], ['mũ','🧢','m','u','ngã'],
  ['bò','🐄','b','o','huyền'], ['lá','🍃','l','a','sắc'], ['cua','🦀','c','ua',''], ['ngô','🌽','ng','ô',''], ['gấu','🐻','g','âu','sắc'],
  ['dê','🐐','d','ê',''], ['thỏ','🐰','th','o','hỏi'], ['voi','🐘','v','oi',''], ['chó','🐶','ch','o','sắc'], ['mèo','🐱','m','eo','huyền'],
  ['tôm','🦐','t','ôm',''], ['sao','⭐','s','ao',''], ['rùa','🐢','r','ua','huyền'], ['đũa','🥢','đ','ua','ngã'], ['khỉ','🐒','kh','i','hỏi'],
  ['trà','🍵','tr','a','huyền'], ['kem','🍦','k','em',''], ['sữa','🥛','s','ưa','ngã'], ['bút','✏️','b','ut','sắc']
];
const SPELL_ONSET = {b:'bờ', c:'cờ', m:'mờ', g:'gờ', h:'hờ', nh:'nhờ', x:'xờ', l:'lờ', ng:'ngờ', d:'dờ', th:'thờ', v:'vờ', ch:'chờ', t:'tờ', s:'sờ', r:'rờ', 'đ':'đờ', kh:'khờ', tr:'trờ', k:'ca', n:'nờ', ph:'phờ'};
const SPELL_TONE = {huyền:'◌̀', sắc:'◌́', hỏi:'◌̉', ngã:'◌̃', nặng:'◌̣'};
const vSpell = () => {
  const [word, pic, on, rime, tone] = pick(SPELL_WORDS);
  const onsets = shuffle(Object.keys(SPELL_ONSET).filter(x=>x!==on)).slice(0,2);
  const rimes = shuffle([...new Set(SPELL_WORDS.map(w=>w[3]))].filter(x=>x!==rime)).slice(0,1);
  const parts=[on, rime], tiles=[on, ...onsets, rime, ...rimes], disp={}, names={};
  [on, ...onsets].forEach(x=>names[x]=SPELL_ONSET[x]);
  if(tone){ const other=pick(Object.keys(SPELL_TONE).filter(x=>x!==tone));
    parts.push('T:'+tone); tiles.push('T:'+tone, 'T:'+other);
    for(const x of [tone, other]){ disp['T:'+x]=SPELL_TONE[x]; names['T:'+x]='dấu '+x; } }
  return {fmt:'spell', topic:'Ghép vần', key:'spell:'+word, word, pic, parts, tiles, disp, names, rightSay:word,
    ask:`Đây là ${word}. Bé kéo âm đầu, vần${tone?' và dấu thanh':''} vào ô để ghép thành tiếng ${word} nhé!`};
};
const VIET_TASKS = {
  1: [
    vSpell,
    ()=>{ const [x,y,A,B]=pick(CT_RULES), useB=Math.random()<0.5, [e,w]=pick(useB?B:A), pre=useB?y:x;
      return {fmt:'drag', topic:'Chính tả '+x+' / '+y, key:'drag:'+w, q:`${e} ☐${w.slice(pre.length)}`, tiles:[x,y], answer:[pre], rightSay:w,
        ask:`Đây là ${w}. Bé kéo chữ ${x} hay chữ ${y} vào ô trống nhé!`}; },
    ()=>{ const all=CT_RULES.flatMap(r=>[...r[2],...r[3]]), t=vMatch('Đọc tên hình', 'Bé nối mỗi hình với tên của nó nhé!', all, 3);
      t.names={}; t.pairs.forEach(([e,w])=>{ t.names[e]=w; t.names[w]=w; }); return t; },
    ()=>{ const [a,b]=shuffle(TONES.slice()).slice(0,2);
      return vGroup('Dấu thanh', `Bé kéo các tiếng có thanh ${a[0]} vào giỏ thanh ${a[0]}, tiếng có thanh ${b[0]} vào giỏ thanh ${b[0]} nhé!`,
        [{name:'Thanh '+a[0], words:a[1]},{name:'Thanh '+b[0], words:b[1]}], 2); },
    vSent(SENT1, 5)
  ],
  2: [
    vSent(SENT1),
    ()=>vGroup('Từ chỉ sự vật, hoạt động', 'Bé kéo từ chỉ sự vật và từ chỉ hoạt động vào đúng giỏ nhé!',
      [{name:'Sự vật', ic:'📦', words:W_SV},{name:'Hoạt động', ic:'🏃', words:W_HD}], 3),
    ()=>vMatch('Từ trái nghĩa', 'Bé nối mỗi từ với từ trái nghĩa của nó nhé!', ANTONYM, 4)
  ],
  3: [
    ()=>vMatch('Từ trái nghĩa', 'Bé nối mỗi từ với từ trái nghĩa của nó nhé!', ANTONYM, 4),
    ()=>vGroup('Từ chỉ sự vật, hoạt động, đặc điểm', 'Bé kéo mỗi từ vào đúng giỏ: sự vật, hoạt động hay đặc điểm.',
      [{name:'Sự vật', ic:'📦', words:W_SV},{name:'Hoạt động', ic:'🏃', words:W_HD},{name:'Đặc điểm', ic:'🎨', words:W_DD}], 2),
    vSent(SENT1)
  ],
  4: [
    ()=>vGroup('Danh từ, động từ, tính từ', 'Bé kéo mỗi từ vào đúng giỏ: danh từ, động từ hay tính từ.',
      [{name:'Danh từ', words:W_SV},{name:'Động từ', words:W_HD},{name:'Tính từ', words:W_DD}], 2),
    ()=>vMatch('Thành ngữ, tục ngữ', 'Bé nối mỗi câu tục ngữ với ý nghĩa của nó nhé!', PROVERB, 3),
    ()=>{ const [S,P]=pick(SUBJ.filter(([S,P])=>vWords(P).length+1<=6 && vUniq(vWords(P)))); return vOrder([S, ...vWords(P)], S+' '+P, 'Bé chạm các từ theo đúng thứ tự để thành câu nhé!'); }
  ],
  5: [
    ()=>vMatch('Từ đồng nghĩa', 'Bé nối mỗi từ với từ đồng nghĩa của nó nhé!', SYNONYM, 4),
    ()=>vGroup('Từ ghép và từ láy', 'Bé kéo mỗi từ vào đúng giỏ: từ láy hay từ ghép.', [{name:'Từ láy', words:LAY},{name:'Từ ghép', words:GHEP}], 3),
    vSent(SENT5)
  ]
};
function startViet(stage){
  gradeGame(stage, {bank:VIET, tasks:VIET_TASKS, grades:[1,2,3,4,5,6,7,8,9,10,11,12],
    say: (q,g) => g<=2 ? [{lang:'vi', text:plain(q.q.replace(/\s*<u>.*?<\/u>\s*$/,'').replace(/<u>.*?<\/u>/g,'gì'))}] : '',
    sayRight: (q,g) => g<=2 && q.a.length>2 ? [{lang:'vi', text:q.a}] : ''});
}
GAMES.viet = {ic:'📖', vi:'Tiếng Việt', en:'Vietnamese', bg:'#ef5350', start:startViet, minLevel:1};
