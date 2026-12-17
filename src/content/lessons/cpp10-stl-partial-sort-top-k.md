---
title: "C++17 – Lấy k phần tử nhỏ nhất bằng partial_sort"
summary: "Sắp phần đầu k phần tử mà không cần sắp toàn bộ dãy."
grades: [10]
topic: "C++17 · thuật toán sắp xếp"
keywords: ["C++17", "STL", "partial_sort", "top-k", "sort"]
---

## Mục tiêu
- Dùng middle xác định số phần tử cần chọn.
- Không giả định phần đuôi đã được sắp xếp.

## Giải thích
partial_sort(first, middle, last) đặt các middle − first phần tử nhỏ nhất vào đầu đoạn và sắp phần đầu đó. Phần còn lại sau middle không được sắp xếp và thứ tự không xác định theo yêu cầu của bài. Nếu chỉ cần k phần tử đầu có thứ tự, thuật toán có thể tiết kiệm hơn sort cả n phần tử. k = 0 tạo phần đầu rỗng; middle phải nằm trong đoạn.

Với n phần tử và k phần đầu cần sắp, partial_sort có độ phức tạp O(n log(k + 1)) với k >= 1; khi k = 0, đầu ra được chọn rỗng và không cần sắp phần tử nào.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{9, 4, 7, 1, 8, 2};
    std::partial_sort(a.begin(), a.begin() + 3, a.end());
    for (int i = 0; i < 3; ++i) std::cout << a[i] << " ";
}
~~~

Ba phần tử nhỏ nhất được sắp ở đầu: 1, 2, 4. Các phần tử phía sau không được bảo đảm theo thứ tự.

## Luyện tập
1. Với n = 1000 và k = 5, mục tiêu partial_sort khác sort ở điểm nào?
2. Nếu middle bằng last, partial_sort yêu cầu gì?

## Đáp án gợi ý
1. partial_sort chỉ sắp năm phần tử nhỏ nhất ở đầu, không sắp phần đuôi; sort sắp cả 1000 phần tử.
2. k bằng n nên toàn bộ đoạn được sắp như sort về kết quả; chi phí O(n log n).

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-partial-sort-top-k/).
