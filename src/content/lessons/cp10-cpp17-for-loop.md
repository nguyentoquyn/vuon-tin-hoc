---
title: "Lặp số lần đã biết với for trong C++17"
summary: "Dùng vòng for với điểm bắt đầu, điều kiện dừng và bước cập nhật để xử lý một dãy số."
grades: [10]
topic: "C++17 · Vòng lặp for"
keywords: ["C++17", "for", "vòng lặp", "biến đếm"]
---

## Mục tiêu

- Theo dõi ba phần của vòng for và số lượt lặp.
- Chọn điều kiện để xử lý đúng cả điểm đầu và điểm cuối.

## Giải thích

Cấu trúc `for (khởi_tạo; điều_kiện; cập_nhật)` khởi tạo một lần, kiểm tra trước mỗi lượt, chạy thân rồi cập nhật. Nếu điều kiện đầu sai thì thân không chạy. Biến đếm thường thay đổi đều, chẳng hạn `++i`.

Từ 0 đến nhỏ hơn n có n lượt khi n không âm. Nếu bắt đầu từ 0 và dùng `i <= n`, vòng lặp chạy n+1 lượt vì tính cả n. Tự liệt kê giá trị đầu và cuối để phát hiện lệch một lượt.

## Ví dụ minh họa

Tính tổng từ 1 đến n. Với n = 4, vòng lặp cộng 1, 2, 3, 4 và cho tổng 10.

~~~cpp
#include <iostream>

int main() {
    int n;
    std::cin >> n;
    long long tong = 0;
    for (int i = 1; i <= n; ++i) {
        tong += i;
    }
    std::cout << tong << '\n';
    return 0;
}
~~~

## Luyện tập

1. Vòng `for (int i = 0; i < 5; ++i)` chạy những giá trị i nào?
2. Viết điều kiện cho vòng lặp chạy i = 1, 2, ..., n khi n dương.

### Đáp án có giải thích

1. i lần lượt là 0, 1, 2, 3, 4, tổng cộng 5 lượt; khi i thành 5 thì điều kiện sai.
2. Dùng `i <= n`, chẳng hạn `for (int i = 1; i <= n; ++i)`. Dấu bằng bao gồm cả đầu mút n.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-for-loop/)