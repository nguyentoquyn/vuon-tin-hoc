---
title: "C++17 – Cẩn thận khi lấy trị tuyệt đối số nguyên"
summary: "Tránh tràn khi trị tuyệt đối của giá trị nhỏ nhất không biểu diễn được."
grades: [10]
topic: "C++17 · số nguyên và API an toàn"
keywords: ["C++17", "STL", "abs", "INT_MIN", "overflow"]
---

## Mục tiêu
- Giải thích vì sao trị tuyệt đối có thể lớn hơn miền cùng kiểu.
- Chuyển kiểu trước khi lấy trị tuyệt đối khi kiểu rộng hơn đủ chứa.

## Giải thích
Với kiểu signed hai bù phổ biến, miền âm có thể chứa thêm một giá trị: giá trị tuyệt đối của INT_MIN lớn hơn INT_MAX một đơn vị. Vì vậy abs(INT_MIN) không biểu diễn được bằng int; theo chuẩn, nếu kết quả không thể biểu diễn thì hành vi không xác định. Nếu đầu vào là int và long long rộng hơn đủ chứa độ lớn, chuyển sang long long trước rồi lấy std::abs. Không làm điều này với long long nhỏ nhất nếu vẫn không có kiểu rộng hơn.

Lấy trị tuyệt đối một số nguyên là O(1), nhưng chỉ hợp lệ khi kết quả biểu diễn được.

## Ví dụ
~~~cpp
#include <cstdlib>
#include <iostream>
#include <limits>

int main() {
    int x = std::numeric_limits<int>::min();
    long long doLon = std::abs(static_cast<long long>(x));
    std::cout << doLon << "\n";
}
~~~

Chuyển int sang long long trước khi lấy abs cho đủ miền chứa độ lớn của int nhỏ nhất trên nền tảng mà long long rộng hơn int.

## Luyện tập
1. Vì sao std::abs(INT_MIN) có thể gây vấn đề?
2. Nếu x là int, long long đủ rộng và muốn lấy trị tuyệt đối an toàn hơn, cần đổi kiểu ở trước hay sau abs?

## Đáp án gợi ý
1. Độ lớn của INT_MIN có thể lớn hơn INT_MAX nên không biểu diễn được bằng int; kết quả abs không hợp lệ trong kiểu đó.
2. Đổi kiểu trước: std::abs(static_cast<long long>(x)); đổi sau abs thì phép abs(int) đã có thể tràn.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-abs-so-am-nho-nhat/).
