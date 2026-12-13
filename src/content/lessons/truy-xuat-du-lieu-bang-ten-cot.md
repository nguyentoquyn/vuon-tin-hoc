---
title: "Xác định ô đọc sai khi đổi thứ tự cột"
summary: "Dùng tên trường để truy xuất dữ liệu rồi thử đổi hai cột để phát hiện phụ thuộc vị trí."
grades: [8]
topic: "Truy xuất trường theo tên ổn định"
keywords: ["lớp 8","bảng","thuộc tính","vị trí"]
---

## Sau bài này

- Nhận ra lỗi chương trình luôn đọc cột đầu tiên khi bố cục bảng đổi.
- Dùng tên trường hoặc bước dò tên cột trước khi lấy giá trị.

## Kiến thức

Mô hình nhập bảng cần đọc trường SoLuong. Nếu mã luôn lấy giá trị ở cột thứ hai, đổi thứ tự cột có thể làm mã đọc sang thông tin khác. Dò tên SoLuong trong hàng tiêu đề rồi lấy giá trị ở vị trí tương ứng. Nếu không có trường hoặc có hai tên trùng, báo lỗi theo quy tắc của bài.

## Ví dụ

Bảng gốc có Ma | SoLuong | Loai. Bảng mới là Loai | Ma | SoLuong. Với dòng Go | M7 | 12, chương trình vẫn phải trả 12 dù SoLuong chuyển sang cột thứ ba.

## Tự luyện

1. Chỉ đọc cột số hai trong bảng mới sẽ nhận giá trị nào?
2. Bảng có hai cột cùng tên SoLuong. Chương trình nên xử lý thế nào?

### Đáp án gợi ý

1. M7, là mã mục thay vì số lượng.
2. Báo tên trường bị lặp để người chuẩn bị bảng làm rõ. Không tự chọn một trong hai khi chưa có quy tắc.
