---
title: "Đếm thao tác trong vòng lặp lồng nhau"
summary: "Phân tích hai vòng lặp độc lập và vòng tam giác để phân biệt O(nm) với O(n²)."
grades: [10]
topic: "Độ phức tạp · Vòng lặp lồng nhau"
keywords: ["C++17", "độ phức tạp", "vòng lặp lồng nhau", "O(nm)", "O(n²)"]
---

## Mục tiêu

- Nhân số lượt khi mỗi vòng lặp có giới hạn độc lập.
- Cộng lượt khi giới hạn vòng trong phụ thuộc vòng ngoài.

## Giải thích

Nếu vòng ngoài chạy n lượt và mỗi lượt vòng trong chạy m lượt, thân trong chạy n×m lần, độ phức tạp O(nm). Khi cả hai giới hạn cùng là n, kết quả O(n²).

Nếu vòng trong phụ thuộc i, phải cộng số lượt thay vì nhân hai giới hạn cố định. Chẳng hạn j chạy từ 0 đến i−1 khi i chạy 0..n−1, tổng lượt là 0+1+...+(n−1) = n(n−1)/2, vẫn là O(n²). Bộ nhớ có thể vẫn O(1) nếu không lưu thêm dãy.

## Ví dụ minh họa

Với n = 4, vòng ngoài có i = 0,1,2,3. Vòng j < i chạy 0+1+2+3 = 6 lượt tổng cộng, không phải 4×4.

~~~cpp
for (int i = 0; i < n; ++i) {
    for (int j = 0; j < i; ++j) {
        ++dem;
    }
}
~~~

## Luyện tập

1. Vòng ngoài n lượt, vòng trong m lượt ở mỗi vòng ngoài. Tổng số lượt thân trong là bao nhiêu?
2. Với n = 5 và j < i, i từ 0 đến 4, thân trong chạy bao nhiêu lượt?

### Đáp án có giải thích

1. n×m lượt, nên độ phức tạp là O(nm) nếu mỗi lượt thân tốn O(1).
2. Tổng là 0+1+2+3+4 = 10 lượt. Công thức là n(n−1)/2.

[Mở cheatsheet của bài](/cheatsheet/cp10-complexity-nested-loops/)