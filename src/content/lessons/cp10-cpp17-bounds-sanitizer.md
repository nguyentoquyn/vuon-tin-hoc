---
title: "Phát hiện truy cập ngoài biên khi gỡ lỗi"
summary: "Kiểm tra miền chỉ số và dùng sanitizer khi chạy thử để tìm lỗi truy cập bộ nhớ."
grades: [10]
topic: "C++17 · Lỗi phạm vi bộ nhớ"
keywords: ["C++17", "ngoài biên", "vector", "AddressSanitizer", "gỡ lỗi"]
---

## Mục tiêu

- Kiểm tra điều kiện chỉ số trước khi truy cập mảng hoặc vector.
- Biết cách sanitizer giúp phát hiện một số lỗi trong bản chạy thử.

## Giải thích

Với vector có n phần tử, chỉ số hợp lệ là 0 đến n−1. Truy cập `a[n]` hoặc chỉ số âm bằng kiểu phù hợp gây hành vi không xác định; chương trình có thể sai âm thầm, dừng bất ngờ hoặc có vẻ chạy đúng. `operator[]` của vector không kiểm tra biên, còn `at(i)` kiểm tra và ném ngoại lệ nếu i ngoài phạm vi.

Khi thử cục bộ, sanitizer có thể phát hiện nhiều truy cập sai bộ nhớ và một số lỗi hành vi không xác định. Ví dụ biên dịch với `-fsanitize=address,undefined -fno-omit-frame-pointer -g`. Sanitizer làm chương trình chậm hơn và không thay cho chứng minh chỉ số hợp lệ; nền tảng chấm không phải lúc nào cũng hỗ trợ.

## Ví dụ minh họa

Duyệt vector dùng điều kiện i < size. Nếu lỡ đổi thành i <= size, lượt cuối đọc phần tử không tồn tại; bản chạy có sanitizer thường báo vị trí truy cập sai.

~~~cpp
#include <vector>

long long tong(const std::vector<int>& a) {
    long long s = 0;
    for (int i = 0; i < static_cast<int>(a.size()); ++i) {
        s += a[i];
    }
    return s;
}
~~~

## Luyện tập

1. Vector có 4 phần tử. Điều kiện `i <= 4` có an toàn nếu truy cập `a[i]` không?
2. Khác nhau cơ bản giữa `a[i]` và `a.at(i)` của vector là gì?

### Đáp án có giải thích

1. Không. i nhận đến 4, nhưng chỉ số hợp lệ là 0, 1, 2, 3; `a[4]` ngoài biên.
2. `operator[]` không kiểm tra chỉ số; `at(i)` kiểm tra phạm vi và ném ngoại lệ nếu i không hợp lệ.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-bounds-sanitizer/)