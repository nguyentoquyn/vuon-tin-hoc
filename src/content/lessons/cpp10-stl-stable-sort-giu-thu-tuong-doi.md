---
title: "C++17 – Giữ thứ tự tương đối bằng stable_sort"
summary: "Dùng stable_sort khi phần tử bằng nhau cần giữ thứ tự đầu vào."
grades: [10]
topic: "C++17 · sắp xếp ổn định"
keywords: ["C++17", "STL", "stable_sort", "sort", "stability"]
---

## Mục tiêu
- Phân biệt sort và stable_sort.
- Nhận biết tiêu chí so sánh nào làm phần tử tương đương.

## Giải thích
std::stable_sort sắp xếp theo comparator và giữ nguyên thứ tự tương đối ban đầu giữa các phần tử mà comparator xem là tương đương. Ví dụ comparator chỉ so điểm; hai học sinh bằng điểm sẽ giữ thứ tự ban đầu. std::sort không có bảo đảm này. stable_sort thường cần O(n log n) so sánh và bộ nhớ phụ tuyến tính nếu có thể cấp phát; nếu thiếu bộ nhớ, chuẩn cho phép số phép so sánh tăng tới O(n log² n).

stable_sort dùng O(n log n) so sánh khi có đủ bộ nhớ phụ, tối đa O(n log² n) so sánh trong trường hợp thiếu bộ nhớ; bộ nhớ phụ có thể O(n).

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<std::pair<int, char>> a{{2, 'A'}, {1, 'B'}, {2, 'C'}};
    std::stable_sort(a.begin(), a.end(),
        [](const auto& x, const auto& y) { return x.first < y.first; });
    for (const auto& x : a) std::cout << x.second << " ";
}
~~~

Các phần tử có first bằng 2 là A và C. stable_sort giữ A trước C như trong đầu vào; B có khóa 1 chuyển lên đầu.

## Luyện tập
1. Theo comparator chỉ so first, hai cặp (3, X), (3, Y) có tương đương không?
2. Khi nào stable_sort đáng dùng thay vì sort?

## Đáp án gợi ý
1. Có. Comparator trả false ở cả hai chiều vì first đều bằng 3; stable_sort giữ X trước Y nếu đó là thứ tự đầu vào.
2. Khi cần giữ thứ tự ban đầu của các phần tử tương đương theo comparator, chẳng hạn đã sắp theo một tiêu chí phụ trước đó.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-stable-sort-giu-thu-tuong-doi/).
