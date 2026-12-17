---
title: "C++17 – Xáo trộn dãy bằng shuffle"
summary: "Dùng bộ sinh số giả ngẫu nhiên chuẩn thay cho hoán đổi tùy tiện."
grades: [10]
topic: "C++17 · thuật toán ngẫu nhiên"
keywords: ["C++17", "STL", "shuffle", "mt19937", "random"]
---

## Mục tiêu
- Truyền engine số ngẫu nhiên cho std::shuffle.
- Phân biệt seed tái lập với cùng kết quả trên mọi thư viện.

## Giải thích
std::shuffle(first, last, engine) hoán vị đều theo cách dùng bộ sinh số giả ngẫu nhiên. Dùng engine như std::mt19937 từ <random>, gieo seed một lần rồi truyền engine vào. Cùng seed làm engine sinh cùng chuỗi số, thuận tiện tái lập trong cùng môi trường; chi tiết cách thuật toán ánh xạ số ngẫu nhiên sang hoán vị có thể khác giữa thư viện, nên không cam kết chuỗi hoán vị giống hệt trên mọi hiện thực.

shuffle thực hiện O(n) bước hoán đổi cho n phần tử; engine cần được khởi tạo một lần và tái sử dụng.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <random>
#include <vector>

int main() {
    std::vector<int> a{1, 2, 3, 4, 5};
    std::mt19937 rng(42);
    std::shuffle(a.begin(), a.end(), rng);
    for (int x : a) std::cout << x << " ";
}
~~~

Engine có seed cố định để kết quả có thể tái lập trong cùng thư viện và môi trường. Thứ tự có thể khác giữa các triển khai chuẩn khác nhau.

## Luyện tập
1. Muốn thử lặp lại cùng chuỗi số ngẫu nhiên trong một môi trường, có thể cố định seed như thế nào?
2. shuffle trên n phần tử cần độ phức tạp nào?

## Đáp án gợi ý
1. Khởi tạo engine một lần với seed cố định, ví dụ std::mt19937 rng(42).
2. O(n) bước hoán vị.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-shuffle-hoan-vi-ngau-nhien/).
