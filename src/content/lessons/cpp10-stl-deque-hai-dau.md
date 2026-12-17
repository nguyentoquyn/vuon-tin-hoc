---
title: "C++17 – Thêm và xóa ở hai đầu bằng deque"
summary: "Dùng deque khi cần thao tác ở cả đầu lẫn cuối dãy."
grades: [10]
topic: "C++17 · deque"
keywords: ["C++17", "STL", "deque", "push_front", "push_back", "pop"]
---

## Mục tiêu
- Dùng push_front/pop_front và push_back/pop_back đúng đầu.
- So sánh deque với vector về tính liên tục của bộ nhớ.

## Giải thích
std::deque<T> là dãy hỗ trợ truy cập chỉ số và cập nhật ở cả hai đầu. push_front thêm đầu, push_back thêm cuối; pop_front và pop_back bỏ ở hai đầu, không trả phần tử. Truy cập theo chỉ số thường O(1), nhưng deque không bảo đảm toàn bộ phần tử nằm trong một vùng bộ nhớ liên tiếp như vector. Nếu cần truyền data() như mảng liên tục thì chọn vector hoặc array, không dùng deque.

Chèn một phần tử ở hai đầu deque, push_front/back và pop_front/back đều O(1); truy cập chỉ số O(1). Chèn hoặc xóa giữa deque có thể tốn O(n).

## Ví dụ
~~~cpp
#include <deque>
#include <iostream>

int main() {
    std::deque<int> d;
    d.push_back(2);
    d.push_front(1);
    d.push_back(3);
    std::cout << d[0] << " " << d[2] << "\n";
    d.pop_front();
    std::cout << d.front() << "\n";
}
~~~

Sau ba lần thêm, deque có 1, 2, 3. pop_front bỏ 1 nên front mới là 2.

## Luyện tập
1. Cần thêm sự kiện mới ở cả đầu và cuối dãy. Container nào có API trực tiếp cho hai thao tác này?
2. Có thể giả định &d[0] cùng các phần tử sau tạo thành một mảng liên tục để truyền cho API C không?

## Đáp án gợi ý
1. std::deque với push_front và push_back.
2. Không. deque không bảo đảm toàn bộ phần tử liên tục; vector hoặc array phù hợp hơn khi cần một mảng liền nhau.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-deque-hai-dau/).
