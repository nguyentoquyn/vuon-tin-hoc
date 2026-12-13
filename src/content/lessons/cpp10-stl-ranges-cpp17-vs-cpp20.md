---
title: "Range trong C++17 và giới hạn std::ranges"
summary: "Duyệt range với C++17 mà không dùng API chỉ xuất hiện từ C++20."
grades: [10]
topic: "C++17 · range và tương thích chuẩn"
keywords: ["C++17", "STL", "range", "C++20", "ranges"]
---

## Mục tiêu
- Dùng range-based for và template để nhận container C++17.
- Nhận biết std::ranges không thuộc C++17.

## Giải thích
Trong C++17, range-based for và cặp begin/end của container là cách chuẩn để duyệt một range. Có thể viết hàm template nhận container bất kỳ có hỗ trợ begin/end mà không cần khai báo tên kiểu cụ thể. Thư viện std::ranges cùng các thuật toán ranges thuộc C++20, nên mã gọi std::ranges::sort không phải mã C++17. Khi biên dịch contest với -std=c++17, dùng std::sort(v.begin(), v.end()) hoặc vòng range-based for.

Hàm ví dụ duyệt n phần tử nên O(n); yêu cầu của template là kiểu có begin/end và giá trị có thể cộng.

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

template <class Range>
int tong(const Range& r) {
    int s = 0;
    for (const auto& x : r) s += x;
    return s;
}

int main() {
    std::vector<int> a{2, 5, 8};
    std::cout << tong(a) << "\n";
}
~~~

Template dùng được với vector và nhiều container/range C++17 có thể duyệt bằng range-based for. Nó không dùng concepts hay std::ranges của C++20.

## Luyện tập
1. std::ranges::sort(v) có thuộc thư viện chuẩn C++17 không?
2. Hàm template tong phải duyệt n phần tử. Độ phức tạp thời gian là gì?

## Đáp án gợi ý
1. Không. std::ranges và thuật toán ranges được đưa vào C++20; với C++17 dùng std::sort(v.begin(), v.end()).
2. O(n), vì mỗi phần tử được đọc và cộng một lần.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-ranges-cpp17-vs-cpp20/).
