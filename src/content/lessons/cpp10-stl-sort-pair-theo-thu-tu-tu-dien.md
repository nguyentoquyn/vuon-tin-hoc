---
title: "C++17 – Dùng thứ tự từ điển để sắp cặp"
summary: "Sắp pair theo trường đầu rồi trường thứ hai bằng comparator mặc định."
grades: [10]
topic: "C++17 · pair và sắp xếp"
keywords: ["C++17", "STL", "pair", "sort", "lexicographic"]
---

## Mục tiêu
- Dự đoán thứ tự pair khi sắp tăng.
- Biết khi nào thứ tự mặc định không khớp yêu cầu.

## Giải thích
std::pair định nghĩa phép so sánh từ điển: so first; nếu tương đương mới so second. Vì vậy sort trên vector<pair<int,int>> mặc định sắp theo trường đầu tăng, rồi trường sau tăng trong nhóm có first bằng nhau. Đây là tiện ích cho tọa độ hoặc bản ghi hai số. Nếu bài muốn sắp theo second trước hoặc có chiều giảm, viết comparator tường minh để tránh hiểu sai.

Sắp n pair bằng sort cần O(n log n) lần so sánh; so sánh mỗi pair có tối đa hai phép so sánh trường.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<std::pair<int, int>> a{{2, 5}, {1, 9}, {2, 3}};
    std::sort(a.begin(), a.end());
    for (const auto& [x, y] : a) std::cout << x << "," << y << " ";
}
~~~

Kết quả: (1,9), (2,3), (2,5). first nhỏ hơn đi trước; hai cặp first 2 được sắp theo second.

## Luyện tập
1. Trong cặp (3, 9) và (4, 1), cặp nào đứng trước khi sắp mặc định?
2. Muốn sắp pair theo second tăng rồi first giảm, thứ tự mặc định có phù hợp không?

## Đáp án gợi ý
1. (3, 9), vì first 3 nhỏ hơn 4; trường second chưa cần xét.
2. Không. Cần comparator riêng vì mặc định ưu tiên first tăng rồi second tăng.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-sort-pair-theo-thu-tu-tu-dien/).
