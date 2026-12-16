# 🎬 Studio: bạn nhảy 3D thật

Ngày: 2026-12-16 · Trạng thái: chờ chủ dự án duyệt

## 1. Vì sao làm

Studio (bản 154–156, xem `2026-12-15-studio-quay-clip-design.md`) cho bé quay clip 15 giây, có đồ đội bám mặt và một bạn nhảy đứng bên cạnh. Hiện có 6 bạn nhảy, vẽ phẳng bằng code trong `js/studio-chars.js` rồi tô bóng cho giống 3D. Chủ dự án muốn **bạn nhảy 3D thật**: mô hình 3D có ánh sáng, xoay người, nhảy những điệu thật. Như vậy clip của bé mới đẹp ngang những gì bé thấy trên TikTok. Thiết kế Studio đã nêu rủi ro: hình trông rẻ tiền thì bé sẽ quay lại TikTok.

## 2. Mục tiêu, không làm, và điều coi là thất bại

**Mục tiêu**
- Bé chọn một bạn nhảy trong khay "Bạn nhảy" như bây giờ. Nếu bạn đó có mô hình 3D thì nhân vật 3D xuất hiện cạnh bé và nhảy theo nhạc. Clip quay ra cũng có đúng hình 3D đó.
- **Chủ dự án tự tạo mô hình bằng công cụ AI dựng 3D** (Meshy, Tripo…), sau đó chép file vào một thư mục và thêm một dòng khai báo. Không cần sửa code.
- Trông gần thật: công chúa, hoàng tử, gấu bông… có ánh sáng mềm và bóng đổ dưới chân.
- Máy không chạy được 3D, hoặc chạy quá chậm, thì tự dùng bạn nhảy 2D hiện có. Bé không thấy lỗi.

**Không làm**
- Không làm "mặt bé biến thành nhân vật 3D" (để sau).
- Không cho bé xoay hay phóng to nhân vật bằng tay. Vẫn giữ kiểu "chạm để đổi bên" như bây giờ.
- Lần này chưa đổi nhạc. "Nhạc hay hơn" là việc riêng, làm sau, có thiết kế riêng.
- Không dùng nhân vật có bản quyền (Elsa, Hello Kitty…).
- Không tải mô hình từ máy chủ ngoài. Mọi file nằm trong dự án và chạy offline.

**Thất bại dù vẫn chạy được**
- iPad đứng hình hoặc nóng máy khi vừa mở camera, vừa nhận diện mặt, vừa chạy 3D.
- Lần mở app đầu tiên nặng hơn vì phải tải thư viện 3D, dù bé không vào Studio.
- Bé chọn bạn nhảy mà phải chờ trước màn trắng hoặc ô trống.
- Mô hình trông méo, lơ lửng, tay chân xoắn: còn tệ hơn hình 2D.

## 3. Ràng buộc

- Safari trên iPad/iPhone (kể cả máy cũ), PWA, chạy offline (`memory/ipad-no-install`, QUY-TAC §3).
- Không đứng hình (QUY-TAC §5). Chỉ tải phần nặng khi bé mở Studio và chọn bạn nhảy 3D.
- Canvas và WebGL cũ phải giải phóng khi rời Studio, vì iPad hết bộ nhớ canvas là mất hình (QUY-TAC).
- Clip quay bằng cách ghi lại canvas của Studio (`MediaRecorder`), nên nhân vật 3D phải được vẽ vào chính canvas đó.
- Test tự động chạy trên Chrome máy tính, không đo được độ mượt trên iPad thật. Chủ dự án tự thử trên iPad.

## 4. Các cách đã cân nhắc

| Cách | Ưu | Nhược | Chọn? |
|---|---|---|---|
| 1. 3D chạy trong app, mô hình CC0 có sẵn (Quaternius, Kenney) | Nhanh, miễn phí, có sẵn điệu nhảy | Nhân vật kiểu khối hoạt hình, không giống thật. Hiếm có công chúa đẹp | Không chọn. Chỉ dùng một mô hình CC0 để thử bộ máy |
| 2. 3D chạy trong app, chủ dự án tự tạo mô hình bằng AI (Meshy, Tripo) | Trông gần thật nhất, đúng ý "như thật" | Chủ dự án phải tự tạo và tự lo giấy phép. File nặng 2–5 MB mỗi nhân vật | **Chọn** (chủ dự án chọn ngày 2026-12-16) |
| 3. Dựng 3D sẵn rồi lưu thành chuỗi ảnh | Nhẹ nhất cho iPad cũ | Chỉ lặp vài động tác cố định, không xoay. File ảnh cũng nặng | Không chọn |

## 5. Bé thấy gì

```
┌──────────────────────────────┐
│ ←  🎬 Studio của bé    🎞️ (3) │
│                              │
│   [camera: bé + vương miện]  │
│                         ✨   │
│                       👸 3D  │  ← nhân vật 3D nhảy theo nhạc,
│                      ▔▔▔▔▔   │     có bóng mờ dưới chân
│  🎵 Vui nhộn        ( ⏺ )    │
└──────────────────────────────┘
```

- Trong khay "Bạn nhảy", bạn nào có bản 3D thì ô của bạn đó hiện ảnh chụp sẵn của mô hình 3D, có nhãn nhỏ "3D".
- Bé chạm chọn: nhân vật 2D hiện ngay, mô hình 3D tải ở nền, tải xong thì đổi sang 3D (mờ dần, không giật). Lần sau mô hình đã lưu trong máy nên hiện ngay.
- Nhân vật nhảy theo nhịp của bài nhạc đang chọn: bài nhanh nhảy nhanh, bài chậm nhảy chậm. Máy bật "giảm chuyển động" thì nhân vật nhảy chậm, nhẹ nhàng.
- Chạm vào nhân vật thì nhân vật đổi bên, như bây giờ.
- Tên vẫn đọc hai thứ tiếng như cũ, ví dụ "công chúa · princess /ˈprɪnses/".

## 6. Cách làm (phần đã chốt)

- **Bộ máy 3D:** thư viện three.js, đóng gói trong `vendor/three/` giống MediaPipe, gồm phần đọc file GLB và phần chạy điệu nhảy. Bộ máy chỉ tải khi bé chọn một bạn nhảy 3D. Service Worker lưu nó vào bộ nhớ riêng của Studio (`STUDIO_CACHE`), giữ qua các bản.
- **Vẽ:** một canvas WebGL riêng, nền trong suốt, không gắn vào trang. Mỗi khung hình, nhân vật được vẽ trên canvas WebGL đó rồi chép vào canvas Studio ở đúng chỗ `buddyRect()`, thay cho bước vẽ 2D trong `drawBuddy`. Nhờ vậy clip quay ra có hình 3D mà không phải sửa phần quay clip.
- **Mô hình:** mỗi nhân vật là một file `.glb` (mô hình, khung xương và điệu nhảy trong cùng một file) đặt trong `img/studio/3d/`. Một bảng khai báo `STUDIO_3D` (file `js/studio-3d-list.js`) ghi cho mỗi nhân vật: id (trùng id bạn nhảy, ví dụ `buddy-princess`, hoặc id mới), tên file, tên điệu nhảy dùng, chỉnh cỡ hoặc độ cao nếu cần. Nhân vật mới chưa có trong `STUDIO_ITEMS` thì thêm một dòng ở đó (tên vi/en, IPA) như các món đồ khác.
- **Theo nhịp** *(người viết tự quyết)*:
  - Mặc định chỉnh tốc độ đại khái: bài nhanh thì nhảy nhanh, bài chậm thì nhảy chậm. Chủ dự án không phải khai thêm gì.
  - Dòng khai báo có thêm ô **không bắt buộc** `beats` (một vòng điệu nhảy dài bao nhiêu nhịp). Có ô này thì bộ máy chỉnh để từng bước nhảy rơi đúng nhịp.
  - Giờ lấy từ đồng hồ nhạc (`Studio.time()`) để clip khớp tiếng.
- **Thay mô hình cũ** *(người viết tự quyết)*:
  - Dòng khai báo có ô `v` (số bản, mặc định 1). Chủ dự án thay file giữ nguyên tên thì tăng `v` lên.
  - Địa chỉ file có kèm `?v=`, nên máy của bé tải bản mới. Service Worker xoá bản cũ của cùng file và giữ tối đa 8 nhân vật, bỏ nhân vật lâu không dùng nhất.
- **Đường lui về 2D**, áp dụng cho từng lần mở Studio:
  - máy không có WebGL2 (iPad đời rất cũ);
  - tải hoặc đọc file hỏng;
  - chạy chậm: trung bình dưới 20 khung/giây trong 3 giây đầu thì về 2D cho tới khi bé rời Studio.
  Trong cả ba trường hợp, máy dùng hình 2D trong `studio-chars.js` nếu bạn đó có. Bạn chỉ có bản 3D thì dùng ảnh chụp sẵn và cho nhún như kiểu hình ảnh cũ.
- **Mô hình thử:** `RobotExpressive.glb` (giấy phép CC0, có sẵn điệu "Dance", khoảng 0,5 MB) từ bộ ví dụ của three.js. Mô hình này dùng để làm và test bộ máy trước khi có nhân vật của chủ dự án, và vào app làm bạn nhảy "rô-bốt · robot".
- **Giải phóng:** rời Studio thì xoá cảnh 3D, giải phóng WebGL và bỏ khỏi bộ nhớ những mô hình không dùng.
- **Hướng dẫn cho chủ dự án:** file `img/studio/3d/README.md`. Nội dung:
  - tạo nhân vật từ ảnh bằng Meshy hoặc Tripo;
  - tự gắn khung xương và chọn một điệu nhảy;
  - xuất GLB, giới hạn kích thước (mục 7);
  - đặt tên file, thêm dòng khai báo;
  - chạy test;
  - lưu ý giấy phép: dùng gói cho phép dùng trong sản phẩm, không làm nhân vật có bản quyền.
- **Test** `mini-studio-3d` (dùng rô-bốt thử):
  - chọn bạn nhảy 3D thì vùng bạn nhảy có điểm ảnh khác nền;
  - clip quay 2 giây có hình;
  - tắt WebGL thì về 2D, không lỗi;
  - rời Studio thì WebGL được giải phóng;
  - đo thời gian mỗi khung;
  - vừa màn hình iPad, điện thoại dọc và ngang.

## 7. Giới hạn kích thước (để iPad không nặng)

- Mỗi file GLB tối đa **5 MB**, hình dán bề mặt tối đa 1024 × 1024. File vượt giới hạn: test báo lỗi, chỉ rõ file nào.
- Bộ máy three.js đóng gói không quá 1 MB.
- Cả máy giữ tối đa 8 nhân vật 3D trong bộ nhớ Studio.

## 8. Để người làm tự quyết

- Phiên bản three.js cụ thể (cần chạy trên Safari iOS 15 trở lên với WebGL2).
- Có thêm bộ giải nén mô hình (meshopt hoặc Draco) và công cụ thu nhỏ file trong `tools/` hay không.
- Ánh sáng, góc máy, bóng dưới chân: miễn trông mềm, không chói (QUY-TAC giao diện dịu mắt).
- Cỡ canvas WebGL, giới hạn độ phân giải để giữ mát máy.
- Cách lấy ảnh chụp sẵn cho ô trong khay: dựng lúc chạy, hoặc chủ dự án thả kèm ảnh `.webp`.
