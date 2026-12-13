---
title: "Đọc đến dấu kết thúc với while trong C++17"
summary: "Dùng while khi số dữ liệu chưa biết và dừng đúng tại giá trị sentinel của đề bài."
grades: [10]
topic: "C++17 · Vòng lặp while"
keywords: ["C++17", "while", "sentinel", "đọc dữ liệu", "điều kiện dừng"]
---

## Mục tiêu

- Lặp khi giá trị đọc được chưa phải dấu kết thúc.
- Không xử lý sentinel như dữ liệu thường.

## Giải thích

`while` kiểm tra điều kiện trước mỗi lượt. Dạng này hữu ích khi số phần tử chưa biết nhưng đề có một giá trị quy ước làm sentinel. Đọc giá trị, kiểm tra nó, rồi chỉ xử lý khi nó chưa phải dấu kết thúc.

Nếu đề quy định 0 là sentinel thì 0 không được cộng như một phần dữ liệu. Cách này chỉ đúng khi đầu vào chắc chắn có sentinel và giá trị ấy không cần được xem là dữ liệu hợp lệ. Nếu đầu vào kết thúc theo EOF, có thể kiểm tra trạng thái của cin thay cho sentinel.

## Ví dụ minh họa

Đầu vào là các số nguyên không âm kết thúc bằng 0. Chương trình cộng các số trước 0; nếu số đầu tiên là 0 thì tổng vẫn bằng 0.

~~~cpp
#include <iostream>

int main() {
    int x;
    long long tong = 0;
    std::cin >> x;
    while (x != 0) {
        tong += x;
        std::cin >> x;
    }
    std::cout << tong << '\n';
    return 0;
}
~~~

## Luyện tập

1. Với đầu vào `5 2 0`, tổng được in là bao nhiêu?
2. Với đầu vào bắt đầu bằng `0`, thân vòng lặp chạy bao nhiêu lần?

### Đáp án có giải thích

1. Tổng bằng 7. Hai giá trị 5 và 2 được cộng; 0 chỉ báo dừng.
2. Không lượt nào vì điều kiện `x != 0` sai ngay sau lần đọc đầu tiên.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-while-sentinel/)