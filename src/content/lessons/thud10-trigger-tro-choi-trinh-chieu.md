---
title: "Tạo trò chơi lựa chọn bằng trigger trong trang chiếu"
summary: "Gắn hiệu ứng với một nút bấm để bài trình chiếu phản hồi theo lựa chọn của người xem."
grades: [10]
topic: "Chuyên đề Tin học ứng dụng · Trình chiếu"
keywords: ["lớp 10", "Chuyên đề ICT", "trigger", "hoạt hình", "trò chơi tương tác"]
---

## Sau bài này

- Phân biệt hiệu ứng xuất hiện theo thứ tự với hiệu ứng do người dùng kích hoạt.
- Gắn hiệu ứng với đúng đối tượng/nút bấm bằng trigger.
- Thử đường đi đúng, sai và khởi động lại trò chơi.

## Trigger nối thao tác với phản hồi

Một trò chơi trang chiếu có thể đặt câu hỏi và vài lựa chọn. Khi người xem bấm một nút, hiệu ứng trigger làm hiện phản hồi tương ứng. Danh sách hoạt hình thông thường chạy theo thời gian hoặc thứ tự; trigger chỉ chạy khi người xem bấm đối tượng đã gắn. Tên lệnh tùy phiên bản phần mềm trình chiếu.

## Tạo một câu hỏi

1. Tạo câu hỏi, hai nút lựa chọn và hai hộp phản hồi ngắn.
2. Đặt phản hồi ở trạng thái ẩn lúc bắt đầu.
3. Thêm hiệu ứng xuất hiện cho từng phản hồi.
4. Trong tùy chọn trigger, gắn mỗi hiệu ứng với nút tương ứng.
5. Chạy từ chế độ trình chiếu, bấm từng nút và xác nhận chỉ phản hồi phù hợp xuất hiện.
6. Kiểm tra chuyển trang/quay lại để câu hỏi không giữ trạng thái ngoài dự kiến.

Không dùng màu sắc duy nhất để phân biệt đúng/sai; thêm chữ/biểu tượng có nhãn. Đặt nút đủ lớn và dễ chọn; nếu lớp học dùng bàn phím/thiết bị hỗ trợ, thử thao tác phù hợp.

**Nhiệm vụ:** câu hỏi “Thiết bị nào đo nhiệt độ?” với hai nút “cảm biến” và “máy in”. **Đáp án thiết kế:** bấm “cảm biến” chỉ hiện “Đúng: cảm biến đo nhiệt độ”; bấm “máy in” chỉ hiện gợi ý sửa. Trạng thái ban đầu không hiện cả hai phản hồi.
