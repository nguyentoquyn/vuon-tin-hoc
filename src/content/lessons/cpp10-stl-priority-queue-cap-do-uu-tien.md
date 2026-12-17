---
title: "C++17 – Quản lý mức ưu tiên và thứ tự phá hòa"
summary: "Dùng pair để ưu tiên theo trường chính rồi xử lý trường phụ."
grades: [10]
topic: "C++17 · priority_queue và pair"
keywords: ["C++17", "STL", "priority_queue", "pair", "tie-break"]
---

## Mục tiêu
- Chọn min-heap cho các cặp có trường ưu tiên và mã.
- Giải thích thứ tự từ điển dùng để phá hòa.

## Giải thích
Một cặp (mức, mã) có thứ tự từ điển: so mức trước, nếu bằng nhau mới so mã. Khai báo priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> để lấy cặp nhỏ nhất trước theo cả hai trường. Đây là cách xử lý phá hòa có quy tắc xác định. Nếu quy tắc bài yêu cầu trường phụ theo chiều khác, cần comparator riêng thay vì dùng trực tiếp thứ tự từ điển.

top O(1); push/emplace khấu hao O(log n) nhưng có thể O(n) khi vector cấp phát lại; pop O(log n). So sánh pair có thể gọi first < theo hai chiều rồi second, tối đa ba phép so sánh trường.

## Ví dụ
~~~cpp
#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>

int main() {
    using BanGhi = std::pair<int, int>;
    std::priority_queue<BanGhi, std::vector<BanGhi>,
                        std::greater<BanGhi>> pq;
    pq.emplace(2, 9);
    pq.emplace(1, 7);
    pq.emplace(1, 3);
    auto [muc, ma] = pq.top();
    std::cout << muc << " " << ma << "\n";
}
~~~

Cặp (1, 3) đứng đầu: mức 1 nhỏ hơn 2; giữa hai cặp mức 1, mã 3 nhỏ hơn 7.

## Luyện tập
1. Một heap cặp chứa (4, 8), (4, 2), (5, 1) với greater<pair>. Cặp nào ra trước?
2. Nếu bài yêu cầu mức nhỏ trước nhưng mã lớn trước, thứ tự pair mặc định có đúng không?

## Đáp án gợi ý
1. (4, 2), vì trường đầu 4 nhỏ nhất và trường thứ hai 2 phá hòa nhỏ hơn 8.
2. Không. greater<pair> cũng ưu tiên mã nhỏ khi mức bằng nhau; cần comparator tùy chỉnh cho tiêu chí thứ hai ngược lại.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-priority-queue-cap-do-uu-tien/).
