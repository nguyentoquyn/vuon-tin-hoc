---
title: "Tính tổng đoạn bằng mảng tổng tiền tố"
summary: "Tiền xử lý tổng đầu dãy để trả lời nhanh nhiều truy vấn tổng trên đoạn liên tiếp."
grades: [10]
topic: "C++17 · Tổng tiền tố"
keywords: ["C++17", "tổng tiền tố", "prefix sum", "truy vấn đoạn", "long long"]
---

## Mục tiêu

- Xây dựng tổng tiền tố với chỉ số bắt đầu từ 1.
- Trả tổng đoạn đóng [l, r] bằng một phép trừ.

## Giải thích

Đặt `p[0] = 0`, rồi `p[i] = p[i-1] + a[i]` với dãy được lưu chỉ số từ 1. Khi đó `p[i]` là tổng của i phần tử đầu. Tổng đoạn đóng [l, r] bằng `p[r] - p[l-1]`; phần trước l bị loại khỏi tổng tiền tố đến r.

Tính p mất O(n), mỗi truy vấn O(1), bộ nhớ O(n). Dùng long long nếu tổng có thể vượt int. Công thức yêu cầu `1 <= l <= r <= n`; dãy rỗng không có truy vấn đoạn hợp lệ.

## Ví dụ minh họa

Với a = [2, 5, 1, 4], p = [0, 2, 7, 8, 12]. Tổng đoạn vị trí 2 đến 4 là p[4] − p[1] = 12 − 2 = 10.

~~~cpp
#include <iostream>
#include <vector>

int main() {
    int n, q;
    std::cin >> n >> q;
    std::vector<long long> p(n + 1, 0);
    for (int i = 1; i <= n; ++i) {
        long long x;
        std::cin >> x;
        p[i] = p[i - 1] + x;
    }
    while (q--) {
        int l, r;
        std::cin >> l >> r;
        std::cout << p[r] - p[l - 1] << '\n';
    }
}
~~~

## Luyện tập

1. Với p = [0, 2, 7, 8, 12], tính tổng vị trí 2..3.
2. Vì sao công thức dùng `p[l - 1]` thay vì `p[l]`?

### Đáp án có giải thích

1. p[3] − p[1] = 8 − 2 = 6, đúng bằng 5 + 1.
2. p[l−1] chỉ chứa các phần tử nằm trước đoạn. Trừ nó khỏi p[r] sẽ giữ lại a[l] đến a[r], còn trừ p[l] sẽ bỏ luôn a[l].

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-prefix-sums/)