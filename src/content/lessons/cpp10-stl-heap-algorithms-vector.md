---
title: "C++17 – Dùng thuật toán heap trên vector"
summary: "Tạo và cập nhật heap khi cần giữ phần tử lớn nhất ở đầu dãy."
grades: [10]
topic: "C++17 · thuật toán heap"
keywords: ["C++17", "STL", "make_heap", "push_heap", "pop_heap"]
---

## Mục tiêu
- Dùng make_heap, push_heap và pop_heap đúng thứ tự.
- Biết pop_heap chuyển top ra cuối chứ không xóa phần tử.

## Giải thích
Các thuật toán heap trong <algorithm> làm việc trên đoạn iterator ngẫu nhiên, thường là vector. make_heap biến dãy thành max-heap; phần tử lớn nhất ở front. Sau khi push_back phần tử mới, gọi push_heap trên toàn đoạn để phục hồi heap. pop_heap đổi top với phần tử cuối rồi điều chỉnh phần còn lại thành heap; muốn xóa phần tử đó phải gọi pop_back riêng. Dãy heap không được sắp xếp hoàn toàn.

make_heap O(n); push_heap và pop_heap O(log n); truy cập top ở front O(1).

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> h{4, 1, 7};
    std::make_heap(h.begin(), h.end());
    h.push_back(6);
    std::push_heap(h.begin(), h.end());
    std::pop_heap(h.begin(), h.end());
    int lonNhat = h.back();
    h.pop_back();
    std::cout << lonNhat << " " << h.front() << "\n";
}
~~~

Sau make_heap, 7 ở đầu. push_heap thêm 6 vào heap; pop_heap chuyển 7 ra cuối, rồi pop_back mới xóa nó. Phần đầu heap còn lại là 6.

## Luyện tập
1. Sau pop_heap(first, last), phần tử lớn nhất đang ở đâu và vector có giảm size không?
2. Chi phí make_heap trên n phần tử là O(n) hay O(n log n)?

## Đáp án gợi ý
1. Phần tử lớn nhất được chuyển ra cuối đoạn; size vector chưa giảm cho tới khi gọi pop_back.
2. O(n), thuật toán xây heap tuyến tính.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-heap-algorithms-vector/).
