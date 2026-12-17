---
title: "C++17 – Chọn phần tử thứ k bằng nth_element"
summary: "Đặt đúng phần tử ở hạng k mà không sắp cả dãy."
grades: [10]
topic: "C++17 · chọn phần tử"
keywords: ["C++17", "STL", "nth_element", "median", "selection"]
---

## Mục tiêu
- Xác định nth iterator và điều kiện hai phía sau phân hoạch.
- Không coi hai đoạn kết quả là đã sắp xếp.

## Giải thích
std::nth_element(first, nth, last) hoán đổi phần tử để phần tử tại nth là phần tử sẽ đứng ở vị trí đó nếu sắp toàn bộ theo comparator. Các phần tử trước nth không lớn hơn phần tử tại nth theo thứ tự dùng, và phần tử sau không nhỏ hơn; mỗi nửa không được sắp xếp. nth có thể nằm trong [first, last], kể cả last. Nếu nth == last, không có phần tử nào được chọn tại vị trí đó; muốn đọc phần tử được chọn thì cần nth < last. Hạng k bắt đầu từ 0 dùng nth = begin() + k.

C++17 bảo đảm trung bình tuyến tính O(n) phép so sánh; không bảo đảm hai đoạn đã sắp xếp.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{9, 2, 7, 4, 5, 1};
    auto nth = a.begin() + 2;
    std::nth_element(a.begin(), nth, a.end());
    std::cout << *nth << "\n";
}
~~~

Phần tử tại hạng 2 sau sắp tăng là 4. Dãy bên trái và bên phải có thể chưa được sắp.

## Luyện tập
1. nth = end() có chọn ra được một giá trị để đọc không?
2. Sau nth_element, có thể đọc các phần trước nth theo thứ tự tăng không?

## Đáp án gợi ý
1. Không. nth == end() là hợp lệ nhưng không chỉ vị trí một phần tử; không được giải tham chiếu end().
2. Không. Chỉ có quan hệ phân hoạch quanh nth; mỗi nửa chưa được sắp xếp.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-nth-element-chon-phan-tu/).
