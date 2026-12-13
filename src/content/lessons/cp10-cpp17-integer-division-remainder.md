---
title: "Chia nguyên và phần dư trong C++17"
summary: "Dùng / và % an toàn, kể cả trường hợp kết quả chia không biểu diễn được."
grades: [10]
topic: "C++17 · Chia và phần dư"
keywords: ["C++17", "chia nguyên", "phần dư", "undefined behavior", "giới hạn số nguyên"]
---

## Mục tiêu

- Dự đoán thương và phần dư có dấu trong C++17.
- Bảo vệ cả phép chia lẫn phép lấy dư trước các trường hợp không hợp lệ.

## Giải thích

Với phép chia số nguyên có dấu, C++17 làm tròn thương về 0. Khi phép toán hợp lệ, đẳng thức a = (a / b) × b + a % b vẫn đúng; phần dư có thể âm nếu a âm. Không được thực hiện phép chia hoặc lấy dư khi b bằng 0.

Còn một trường hợp nguy hiểm: nếu a là giá trị nhỏ nhất của kiểu signed và b = −1, thương toán học không biểu diễn được trong cùng kiểu. Khi đó cả / và % đều có hành vi không xác định. Vì vậy hãy kiểm tra hai điều kiện trước khi tính một trong hai kết quả.

Độ phức tạp của hai phép toán trên số nguyên có độ rộng cố định là O(1); cần O(1) bộ nhớ phụ.

## Ví dụ minh họa

Hàm trả false nếu thương hoặc phần dư không được định nghĩa theo giới hạn int; chỉ sau các kiểm tra mới thực hiện cả hai phép toán.

~~~cpp
#include <iostream>
#include <limits>

bool chiaDu(int a, int b, int& thuong, int& phanDu) {
    if (b == 0) return false;
    if (a == std::numeric_limits<int>::min() && b == -1) return false;
    thuong = a / b;
    phanDu = a % b;
    return true;
}

int main() {
    int q = 0, r = 0;
    if (chiaDu(-7, 3, q, r)) std::cout << q << " " << r << '\n';
}
~~~

Với −7 và 3, thương là −2, phần dư là −1. Hàm không thực hiện phép toán nguy hiểm cho INT_MIN và −1.

## Luyện tập

1. Trong C++17, −7 / 3 và −7 % 3 bằng bao nhiêu?
2. Vì sao cần chặn INT_MIN với −1 trước cả / lẫn %?

## Đáp án có giải thích

1. Thương −2, phần dư −1. Thương làm tròn về 0 và −7 = (−2) × 3 + (−1).
2. Thương toán học vượt miền int; khi thương không biểu diễn được, cả phép chia lẫn phép dư đều không xác định. Kiểm tra trước để không chạy phép toán đó.

[Ôn cheatsheet của bài](/cheatsheet/cp10-cpp17-integer-division-remainder/)
