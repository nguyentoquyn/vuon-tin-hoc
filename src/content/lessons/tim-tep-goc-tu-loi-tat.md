---
title: "Lần đến tệp gốc từ một lối tắt"
summary: "Xác định đích của lối tắt và xử lý khi tệp đích đã chuyển vị trí."
grades: [7]
topic: "Lối tắt và đích trong hệ điều hành"
keywords: ["lớp 7","lối tắt","tệp đích","mở vị trí"]
---

## Sau bài này

- Phân biệt thao tác với lối tắt và thao tác với tệp đích.
- Dùng thông tin đích để tìm lại tệp hoặc thay một lối tắt cũ.

## Lối tắt là một đường tới đích

Một lối tắt chứa thông tin để mở một tệp, thư mục hoặc ứng dụng. Khi mở nó, hệ thống đọc thông tin đích rồi mở đích nếu vẫn tìm được. Vì lối tắt có thể mang tên riêng, cần xem thuộc tính của nó hoặc dùng lệnh mở vị trí tệp nếu hệ thống cung cấp.

Sau khi dời hoặc đổi tên đích, một số lối tắt vẫn trỏ tới địa chỉ cũ. Ghi lại đường dẫn, tìm tệp trong nơi đã chuyển, mở để xác nhận rồi tạo lối tắt mới nếu cần. Sao chép lối tắt thường tạo thêm đường dẫn tới cùng đích.

## Ví dụ

Trên màn hình lớp có lối tắt “Bảng phân vai” trỏ tới thư mục `DuAn/Thang3`. Nhóm đã dời tệp sang `DuAn/Thang4`, nên lối tắt báo thiếu đích. Kiểm tra tệp ở nơi mới, rồi thay lối tắt bằng đường tới `Thang4`.

## Tự luyện

1. Hai lối tắt khác tên đều trỏ cùng một tệp. Mở tệp qua lối thứ nhất và sửa nội dung, qua lối thứ hai sẽ thấy gì?
2. Muốn giao một bản tệp cho nhóm khác dùng riêng, em cần sao chép thứ gì?

### Đáp án gợi ý

1. Cả hai dẫn tới cùng đích, nên lối thứ hai mở nội dung đã sửa nếu đã lưu.
2. Sao chép hoặc xuất bản sao của tệp thực, rồi kiểm tra bản được giao mở được từ vị trí mới.
