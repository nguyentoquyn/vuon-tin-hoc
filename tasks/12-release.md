# 12 · Chuẩn bị và phát hành

**Phụ trách** · Sol High. **Phụ thuộc** · [11](11-release-review.md).

## Đầu vào và vùng sửa

Dùng phiên bản đã nghiệm thu cùng đích phát hành được chỉ định. Sửa hướng dẫn build hoặc cấu hình phục vụ đúng đích khi phát sinh yêu cầu kỹ thuật. Giữ thông tin phát hành gắn với phiên bản được kiểm tra.

## Đầu ra

- Bản build tĩnh trong `dist/` từ phiên bản đã nghiệm thu, sẵn sàng bàn giao. Ghi lệnh build, vị trí đầu ra, kiểm tra và lỗi còn lại nếu có.
- Khi đã có đích phát hành và quyền triển khai, cập nhật đúng phiên bản, mở URL công bố và ghi lại bản đang chạy. Giữ phiên bản trước để khôi phục nếu bước kiểm tra sau triển khai phát hiện lỗi.

## Nghiệm thu

Trên đích dùng cho lớp, mở URL trực tiếp bằng cửa sổ riêng tư, đọc bài, chạy mô phỏng và hoàn thành một lượt game với lưu trữ trình duyệt bị chặn. Ghi rõ kết quả truy cập ẩn danh. Nếu đích thử nghiệm yêu cầu đăng nhập, bàn giao bản build tĩnh và ghi việc đưa lên đích cho học sinh còn chờ.

Chạy `npm test`, `npm run build` và mở preview từ đầu ra mới. Thử đường dẫn trực tiếp tới thư viện và một mục mỗi loại. Kiểm tra CSS, JavaScript và hình ảnh được tải. Nếu đã triển khai, lặp lại trên URL công bố, bật tìm kiếm hoặc một hoạt động để kiểm tra tương tác sau khi tải. Ghi riêng trạng thái bản build, preview và phát hành công khai.
