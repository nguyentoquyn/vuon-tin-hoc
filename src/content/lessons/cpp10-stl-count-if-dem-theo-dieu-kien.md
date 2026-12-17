---
title: "C++17 – Đếm phần tử thỏa điều kiện bằng count_if"
summary: "Dùng predicate để đếm số phần tử trong một range."
grades: [10]
topic: "C++17 · thuật toán đếm"
keywords: ["C++17", "STL", "count_if", "algorithm", "predicate"]
---

## Mục tiêu
- Viết predicate cho điều kiện đếm.
- Phân biệt số phần tử được kiểm tra với số đếm được trả về.

## Giải thích
std::count_if(first, last, pred) trả số phần tử trong đoạn mà pred cho kết quả true. Thuật toán không thay đổi container và chỉ yêu cầu iterator đầu-cuối phù hợp. Predicate có thể là hàm hoặc lambda. Nếu cần đếm nhiều nhóm giá trị trên cùng dữ liệu, hãy cân nhắc một lượt quét cập nhật nhiều bộ đếm thay vì gọi count_if quá nhiều lần.

count_if thực hiện đúng một lần kiểm tra predicate cho mỗi phần tử trong đoạn dài n, nên thời gian O(n), bộ nhớ phụ O(1).

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> diem{4, 7, 10, 6, 9};
    int dat = std::count_if(diem.begin(), diem.end(),
                            [](int x) { return x >= 7; });
    std::cout << dat << "\n";
}
~~~

Có ba điểm ít nhất 7: 7, 10, 9. Thuật toán chỉ đọc dãy và trả về số đếm.

## Luyện tập
1. Dãy 2, 5, 8, 11 có bao nhiêu số lẻ theo count_if?
2. Dùng count_if một lần trên n phần tử cần bao nhiêu lần gọi predicate?

## Đáp án gợi ý
1. Có hai số lẻ: 5 và 11.
2. n lần, mỗi phần tử được kiểm tra một lần; thời gian O(n).

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-count-if-dem-theo-dieu-kien/).
