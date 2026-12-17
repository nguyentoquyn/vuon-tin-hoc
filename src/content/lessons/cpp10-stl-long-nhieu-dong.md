---
title: "C++17 – Biểu diễn bảng nhiều hàng bằng vector lồng nhau"
summary: "Mô hình hóa bảng kích thước thay đổi bằng vector của các vector."
grades: [10]
topic: "C++17 · cấu trúc dữ liệu vector"
keywords: ["C++17", "STL", "vector lồng nhau", "bảng", "ma trận"]
---

## Mục tiêu
- Tạo và truy cập bảng có r hàng, c cột bằng vector lồng nhau.
- Nhận biết từng hàng có vùng nhớ riêng và kích thước riêng.

## Giải thích
std::vector<std::vector<int>> là vector mà mỗi phần tử lại là một vector<int>. Cách này tiện khi số hàng hoặc độ dài từng hàng thay đổi. Tạo vector ngoài với r bản sao của vector<int>(c, 0) sẽ tạo r hàng, mỗi hàng có c số 0. Không nên gọi cấu trúc này là một khối c × r phần tử liên tục: các hàng có thể nằm ở những vùng nhớ riêng, và từng hàng có thể có capacity riêng.

Tạo r hàng, mỗi hàng c phần tử tốn O(rc) thời gian và bộ nhớ lưu giá trị. Truy cập bảng[i][j] tốn O(1) nếu cả hai chỉ số hợp lệ.

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

int main() {
    int hang = 2, cot = 3;
    std::vector<std::vector<int>> a(hang, std::vector<int>(cot, 0));
    a[1][2] = 7;
    std::cout << a[1][2] << "\n";
}
~~~

Bảng có hai hàng, mỗi hàng ba cột và ban đầu là 0. Phần tử hàng 1, cột 2 được đổi thành 7; cả hai chỉ số bắt đầu từ 0.

## Luyện tập
1. Với vector<vector<int>> a(4, vector<int>(6, 0)), có bao nhiêu giá trị int được tạo?
2. Có thể giả định &a[0][0] trỏ tới một mảng liên tục chứa toàn bộ 24 số không?

## Đáp án gợi ý
1. Có 4 × 6 = 24 giá trị int, chia thành bốn vector hàng.
2. Không. Mỗi vector hàng là một container riêng; chuẩn không bảo đảm các hàng nằm liền kề nhau.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-long-nhieu-dong/).
