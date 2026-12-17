---
title: "C++17 – Tìm vị trí nhỏ nhất và lớn nhất cùng lúc"
summary: "Dùng minmax_element rồi kiểm tra range rỗng trước khi giải tham chiếu."
grades: [10]
topic: "C++17 · thuật toán phần tử cực trị"
keywords: ["C++17", "STL", "minmax_element", "iterator", "range"]
---

## Mục tiêu
- Nhận hai iterator do minmax_element trả về.
- Không đọc iterator end khi đoạn rỗng.

## Giải thích
std::minmax_element(first, last) trả pair gồm iterator tới phần tử nhỏ nhất và lớn nhất theo comparator. Với đoạn không rỗng, kết quả giúp lấy cả hai cực trị trong một lượt thay vì gọi min_element và max_element riêng. Nếu đoạn rỗng, cả hai iterator là last; không được giải tham chiếu. Nếu có nhiều cực tiểu, iterator kết quả trỏ cực tiểu đầu tiên; nếu có nhiều cực đại, nó trỏ cực đại cuối cùng.

minmax_element dùng tối đa khoảng 3n/2 phép so sánh, nên thời gian O(n), bộ nhớ phụ O(1).

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{3, 11, 3, 11, 6};
    auto [nho, lon] = std::minmax_element(a.begin(), a.end());
    if (nho != a.end())
        std::cout << *nho << " " << *lon << "\n";
}
~~~

Kết quả là 3 và 11; nho trỏ tới số 3 đầu tiên ở vị trí 0, còn lon trỏ tới số 11 cuối cùng ở vị trí 3.

## Luyện tập
1. minmax_element trên một đoạn rỗng trả iterator nào?
2. Dãy 3, 11, 3, 11 có nhiều cực trị. minmax_element chọn lần xuất hiện nào?

## Đáp án gợi ý
1. Cả iterator nhỏ nhất và lớn nhất đều bằng last; không được giải tham chiếu.
2. Nó trả iterator tới cực tiểu đầu tiên (vị trí 0) và cực đại cuối cùng (vị trí 3).

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-minmax-element-vi-tri-cuc-tri/).
