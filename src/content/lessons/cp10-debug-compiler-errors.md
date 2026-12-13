---
title: "Đọc lỗi biên dịch C++ theo từng bước"
summary: "Dùng cảnh báo của trình biên dịch và sửa lỗi cú pháp từ thông báo gần vị trí đầu tiên."
grades: [10]
topic: "C++17 · Gỡ lỗi biên dịch"
keywords: ["C++17", "compiler", "lỗi biên dịch", "warning", "gỡ lỗi"]
---

## Mục tiêu

- Phân biệt lỗi biên dịch với lỗi khi chạy.
- Dùng thông báo compiler để khoanh vùng lỗi thay vì sửa mò.

## Giải thích

Lỗi biên dịch nghĩa là trình biên dịch chưa tạo được chương trình chạy. Các nguyên nhân thường gặp gồm thiếu `;`, ngoặc chưa cân bằng, sai tên biến hoặc kiểu không phù hợp. Thông báo thường chỉ dòng nơi compiler phát hiện vấn đề; nguyên nhân có thể nằm ngay trước dòng đó.

Bật cảnh báo bằng `-Wall -Wextra` để thấy nhiều vấn đề sớm. Đọc thông báo đầu tiên, kiểm tra dòng được nêu và vài dòng phía trên, sửa một nguyên nhân rồi biên dịch lại. Một lỗi cú pháp có thể kéo theo nhiều thông báo dây chuyền; sửa tất cả cùng lúc làm khó biết thay đổi nào có tác dụng.

## Ví dụ minh họa

Trong đoạn sau thiếu dấu chấm phẩy sau lệnh gán. Compiler dừng trước khi chương trình chạy; thêm `;` rồi biên dịch lại sẽ xử lý được lỗi cú pháp này.

~~~cpp
int tong = 0
std::cout << tong << '\n';
~~~

## Luyện tập

1. Thiếu dấu `}` khiến chương trình không biên dịch. Đây là lỗi lúc chạy hay lỗi biên dịch?
2. Compiler báo lỗi ở dòng 8 ngay sau một dòng gán. Nên kiểm tra gì trước tiên?

### Đáp án có giải thích

1. Là lỗi biên dịch; chương trình không được tạo thành công để chạy.
2. Kiểm tra dòng 8 và các dòng ngay trước, đặc biệt dấu `;`, ngoặc và dấu nháy. Điểm phát hiện có thể nằm sau vị trí nguyên nhân.

[Mở cheatsheet của bài](/cheatsheet/cp10-debug-compiler-errors/)