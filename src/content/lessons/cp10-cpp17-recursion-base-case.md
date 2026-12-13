---
title: "Đệ quy: điều kiện dừng và bài toán nhỏ hơn"
summary: "Viết hàm tự gọi với trường hợp cơ sở rõ ràng và mỗi lần gọi tiến gần đến điểm dừng."
grades: [10]
topic: "C++17 · Đệ quy"
keywords: ["C++17", "đệ quy", "trường hợp cơ sở", "ngăn xếp", "hàm"]
---

## Mục tiêu

- Xác định trường hợp cơ sở trước khi viết bước đệ quy.
- Ước lượng số lời gọi và nguy cơ dùng quá sâu ngăn xếp.

## Giải thích

Đệ quy giải một bài bằng cách gọi lại hàm trên dữ liệu nhỏ hơn. Hàm phải có trường hợp cơ sở trả lời trực tiếp; mỗi lời gọi tiếp theo cần tiến gần trường hợp ấy. Nếu không, hàm gọi mãi cho đến khi cạn ngăn xếp.

Tính giai thừa chỉ định nghĩa với n không âm: 0! = 1 và n! = n×(n−1)!. Độ sâu đệ quy là O(n), thời gian O(n). Với n rất lớn, đệ quy sâu có thể vượt ngăn xếp; vòng lặp thường tiết kiệm ngăn xếp hơn. Cần giới hạn n để tích không tràn kiểu số.

## Ví dụ minh họa

Với n=4, `giaiThua(4)` gọi 4×giaiThua(3), rồi đến 3×2×1×giaiThua(0). Trường hợp cơ sở trả 1, nên kết quả là 24.

~~~cpp
long long giaiThua(int n) {
    if (n == 0) return 1;
    return 1LL * n * giaiThua(n - 1);
}
~~~

## Luyện tập

1. `giaiThua(0)` trả gì và vì sao đó là điểm dừng?
2. Nếu hàm gọi `giaiThua(n)` thay vì `giaiThua(n - 1)`, điều gì xảy ra?

### Đáp án có giải thích

1. Trả 1 theo định nghĩa 0! = 1; hàm không gọi tiếp nên kết thúc chuỗi đệ quy.
2. Tham số không tiến gần trường hợp cơ sở, nên lời gọi tiếp tục mãi cho đến khi cạn ngăn xếp.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-recursion-base-case/)