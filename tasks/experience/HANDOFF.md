# Bàn giao thiết kế Vườn Tin Học

Đọc [kế hoạch tổng](README.md) → phiếu theo mã → [hệ thống thiết kế](../../docs/design-system.md) → [kiểm thử](QA.md). Các task 01–14 ở cấp thư mục cha ghi lịch sử xây dựng sản phẩm. Mã VT-xx trong thư mục này thuộc chương trình nâng cấp trải nghiệm.

## Điểm xuất phát

Bản mã 2962930 có Astro tĩnh, React cho vùng tương tác, PWA, giao diện hai nền, hệ thống chuyển động và nhân vật Bíp 2.0. Kiểm tra lại đầu nhánh trước khi tiếp nhận. Trang chủ ở src/pages/index.astro. Dùng cấu trúc hiện hữu và tên thương hiệu **Vườn Tin Học**. Giữ slug và mã định danh học liệu để bảo toàn liên kết, tiến độ, ghi chú và gói đã tải.

Đã triển khai [VT-03 và VT-04](reports/VT-03-04.md), [VT-05](reports/VT-05.md), [VT-06](reports/VT-06.md), [VT-07](reports/VT-07.md), [VT-08](reports/VT-08.md), [VT-09](reports/VT-09.md), [VT-10](reports/VT-10.md), [VT-11](reports/VT-11.md), [VT-12](reports/VT-12.md), [VT-13](reports/VT-13.md), [VT-14](reports/VT-14.md), [VT-15](reports/VT-15.md) và [VT-16](reports/VT-16.md) trên bản dựng cục bộ. Xem [VT-17](reports/VT-17.md), [VT-18](reports/VT-18.md) và [VT-19](reports/VT-19.md) để tiếp tục nghiệm thu. Bảng chơi hiện dùng GameBoard.tsx. Giữ chung luật chấm khi nhúng vào bài học. Giữ API phản hồi trong src/lib/learningFeedback.ts và kiểm tra đường quay về bài sau mỗi thay đổi. Giữ lớp lab-heading của trang mô phỏng hoặc cập nhật bộ nhận diện trong lessonPlay.ts cùng kiểm thử tải lại khung nhúng. Trước khi sửa, ghi rõ phạm vi tệp.

## Bàn giao sau kiểm định tự động VT-19

Nhánh công việc tiếp theo là [VT-Business giai đoạn 1](VT-Business.md). Dùng [kịch bản dạy thử](../../docs/business-pilot.md) để thu phản hồi tự nguyện. Chưa có dữ liệu thử lớp hoặc giao dịch thật.

Tiếp theo cần thử với giáo viên theo [phiếu VT-19](reports/VT-19.md), kiểm tra 156 đoạn Python cần ngữ cảnh hoặc kết quả kỳ vọng và đo độ trễ Game trên thiết bị yếu. Chưa chốt VT-20. Kết quả hiện có là kiểm thử cục bộ, cần ghi riêng bằng chứng Safari, trình đọc màn hình và thiết bị thật. Giữ ứng dụng không tài khoản, dữ liệu học trên thiết bị và đường dùng offline.

VT-16 thay đổi kiểm tra toàn vẹn và vòng đời cache. Sau mỗi build, kiểm tra tải tiếp, gói thiếu tệp, cập nhật service worker và khôi phục bản sao trước khi phát hành. Bản sao mới có thể chứa khóa vt-intro. Không xóa cache học liệu hoặc dữ liệu người học khi chỉnh giao diện. Các ảnh và cách quay lui nằm trong từng báo cáo tại reports/.

## Hợp đồng giữa các agent

| Vai trò | Quyền sửa chính | Đầu ra cần giao |
|---|---|---|
| Điều phối | Bố cục chung, token, điều hướng, trạng thái liên trang, service worker | Danh sách chủ tệp, lịch gộp, quyết định khi có xung đột |
| Thiết kế trải nghiệm | Luồng và bản mẫu trong phiếu | Ảnh hai kích thước, thứ tự tiêu điểm, nội dung tiếng Việt, các trạng thái biên |
| Minh họa và chuyển động | BipArt, bip-motion, tài sản SVG | Tư thế tĩnh, chuyển động, điểm kích hoạt, bằng chứng chế độ nhẹ |
| Triển khai | Component và CSS thuộc phạm vi được giao | Mã hoạt động trên dữ liệu thật, kiểm thử hồi quy, cách hoàn tác |
| Kiểm định độc lập | Test và báo cáo | Lỗi có bước lặp lại, bằng chứng đo, danh sách chưa xác minh |

Một agent có thể kiêm nhiều vai trò. Không ghi đè thay đổi ngoài phiếu. Không chạy nhiều build vào cùng dist. Dùng git status trước và sau, kiểm tra diff từng tệp. Chỉ người được giao phát hành mới push và deploy.

## Ngôn ngữ hình ảnh

- Nền đen mặc định, nền sáng tùy chọn. Dùng token trong src/styles/system.css qua workbench.css. Chữ rõ dấu tiếng Việt, tiêu đề ngắn, mỗi vùng có một hành động chính. Dành màu nổi cho việc học sinh cần làm ngay.
- Dùng hình gợi đúng nội dung như nút đồ thị, ô nhớ, thẻ mã. Bíp màu cam vàng, mầm xanh, màn hình đậm và tim trước ngực. Giữ nét viền, tỷ lệ và hình dáng đọc được ở 24 px. Tự vẽ tài sản gốc, lưu cục bộ, ghi nguồn và giấy phép nếu có.
- Viết như giáo viên đang gợi mở. Ví dụ “Thử so sánh với ô giữa” hoặc “Đúng rồi! Vì sao có thể bỏ nửa bên trái?”. Tránh chê trách, gọi lỗi bằng mã kỹ thuật hoặc dùng nhiều câu khen lặp lại. Giữ thuật ngữ phổ biến như Stack, Queue và BFS kèm giải thích ở lần đầu.
- Mỗi mẫu có các trạng thái sẵn sàng, đang xử lý, thành công, cần thử lại, rỗng, lỗi và offline khi áp dụng. Hành động chính phải dùng được ngay cả khi hiệu ứng bị tắt. Không thay bảng điều khiển dày đặc bằng lớp trang trí che dữ liệu.

## Sử dụng Bíp

Trong React dùng component Bip với pose, size, signal, still và look theo kiểu khai báo. Trong bài tĩnh dùng reactBip trên vùng hẹp nhất có nhân vật. Lấy tên tư thế từ src/lib/bip.ts. Dùng signal đổi khi có sự kiện thực, không dùng thời gian ngẫu nhiên lúc render. Kiểm tra src/lib/bipVisibility.ts khi thay cách gắn DOM.

| Ưu tiên đề xuất khi xung đột | Phản ứng |
|---|---|
| 1 · Thi, giảm chuyển động, máy yếu | Giữ khuôn mặt và chỉ dẫn bằng chữ, tắt chuyển động theo cấu hình |
| 2 · Học sinh thao tác | Kéo, đặt, chạy mã hoặc sửa lỗi theo trạng thái thực |
| 3 · Kết quả | Đúng, động viên hoặc mừng sau khi sửa. Hủy phản ứng cũ khi đổi câu |
| 4 · Chờ | Tư thế yên hoặc quan sát. Không chen vào lúc đọc |

Không lưu lịch sử từng cử chỉ, câu trả lời hoặc vị trí mắt để làm hoạt ảnh. SVG trang trí ẩn với trình đọc màn hình. Đặt thông điệp học tập ở phần nội dung riêng. Không đợi animationend để chấm bài.

## Dữ liệu và offline

Không tạo tài khoản, đăng nhập, định danh ngầm hoặc API lưu tiến độ từ xa. Kiểm kê khóa và phiên bản hiện có trước khi thêm trường. Đọc dữ liệu cũ an toàn, giữ bản gốc khi lỗi, thử chế độ chặn lưu và đầy bộ nhớ. Mọi tính năng lưu lâu dài cần được xét trong luồng sao lưu, khôi phục và xóa. Không gửi file cá nhân, mã Python, đáp án hoặc ghi chú sang dịch vụ ngoài. Nêu rõ mất dữ liệu có thể xảy ra nếu xóa dữ liệu trình duyệt mà chưa sao lưu.

## Lệnh giao việc có thể sao chép

> Nhận VT-03 trong tasks/experience. Đọc HANDOFF.md, 03.md và QA.md cùng thư mục. Khảo sát câu đố ngày và bài tìm kiếm tuần tự. Ghi tệp sở hữu, giữ tương thích offline và không tài khoản. Triển khai phản hồi tại chỗ, kiểm thử đúng, sai, thử lại, nộp kép và giảm chuyển động. Giao REPORT.md đã điền trong tệp riêng cùng bằng chứng. Không sửa trang chủ hoặc tự triển khai production.

Khi xong, cập nhật trạng thái phiếu và hàng tương ứng trong bảng tổng qua người điều phối. Phân biệt đã viết mã, đã kiểm thử và đã phát hành.
