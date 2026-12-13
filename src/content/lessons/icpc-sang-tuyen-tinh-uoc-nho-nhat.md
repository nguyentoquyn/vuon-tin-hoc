---
title: "Sàng tuyến tính lưu ước nguyên tố nhỏ nhất"
summary: "Tạo mỗi hợp số đúng một lần theo ước nguyên tố nhỏ nhất của nó."
grades: [12]
topic: "Sàng tuyến tính lưu ước nguyên tố nhỏ nhất"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","linear sieve","SPF"]
---

## Sau bài này

Tạo mỗi hợp số đúng một lần theo ước nguyên tố nhỏ nhất của nó.

## Ý tưởng và điều kiện áp dụng

Duyệt i từ 2. Nếu lp[i]=0, đặt lp[i]=i và thêm i vào danh sách nguyên tố. Với mỗi p trong danh sách tăng dần, tạo i·p khi tích không vượt N và p≤lp[i], rồi đặt lp[i·p]=p. Với mỗi hợp số m, đặt p là ước nguyên tố nhỏ nhất và i=m/p thì p≤lp[i], nên m được tạo đúng một lần. Tổng O(N) thời gian và bộ nhớ.

## Ví dụ có lời giải

i=3 có lp=3, tạo 6 bằng p=2 và 9 bằng p=3. i=4 có lp=2, tạo 8 với p=2 rồi dừng, nên không lặp tạo 12 bằng p=3.

## Cài đặt C++17

Trong hàm C++17, `n` là cận không âm và `n+1` phải vừa kiểu `int`. So sánh với `n / p` trước khi nhân.

```cpp
#include <vector>

std::vector<int> smallest_prime_factors(int n) {
    std::vector<int> smallest(n + 1);
    std::vector<int> primes;
    for (int value = 2; value <= n; ++value) {
        if (smallest[value] == 0) {
            smallest[value] = value;
            primes.push_back(value);
        }
        for (const int prime : primes) {
            if (prime > smallest[value] || value > n / prime) {
                break;
            }
            smallest[value * prime] = prime;
        }
    }
    return smallest;
}
```

## Luyện tập

1. lp[14] là gì?
2. Làm sao phân tích m≤N sau sàng?

## Đáp án

1. 2. Số 14 được tạo khi i=7 và p=2.
2. Lặp lấy lp[m] rồi chia m cho lp[m] đến khi còn 1.

Xem [phiếu tra nhanh](/cheatsheet/icpc-sang-tuyen-tinh-uoc-nho-nhat/).
