---
title: "Viết chương trình thi đấu tương thích C++17"
summary: "Khai báo đúng header, dùng namespace rõ ràng và bật cảnh báo biên dịch."
grades: [10]
topic: "C++17 · vệ sinh mã contest"
keywords: ["C++17", "STL", "header", "compiler warnings"]
---

## Mục tiêu
- Nạp header chuẩn cho từng API được dùng.
- Dùng lệnh biên dịch có chuẩn và cảnh báo để bắt lỗi sớm.

## Giải thích
Mỗi API cần header chuẩn của nó: vector trong <vector>, sort trong <algorithm>, accumulate trong <numeric>. Không dựa vào việc một header khác vô tình kéo theo khai báo cần thiết. Một số compiler GCC cung cấp <bits/stdc++.h>, nhưng đây không phải header chuẩn C++ nên không portable. Dùng std:: rõ ràng hoặc using có phạm vi nhỏ. Biên dịch với -std=c++17 -Wall -Wextra -pedantic giúp phát hiện nhiều lỗi và giả định không chuẩn.

Header không đổi độ phức tạp thuật toán khi chạy; chúng làm chương trình khai báo đúng giao diện chuẩn và kiểm tra được trên môi trường mục tiêu.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{5, 1, 4};
    std::sort(a.begin(), a.end());
    for (int x : a) std::cout << x << '\n';
}
~~~

Ví dụ chỉ nạp header cần cho vector, sort và iostream. Có thể kiểm tra bằng g++ -std=c++17 -Wall -Wextra -pedantic main.cpp.

## Luyện tập
1. std::sort thuộc header chuẩn nào?
2. Vì sao không nên dựa vào <bits/stdc++.h> khi viết mã portable C++17?

## Đáp án gợi ý
1. <algorithm>.
2. Đây là header tiện ích riêng của một số compiler, không thuộc chuẩn C++; môi trường khác có thể không có nó.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-contest-header-chuan-cpp17/).
