---
title: "C++17 – Dùng queue theo quy tắc FIFO"
summary: "Xử lý phần tử theo thứ tự đến bằng front, back và pop."
grades: [10]
topic: "C++17 · queue"
keywords: ["C++17", "STL", "queue", "FIFO", "front", "back"]
---

## Mục tiêu
- Giải thích thứ tự First In, First Out.
- Phân biệt front, back và pop trong giao diện queue.

## Giải thích
std::queue<T> là adaptor cho hàng đợi FIFO. push thêm phần tử vào cuối; front đọc phần tử đầu sẽ được xử lý kế tiếp; back đọc phần tử cuối cùng đã thêm; pop bỏ phần tử đầu và không trả giá trị. Kiểm tra empty trước front, back hoặc pop. queue thích hợp với mô phỏng phục vụ lần lượt, chẳng hạn yêu cầu được xếp theo thứ tự đến.

empty, size, front và back là O(1). push/pop ở hai đầu container nền mặc định std::deque có chi phí O(1).

## Ví dụ
~~~cpp
#include <iostream>
#include <queue>

int main() {
    std::queue<int> viec;
    viec.push(101);
    viec.push(202);
    std::cout << viec.front() << " " << viec.back() << "\n";
    viec.pop();
    std::cout << viec.front() << "\n";
}
~~~

front ban đầu là 101 vì nó đến trước; back là 202. Sau pop, 202 trở thành phần tử đầu.

## Luyện tập
1. Queue nhận lần lượt A, B, C. Phần tử nào được xử lý trước?
2. Muốn lấy giá trị đầu rồi bỏ khỏi queue, thứ tự API nên là gì?

## Đáp án gợi ý
1. A, vì queue dùng FIFO và A đến trước.
2. Đọc q.front() để lưu giá trị, sau đó gọi q.pop(); pop không trả giá trị.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-queue-fifo/).
