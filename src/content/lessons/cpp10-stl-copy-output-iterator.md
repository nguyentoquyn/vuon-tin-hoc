---
title: "C++17 – Sao chép vào đầu ra có đủ chỗ"
summary: "Chọn copy đè hoặc back_inserter nối thêm đúng với trạng thái đích."
grades: [10]
topic: "C++17 · thuật toán copy"
keywords: ["C++17", "STL", "copy", "back_inserter", "output iterator"]
---

## Mục tiêu

- Đảm bảo đích có chỗ khi ghi bằng begin().
- Dùng back_inserter để nối sau cả phần tử đã có.

## Giải thích

std::copy(first, last, out) ghi n giá trị qua output iterator bắt đầu tại out; thuật toán không tự tăng size của vector nếu out là dst.begin(). Muốn ghi đè, dst phải có ít nhất n phần tử đã tồn tại. Muốn nối thêm, dùng std::back_inserter(dst): mỗi lần gán nó gọi push_back, nên các phần tử hiện có của dst được giữ lại và kết quả nối ở cuối.

Không ghi vào begin() của vector rỗng. Nếu copy nhiều phần tử, thời gian O(n); khi back_inserter dùng trên vector, việc thêm cuối có chi phí khấu hao O(1) mỗi phần tử.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>

int main() {
    std::vector<int> a{2, 4, 6};
    std::vector<int> b{100};
    std::copy(a.begin(), a.end(), std::back_inserter(b));
    std::cout << b.size() << " " << b[0] << " " << b[3] << '\n';
}
~~~

b giữ 100 và nối thêm 2, 4, 6; size bằng 4. back_inserter vẫn nối sau phần tử cũ khi vector đích đã có dữ liệu.

## Luyện tập

1. Muốn copy ba số vào vector rỗng mà làm size tăng, nên dùng dst.begin() hay back_inserter(dst)?
2. Nếu dst đang có 100 và copy 2, 4, 6 qua back_inserter(dst), số 100 có mất không?

## Đáp án gợi ý

1. Dùng back_inserter(dst), vì nó gọi push_back để thêm từng phần tử.
2. Không. dst giữ 100 rồi nối thêm ba số, nên size mới bằng 4.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-copy-output-iterator/).
