# Bàn giao cho model triển khai

Mở [00-index.md](00-index.md) để chọn nhiệm vụ và kiểm tra các đầu việc phụ thuộc. Đã bàn giao mốc M0 và kiểm tra luồng thí điểm M1 trên bản dựng cục bộ. Các mốc M2 và M3 còn chờ nghiệm thu.

## Điểm bắt đầu trong kho

| Phần việc | Hiện trạng quan sát được | Task tiếp nhận |
| --- | --- | --- |
| Nội dung | Sau lô A4 kho kiểm kê có 1.694 bài và 1.676 cheatsheet; `audit:content` không lỗi/cảnh báo, `audit:links` qua; `npm test` đạt 424/424; build tạo 3.567 trang và `check-dist` qua. Lô 360 cặp THPT HSG/ICPC mở từ bộ lọc riêng trên Trang chủ, Theo lớp và Thư viện. | [01](01-curriculum-map.md), [08](08-pilot-integration.md), [09](09-lessons-and-cheatsheets.md) |
| Dữ liệu chương trình | Trang theo lớp hiển thị 1.433 mạch trong `src/data/curriculum.json`. Số lượng tệp và phân loại mạch THPT được rà trong [bản đồ trục SGK](../docs/thpt-sgk-spine.md); nhãn khối không phải bằng chứng phủ theo từng bài SGK. | [01](01-curriculum-map.md), [02](02-content-contract.md) |
| Khung web và tra cứu | Trang chủ, thư viện, chương trình và trang chi tiết dùng chung layout. Đã kiểm tra preview ở 375 px và 1280 px, gồm tìm tiếng Việt có hoặc không dấu, chia sẻ bộ lọc qua URL và đánh dấu từ hai trang. | [03](03-site-shell.md), [04](04-search.md) |
| Tương tác | Tìm kiếm trên dãy có trình phát từng bước. Đoán bước tiếp theo dùng cùng trace để sinh bốn câu, khoảng xét và phản hồi. Xem cách thêm mô phỏng ở task 05 và cách thêm câu dự đoán ở task 06. | [05](05-simulation-engine.md), [06](06-game-engine.md), [10](10-simulations-and-games.md) |
| Đúng màn hình | Có bản nháp giao diện, dữ liệu ba đề và kiểm thử hàm so kết quả. Cần kiểm tra kéo thả thực tế, thao tác chạm, bàn phím, phản hồi và đồng hồ. | [14](14-dung-man-hinh.md) |
| Phát hành | Có cấu hình build tĩnh và đã đăng ký một Site riêng tư. Chưa xuất bản. Việc cung cấp URL cho lớp cần kiểm tra truy cập ẩn danh trên chính đích triển khai. | [11](11-release-review.md), [12](12-release.md) |

## Ưu tiên mở rộng tiếp theo

Yêu cầu mới là tăng mạnh học liệu THPT theo trục SGK hiện hành. Chỉ mục 209 bài ở `src/data/thptTextbookIndex.ts` xem tại `/chuong-trinh/thpt/`. Hiện có 140 mục `phủ một phần`, 69 mục lớp 12 `cần rà soát`; trang bắt đầu đã đối chiếu cho 63 bài lớp 10 và 77 bài lớp 11. Có 35 mục tiêu được đối chiếu trực tiếp ở lớp 10; 77 mục tiêu lớp 11 còn là bản diễn giải từ tên bài. A1–A4 có 62 cặp bài–phiếu mới và 1 phiếu checklist; riêng A4 thêm 34 cặp, nối học liệu tới cả 77 hàng lớp 11. Các gợi ý từ khóa không tự tính là độ phủ. Việc kế tiếp: xác minh mục tiêu lớp 11, rồi lập chỉ mục trang/mục tiêu cho 69 bài lớp 12.

## Giao việc

Lệnh `npm run build` kèm bước kiểm kê học liệu của M2. Bản bàn giao trước đã ghi nhận 1.630 bài, 1.610 cheatsheet, 4 mô phỏng và 4 trò chơi đáp ứng số lượng tối thiểu; kiểm kê sau lô A4 có 1.694 bài và 1.676 cheatsheet. Đối chiếu kết quả luồng thí điểm tại task 08 khi nghiệm thu bản phát hành.

Có thể sao chép yêu cầu sau vào chat của model được chỉ định trong bảng nhiệm vụ:

> Đọc `tasks/00-index.md`, `tasks/HANDOFF.md` và file task được giao. Kiểm tra hiện trạng của các đầu vào trong kho. Hoàn thành đầu ra của task, giữ đúng các URL và giao diện dữ liệu đã chốt. Bàn giao danh sách file đã sửa, ca kiểm tra đã chạy, kết quả và phần việc tiếp theo.

Dùng **GPT-6-Luna (Max)** cho task 01 trước. Sau khi có ma trận chương trình, giao task 02 cho **GPT-6.2 Sol (Max)**. Dùng **GPT-6.2 Sol (High)** cho các phần triển khai đã chốt hợp đồng. Mỗi lần nhận lại kết quả, cập nhật trạng thái task theo bằng chứng nghiệm thu.
