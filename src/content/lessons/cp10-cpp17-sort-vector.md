---
title: "Sắp xếp vector bằng std::sort"
summary: "Sắp xếp dãy tăng dần bằng std::sort và nhận biết độ phức tạp cùng cách xử lý phần tử trùng."
grades: [10]
topic: "C++17 · Sắp xếp"
keywords: ["C++17", "std::sort", "sắp xếp", "vector", "độ phức tạp"]
---

## Mục tiêu

- Gọi std::sort đúng với hai iterator đầu và cuối.
- Hiểu thứ tự tăng mặc định, phần tử trùng và thời gian O(n log n).

## Giải thích

`std::sort(first, last)` sắp xếp đoạn nửa mở `[first, last)`: gồm vị trí first nhưng không gồm last. Với vector, gọi `std::sort(a.begin(), a.end())` để sắp xếp toàn bộ theo thứ tự tăng mặc định.

`std::sort` dùng O(n log n) phép so sánh theo bảo đảm của thư viện chuẩn. Thuật toán không bảo toàn thứ tự tương đối của các phần tử bằng nhau; nếu cần tính ổn định, dùng `std::stable_sort`. Phần tử trùng không bị xóa; sắp xếp chỉ đổi thứ tự.

## Ví dụ minh họa

Sắp xếp `[5, 1, 5, 2]` tăng dần cho `[1, 2, 5, 5]`. Hai số 5 vẫn tồn tại sau khi sắp xếp.

~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {5, 1, 5, 2};
    std::sort(a.begin(), a.end());
    for (int x : a) std::cout << x << ' ';
    std::cout << '\n';
}
~~~

## Luyện tập

1. Sắp xếp `[3, -1, 3, 0]` bằng thứ tự mặc định. Dãy kết quả là gì?
2. `std::sort(a.begin(), a.end() - 1)` có sắp xếp phần tử cuối không?

### Đáp án có giải thích

1. Dãy tăng dần là `[-1, 0, 3, 3]`; hai phần tử 3 đều được giữ.
2. Không. Đoạn kết thúc tại `end()-1` không bao gồm iterator cuối đó, nên phần tử cuối của vector bị loại khỏi đoạn sắp xếp.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-sort-vector/)