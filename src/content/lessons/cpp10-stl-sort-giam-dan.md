---
title: "C++17 – Sắp xếp giảm dần với comparator"
summary: "Dùng greater hoặc lambda để đảo hướng thứ tự của std::sort."
grades: [10]
topic: "C++17 · sắp xếp"
keywords: ["C++17", "STL", "sort", "greater", "descending"]
---

## Mục tiêu
- Sắp xếp dãy theo thứ tự giảm dần.
- Chọn comparator nghiêm ngặt và nêu chi phí.

## Giải thích
std::sort(first, last) sắp xếp tăng dần theo operator< mặc định. Truyền std::greater<int>{} để có thứ tự giảm dần hoặc lambda x > y. Comparator vẫn phải là quan hệ nghiêm ngặt. std::sort không bảo đảm giữ thứ tự tương đối của các phần tử bằng nhau; nếu cần tính ổn định, dùng stable_sort. Với vector, các iterator ngẫu nhiên phù hợp trực tiếp.

std::sort được bảo đảm O(n log n) phép so sánh. API không bảo đảm ổn định; nếu cần giữ thứ tự tương đương, dùng stable_sort.

## Ví dụ
~~~cpp
#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{4, 9, 2, 9};
    std::sort(a.begin(), a.end(), std::greater<int>{});
    for (int x : a) std::cout << x << " ";
}
~~~

Dãy được sắp thành 9, 9, 4, 2. Hai số 9 bằng nhau; sort không cam kết giữ vị trí tương đối ban đầu giữa các giá trị tương đương.

## Luyện tập
1. Với dãy 1, 4, 2, dùng greater sẽ in theo thứ tự nào?
2. Nếu comparator return x >= y, có bảo đảm đúng không?

## Đáp án gợi ý
1. 4, 2, 1 theo thứ tự giảm dần.
2. Không. Khi x == y, comparator trả true, vi phạm thứ tự nghiêm ngặt. Dùng greater hoặc x > y.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-sort-giam-dan/).
