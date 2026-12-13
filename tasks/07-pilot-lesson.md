# 07 · Bài học thí điểm

**Phụ trách** · Luna Max. **Phụ thuộc** · [01](01-curriculum-map.md), [02](02-content-contract.md). **Trạng thái** · Hoàn tất, 10/12/2026.

## Đầu vào và vùng sửa

Dùng mục Tìm kiếm trên dãy (`tim-kiem`) cho lớp 7 từ bản đồ. Sửa bài thí điểm `src/content/lessons/tim-kiem.md`, phiếu `src/content/sheets/tim-kiem.md`, câu hỏi tự kiểm tra và lời hướng dẫn hoạt động. Thống nhất dãy mẫu với 05, 06 để học sinh xem mô phỏng và đoán bước tiếp theo bằng cùng quy tắc.

## Đầu ra

- Một bài giúp học sinh mô tả tìm kiếm tuần tự, mô phỏng từng bước tìm kiếm nhị phân và nhận biết điều kiện dãy đã sắp xếp. Có ví dụ tìm thấy, ví dụ không tìm thấy và câu hỏi luyện tập kèm giải thích.
- Phiếu tra nhanh tóm tắt điều kiện sử dụng và cách thu hẹp khoảng. Bài, mô phỏng và trò chơi dùng cách gọi thống nhất cho ô đang xét, hai đầu khoảng và vị trí kết quả.
- Từ khóa, nhãn khối lớp, chủ đề và liên kết điền đủ theo schema. Bài phân biệt rõ các thuật ngữ có thể dễ nhầm.

## Nghiệm thu

Một lượt đọc độc lập từ mục tiêu tới bài tập. Tính tay ít nhất một ví dụ, đối chiếu đáp án và đầu ra tương tác dùng cùng dữ liệu. Kiểm tra thứ tự thuật ngữ phù hợp cấp lớp, liên kết khớp slug và phần kết giúp học sinh đối chiếu lại mục tiêu ban đầu.

## Kết quả triển khai

- Hoàn thiện `src/content/lessons/tim-kiem.md` và thêm `src/content/sheets/tim-kiem.md`. Bài học phân biệt giá trị, ô đang xét, chỉ số, biên trái/phải và giá trị `-1` báo không tìm thấy. Có trace tìm thấy/không tìm thấy, mã Python và câu tự kiểm tra kèm giải thích.
- Bài, phiếu, mô phỏng 05 và game 06 dùng dãy `[3, 7, 12, 19, 25, 34, 46, 58]`, tìm `25`, chỉ số bắt đầu từ 0. Tìm tuần tự xét `0, 1, 2, 3, 4`; tìm nhị phân xét `3, 5, 4`; cả hai trả `4`. Câu game giữ nguyên khoảng `4–7`, ô kế là `5` có giá trị `34`.
- Trang bài liên kết tới phiếu, mô phỏng và trò chơi; trang phiếu liên kết ngược tới bài, mô phỏng và trò chơi. Schema, slug và route được kiểm tra qua `npm run check` và bản dựng Astro.
- Chrome ở 375 px và 1280 px xác nhận nội dung không tràn ngang, lựa chọn nền trắng đổi và được lưu, nền đen vẫn là mặc định mới, các liên kết mở đúng route và nút in được ẩn trong kiểu in. Bản PDF A4 được tạo để rà kiểu in.
- `npm run check` qua với 0 lỗi, 0 cảnh báo, 0 gợi ý. Astro tạo đủ 30 trang. `npm run build` vẫn dừng ở kiểm kê phát hành vì hiện mới có 1/6 cheatsheet; cần thêm 5 phiếu cho mốc M2.
