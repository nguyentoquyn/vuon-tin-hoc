---
title: "C++17 – Duyệt dữ liệu ở chế độ chỉ đọc với const_iterator"
summary: "Duyệt chỉ đọc và hạn chế sửa phần tử qua iterator."
grades: [10]
topic: "C++17 · iterator và const"
keywords: ["C++17", "STL", "const_iterator", "cbegin", "read-only"]
---

## Mục tiêu
- Dùng cbegin/cend cho lần duyệt chỉ đọc.
- Phân biệt iterator có thể sửa với const_iterator.

## Giải thích
Container cbegin() và cend() trả const_iterator, kể cả khi container gốc không khai báo const. Giải tham chiếu const_iterator cho giá trị chỉ đọc qua iterator đó; nó vẫn có thể quan sát container, không phải bản sao. Nếu cần sửa mapped value hoặc phần tử, dùng iterator không const và bảo đảm container không const. const_iterator không cho phép sửa trực tiếp, nhưng cũng không ngăn một bí danh không const khác sửa cùng dữ liệu.

Lấy cbegin/cend O(1); duyệt n phần tử O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{5, 10, 15};
    for (auto it = v.cbegin(); it != v.cend(); ++it)
        std::cout << *it << " ";
}
~~~

Vòng lặp chỉ đọc giá trị. Gán *it = 20 sẽ không biên dịch vì *it là tham chiếu const.

## Luyện tập
1. v.cbegin() trả iterator có thể sửa phần tử qua *it không?
2. Lấy cbegin/cend có sao chép container không?

## Đáp án gợi ý
1. Không, nó trả const_iterator nên giá trị được xem là chỉ đọc qua iterator đó.
2. Không. Chúng trả iterator O(1) tới dữ liệu hiện có.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-const-iterator-cbegin/).
