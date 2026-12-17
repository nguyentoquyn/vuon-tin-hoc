---
title: "C++17 – Chọn kiểu dữ liệu để tính tổng với std::accumulate"
summary: "Truyền giá trị khởi đầu đúng kiểu để tránh cộng tràn int."
grades: [10]
topic: "C++17 · numeric utilities"
keywords: ["C++17", "STL", "accumulate", "numeric", "overflow"]
---

## Mục tiêu
- Hiểu kiểu accumulator được xác định từ đối số khởi đầu.
- Dùng 0LL khi tổng cần giữ miền long long.

## Giải thích
std::accumulate(first, last, init) từ <numeric> bắt đầu bằng init rồi lần lượt cộng mỗi phần tử vào accumulator. Kiểu accumulator xuất phát từ kiểu init, không tự đổi sang kiểu rộng hơn chỉ vì phần tử có thể lớn. Nếu truyền số 0 kiểu int, tổng trung gian có thể tràn int; dùng 0LL để chọn long long khi giới hạn bài yêu cầu. Việc đổi kiểu không thay thế cho việc chứng minh tổng nằm trong miền kiểu đó.

Với n phần tử và phép cộng O(1), accumulate cần O(n) thời gian và O(1) bộ nhớ phụ.

## Ví dụ
~~~cpp
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> a{1000000000, 1000000000, 1000000000};
    long long tong = std::accumulate(a.begin(), a.end(), 0LL);
    std::cout << tong << "\n";
}
~~~

Giá trị khởi đầu 0LL làm accumulator là long long; tổng 3 tỉ vượt miền int 32-bit nhưng nằm trong miền long long.

## Luyện tập
1. Nếu vector<int> có nhiều số và accumulate được gọi với init là 0, kiểu tổng là int hay long long?
2. Với n phần tử, tổng tuyến tính bằng accumulate có độ phức tạp nào?

## Đáp án gợi ý
1. Kiểu accumulator là int theo kiểu đối số khởi đầu. Nên dùng 0LL nếu tổng có thể vượt miền int.
2. O(n) thời gian và O(1) bộ nhớ phụ.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-accumulate-kieu-ket-qua/).
