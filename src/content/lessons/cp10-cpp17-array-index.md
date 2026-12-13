---
title: "Mảng và chỉ số trong C++17"
summary: "Duyệt mảng từ chỉ số 0 đến n−1 và phân biệt số phần tử với chỉ số cuối."
grades: [10]
topic: "C++17 · Mảng và chỉ số"
keywords: ["C++17", "mảng", "chỉ số 0", "vòng lặp", "ngoài biên"]
---

## Mục tiêu

- Duyệt mọi phần tử bằng các chỉ số hợp lệ.
- Nhận biết lỗi khi truy cập ngoài biên.

## Giải thích

Mảng C++ lưu các phần tử cùng kiểu; chỉ số bắt đầu từ 0. Mảng có n phần tử dùng chỉ số 0 đến n−1. Đọc `a[n]` là ngoài biên, gây hành vi không xác định; C++ không bảo đảm báo lỗi ngay.

Mảng kiểu C++ khai báo với kích thước cố định cần kích thước biết khi biên dịch theo chuẩn. Khi số phần tử được cho lúc chạy, `vector` thường phù hợp hơn. Với mảng kích thước cố định trong ví dụ, phải bảo đảm số phần tử đầu vào nằm trong giới hạn mảng.

## Ví dụ minh họa

Đọc 5 số rồi in ngược. Phần tử cuối có chỉ số 4, vì năm chỉ số hợp lệ là 0 đến 4.

~~~cpp
#include <iostream>

int main() {
    int a[5];
    for (int i = 0; i < 5; ++i) std::cin >> a[i];
    for (int i = 4; i >= 0; --i) std::cout << a[i] << ' ';
    std::cout << '\n';
    return 0;
}
~~~

## Luyện tập

1. Mảng có 8 phần tử bắt đầu ở chỉ số 0. Chỉ số cuối hợp lệ là gì?
2. Vòng lặp với `i <= 5` truy cập `a[i]` trên `int a[5]`. Chỉ số nào bị sai?

### Đáp án có giải thích

1. Chỉ số cuối là 7, vì các chỉ số lần lượt từ 0 đến 7.
2. i = 5 ở ngoài biên. Năm phần tử chỉ có chỉ số 0–4; cần dùng `i < 5`.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-array-index/)