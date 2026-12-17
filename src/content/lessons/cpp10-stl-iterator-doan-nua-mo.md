---
title: "C++17 – Hiểu đoạn iterator nửa mở"
summary: "Đọc quy ước [first, last) dùng chung cho thuật toán STL."
grades: [10]
topic: "C++17 · iterator và range"
keywords: ["C++17", "STL", "iterator", "half-open", "begin", "end"]
---

## Mục tiêu
- Giải thích vì sao end trỏ sau phần tử cuối.
- Tính số phần tử và xử lý đoạn rỗng.

## Giải thích
Phần lớn thuật toán STL nhận đoạn nửa mở [first, last): first trỏ phần tử đầu tiên được xét, last trỏ ngay sau phần tử cuối và không được giải tham chiếu. Đoạn rỗng được biểu diễn bằng first == last. Quy ước này cho phép viết end() trực tiếp mà không cần trỏ tới vị trí ngoài phạm vi rồi đọc nó. Khoảng cách của đoạn là số phần tử từ first tới last.

Với iterator truy cập ngẫu nhiên, tính khoảng cách O(1); với iterator tiến hoặc hai chiều, đi từ first tới last O(n).

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{4, 7, 9, 12};
    auto soLon = std::count_if(a.begin(), a.end(),
                               [](int x) { return x >= 9; });
    std::cout << soLon << "\n";
}
~~~

count_if xét cả bốn phần tử từ begin tới trước end. Giá trị end không phải phần tử thứ năm; đoạn chứa đúng size() phần tử.

## Luyện tập
1. Trong vector có bốn phần tử, đoạn [begin(), begin() + 2) chứa những vị trí nào?
2. Biểu thức first == last biểu diễn đoạn có bao nhiêu phần tử?

## Đáp án gợi ý
1. Chứa vị trí 0 và 1; iterator cuối là vị trí 2 nhưng không được tính.
2. Không phần tử nào, tức đoạn rỗng.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-iterator-doan-nua-mo/).
