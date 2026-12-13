---
title: "std::gcd trong C++17 và math.gcd trong Python"
summary: "So sánh hợp đồng kết quả của hai thư viện và giới hạn kiểu số C++."
grades: [10]
topic: "C++17 · Hợp đồng std::gcd"
keywords: ["C++17", "std::gcd", "Python math.gcd", "numeric", "miền kiểu"]
---

## Mục tiêu

- Dùng std::gcd và biết kết quả không âm.
- So sánh miền số của C++ với Python mà không tự viết lại thuật toán.

## Giải thích

C++17 cung cấp std::gcd trong <numeric>. Hàm nhận hai kiểu số nguyên không phải bool, trả về kiểu chung của chúng và cho kết quả không âm; gcd(0, b) có độ lớn của b, còn gcd(0, 0) bằng 0. Hợp đồng có một điều kiện quan trọng: trị tuyệt đối của mỗi đối số phải biểu diễn được trong kiểu chung. Nếu không, hành vi không xác định; giá trị nhỏ nhất của kiểu signed có thể vi phạm điều kiện này.

Python math.gcd cũng trả về số không âm, nhưng Python int có độ chính xác tùy theo kích thước cần thiết. C++ dùng kiểu nguyên có miền cố định, nên cần kiểm tra miền đầu vào trước khi gọi API. C++ không yêu cầu học sinh tự cài đặt vòng lặp Euclid khi thư viện đã có hàm chuẩn.

std::gcd có độ phức tạp logarithmic theo độ lớn nhỏ hơn; dùng O(1) bộ nhớ phụ.

## Ví dụ minh họa

C++17 nhận cả số âm khi trị tuyệt đối của chúng biểu diễn được trong kiểu chung.

~~~cpp
#include <iostream>
#include <numeric>

int main() {
    std::cout << std::gcd(-48, 18) << '\n';
    std::cout << std::gcd(0, 0) << '\n';
}
~~~

Kết quả là 6 rồi 0. Python math.gcd(-48, 18) cũng trả 6; khác biệt quan trọng là miền int của C++ bị giới hạn bởi kiểu.

## Luyện tập

1. std::gcd(-48, 18) và std::gcd(0, 0) trả gì?
2. Vì sao cần tránh truyền giá trị nhỏ nhất của một kiểu signed nếu trị tuyệt đối không vừa kiểu chung?

## Đáp án có giải thích

1. Lần lượt là 6 và 0; kết quả được quy định không âm.
2. Hợp đồng yêu cầu trị tuyệt đối của mỗi đối số biểu diễn được trong kiểu chung. Nếu điều kiện này sai thì hành vi không xác định.

[Ôn cheatsheet của bài](/cheatsheet/cp10-cpp17-gcd-euclid/)
