---
title: "C++17 – Lấy ưu tiên lớn nhất bằng priority_queue"
summary: "Dùng max-heap mặc định để luôn lấy phần tử lớn nhất trước."
grades: [10]
topic: "C++17 · priority_queue"
keywords: ["C++17", "STL", "priority_queue", "heap", "max-heap"]
---

## Mục tiêu
- Dùng top, push và pop của priority_queue.
- Hiểu thứ tự ưu tiên mặc định của kiểu số nguyên.

## Giải thích
std::priority_queue<T> mặc định dùng std::vector làm container nền và cung cấp phần tử lớn nhất tại top(). push hoặc emplace thêm phần tử, rồi điều chỉnh heap; pop loại phần tử ưu tiên nhất nhưng không trả nó. Đây là heap adaptor, không phải dãy được sắp xếp hoàn toàn: chỉ top được bảo đảm là phần tử ưu tiên nhất. Kiểm tra empty trước top hoặc pop. Cấu trúc hữu ích khi cần xử lý việc có độ ưu tiên lớn trước.

top O(1); push/emplace có chi phí khấu hao O(log n), nhưng một lần gọi có thể O(n) nếu vector cấp phát lại. pop O(log n); dựng heap từ dãy có thể O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::priority_queue<int> pq;
    pq.push(4);
    pq.push(11);
    pq.push(7);
    std::cout << pq.top() << "\n";
    pq.pop();
    std::cout << pq.top() << "\n";
}
~~~

Phần tử 11 được đưa ra trước, rồi tới 7. priority_queue mặc định với int là max-heap.

## Luyện tập
1. Thêm 2, 10, 6 vào priority_queue<int>. top() trả gì?
2. pop() trả phần tử ưu tiên ra ngoài không?

## Đáp án gợi ý
1. 10, vì max-heap mặc định đưa phần tử lớn nhất lên top.
2. Không. Lưu giá trị từ top() trước rồi mới pop().

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-priority-queue-max-heap/).
