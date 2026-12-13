---
title: "Tham số tham chiếu trong C++17"
summary: "Dùng tham chiếu để hàm sửa biến của nơi gọi hoặc tránh sao chép dữ liệu chỉ đọc."
grades: [10]
topic: "C++17 · Tham số hàm"
keywords: ["C++17", "tham chiếu", "reference", "hàm", "const"]
---

## Mục tiêu

- Phân biệt truyền tham trị với truyền tham chiếu.
- Chọn tham chiếu const khi chỉ cần đọc đối tượng lớn.

## Giải thích

Tham trị tạo tham số cục bộ mang bản sao giá trị, nên sửa tham số không đổi biến bên ngoài. Tham chiếu `T&` là tên khác gắn với đối tượng của nơi gọi; hàm có thể sửa trực tiếp đối tượng đó. Điều này hữu ích khi cần cập nhật một biến.

Nếu chỉ đọc một đối tượng lớn như string hoặc vector, `const T&` tránh tạo bản sao mà vẫn cấm sửa qua tham số. Không trả về tham chiếu tới biến cục bộ đã hết tuổi thọ. Tham chiếu phải gắn với một đối tượng hợp lệ khi khởi tạo.

## Ví dụ minh họa

Hàm `tang` nhận tham chiếu nên tăng trực tiếp biến n. Nếu tham số là `int x` truyền trị, n ở main vẫn giữ nguyên.

~~~cpp
#include <iostream>

void tang(int& x) {
    ++x;
}

int main() {
    int n = 4;
    tang(n);
    std::cout << n << '\n';
    return 0;
}
~~~

## Luyện tập

1. Giá trị của n được in là bao nhiêu sau lời gọi `tang(n)`?
2. Muốn hàm chỉ đọc một vector lớn mà không sao chép và không sửa, nên dùng kiểu tham số nào?

### Đáp án có giải thích

1. In 5, vì x là tham chiếu đến n và `++x` sửa chính biến n.
2. Dùng `const std::vector<int>& v`. Tham chiếu tránh bản sao, còn const ngăn sửa v qua tham số.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-reference-parameters/)