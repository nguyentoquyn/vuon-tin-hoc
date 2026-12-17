---
title: "C++17 – Dùng stack theo quy tắc LIFO"
summary: "Quản lý phần tử gần nhất được thêm bằng thao tác đỉnh ngăn xếp."
grades: [10]
topic: "C++17 · stack"
keywords: ["C++17", "STL", "stack", "LIFO", "push", "pop"]
---

## Mục tiêu
- Giải thích thứ tự Last In, First Out.
- Kiểm tra empty trước khi đọc top hoặc gọi pop.

## Giải thích
std::stack<T> là container adaptor: nó cung cấp giao diện ngăn xếp, dùng std::deque làm container nền mặc định. push thêm lên đỉnh, top đọc phần tử đỉnh, pop bỏ phần tử đỉnh nhưng không trả giá trị. Vì thế cần đọc top trước rồi mới pop. Gọi top hoặc pop khi stack rỗng là sai; hãy kiểm tra empty(). Giao diện không cho duyệt mọi phần tử như vector.

top, empty và size là O(1). push và pop ở cuối container nền thường có chi phí khấu hao O(1); thao tác riêng lẻ push có thể cấp phát.

## Ví dụ
~~~cpp
#include <iostream>
#include <stack>

int main() {
    std::stack<int> st;
    st.push(12);
    st.push(25);
    if (!st.empty()) {
        std::cout << st.top() << "\n";
        st.pop();
    }
    std::cout << st.top() << "\n";
}
~~~

25 được lấy trước vì được đẩy sau 12. pop không trả 25; top phải được đọc trước khi bỏ.

## Luyện tập
1. Đẩy 3, rồi 6, rồi 9. top() trả số nào?
2. pop() của stack trả về giá trị phần tử bị xóa không?

## Đáp án gợi ý
1. 9, vì stack lấy phần tử được thêm gần nhất trước.
2. Không. Lấy giá trị bằng top() trước, sau đó mới gọi pop().

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-stack-lifo/).
