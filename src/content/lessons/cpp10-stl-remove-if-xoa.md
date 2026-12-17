---
title: "C++17 – Xóa theo điều kiện với remove_if"
summary: "Kết hợp thuật toán remove_if và vector::erase để xóa thật các phần tử."
grades: [10]
topic: "C++17 · thuật toán và vector"
keywords: ["C++17", "STL", "remove_if", "erase", "vector"]
---

## Mục tiêu
- Phân biệt dồn phần tử với xóa khỏi kích thước container.
- Viết mẫu xóa các phần tử thỏa một điều kiện.

## Giải thích
std::remove_if không tự gọi vector::erase. Nó dồn các phần tử không bị loại lên đầu đoạn và trả iterator tới vị trí kết thúc mới; vùng phía sau tới end() vẫn thuộc vector nhưng không nên dùng giá trị trong đó. Muốn giảm size thật, gọi erase(newEnd, v.end()). Đây thường được gọi là mẫu erase-remove. Với predicate tuyến tính theo phần tử, cả quá trình có độ phức tạp O(n).

remove_if kiểm tra n phần tử O(n); erase phần đuôi không phải dịch lại các phần tử giữ lại, nên tổng thể O(n) cộng chi phí di chuyển phần tử còn sống.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{3, 8, 5, 12, 7};
    auto ketThuc = std::remove_if(v.begin(), v.end(),
        [](int x) { return x % 2 == 0; });
    v.erase(ketThuc, v.end());
    for (int x : v) std::cout << x << " ";
}
~~~

remove_if dồn các số lẻ lên đầu; erase loại phần đuôi để size giảm còn 3. Kết quả là 3, 5, 7.

## Luyện tập
1. Sau remove_if, size của vector có tự giảm không?
2. Với n phần tử, predicate kiểm tra chia hết cho 2, độ phức tạp tổng thường là gì?

## Đáp án gợi ý
1. Không. remove_if chỉ sắp xếp lại giá trị trong đoạn và trả iterator mới; cần erase để xóa phần đuôi và giảm size.
2. O(n), vì remove_if duyệt tuyến tính và dồn các phần tử được giữ lại; erase phần đuôi không dịch lại chúng.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-remove-if-xoa/).
