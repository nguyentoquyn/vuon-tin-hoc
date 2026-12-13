---
title: "Ước lượng độ phức tạp từ vòng lặp đơn"
summary: "Đếm số lượt lặp để nhận ra thời gian tuyến tính, hằng số và lôgarit."
grades: [10]
topic: "Độ phức tạp · Vòng lặp đơn"
keywords: ["C++17", "độ phức tạp", "O(n)", "O(log n)", "vòng lặp"]
---

## Mục tiêu

- Mô tả số thao tác tăng theo kích thước n.
- Nhận ra vòng lặp nhân đôi biến đếm có số lượt lôgarit.

## Giải thích

Độ phức tạp mô tả tốc độ tăng số thao tác khi đầu vào lớn lên, bỏ qua hằng số và các số hạng thấp hơn. Một vòng lặp từ 0 đến n−1 chạy n lượt, nên phần thân O(1) cho tổng thời gian O(n). Một số lệnh cố định là O(1).

Nếu biến mỗi lượt nhân đôi, số lượt k cần thỏa 2^k ≥ n, nên k là Θ(log n). Không kết luận chỉ từ số dòng mã: cần theo dõi biến điều khiển và chi phí của thân vòng lặp. Phân tích tệ nhất hữu ích khi đề không hứa phân bố dữ liệu.

## Ví dụ minh họa

Vòng đầu chạy n lượt. Vòng sau nhân k đôi từ 1 đến khi k ≥ n; với n = 16, k nhận 1, 2, 4, 8 nên có 4 lượt.

~~~cpp
for (int i = 0; i < n; ++i) {
    ++dem;
}
for (long long k = 1; k < n; k *= 2) {
    ++dem;
}
~~~

## Luyện tập

1. Một vòng lặp chạy i từ 0 đến nhỏ hơn n, thân O(1). Độ phức tạp là gì?
2. Nếu n = 32, k bắt đầu 1 và nhân đôi khi k < n. Có bao nhiêu lượt?

### Đáp án có giải thích

1. O(n), vì thân chạy đúng n lượt và mỗi lượt tốn thời gian hằng số.
2. Có 5 lượt với k = 1, 2, 4, 8, 16; sau đó k = 32 và điều kiện sai.

[Mở cheatsheet của bài](/cheatsheet/cp10-complexity-counting/)