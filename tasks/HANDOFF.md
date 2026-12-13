# Bàn giao cho model triển khai

Mở [00-index.md](00-index.md) để chọn nhiệm vụ và kiểm tra các đầu việc phụ thuộc. Đã bàn giao mốc M0 và kiểm tra luồng thí điểm M1 trên bản dựng cục bộ. Các mốc M2 và M3 còn chờ nghiệm thu.

## Điểm bắt đầu trong kho

| Phần việc | Hiện trạng quan sát được | Task tiếp nhận |
| --- | --- | --- |
| Nội dung | Có 1.630 bài và 1.610 cheatsheet cho lớp 3–12. Lô 360 cặp mới mở từ bộ lọc **Bồi dưỡng HSG/ICPC** trên Trang chủ, Theo lớp và Thư viện. Luồng Tìm kiếm đã nối bài, mô phỏng, Game và cheatsheet. Bản dựng cục bộ tạo 3.255 trang, hậu kiểm liên kết và tài nguyên đều đạt. | [01](01-curriculum-map.md), [08](08-pilot-integration.md), [09](09-lessons-and-cheatsheets.md) |
| Dữ liệu chương trình | Trang theo lớp hiển thị 1.433 mạch trong `src/data/curriculum.json`, dựng liên kết từ danh mục 1.630 bài và 1.610 cheatsheet; nội dung mở rộng/bổ trợ được ghi nhãn riêng. | [01](01-curriculum-map.md), [02](02-content-contract.md) |
| Khung web và tra cứu | Trang chủ, thư viện, chương trình và trang chi tiết dùng chung layout. Đã kiểm tra preview ở 375 px và 1280 px, gồm tìm tiếng Việt có hoặc không dấu, chia sẻ bộ lọc qua URL và đánh dấu từ hai trang. | [03](03-site-shell.md), [04](04-search.md) |
| Tương tác | Tìm kiếm trên dãy có trình phát từng bước. Đoán bước tiếp theo dùng cùng trace để sinh bốn câu, khoảng xét và phản hồi. Xem cách thêm mô phỏng ở task 05 và cách thêm câu dự đoán ở task 06. | [05](05-simulation-engine.md), [06](06-game-engine.md), [10](10-simulations-and-games.md) |
| Đúng màn hình | Có bản nháp giao diện, dữ liệu ba đề và kiểm thử hàm so kết quả. Cần kiểm tra kéo thả thực tế, thao tác chạm, bàn phím, phản hồi và đồng hồ. | [14](14-dung-man-hinh.md) |
| Phát hành | Có cấu hình build tĩnh và đã đăng ký một Site riêng tư. Chưa xuất bản. Việc cung cấp URL cho lớp cần kiểm tra truy cập ẩn danh trên chính đích triển khai. | [11](11-release-review.md), [12](12-release.md) |

## Giao việc

Lệnh `npm run build` kèm bước kiểm kê học liệu của M2. Hiện 1.630 bài, 1.610 cheatsheet, 4 mô phỏng và 4 trò chơi đều đáp ứng số lượng tối thiểu. Đối chiếu kết quả luồng thí điểm tại task 08 khi nghiệm thu bản phát hành.

Có thể sao chép yêu cầu sau vào chat của model được chỉ định trong bảng nhiệm vụ:

> Đọc `tasks/00-index.md`, `tasks/HANDOFF.md` và file task được giao. Kiểm tra hiện trạng của các đầu vào trong kho. Hoàn thành đầu ra của task, giữ đúng các URL và giao diện dữ liệu đã chốt. Bàn giao danh sách file đã sửa, ca kiểm tra đã chạy, kết quả và phần việc tiếp theo.

Dùng **GPT-6-Luna (Max)** cho task 01 trước. Sau khi có ma trận chương trình, giao task 02 cho **GPT-6.2 Sol (Max)**. Dùng **GPT-6.2 Sol (High)** cho các phần triển khai đã chốt hợp đồng. Mỗi lần nhận lại kết quả, cập nhật trạng thái task theo bằng chứng nghiệm thu.
