---
title: "Thứ tự phép toán và dấu ngoặc trong C++17"
summary: "Tính đúng biểu thức số học bằng thứ tự ưu tiên, chia nguyên và dấu ngoặc."
grades: [10]
topic: "C++17 · Biểu thức và toán tử"
keywords: ["C++17", "toán tử", "ưu tiên phép toán", "chia nguyên"]
---

## Mục tiêu

- Tính biểu thức theo thứ tự ưu tiên và tính kết hợp.
- Dùng dấu ngoặc để thể hiện rõ phần cần tính trước.

## Giải thích

Phép nhân, chia và chia dư được thực hiện trước cộng, trừ. Các toán tử cùng mức thường tính từ trái sang phải. Dấu ngoặc làm rõ thứ tự cần thực hiện. `=` gán, còn `==` so sánh bằng.

Khi hai toán hạng của `/` là số nguyên, kết quả cũng là số nguyên và phần lẻ bị bỏ theo hướng về 0. Toán tử `%` cho phần dư. Không chia hay lấy dư cho 0.

## Ví dụ minh họa

Với a = 7 và b = 3, `a + b * 2` bằng 13, còn `(a + b) * 2` bằng 20. `a / b` là chia nguyên nên cho 2.

~~~cpp
#include <iostream>

int main() {
    int a = 7, b = 3;
    std::cout << a + b * 2 << '\n';
    std::cout << (a + b) * 2 << '\n';
    std::cout << a / b << ' ' << a % b << '\n';
    return 0;
}
~~~

## Luyện tập

1. Tính `18 - 6 / 2 * 3` theo thứ tự toán tử C++.
2. Với `int x = 5, y = 2`, `x / y` và `x % y` lần lượt bằng bao nhiêu?

### Đáp án có giải thích

1. Chia và nhân từ trái sang phải: 6 / 2 = 3, 3 × 3 = 9, rồi 18 − 9 = 9.
2. Lần lượt là 2 và 1: 5 chia nguyên cho 2 được 2, dư 1.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-operator-precedence/)