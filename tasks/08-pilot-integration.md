# 08 · Tích hợp thí điểm

**Phụ trách** · Sol High. **Phụ thuộc** · [03](03-site-shell.md), [04](04-search.md), [05](05-simulation-engine.md), [06](06-game-engine.md), [07](07-pilot-lesson.md). **Trạng thái** · Đã tích hợp và kiểm tra trên bản dựng cục bộ, 11/12/2026.

## Đầu vào và vùng sửa

Lấy bài, cheatsheet, mô phỏng và trò chơi của luồng Tìm kiếm trên dãy. Sửa `src/pages/[kind]/[slug].astro`, mục liên quan trong `src/lib/resources.ts` và liên kết điều hướng qua lại.

## Đầu ra

- Một luồng từ trang chủ vào `/bai-hoc/tim-kiem/`, thử `/mo-phong/tim-kiem/`, chơi `/tro-choi/doan-buoc/` và tra `/cheatsheet/tim-kiem/`. Mỗi trang chi tiết mở được bằng URL trực tiếp.
- Tìm kiếm tìm thấy mục thí điểm theo từ khóa và bộ lọc. Ngoài đường dẫn đi tiếp còn có lối về bài hoặc thư viện.
- Giao 09 và 10 bộ route, tài liệu mẫu và những điều kiện mà một mục mới phải thỏa.

## Nghiệm thu

Chạy `npm test` và `npm run build`. Trong preview, theo luồng trên từ trang chủ và kiểm tra tải lại từng URL. Thử bài tương tác bằng bàn phím, chạy lại mô phỏng, chơi lại trò chơi và kiểm tra ghim một mục trong thư viện. Ghi lỗi theo route, bước tái hiện và kết quả thực tế để sửa trước khi nhân rộng.

## Kết quả tích hợp

- Trang chủ dẫn đến `/bai-hoc/tim-kiem/` từ mục **Hai cách tìm một số**. Bài học mở được mô phỏng `/mo-phong/tim-kiem/`, phiếu `/cheatsheet/tim-kiem/` và màn **Tiếp tục dò số 25** tại `/game/choi/?dao=thcs&che-do=luyen&man=tim-do-so-25`. Trò chơi có đường về bài gốc. URL cũ `/tro-choi/doan-buoc/` vẫn trỏ vào máy tương ứng trong Xưởng Bíp.
- Mục **Bồi dưỡng HSG/ICPC** trên Trang chủ và Theo lớp mở `/thu-vien/?grade=thpt&track=hsg-icpc`. Thư viện lấy dữ liệu từ mạch `Bồi dưỡng · HSG/ICPC` trong bản đồ chương trình. Bộ lọc hoạt động cùng từ khóa, lớp, loại học liệu và dấu trang.
- Khi thêm học liệu bồi dưỡng, gắn slug bài và slug phiếu vào mạch của lớp tương ứng trong `src/data/curriculum.json`. Khai báo `lesson` ở frontmatter của phiếu để trang chi tiết tự tạo đường đi hai chiều. Để mở màn luyện từ bài, khai báo `gameExamples` trong bài theo schema Game.
- Kiểm tra Astro đạt 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm test` đạt 43/43. Bản dựng Astro ở thư mục riêng tạo 3.255 trang, bước hậu kiểm liên kết và tài nguyên đạt.
- Bản xem trước hiển thị 720 mục bồi dưỡng và 120 bài khi lọc lớp 12, loại Bài học. Đã thử tìm `tim kiem tren day` ở lớp 7, giữ dấu trang khi đi qua bài và phiếu, dùng bàn phím tiến/lùi mô phỏng, trả lời đúng một lượt Game, chơi lại, tải lại URL và mở phiếu có nút in.
