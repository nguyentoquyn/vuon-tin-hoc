---
title: "C++17 – Tạo min-heap bằng priority_queue"
summary: "Đổi comparator để phần tử nhỏ nhất luôn nằm ở đỉnh."
grades: [10]
topic: "C++17 · priority_queue"
keywords: ["C++17", "STL", "priority_queue", "min-heap", "greater"]
---

## Mục tiêu
- Khai báo priority_queue với kiểu comparator phù hợp.
- Nêu thứ tự và độ phức tạp của min-heap.

## Giải thích
priority_queue mặc định dùng vector làm container nền và đưa phần tử lớn nhất lên top. Để lấy số nhỏ nhất trước, khai báo priority_queue<int, vector<int>, greater<int>> và nạp <functional> cùng <vector>. greater làm heap ưu tiên phần tử nhỏ hơn. API vẫn có push, top, pop; pop không trả giá trị. Tên comparator mô tả quan hệ thứ tự, còn priority_queue sắp xếp cấu trúc nội bộ để phần tử ưu tiên nằm trên.

top O(1); push/emplace khấu hao O(log n), nhưng một lần gọi có thể O(n) khi vector cấp phát lại; pop O(log n). Lưu n phần tử cần O(n) bộ nhớ.

## Ví dụ
~~~cpp
#include <functional>
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::priority_queue<int, std::vector<int>, std::greater<int>> pq;
    pq.push(8);
    pq.push(3);
    pq.push(6);
    std::cout << pq.top() << "\n";
}
~~~

top là 3 vì comparator greater tạo min-heap theo cách dùng của priority_queue.

## Luyện tập
1. Thêm 10, 4, 7 vào min-heap trên. top() là số nào?
2. Với n phần tử, chi phí pop một phần tử khỏi min-heap là bao nhiêu?

## Đáp án gợi ý
1. 4, số nhỏ nhất trong heap.
2. O(log n), vì cấu trúc heap cần khôi phục thứ tự ưu tiên theo chiều cao logarit.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-priority-queue-min-heap/).
