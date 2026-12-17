---
title: "C++17 – Chọn thao tác theo loại iterator"
summary: "Hiểu vector hỗ trợ nhảy trực tiếp còn map chỉ đi từng bước."
grades: [10]
topic: "C++17 · loại iterator"
keywords: ["C++17", "STL", "iterator category", "random access", "map"]
---

## Mục tiêu
- Phân biệt iterator truy cập ngẫu nhiên và iterator hai chiều.
- Không giả định mọi iterator hỗ trợ phép cộng số nguyên.

## Giải thích
Iterator vector là random-access iterator nên hỗ trợ it + k và hiệu last - first với chi phí hằng số. Iterator map là bidirectional: có thể ++ và --, nhưng không hỗ trợ it + k hoặc last - first. std::next(it, k) hoạt động với iterator tiến, song với map phải đi từng bước; API tổng quát không tự biến cấu trúc cây thành mảng. Chọn thao tác dựa vào category thay vì thử toán tử không được hỗ trợ.

Nhảy k vị trí trên vector O(1); std::next trên iterator map cần O(k).

## Ví dụ
~~~cpp
#include <iostream>
#include <iterator>
#include <map>
#include <vector>

int main() {
    std::vector<int> v{2, 4, 6, 8};
    std::cout << *(v.begin() + 2) << "\n";
    std::map<int, int> m{{1, 10}, {3, 30}, {8, 80}};
    auto it = m.begin();
    std::advance(it, 2);
    std::cout << it->first << "\n";
}
~~~

v.begin() + 2 hợp lệ vì vector có random-access iterator. map cần std::advance để tiến qua hai nút; phép cộng trực tiếp với map iterator không hợp lệ.

## Luyện tập
1. Có thể viết m.begin() + 2 với std::map không?
2. Trên vector, std::next(it, 100) có cần đi qua 100 bước không?

## Đáp án gợi ý
1. Không. map chỉ có iterator hai chiều; dùng std::next hoặc std::advance để đi từng bước.
2. Không nhất thiết; random-access iterator cho phép nhảy O(1).

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-iterator-category-truy-cap/).
