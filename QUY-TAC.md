# Quy tắc làm trò chơi – Bé Học Vui

Tài liệu này ghi các quy tắc chủ dự án đã chốt. Mỗi khi thêm hay sửa trò chơi thì làm theo, kể cả khi người khác (hoặc trợ lý AI) làm tiếp.
Cách cài đặt, chạy thử, đưa lên web nằm ở `TAI-LIEU-DU-AN.md`.

## 1. Đối tượng và nội dung
- Tập trung trẻ **3–15 tuổi** (mầm non → lớp 9). Mỗi trò khó dần theo đúng chương trình mới (Thông tư 101/2026, chương trình mầm non thí điểm). Mở rộng nội dung theo từng lớp, không nhảy cóc.
- Tên đồ vật, con vật đọc **hai thứ tiếng**: "tai · ear /ɪə/" (`biName`, `biSay` trong `js/english.js`).
- Chỉ học **cách chơi** của app khác (đảo trò chơi, mũ ảo thuật, ghép hình gỗ…). Không chép tên, nhân vật, hình vẽ hay nhạc của họ.

## 2. Phần thưởng và cảm xúc
- **Không** có bảng xếp hạng, chuỗi ngày, vòng quay may mắn, cửa hàng đổi thưởng, hay phạt khi sai.
- Sai không trừ gì. Gấu hoặc bạn đồng hành **gợi ý cách nghĩ**; sai 2 lần thì bàn tay chỉ đáp án.
- Không làm phiền: rương mở nhanh, màn "xong" tự chơi tiếp sau **2,5 giây** (bé chạm vào thì dừng lại).
- Rương sticker sau mỗi vài lượt và rương vàng **mặc định tắt** (bố mẹ bật trong Cài đặt chung). Gấu gợi ý nghỉ cũng mặc định tắt (bố mẹ chọn số phút). Bảng nào tự bật lên bắt bé dừng lại phải có công tắc của bố mẹ và mặc định tắt.
- Trò ở cửa **Đóng vai** là chơi tự do: không lượt, không sao, không rương. Chỉ lưu chỗ làm dở ("Làm tiếp").

## 3. Giao diện: đẹp, hiện đại, không chói mắt
- Nền màu **pastel nhạt**, bóng mềm thay cho viền cứng. Chỉ dùng **một màu nhấn** cho thứ cần chạm.
- Thứ chạm được phải tương phản rõ với nền. Nút chạm tối thiểu 48 px (gần 56 px càng tốt).
- Chỉ đặt những hình thật sự cần. Điện thoại dọc phải có bố cục riêng (`fitR` với chế độ `tall`).
- Hình phải **sắc nét** (canvas vẽ theo DPR của màn hình).
- Emoji chỉ dùng tới Unicode 11/12 (iPad cũ). Đã bị loại: 🪐 🩺 🩹 🟫 🧊 🦩 🪑 🪨 🫧 🪸 🪷 🛖 🪘 🪗 🛟.
- Không dùng CSS mới mà Safari cũ không có (`:has()`, toán tử `??` trong JS…).

## 4. Làm cho bé không chán (theo nghiên cứu)
- **Có bạn đồng hành**: một nhân vật nhìn bé và nói lời nhắc ngắn (cáo 🦊, rùa 🐢…), vừa hiện bong bóng chữ vừa đọc to.
- **Bé lớn (lớp 4–9, bản 143)**: `Grown.on()` bật thì không pháo hoa, lời khen ngắn, gấu ẩn trong trò, bạn đồng hành chỉ hiện chữ. Trò mới dùng `praise()`, `burstAt()` và mẫu `buddy` có `if(speak && !Grown.on()) say(...)` để tự theo kiểu này; lời cần đọc (từ tiếng Anh, đề bài) thì gọi `say` trực tiếp.
- **Bé được tự chọn**: chọn món muốn làm, chọn chỗ đặt, có nút "chọn cái khác".
- **Học xong thì thế giới thay đổi**: làng lớn dần, bể cá có thêm đồ trang trí, và giữ lại lần sau. Không thay bằng sticker. Thành quả của bé hiện luôn trên bản đồ màn chính (dải thế giới, `js/map-world.js`); trò mới có thành quả lâu dài thì thêm vào đó.
- **Mọi thứ phải "sống"**: cá bơi, rong đung đưa, nhân vật thở, nhún khi được chạm. Mọi khung chơi Đóng vai có sẵn lớp nền chuyển động nhẹ (`Mini.ambient`: bong bóng, tuyết, bướm, lá, mây, ánh lấp lánh) chọn theo cảnh.
- **Nhạc nền đa dạng**: mỗi chủ đề có 3 bài hát khoảng 1 phút (êm, biển, rừng, tuyết, đêm, vui nhộn, phiêu lưu, quán bánh, vũ trụ), dựng trong `js/music-worker.js`, nhỏ nhẹ, bố mẹ tắt được. Thêm chủ đề: thêm vào `SONGS` trong worker và `Music.SONG_THEMES`, rồi gắn cảnh trong `Mini.ambient`.
- **Nhạc nhảy của 🎬 Studio** (bản 164) là nhạc riêng, to và sôi động: mỗi điệu một bài khoảng 1 phút trong `DANCE` của `js/music-worker.js` (trống, bass, hợp âm giật, điệp khúc), độ dài đúng số ô nhịp để lặp không lệch phách. Studio phát đoạn lặp cũ trong lúc dựng rồi đổi vào đúng phách. Thêm điệu: thêm vào `DANCE`, `STUDIO_TUNES`, `STUDIO_TUNE_NAME` và `Music.THEMES` (đoạn lặp tạm).
- Mục tiêu rõ ràng, phản hồi ngay bằng chuyển động và âm thanh.
- Chuyển động chỉ dùng CSS `transform` và `opacity`, chậm, màu nhạt. Tắt khi máy bật "giảm chuyển động".

## 5. Không làm chậm máy
- Không bao giờ đứng hình. Việc nặng chạy trong Worker, tải về thì tải ngầm, bộ nhớ có giới hạn.
- Canvas cũ phải giải phóng (iPad Safari hết bộ nhớ canvas thì mất hình nền).

## 5b. 🎬 Studio và camera (bản 172, theo báo cáo `reports/Camera quay clip cho bé.md`)
- **Không bao giờ** có filter làm đẹp hay chỉnh mặt: không làm mịn da, không thon mặt, không làm to mắt. Đồ đội, mặt nạ vui, phông nền thì được.
- **Không** gắn nhãn cảm xúc, giới tính hay tuổi cho bé. Nét mặt (há miệng, nháy mắt, cười) chỉ dùng để bật hiệu ứng ngay lúc đó, không hiện chữ, không lưu lại.
- **Không** nhận diện xem đó là bé nào. Clip thuộc về hồ sơ bé đang chọn, không đoán từ khuôn mặt.
- **Không lưu** điểm mốc khuôn mặt hay mặt nạ tách nền, kể cả trong máy. Chúng chỉ sống trong bộ nhớ của Worker và khung hình đang vẽ.
- Hình và clip của bé **không gửi đi đâu**. Mọi lối đưa clip ra khỏi app (chia sẻ, lưu về máy) phải qua **cổng bố mẹ**, kèm lời nhắc cân nhắc trước khi đăng công khai.
- Xoá hồ sơ bé thì xoá luôn clip của bé (`StudioLib.delKid`). Bố mẹ bật Studio hay camera thì hiện dòng giải thích và ghi ngày bật (`settings.camConsentAt`).
- Quay clip không phụ thuộc mỗi `onstop` của MediaRecorder (Safari có lúc không gọi): ghép clip một lần khi có đoạn dữ liệu cuối hoặc sau 1,5 giây.
- **Thẻ học (bản 175):** không điểm, không sao, không đúng/sai, không đồng hồ ép. Lời bình chỉ mô tả việc bé làm ("Lần này con kể tới tranh cuối!"). Xong thẻ cuối của buổi là màn chào kết, app không tự mở thẻ tiếp. Clip đầu tiên của mỗi loại thẻ luôn được giữ (hằng số `STUDIO_KEEP_FIRST` trong `js/studio.js`), không tính vào giới hạn 8 clip; xoá hồ sơ bé thì xoá cả clip này. Thanh âm lượng chỉ báo "đã nghe thấy con", không chấm phát âm.
- **Nhảy cùng bạn (bản 177):** mầm non chỉ đo mức hăng say, không đo độ chính xác; không điểm, không chữ "sai", không âm thanh buồn. Không phân biệt trái/phải (bạn nhảy soi gương). Không động tác uốn éo hay nhảy chân sáo. Lời cho bố mẹ chỉ nói "vận động, thăng bằng, phối hợp, tập dừng đúng lúc" – không hứa về trí não hay đọc. Không lưu khung hình hay số đo cử động. Có màn nhắc an toàn, khởi động và thả lỏng; không tự phát bài tiếp.
- **Giọng đóng vai (bản 178):** chỉ đổi khi xem lại, không đổi lúc quay; mặc định giọng thật, bé tự chọn; không lưu bản đã đổi giọng; chia sẻ luôn là clip gốc. Không dùng AI nhái giọng, không dấu vân giọng, không đoán cảm xúc. Không bao giờ gọi giọng vui là "ẩn danh". Tắt ở các chỗ cần nghe đúng âm (tiếng Anh, đọc to, nói theo, so sánh lần 1/lần 3). Mầm non không có giọng quái vật, không tiếng vang. Có limiter, không to hơn bản gốc.
- **Giọng tiếng Anh (bản 180):** không thu sẵn từng câu tiếng Anh nữa – dùng giọng AI chạy trong máy (Piper), tải ngầm một lần ở màn hình chính, chỉ nạp vào bộ nhớ khi cần; chưa sẵn thì đọc giọng máy ngay, không bắt bé chờ. Thêm câu/từ tiếng Anh mới không phải tạo file giọng. Từ mới vào EN_RAW thì chạy lại `tools/ipa_us.mjs`.
- **Thế giới tiếng Anh (bản 181):** ít từ, nhiều ngày; cùng một truyện nhiều tối trước giờ ngủ; mỗi từ có cử chỉ cố định; bạn đồng hành làm mẫu đúng trước rồi mới nói nhầm để bé sửa; tiến bộ chỉ bố mẹ thấy (không điểm, không chuỗi); tiếng Anh mầm non – lớp 1 sai không âm báo sai, không mặt buồn. Truyện/chant AI viết phải qua `tools/en_check.mjs` và chủ dự án duyệt trước khi commit.

## 6. Thêm một trò Đóng vai mới (danh sách kiểm)
1. File `js/<tên>.js` dùng `Mini.run(stage, key, list, ctx=>{…})`. Gọi `save()` **ngay khi bắt đầu** mỗi bài, không chỉ lúc xong, nếu không sẽ thiếu nút "Làm tiếp". Trò cần giữ thành quả qua nhiều cảnh (làng, bể cá) thì lưu riêng bằng `Mini.set('<khóa>_'+id, …)`, vì `Mini.run` chỉ có một chỗ lưu cho mỗi trò.
2. Tiền tố CSS riêng. Trước khi chọn, tìm trong `css/mini.css` để chắc chưa ai dùng. Đã dùng: `cl- ck- pz vet- pm- pi- bal- rc- rs- tr- tn- fl- bn- tl- vl- aq- mh- rb- ln- pp- gb- nl- ng- fg- qs- ct- wd- hj- mga-`.
3. Đăng ký ở 5 chỗ:
   - thẻ `<script>` trong `index.html`;
   - danh sách FILES trong `sw.js`;
   - `ORDER` trong `js/main.js`;
   - danh sách cửa mini trong `js/home.js`;
   - số trò của cửa Đóng vai trong `tests/integration.mjs`.
4. Tăng phiên bản: `APP_VERSION` trong `js/core.js` và `CACHE` trong `sw.js`. Ghi trò mới vào `NEW_GAMES` (`js/main.js`) kèm số bản, để trang chủ hiện nhãn "🆕 Mới" (tự hết sau 8 bản hoặc khi bé mở trò).
5. Không khai báo lại biến dùng chung (`gcd`, `pick`…).
6. Viết test `mini-<tên>`. Test phải kiểm tra đề hợp lệ, vừa màn hình (iPad, điện thoại dọc, điện thoại ngang), chơi hết cảnh, gợi ý khi sai và "Làm tiếp". Chạy riêng test đó, rồi **xem ảnh chụp** trong `tests/out/`.

## 7. Kiểm thử và đưa lên web
- **Push trước, chạy bộ test đầy đủ sau** (chủ dự án chốt 18/12/2026, từ bản 214):
  1. Làm xong một bản thì chạy các test liên quan tới phần vừa sửa (`node tests/integration.mjs <tên test>`). Có đụng giao diện thì chạy thêm vài test nền nhanh: `contrast`, `btn-overflow`, `perf-probe`. Mục tiêu khoảng 5 phút.
  2. Đạt thì push lên main ngay: `git push origin HEAD:main`, rồi push luôn nhánh. Báo người soát kèm danh sách test đã chạy. Chỉ làm trên một nhánh `feat/them-noi-dung`.
  3. Sau khi push, chạy bộ đầy đủ ở chế độ nền (`node tests/parallel.mjs 6`; máy có 16 luồng) trong lúc bắt đầu bản kế.
  4. Bộ đầy đủ có lỗi thì sửa ngay trong bản kế tiếp. Ghi rõ trong tin báo là sửa lỗi do bộ test sau push bắt được.
- Có thể có phiên làm việc khác sửa cùng thư mục, nên chỉ `git add` đúng các file mình sửa.
- Push hay bị treo vì chờ đăng nhập GitHub: bọc lệnh trong `timeout 120`, rồi thử lại.
- Không đưa dự án này lên Claude artifacts.
