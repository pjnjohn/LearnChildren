# 🎬 Studio của bé: quay clip với đồ đội như thật và bạn nhảy bên cạnh

Ngày: 2026-12-15 · Trạng thái: đã duyệt hướng, chờ duyệt bản viết

## 1. Vì sao làm

App chưa có người dùng thật. Chủ dự án cho vài bé ở nhà (4–15 tuổi) chơi thử. Các bé bỏ Bé Học Vui để chơi trò khác, xem video, hoặc **tự quay clip TikTok**. Bé thích nhất ba thứ: vẽ tranh nhiều màu, ghép hình sinh động, và **quay clip của chính mình có gắn hình ngộ nghĩnh (tai thú, vương miện, công chúa…), kèm nhạc vui, tự chọn được**.

Điểm chung: bé thích **tự làm ra một thứ của mình rồi khoe**. Studio đưa đúng trải nghiệm đó vào app, để bé có lý do mở Bé Học Vui, rồi từ đó đi tới các trò học.

Chủ dự án chọn: **đồ đội/gắn trông như thật** (không phải emoji phẳng) và **nhân vật như thật đứng bên cạnh bé** trong clip. Kiểu "mặt bé biến thành nhân vật 3D" để sau, khi các bé đã thử bản này.

## 2. Mục tiêu, không làm, và điều coi là thất bại

**Mục tiêu**
- Bé 4 tuổi tự quay được một clip mà không cần người lớn: mở Studio → chọn đồ → chọn nhạc → bấm quay → xem lại.
- Đồ đội tự bám theo đầu bé khi bé cử động (máy đủ mạnh). Máy yếu thì bé kéo đồ vào chỗ.
- Bạn nhảy bên cạnh chuyển động theo nhịp nhạc.
- Clip lưu trong máy, xem lại được trong thư viện của từng bé.
- Mỗi món đồ có tên hai thứ tiếng, đọc to khi chạm ("vương miện · crown /kraʊn/"), theo quy tắc `biName`/`biSay`.

**Không làm**
- Không đăng clip lên mạng, không có tài khoản, không bình luận, không lượt thích.
- Không gửi hình hay clip của bé ra khỏi máy. Bộ nhận diện khuôn mặt chạy hoàn toàn trên máy.
- Không có sao, rương, lượt, hay phần thưởng (Studio là chơi tự do như cửa Đóng vai).
- Không chép nhân vật có bản quyền (không Elsa, không Hello Kitty…).

**Thất bại dù vẫn chạy được**
- Máy đứng hình hoặc nóng khi quay trên iPad cũ.
- Bé tự lưu hoặc chia sẻ clip ra ngoài mà bố mẹ không biết.
- Clip làm đầy bộ nhớ máy.
- Hình trông rẻ tiền, giống sticker emoji: bé sẽ quay lại TikTok.

## 3. Ràng buộc

- Chạy trên Safari của iPad/iPhone (kể cả iPad cũ), PWA, không cài gì (xem `memory/ipad-no-install`). Chrome Android/máy tính cũng phải chạy.
- Camera chỉ dùng được trên HTTPS (GitHub Pages đã có) và khi bé/bố mẹ cho phép trong hộp hỏi của trình duyệt.
- Không đứng hình: việc nặng chạy trong Worker, tải về thì tải ngầm, bộ nhớ có giới hạn (QUY-TAC §5).
- Không dùng CSS/JS mới mà Safari cũ không có (QUY-TAC §3).
- Phần tải thêm (bộ nhận diện, hình) **chỉ tải khi bé mở Studio lần đầu**, không làm nặng lần mở app đầu tiên.

## 4. Các cách đã cân nhắc

| Cách | Ưu | Nhược | Chọn? |
|---|---|---|---|
| A. Studio quay clip (camera + đồ như thật + bạn nhảy) | Trúng nhất điều các bé thích | Việc lớn nhất, phải thử kỹ trên iPad cũ | **Chọn, làm trước** |
| B. Làm Phòng vẽ/Ghép hình rực rỡ hơn | Ít rủi ro | Ít mới lạ, không giải quyết việc bé bỏ đi | Để sau |
| C. Tranh biết nhảy (tranh của bé thành clip có nhạc) | Không quay mặt bé, an toàn | Không giống thứ bé đang mê bằng A | **Làm ngay sau A**, dùng chung phần nhạc và quay clip |

Trong A, đã cân nhắc ba kiểu "nhân vật AI":
1. Đồ gắn lên người trông như thật → **chọn**.
2. Mặt bé biến thành nhân vật 3D bắt chước biểu cảm → để sau (cần mô hình 3D từng nhân vật, nặng).
3. Nhân vật như thật đứng cạnh bé → **chọn**.

## 5. Bé thấy gì (luồng màn hình)

```
┌──────────────────────────────┐
│ ←  🎬 Studio của bé    🎞️ (3) │   🎞️ = thư viện clip của bé
│                              │
│      [ camera, mặt bé ]      │
│     👑 đội trên đầu bé       │   👧 bạn nhảy đứng cạnh,
│                     👸 nhún  │      nhún theo nhạc
│                              │
│  👑 Đồ đội │ 🐱 Tai thú │ 🕶️ │   khay chọn theo nhóm
│  [crown][tiara][hoa][...]    │
│  🎵 Nhạc: Vui nhộn ▾   ( ⏺ ) │   nút quay to, một màu nhấn
└──────────────────────────────┘
```

1. **Lần đầu mở**: bong bóng bạn đồng hành nói "Mình cùng quay clip nhé! Bố mẹ cho phép mở camera nha". Trình duyệt hỏi quyền camera. Từ chối thì hiện màn giải thích ngắn cách bật lại, và vẫn cho bé chơi kiểu "không camera": chọn một phông nền vẽ sẵn, đặt đồ và bạn nhảy lên đó, quay như bình thường.
2. **Xem trước**: camera trước, lật gương. Đồ đang chọn hiện trên đầu bé.
3. **Chọn đồ**: khay có các nhóm. Chạm một món là thêm vào, đọc tên hai thứ tiếng. Chạm lại là bỏ ra. Mỗi nhóm "đội đầu" chỉ một món một lúc (không chồng hai vương miện). Kéo bằng một ngón để dời, kéo góc để phóng to/thu nhỏ khi ở chế độ tự kéo.
4. **Bạn nhảy**: nhóm riêng trong khay. Chọn một bạn (công chúa, gấu, mèo, cún, kỳ lân…). Bạn đứng ở một bên khung, bé kéo sang bên kia được. Bạn nhún, lắc, vẫy tay theo nhịp nhạc.
5. **Chọn nhạc**: danh sách 6 giai điệu đang có trong app (`Music.THEMES`) cộng 2–3 điệu nhảy nhanh mới. Chạm để nghe thử. Có công tắc 🎤 "thu cả giọng bé" (mặc định bật, để bé hát theo).
6. **Quay**: bấm ⏺ → đếm 3-2-1 → quay tối đa **15 giây**, viền nút chạy vòng theo thời gian. Bấm lại để dừng sớm.
7. **Xem lại**: phát clip vừa quay. Hai nút: **💾 Giữ lại** và **🔁 Quay lại**.
8. **Thư viện 🎞️**: lưới ảnh nhỏ các clip của bé đang chọn. Chạm để xem. Nút **📤 Lưu vào máy / Chia sẻ** nằm sau **cổng bố mẹ** (`parentGate` trong `js/parent.js`), mở hộp chia sẻ của hệ thống (lưu vào Ảnh, gửi Zalo…). Máy không có hộp chia sẻ thì tải file về.

## 6. Đồ gắn và bạn nhảy: danh sách bản đầu

Mỗi món là một ảnh PNG nền trong suốt, trông như thật (có ánh sáng, bóng, chất liệu).

**Đội đầu (bám theo đỉnh đầu)**: vương miện vàng đá đỏ, vương miện bạc kim cương nhỏ (tiara), vòng hoa tươi, mũ sinh nhật, mũ phù thủy tím có sao, nơ to hồng.
**Tai thú (bám theo đỉnh đầu, hai bên)**: tai mèo, tai thỏ, tai gấu, sừng kỳ lân, tai cáo.
**Mặt (bám theo mắt/mũi)**: kính tim, kính sao, mũi chú hề, râu mèo, má hồng lấp lánh.
**Khung/phông (phủ cả khung, không bám)**: khung lâu đài công chúa, khung rừng hoa, khung bầu trời sao, khung dưới biển.
**Bạn nhảy (đứng cạnh, toàn thân)**: công chúa tóc vàng váy hồng, hoàng tử nhỏ, gấu bông, mèo con, cún con, kỳ lân.

Bạn nhảy được tách thành **các mảnh** (thân, đầu, tay trái, tay phải) để chuyển động thật hơn: thân nhún theo nhịp, đầu nghiêng, tay vẫy. Chuyển động chỉ bằng xoay/dịch/co giãn, đồng bộ với nhịp của giai điệu đang phát.

**Nguồn hình**: xem mục 10 (câu hỏi cho chủ dự án).

## 7. Cách làm (phần đã chốt và phần để người làm)

**Đã chốt**
- Trò mới `studio`, file `js/studio.js`, tiền tố CSS mới chưa ai dùng (kiểm `css/mini.css`). Đặt ở cửa **🎨 Vẽ và truyện** (bé tìm thấy cạnh Phòng vẽ). Không có `minLevel`: mọi lớp đều thấy.
- Nhận diện khuôn mặt bằng **MediaPipe Face Landmarker** (giấy phép Apache 2.0), **đóng gói sẵn trong repo**, không gọi máy chủ ngoài. Chỉ tải khi mở Studio lần đầu, lưu vào bộ nhớ đệm riêng của service worker (không nằm trong danh sách tải trước của app).
- Nhận diện chạy ngoài luồng giao diện (Worker), khoảng 10–15 lần/giây, làm mượt vị trí giữa các lần. Nếu máy không chạy được, đang tải dở, hoặc chậm hơn khoảng 6 lần/giây trong 3 giây đầu → chuyển sang **chế độ tự kéo** và không thử lại trong lần mở đó.
- Quay clip bằng cách vẽ camera + đồ + bạn nhảy lên một canvas, lấy luồng hình từ canvas, trộn nhạc (và giọng bé nếu bật) qua Web Audio, rồi ghi bằng `MediaRecorder`. Safari ghi ra MP4, Chrome ra WebM. Khung dọc 720×1280 khi máy dọc, ngang 1280×720 khi máy ngang.
- Clip lưu trong IndexedDB `behocvui-media` (cùng chỗ giọng bé thu ở bản 84), theo từng bé. **Mỗi bé giữ tối đa 8 clip**, clip cũ nhất tự xoá khi quay thêm, có báo trước một dòng nhỏ khi tới clip thứ 8. Clip **không** nằm trong file sao lưu (quá nặng).
- Bố mẹ có công tắc **"Cho bé dùng camera trong Studio"** trong trang bố mẹ (mặc định bật). Tắt thì Studio chỉ còn chế độ phông nền vẽ sẵn.
- Studio dừng camera ngay khi bé rời Studio, chuyển tab hoặc khoá máy.
- Đăng ký đủ 5 chỗ theo QUY-TAC §6, tăng phiên bản, ghi vào `NEW_GAMES`.
- Test `mini-studio`: camera giả của Chrome (`--use-fake-device-for-media-stream`), kiểm vừa màn hình iPad / điện thoại dọc / ngang, chọn đồ, đổi nhạc, quay 2 giây ra clip có thời lượng > 0, giới hạn 8 clip, cổng bố mẹ trước khi chia sẻ, chế độ tự kéo khi tắt nhận diện, chế độ không camera.

**Để người làm tự quyết**
- Cách chia nhóm trong khay, kích thước nút (≥ 56 px), hiệu ứng khi thêm/bỏ đồ.
- Thuật toán làm mượt vị trí, cách tính góc nghiêng đầu.
- Định dạng ảnh (PNG hay WebP có dự phòng), cách cắt và nén hình về tổng dung lượng khoảng **3 MB** cho bộ đầu.
- Viết 2–3 giai điệu nhảy mới theo kiểu `Music.THEMES` hiện có.

**Quyết định của người làm (sau vòng đọc kiểm tra), chủ dự án xem lại**
- **Micro mặc định tắt.** Chỉ khi bé bật 🎤 mới hỏi quyền micro, để lần đầu bé chỉ gặp một hộp hỏi (camera). Công tắc bố mẹ đổi thành "Cho bé dùng camera và micro trong Studio".
- **Nhạc trong Studio là nhạc của clip**, không phải nhạc nền yên tĩnh: to và sôi động hơn, phát và trộn qua Web Audio chỉ trong Studio. Nhạc nền chung của app tạm dừng khi vào Studio. Công tắc tắt nhạc của bố mẹ vẫn áp dụng cho phần xem trước; khi tắt, clip quay ra không có nhạc. Lúc đang quay, app không đọc tên đồ (tránh lẫn tiếng và tránh lỗi âm thanh trên iPhone).
- **Tối đa 2 khuôn mặt** được gắn đồ (hai anh chị em quay chung). Ngưỡng chuyển sang kéo tay đo với chế độ 2 mặt.
- **Bộ nhớ**: clip quay ở 540×960 (ngang 960×540), khoảng 1,5 Mbps, mỗi clip 15 giây khoảng 3 MB. Ngoài giới hạn 8 clip mỗi bé, **cả máy tối đa 24 clip**: vượt thì xoá clip cũ nhất của bé có nhiều clip nhất, có báo trước.
- **Bản cũ của iOS**: quay clip cần Safari có `MediaRecorder` và lấy được luồng hình từ canvas (khoảng iOS 15 trở lên). Máy cũ hơn vẫn có Studio, nhưng bé chụp ảnh thay vì quay clip, và đồ gắn bằng kéo tay.

## 8. Rủi ro và cách giảm

| Rủi ro | Cách giảm |
|---|---|
| iPad cũ không chạy được nhận diện hoặc quá chậm | Tự chuyển chế độ kéo tay, đo tốc độ trong 3 giây đầu |
| Safari cũ không có `MediaRecorder` hoặc không lấy được luồng từ canvas | Ẩn nút quay, vẫn cho bé chơi đội đồ trước camera và chụp ảnh (lưu ảnh như tranh) |
| Bộ tải thêm lớn (~12 MB) làm chậm | Chỉ tải khi mở Studio, tải ngầm, trong lúc tải bé dùng chế độ kéo |
| Bộ nhớ máy đầy vì clip | Giới hạn 8 clip mỗi bé, clip 15 giây |
| Clip của bé ra ngoài | Lưu/chia sẻ phải qua cổng bố mẹ; không có đường gửi nào khác |

## 9. Sau Studio: Tranh biết nhảy

Làm ngay sau, thiết kế riêng. Dùng lại phần chọn nhạc, phần ghi clip từ canvas, thư viện clip và cổng bố mẹ của Studio. Tranh bé vẽ (Phòng vẽ, `js/artbook.js`) hoặc ghép xong trở thành nhân vật nhún nhảy theo nhạc, cùng bạn nhảy như thật.

## 10. Chủ dự án đã trả lời (2026-12-15)

1. **Nguồn hình**: chủ dự án tự tạo bằng công cụ AI theo danh sách câu lệnh trong `docs/studio-hinh-AI.md`. Người làm cắt nền, chỉnh cỡ, nén. Bạn nhảy xin tách mảnh; nếu chỉ có hình nguyên con thì dùng chuyển động cả người.
2. **Giữ ẩn**: Studio mặc định tắt trong danh sách trò của trang bố mẹ (dùng lại công tắc bật/tắt từng trò sẵn có); bố mẹ bật thì Studio hiện. Có hình thật mới mở cho mọi người. Trong lúc chờ dùng hình tạm.
3. **Máy**: các bé dùng iPad. Thử chính trên cỡ iPad (dọc và ngang), vẫn giữ dự phòng cho iPad cũ.
