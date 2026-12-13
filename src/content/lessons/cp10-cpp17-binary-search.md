---
title: "Tìm vị trí đầu tiên bằng lower_bound"
summary: "Dùng lower_bound trên dãy tăng để tìm phần tử đầu tiên không nhỏ hơn giá trị cần tìm."
grades: [10]
topic: "C++17 · Tìm kiếm nhị phân"
keywords: ["C++17", "lower_bound", "tìm kiếm nhị phân", "dãy tăng", "vector"]
---

## Mục tiêu

- Dùng lower_bound đúng với dãy đã sắp xếp tăng.
- Kiểm tra iterator trước khi kết luận tìm thấy hay lấy chỉ số.

## Giải thích

`std::lower_bound(first, last, x)` trả iterator đầu tiên có giá trị không nhỏ hơn x trong đoạn đã được sắp theo thứ tự tương ứng. Với vector tăng, nếu iterator khác `end()` và giá trị tại đó bằng x thì đã tìm thấy lần xuất hiện đầu tiên.

Nếu không có x, iterator có thể đứng ở `end()` hoặc chỉ vào giá trị lớn hơn x. Phải kiểm tra trước khi giải tham chiếu. Tìm trên vector ngẫu nhiên truy cập có O(log n) phép so sánh. Dãy chưa được sắp xếp đúng thứ tự làm mất bảo đảm của tìm kiếm nhị phân.

## Ví dụ minh họa

Trong `[1, 3, 3, 7]`, lower_bound tìm 3 trả iterator ở chỉ số 1, tức lần xuất hiện đầu tiên. Tìm 4 trả iterator ở chỉ số 3, nơi chứa 7; kiểm tra bằng nhau cho biết 4 vắng mặt.

~~~cpp
#include <algorithm>
#include <vector>

int timDau(const std::vector<int>& a, int x) {
    auto it = std::lower_bound(a.begin(), a.end(), x);
    if (it == a.end() || *it != x) return -1;
    return static_cast<int>(it - a.begin());
}
~~~

## Luyện tập

1. Với `[1, 3, 3, 7]`, hàm timDau tìm 3 trả chỉ số nào?
2. Với dãy `[2, 5, 9]`, lower_bound tìm 6 trỏ đến đâu và hàm trả gì?

### Đáp án có giải thích

1. Trả 1, vì lower_bound chỉ đến phần tử đầu tiên không nhỏ hơn 3, là số 3 đầu tiên.
2. Iterator trỏ đến số 9 ở chỉ số 2; vì 9 khác 6 nên hàm trả −1.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-binary-search/)