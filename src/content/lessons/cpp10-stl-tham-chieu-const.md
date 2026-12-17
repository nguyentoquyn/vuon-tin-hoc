---
title: "C++17 – Truyền vector lớn bằng const reference"
summary: "Đọc vector trong hàm mà không tạo bản sao và không cho phép sửa."
grades: [10]
topic: "C++17 · tham số hàm và STL"
keywords: ["C++17", "STL", "vector", "const reference", "hiệu năng"]
---

## Mục tiêu
- Giải thích vì sao tham số const reference tránh sao chép.
- Giữ cam kết chỉ đọc trong thân hàm.

## Giải thích
Tham số vector<T> a theo giá trị tạo bản sao khi truyền một vector lvalue. Khi hàm chỉ cần đọc, dùng const std::vector<T>& a để nhận tham chiếu chỉ đọc tới vector hiện có. Dấu & tránh sao chép container, còn const ngăn hàm thay đổi phần tử thông qua tham số này. Tham chiếu không kéo dài vòng đời của đối tượng; vì thế không trả về hay lưu một tham chiếu nếu vector gốc có thể bị hủy.

Tạo tham số const reference có chi phí O(1); các phép đọc trong hàm tùy số phần tử được duyệt. Nếu duyệt toàn dãy, tổng vẫn O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

long long tong(const std::vector<int>& a) {
    long long s = 0;
    for (int x : a) s += x;
    return s;
}

int main() {
    const std::vector<int> a{5, 10, 15};
    std::cout << tong(a) << "\n";
}
~~~

Hàm tong nhận tham chiếu const tới a và duyệt mỗi phần tử một lần. Nó không tạo vector thứ hai; tổng là 30.

## Luyện tập
1. Hàm chỉ tính số phần tử nhưng nhận vector<int> a theo giá trị thì có thể phát sinh việc gì không cần thiết?
2. Vì sao tham số là const vector<int>& không nên được lưu làm tham chiếu lâu dài sau khi hàm kết thúc?

## Đáp án gợi ý
1. Có thể sao chép toàn vector O(n) dù hàm chỉ cần đọc. Dùng const vector<int>& nếu không cần bản riêng.
2. Đối tượng gốc có thể bị hủy hoặc đổi vòng đời; tham chiếu lưu lại khi đó treo. Hàm chỉ nên dùng tham chiếu trong thời gian đối tượng còn sống.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-tham-chieu-const/).
