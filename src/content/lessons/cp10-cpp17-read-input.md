---
title: "Đọc dữ liệu bằng cin trong C++17"
summary: "Dùng cin và toán tử >> để đọc số theo thứ tự, dù chúng nằm trên cùng hay khác dòng."
grades: [10]
topic: "C++17 · Đọc dữ liệu"
keywords: ["C++17", "cin", "đầu vào", "toán tử nhập"]
---

## Mục tiêu

- Đọc nhiều giá trị theo đúng thứ tự đầu vào.
- Dự đoán cách cin bỏ qua khoảng trắng giữa các số.

## Giải thích

`std::cin >> x` đọc dữ liệu theo kiểu của biến x. Khi đọc số nguyên, toán tử `>>` bỏ qua khoảng trắng đầu vào, đọc một số rồi dừng trước khoảng trắng tiếp theo. Vì vậy các số có thể nằm cùng dòng hoặc khác dòng; thứ tự vẫn phải đúng.

Khai báo biến trước khi đọc. Dữ liệu đề thi thường bảo đảm đúng định dạng. Dấu phẩy không phải khoảng trắng, nên không thể thay dấu cách tùy ý khi đọc một dãy số.

## Ví dụ minh họa

Với đầu vào `8 13`, a nhận 8, b nhận 13 và chương trình in 21.

~~~cpp
#include <iostream>

int main() {
    int a, b;
    std::cin >> a >> b;
    std::cout << a + b << '\n';
    return 0;
}
~~~

## Luyện tập

1. Đầu vào gồm hai dòng: 4 rồi 9. a và b nhận giá trị nào?
2. Đầu vào `3, 7` có đọc thành hai số 3 và 7 bằng `cin >> a >> b` không?

### Đáp án có giải thích

1. a nhận 4, b nhận 9. Ký tự xuống dòng được xem là khoảng trắng nên cin tiếp tục đọc giá trị kế tiếp.
2. Không. Lần đọc thứ hai gặp dấu phẩy và không đọc được số nguyên theo định dạng mong muốn. Dùng khoảng trắng hoặc xuống dòng theo đề bài.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-read-input/)