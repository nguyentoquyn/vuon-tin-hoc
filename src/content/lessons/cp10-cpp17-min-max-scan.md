---
title: "Tìm giá trị nhỏ nhất và lớn nhất trong dãy"
summary: "Khởi tạo cực trị từ phần tử đầu rồi cập nhật khi duyệt các giá trị còn lại."
grades: [10]
topic: "C++17 · Duyệt và cực trị"
keywords: ["C++17", "min", "max", "duyệt dãy", "cực trị"]
---

## Mục tiêu

- Tính min và max của dãy trong một lượt duyệt.
- Xử lý riêng trường hợp dãy rỗng trước khi truy cập phần tử.

## Giải thích

Để tìm min và max, nếu dãy không rỗng hãy khởi tạo cả hai bằng phần tử đầu. Sau đó duyệt phần còn lại: cập nhật min khi gặp số nhỏ hơn, max khi gặp số lớn hơn. Khởi tạo từ phần tử thật tránh chọn một hằng số không đủ lớn hoặc quá nhỏ.

Một lượt duyệt dùng O(n) thời gian và O(1) bộ nhớ phụ. Trước khi dùng `a[0]`, phải biết dãy có ít nhất một phần tử; với n = 0, bài toán không có min hay max nếu đề không định nghĩa giá trị riêng.

## Ví dụ minh họa

Với `[6, -2, 8, 3]`, bắt đầu min = max = 6; gặp −2 cập nhật min, gặp 8 cập nhật max, còn 3 không đổi kết quả. Cuối cùng min = −2, max = 8.

~~~cpp
#include <vector>
#include <utility>

std::pair<int, int> minMax(const std::vector<int>& a) {
    int mn = a[0], mx = a[0];
    for (int i = 1; i < static_cast<int>(a.size()); ++i) {
        if (a[i] < mn) mn = a[i];
        if (a[i] > mx) mx = a[i];
    }
    return {mn, mx};
}
~~~

## Luyện tập

1. Tìm min và max của `[5, 5, -1, 2]`.
2. Vì sao không thể gọi minMax trực tiếp với vector rỗng như hàm đang viết?

### Đáp án có giải thích

1. Min là −1, max là 5. Các số 5 trùng nhau nhưng vẫn là giá trị cực đại.
2. Hàm đọc `a[0]` để khởi tạo. Vector rỗng không có chỉ số 0; cần kiểm tra rỗng hoặc quy định cách trả về riêng trước khi gọi.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-min-max-scan/)