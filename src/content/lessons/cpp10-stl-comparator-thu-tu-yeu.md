---
title: "C++17 – Viết comparator thỏa thứ tự yếu nghiêm ngặt"
summary: "Tránh comparator mơ hồ làm thuật toán sắp xếp sai hoặc không hợp lệ."
grades: [10]
topic: "C++17 · comparator"
keywords: ["C++17", "STL", "comparator", "strict weak ordering", "sort"]
---

## Mục tiêu
- Nhận biết comparator phải trả false khi so một phần tử với chính nó.
- Viết điều kiện sắp xếp nghiêm ngặt thay vì dùng <=.

## Giải thích
Comparator comp(a,b) cần diễn đạt a đứng trước b và tuân thứ tự yếu nghiêm ngặt. Quan hệ comp phải bất phản xạ và bắc cầu. Quan hệ tương đương được tạo bởi !comp(a,b) && !comp(b,a) cũng phải bắc cầu; vì thế thứ tự là yếu nghiêm ngặt. So sánh bằng a <= b là sai vì comp(x,x) thành true. std::sort yêu cầu comparator thỏa quy tắc này; nếu vi phạm, kết quả không được bảo đảm và thuật toán có thể hoạt động ngoài mong muốn. Dùng < cho thứ tự tăng hoặc > cho giảm.

std::sort thực hiện O(n log n) lần gọi comparator; thời gian tổng phụ thuộc chi phí mỗi lần gọi.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{5, 2, 4};
    std::sort(a.begin(), a.end(),
              [](int x, int y) { return x < y; });
    for (int x : a) std::cout << x << " ";
}
~~~

Comparator dùng <, nên một giá trị không đứng trước chính nó và dãy tăng là 2, 4, 5.

## Luyện tập
1. Comparator return a <= b có comp(3,3) bằng true không? Vì sao không phù hợp?
2. Comparator cho A tương đương B và B tương đương C, nhưng không tương đương A với C có vi phạm yêu cầu không?

## Đáp án gợi ý
1. Có. Nó trả true cho cùng một phần tử, vi phạm tính nghiêm ngặt cần có; dùng a < b.
2. Có. Quan hệ tương đương do comparator cảm sinh phải bắc cầu; nếu không, thuật toán không có thứ tự yếu nghiêm ngặt hợp lệ.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-comparator-thu-tu-yeu/).
