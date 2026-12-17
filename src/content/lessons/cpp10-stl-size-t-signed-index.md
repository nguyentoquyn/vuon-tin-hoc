---
title: "C++17 – Tránh trộn size_t với số âm"
summary: "Dùng kiểu kích thước không âm và viết vòng lặp lùi an toàn."
grades: [10]
topic: "C++17 · kiểu kích thước và chỉ số"
keywords: ["C++17", "STL", "size_t", "signed", "index"]
---

## Mục tiêu
- Nhận biết vector::size trả kiểu không dấu.
- Tránh điều kiện vòng lặp lùi luôn đúng do unsigned underflow.

## Giải thích
size() trả kiểu size_type, thường là std::size_t, một kiểu số nguyên không dấu. So sánh trực tiếp với int âm có thể chuyển số âm thành một số không dấu rất lớn; phép trừ khi size bằng 0 cũng có thể quay vòng. Nếu duyệt lùi, mẫu for (size_t i = v.size(); i > 0; --i) rồi truy cập v[i - 1] tránh giảm i dưới 0. Bật cảnh báo compiler giúp phát hiện một số so sánh signed/unsigned đáng ngờ.

So sánh và số học chỉ số O(1); duyệt n phần tử vẫn O(n). Chọn kiểu đúng giúp điều kiện dừng phản ánh miền giá trị.

## Ví dụ
~~~cpp
#include <cstddef>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{3, 6, 9};
    for (std::size_t i = v.size(); i > 0; --i)
        std::cout << v[i - 1] << " ";
}
~~~

i chạy 3, 2, 1; chỉ số được đọc là 2, 1, 0. Khi i thành 0, điều kiện sai trước khi giảm thêm.

## Luyện tập
1. Với size_t i = 0; i >= 0; --i, vòng lặp có dừng theo điều kiện không?
2. Vector rỗng đi vào vòng for i = size(); i > 0; --i có truy cập chỉ số không?

## Đáp án gợi ý
1. Không. size_t không âm nên i >= 0 luôn đúng; khi giảm 0 nó quay vòng tới giá trị lớn nhất.
2. Không. i bắt đầu bằng 0 nên điều kiện sai ngay.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-size-t-signed-index/).
