---
title: "Viết chương trình C++17 đầu tiên"
summary: "Nhận biết main, cout và cách biên dịch một chương trình C++17 nhỏ."
grades: [10]
topic: "C++17 · Cấu trúc chương trình"
keywords: ["C++17", "main", "cout", "biên dịch"]
---

## Mục tiêu

- Nhận ra vai trò của #include, main và dấu chấm phẩy.
- Biên dịch và dự đoán đầu ra của lệnh xuất văn bản.

## Giải thích

Tệp C++ nạp thư viện bằng #include. Thư viện <iostream> cung cấp std::cout để ghi ra đầu ra chuẩn. Hàm main là điểm bắt đầu chạy; kiểu int cho biết hàm trả về một số nguyên. `return 0;` báo chương trình chạy thành công.

Mỗi câu lệnh đơn kết thúc bằng dấu chấm phẩy, còn `{}` bao khối lệnh. C++ phân biệt chữ hoa với chữ thường. Biên dịch bài theo chuẩn C++17, chẳng hạn `g++ -std=c++17 -Wall -Wextra main.cpp -o main`.

## Ví dụ minh họa

Chương trình in một lời chào rồi xuống dòng. Ký hiệu `\n` bên trong chuỗi tạo dòng mới.

~~~cpp
#include <iostream>

int main() {
    std::cout << "Xin chao!\n";
    return 0;
}
~~~

## Luyện tập

1. Đổi chương trình để in `Bat dau hoc C++` trên một dòng.
2. Nếu thiếu dấu chấm phẩy sau lệnh cout, lỗi xảy ra khi nào?

### Đáp án có giải thích

1. Viết `std::cout << "Bat dau hoc C++\n";`. Trong mã C++, một dấu gạch chéo ngược cùng n là escape xuống dòng.
2. Lỗi cú pháp xuất hiện lúc biên dịch, trước khi chương trình chạy. Trình biên dịch cần dấu chấm phẩy để nhận ra câu lệnh đã kết thúc.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-first-program/)