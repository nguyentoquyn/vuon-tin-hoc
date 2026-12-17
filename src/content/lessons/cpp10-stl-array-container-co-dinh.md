---
title: "C++17 – Dùng std::array cho dãy cố định"
summary: "Chọn std::array khi số phần tử được biết ngay lúc biên dịch."
grades: [10]
topic: "C++17 · array"
keywords: ["C++17", "STL", "array", "kích thước cố định"]
---

## Mục tiêu
- Phân biệt std::array với C array và vector.
- Dùng size, at và vòng lặp trên một dãy có độ dài cố định.

## Giải thích
std::array<T, N> là container chuẩn có đúng N phần tử, với N là hằng số khi biên dịch. Nó giữ phần tử liền nhau như một dãy cố định, cung cấp size(), begin(), end(), at() và các thuật toán STL có thể dùng. Khác vector, std::array không tăng hoặc giảm kích thước khi chạy. Khác C array, nó có giao diện container nhất quán và có thể được gán hoặc truyền như một đối tượng.

Truy cập theo chỉ số O(1); duyệt N phần tử O(N). Bộ nhớ cho các giá trị là O(N), không cần cấp phát động riêng cho kích thước container.

## Ví dụ
~~~cpp
#include <array>
#include <iostream>

int main() {
    std::array<int, 4> muc{{7, 3, 9, 5}};
    std::cout << muc.size() << " " << muc.at(2) << "\n";
}
~~~

muc có đúng bốn số; at(2) đọc số 9. N là 4 cố định trong kiểu std::array<int, 4>.

## Luyện tập
1. Có thể dùng std::array<int, n> với n chỉ được nhập lúc chương trình chạy trong C++17 không?
2. Duyệt hết std::array<T, N> tốn bao nhiêu thời gian?

## Đáp án gợi ý
1. Không. Độ dài N là tham số kiểu phải được biết khi biên dịch. Nếu số lượng chỉ biết lúc chạy, vector thường phù hợp hơn.
2. O(N), vì mỗi trong N phần tử được thăm một lần.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-array-container-co-dinh/).
