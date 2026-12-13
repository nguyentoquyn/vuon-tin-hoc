---
title: "Đếm tần suất bằng mảng trong C++17"
summary: "Đếm số lần xuất hiện bằng chỉ số giá trị khi miền số nguyên nhỏ và đã biết."
grades: [10]
topic: "C++17 · Bảng tần suất"
keywords: ["C++17", "tần suất", "frequency array", "đếm", "vector"]
---

## Mục tiêu

- Dùng giá trị làm chỉ số để tăng bộ đếm tương ứng.
- Kiểm tra miền giá trị trước khi truy cập bảng.

## Giải thích

Nếu mỗi giá trị nằm trong đoạn nhỏ từ 0 đến M, tạo `count` có M+1 ô và tăng `count[x]` mỗi khi đọc x. Sau lượt duyệt, `count[v]` là số lần v xuất hiện. Thời gian O(n+M) nếu khởi tạo hoặc in cả bảng; bộ nhớ O(M).

Mọi giá trị phải thuộc miền đã cấp phát. Giá trị âm hoặc lớn hơn M gây truy cập sai. Nếu miền rất lớn nhưng chỉ có ít giá trị khác nhau, dùng `std::map` hoặc `std::unordered_map` để tránh cấp phát bảng quá lớn; lựa chọn cấu trúc cần theo giới hạn và thứ tự cần thiết.

## Ví dụ minh họa

Với dãy `[2, 0, 2, 3, 0]` và M = 3, sau khi đếm ta có count[0] = 2, count[1] = 0, count[2] = 2, count[3] = 1.

~~~cpp
#include <iostream>
#include <vector>

int main() {
    int n, M;
    std::cin >> n >> M;
    std::vector<int> count(M + 1, 0);
    for (int i = 0; i < n; ++i) {
        int x;
        std::cin >> x;
        ++count[x];
    }
    for (int v = 0; v <= M; ++v) {
        std::cout << v << ':' << count[v] << '\n';
    }
}
~~~

## Luyện tập

1. Đếm `[1, 1, 3, 2, 1]` với miền 0..3. count[1] và count[3] là bao nhiêu?
2. Miền dữ liệu là các số từ 0 đến 10^9 nhưng chỉ có 20 phần tử. Vì sao bảng tần suất 10^9+1 ô không phù hợp?

### Đáp án có giải thích

1. count[1] = 3, count[3] = 1 vì các giá trị ấy xuất hiện lần lượt 3 và 1 lần.
2. Bảng sẽ cần bộ nhớ tỷ lệ với 10^9 ô dù chỉ có 20 giá trị xuất hiện. Dùng map hoặc unordered_map để lưu các giá trị thực sự gặp.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-frequency-array/)