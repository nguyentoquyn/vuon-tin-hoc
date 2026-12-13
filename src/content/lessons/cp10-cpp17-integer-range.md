---
title: "Chọn kiểu số nguyên và tránh tràn trong C++17"
summary: "Ước lượng giá trị theo giới hạn đề để chọn int hay long long và tránh tràn khi nhân."
grades: [10]
topic: "C++17 · Kiểu số nguyên"
keywords: ["C++17", "int", "long long", "tràn số", "kiểu dữ liệu"]
---

## Mục tiêu

- Chọn kiểu chứa được giá trị lớn nhất có thể xuất hiện.
- Chuyển kiểu trước phép nhân để tránh tràn trung gian.

## Giải thích

Kích thước chính xác của `int` phụ thuộc môi trường; trên hệ thi phổ biến nó là số nguyên có dấu 32 bit. `long long` có miền biểu diễn lớn hơn và tối thiểu đủ rộng cho ít nhất 64 bit. Hãy dùng giới hạn đề để ước lượng tổng hoặc tích thay vì đoán.

Tràn số nguyên có dấu không được C++ đảm bảo cho kết quả mong muốn. Nếu hai biến `int` được nhân trước, gán sản phẩm sang `long long` sau đó không sửa được tràn. Chuyển một toán hạng trước phép tính, ví dụ `1LL * a * b`.

## Ví dụ minh họa

Nếu a và b có thể bằng 100000, tích là 10000000000, vượt miền int 32 bit. Chuyển kiểu ngay trong phép nhân để kết quả được tính bằng long long.

~~~cpp
#include <iostream>

int main() {
    int a = 100000, b = 100000;
    long long tich = 1LL * a * b;
    std::cout << tich << '\n';
    return 0;
}
~~~

## Luyện tập

1. Tổng tối đa của 200000 số, mỗi số không quá 100000, là bao nhiêu? Nên chọn kiểu nào?
2. Vì sao `long long t = a * b;` vẫn có thể cho kết quả sai khi a, b là int lớn?

### Đáp án có giải thích

1. Tổng tối đa 200000 × 100000 = 20000000000. Dùng long long trong môi trường contest thông thường.
2. `a * b` được tính bằng int trước khi gán. Nếu phép nhân đã tràn, kiểu đích không khôi phục được giá trị; cần viết `1LL * a * b`.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-integer-range/)