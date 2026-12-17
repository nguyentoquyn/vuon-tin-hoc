---
title: "C++17 – Tạo dãy giá trị tăng bằng iota"
summary: "Điền tuần tự giá trị vào container đã có kích thước."
grades: [10]
topic: "C++17 · numeric utilities"
keywords: ["C++17", "STL", "iota", "numeric", "sequence"]
---

## Mục tiêu
- Dùng iota để lấp đoạn hiện có bắt đầu từ một giá trị.
- Hiểu iota không tự tạo kích thước vector.

## Giải thích
std::iota(first, last, value) trong <numeric> gán value rồi tăng dần cho từng vị trí của đoạn. Nó yêu cầu đoạn đã có phần tử; vector rỗng không thể được lấp bằng begin/end rỗng. Muốn tạo n số liên tiếp, khởi tạo vector n phần tử rồi gọi iota. Kiểu giá trị phải biểu diễn được các bước tăng cần thiết; tràn số nguyên có dấu là lỗi cần tránh.

iota thực hiện n phép gán và tăng cho đoạn dài n, nên O(n) thời gian, không cấp phát thêm.

## Ví dụ
~~~cpp
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> chiSo(5);
    std::iota(chiSo.begin(), chiSo.end(), 10);
    for (int x : chiSo) std::cout << x << " ";
}
~~~

Container đã được tạo năm phần tử. iota điền 10, 11, 12, 13, 14.

## Luyện tập
1. std::vector<int> a; rồi gọi iota(a.begin(), a.end(), 1) tạo bao nhiêu phần tử?
2. Tạo 6 giá trị bắt đầu từ 20 cần khai báo vector kích thước bao nhiêu?

## Đáp án gợi ý
1. Không tạo phần tử nào; đoạn rỗng nên size vẫn bằng 0. Phải tạo kích thước trước.
2. Sáu phần tử, rồi iota điền 20 tới 25.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-iota-tao-day-so/).
