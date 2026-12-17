---
title: "C++17 – Chuẩn hóa phần dư âm an toàn"
summary: "Đưa phần dư về [0, mod) và không để phép nhân tràn trước modulo."
grades: [10]
topic: "C++17 · số học modulo"
keywords: ["C++17", "STL", "modulo", "remainder", "overflow"]
---

## Mục tiêu
- Chuẩn hóa phần dư cho mod dương.
- Phân biệt lấy phần dư sau khi nhân với ngăn tràn tích.

## Giải thích
Trong C++, phép % với số âm có thể cho phần dư âm. Nếu mod > 0, đặt r = a % mod rồi nếu r < 0 thì cộng mod để đưa kết quả vào [0, mod). Cách này tránh biểu thức (a % mod + mod) % mod có thể tràn khi mod lớn. Lấy tích rồi mới chia dư không ngăn tràn xảy ra trước đó; chỉ nhân trực tiếp nếu đã chứng minh tích nằm trong kiểu. Với số lớn hơn, cần thuật toán nhân modulo phù hợp với giới hạn và compiler.

Chuẩn hóa một phần dư là O(1). Phép nhân số nguyên O(1) theo mô hình từ vựng, nhưng chỉ đúng nếu tích biểu diễn được trong kiểu.

## Ví dụ
~~~cpp
#include <iostream>

int main() {
    long long a = -17;
    long long mod = 5;
    long long r = a % mod;
    if (r < 0) r += mod;
    std::cout << r << "\n";
}
~~~

-17 % 5 cho -2 trong C++; cộng 5 đưa r về 3, thỏa 0 ≤ r < 5. Điều kiện mod > 0 là cần thiết.

## Luyện tập
1. Với a = -17 và mod = 5, phần dư chuẩn hóa là bao nhiêu?
2. Nếu a và b gần giới hạn long long, tính (a * b) % mod có tự an toàn vì cuối cùng chia dư không?

## Đáp án gợi ý
1. 3, vì -17 = (-4) × 5 + 3 và 3 thuộc [0, 5).
2. Không. Tích a*b được tính trước modulo và có thể tràn; phải chứng minh tích nằm trong miền hoặc dùng nhân modulo an toàn.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-modulo-am-va-tich-an-toan/).
