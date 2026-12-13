---
title: "Thử ước an toàn tới gần giới hạn long long"
summary: "Kiểm tra nguyên tố bằng phép chia an toàn và chú ý chi phí với số lớn."
grades: [10]
topic: "C++17 · Kiểm tra nguyên tố và giới hạn số"
keywords: ["C++17", "số nguyên tố", "long long", "tránh tràn", "ước thử"]
---

## Mục tiêu

- Xử lý riêng n nhỏ hơn 2 và số chẵn.
- Dùng điều kiện thử ước không nhân hai số gần giới hạn kiểu.

## Giải thích

Nếu n = a × b là hợp số thì ít nhất một ước không lớn hơn căn bậc hai của n. Điều kiện d <= n / d kiểm tra giới hạn này mà không tính d × d; phép nhân đó có thể tràn long long. Sau khi loại số chẵn, chỉ cần thử các ước lẻ.

Cách này dùng O(1) bộ nhớ và O(√n) phép thử trong trường hợp xấu. Nó an toàn về tràn cho long long dương, nhưng có thể quá chậm với một số nguyên tố rất lớn gần LLONG_MAX vì căn bậc hai vẫn có hàng tỉ giá trị. Giới hạn thời gian của đề vẫn phải được cân nhắc.

## Ví dụ minh họa

LLONG_MAX là giá trị lớn nhất của long long. Hàm không nhân d × d; ví dụ này dừng tại 7 vì LLONG_MAX chia hết cho 7.

~~~cpp
#include <iostream>
#include <limits>

bool laNguyenTo(long long n) {
    if (n < 2) return false;
    if (n % 2 == 0) return n == 2;
    for (long long d = 3; d <= n / d; d += 2) {
        if (n % d == 0) return false;
    }
    return true;
}

int main() {
    long long n = std::numeric_limits<long long>::max();
    std::cout << laNguyenTo(n) << '\n';
}
~~~

Kết quả là 0 vì giá trị lớn nhất của long long chia hết cho 7. Điều kiện n / d giữ phép kiểm tra trong miền số nguyên.

## Luyện tập

1. Hàm trả gì cho LLONG_MAX, và ước nào đủ để kết luận?
2. Vì sao dùng d <= n / d an toàn hơn d * d <= n?

## Đáp án có giải thích

1. Trả false; 7 là ước của LLONG_MAX nên số đó hợp thành.
2. Phép nhân d × d có thể vượt miền long long trước khi so sánh. Phép chia n / d không tạo tích lớn và giới hạn đúng khi d dương.

[Ôn cheatsheet của bài](/cheatsheet/cp10-cpp17-primality-check/)
