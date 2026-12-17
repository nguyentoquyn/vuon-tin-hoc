---
title: "Lambda trong C++ – Sao chép giá trị của biến"
summary: "Giữ một bản sao của biến khi lambda được tạo."
grades: [10]
topic: "C++17 · lambda và comparator"
keywords: ["C++17", "STL", "lambda", "capture by value", "closure"]
---

## Mục tiêu
- Đọc cú pháp capture [x] và [=].
- Phân biệt bản chụp với biến gốc.

## Giải thích
Lambda có thể dùng biến ngoài thông qua danh sách capture trong dấu ngoặc vuông. [x] lưu bản sao của x trong đối tượng closure; [=] chụp các biến dùng trong thân theo giá trị. Thay đổi một biến capture-by-value trong lambda thường không đổi biến ngoài; nếu lambda không mutable thì bản chụp cũng chỉ đọc. Capture tường minh như [gioiHan] giúp người đọc biết chính xác lambda phụ thuộc dữ liệu nào.

Tạo closure chứa một số lượng hữu hạn capture có chi phí tỷ lệ với kích thước dữ liệu được chụp; gọi predicate đơn giản thường O(1) mỗi lần.

## Ví dụ
~~~cpp
#include <iostream>

int main() {
    int gioiHan = 10;
    auto nhoHon = [gioiHan](int x) { return x < gioiHan; };
    gioiHan = 3;
    std::cout << nhoHon(7) << "\n";
}
~~~

Lambda giữ bản sao 10 tại lúc được tạo, nên 7 < 10 đúng dù biến ngoài sau đó đổi thành 3.

## Luyện tập
1. Lambda f = [x]... được tạo khi x bằng 4, rồi biến ngoài x đổi thành 9. Bản chụp trong lambda là bao nhiêu?
2. Nếu muốn lambda quan sát giá trị mới nhất của biến ngoài, nên capture thế nào?

## Đáp án gợi ý
1. Bản chụp vẫn là 4, vì capture theo giá trị lấy giá trị tại lúc tạo closure.
2. Capture bằng tham chiếu, chẳng hạn [&x], và bảo đảm x còn sống khi lambda được gọi.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-lambda-capture-gia-tri/).
