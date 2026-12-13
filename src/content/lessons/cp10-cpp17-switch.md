---
title: "Chọn nhánh bằng switch trong C++17"
summary: "Dùng switch cho các giá trị rời rạc và tránh chạy xuyên qua case ngoài ý muốn."
grades: [10]
topic: "C++17 · Rẽ nhánh switch"
keywords: ["C++17", "switch", "case", "break", "default"]
---

## Mục tiêu

- Chọn switch khi cần xử lý các giá trị nguyên hoặc ký tự cụ thể.
- Dùng break và default đúng với cấu trúc case.

## Giải thích

`switch (x)` phù hợp khi chọn giữa các giá trị rời rạc của kiểu nguyên, ký tự hoặc enum. Mỗi `case` cần hằng số; `default` xử lý giá trị không khớp. C++17 không cho dùng chuỗi std::string làm biểu thức switch.

Khi gặp case đúng, chương trình chạy từ nhãn đó cho đến khi gặp `break` hoặc kết thúc switch. Thiếu break có thể gây fall-through và chạy tiếp case sau; đôi lúc có chủ đích nhưng nên ghi rõ để người đọc hiểu. Nhiều nhãn case có thể gom chung khi cùng xử lý.

## Ví dụ minh họa

Chuyển mã 1, 2 hoặc 3 thành tên màu. Mỗi nhánh in một giá trị rồi break; mã khác đi vào default.

~~~cpp
#include <iostream>

int main() {
    int ma;
    std::cin >> ma;
    switch (ma) {
        case 1: std::cout << "do\n"; break;
        case 2: std::cout << "xanh\n"; break;
        case 3: std::cout << "vang\n"; break;
        default: std::cout << "khong ro\n";
    }
}
~~~

## Luyện tập

1. Nếu ma = 2, case nào chạy và chương trình in gì?
2. Nếu bỏ break ở case 1, điều gì xảy ra khi ma = 1?

### Đáp án có giải thích

1. Chạy case 2 và in `xanh`. break kết thúc switch trước khi đến nhãn tiếp theo.
2. Nếu bỏ break ở case 1 và ma = 1, chương trình in do, rồi chạy tiếp lệnh dưới các nhãn case 2 và case 3, in xanh và vang. switch không kiểm tra lại ma giữa các nhãn; break ở case 3 mới kết thúc switch.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-switch/)