---
title: "Khung nhập xuất cho nhiều test trong C++17"
summary: "Thiết lập luồng nhanh, đọc T test và xử lý từng trường hợp bằng cùng một khung main."
grades: [10]
topic: "C++17 · Nhập xuất contest"
keywords: ["C++17", "nhập xuất", "test case", "cin.tie", "lập trình thi đấu"]
---

## Mục tiêu

- Viết khung đọc số test và gọi lời giải cho từng test.
- Dùng thiết lập iostream nhanh mà không trộn tùy tiện với stdio.

## Giải thích

Nhiều đề cho T bộ dữ liệu. Đọc T một lần rồi lặp T lượt; mỗi lượt đọc đầy đủ dữ liệu của một test, xử lý và in đúng định dạng. Không để biến kết quả của test trước ảnh hưởng test sau nếu đề không yêu cầu.

`std::ios::sync_with_stdio(false);` và `std::cin.tie(nullptr);` thường giúp iostream nhanh hơn khi nhập xuất nhiều. Đặt chúng trước khi dùng cin/cout. Sau khi tắt đồng bộ, tránh trộn `cin/cout` với `scanf/printf` trên cùng luồng. Xuống dòng `\n` không buộc phải xả luồng như `std::endl`.

## Ví dụ minh họa

Khung dưới đọc T rồi in bình phương từng n. Với đầu vào T=3 và n lần lượt 2, 4, 5, đầu ra là 4, 16, 25 mỗi số một dòng.

~~~cpp
#include <iostream>

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);
    int T;
    std::cin >> T;
    while (T--) {
        long long n;
        std::cin >> n;
        std::cout << n * n << '\n';
    }
}
~~~

## Luyện tập

1. Nếu T = 0, vòng lặp xử lý test chạy mấy lần?
2. Vì sao không nên xen kẽ `cin` và `scanf` sau khi gọi `sync_with_stdio(false)`?

### Đáp án có giải thích

1. Không lượt nào; điều kiện while lấy T rồi giảm, và T bằng 0 là sai ngay.
2. Tắt đồng bộ làm hai hệ luồng C++ và C không còn được phối hợp như trước; trộn chúng có thể khiến thứ tự hoặc việc đọc dữ liệu không như mong đợi.

[Mở cheatsheet của bài](/cheatsheet/cp10-contest-input-output/)