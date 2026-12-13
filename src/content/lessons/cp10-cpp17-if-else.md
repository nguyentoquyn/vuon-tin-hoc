---
title: "Rẽ nhánh với if và else trong C++17"
summary: "Viết nhánh điều kiện, ghép biểu thức Boolean và xử lý đúng các trường hợp biên."
grades: [10]
topic: "C++17 · Điều kiện"
keywords: ["C++17", "if", "else", "điều kiện", "Boolean"]
---

## Mục tiêu

- Chọn nhánh theo một điều kiện đúng hoặc sai.
- Phân biệt phép so sánh với phép gán và kiểm tra đầu mút.

## Giải thích

`if` chạy khối lệnh khi điều kiện đúng; `else if` xét trường hợp tiếp theo, còn `else` xử lý mọi trường hợp còn lại. Dùng `{}` quanh từng nhánh để nhìn rõ lệnh nào được thực hiện.

Phép so sánh gồm `<`, `<=`, `>`, `>=`, `==`, `!=`. Ghép điều kiện bằng `&&` (và), `||` (hoặc), `!` (phủ định). Viết `==` khi kiểm tra bằng; dấu `=` gán giá trị.

## Ví dụ minh họa

Phân loại x thành dương, 0 hoặc âm. Khi x bằng 0, nhánh giữa bắt trường hợp riêng thay vì gộp nhầm vào số âm.

~~~cpp
#include <iostream>

int main() {
    int x;
    std::cin >> x;
    if (x > 0) {
        std::cout << "duong\n";
    } else if (x == 0) {
        std::cout << "khong\n";
    } else {
        std::cout << "am\n";
    }
    return 0;
}
~~~

## Luyện tập

1. Nhánh nào chạy nếu x = 0?
2. Viết điều kiện để x nằm trong đoạn đóng [10, 20].

### Đáp án có giải thích

1. `else if (x == 0)` chạy: điều kiện đầu sai, điều kiện giữa đúng.
2. Dùng `x >= 10 && x <= 20`. Cả hai đầu mút đều được nhận, nên mỗi so sánh dùng dấu `<=` hoặc `>=`.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-if-else/)