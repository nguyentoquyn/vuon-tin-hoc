# 13 · Mở rộng chương trình Tin học 3–12

**Phụ trách** · Luna Max lên lô và soạn học liệu. Sol High cập nhật bản đồ và tích hợp. **Phụ thuộc** · [12](12-release.md).

## Đầu vào và vùng sửa

Dùng bản đồ, kết quả sử dụng hoặc phản hồi đã có, và danh sách học liệu đợt đầu. Chọn khoảng trống theo khối, chủ đề và kiến thức tiền đề. Sửa dữ liệu chương trình và học liệu của lô. Điều phối viên xét thay đổi schema khi một loại nội dung mới có yêu cầu khác.

## Đầu ra

- Danh sách lô theo thứ tự ưu tiên, gồm mục tiêu học, đầu việc, slug, phụ thuộc học tập và tiêu chí nghiệm thu cho mỗi mục.
- Mỗi lô bổ sung bài học, mô phỏng, trò chơi hoặc cheatsheet tương ứng với mục tiêu cần luyện. Cập nhật tiến độ ở `/chuong-trinh/` và liên kết trong `/thu-vien/`.
- Giữ URL học liệu đang dùng. Nếu tái tổ chức slug, ghi quan hệ cũ–mới và kiểm tra đường dẫn cũ cùng mục đã đánh dấu.

## Nghiệm thu

Đối chiếu lô với khoảng trống đã chọn và soát trình tự kiến thức. Chạy `npm test` và `npm run build`, mở các route mới, tìm chúng theo từ khóa và khối lớp, rồi thử một luồng học kết hợp mục cũ và mới. Lặp lại cổng nghiệm thu ở 11 và thao tác bàn giao ở 12 cho từng đợt.
