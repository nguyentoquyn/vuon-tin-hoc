---
title: "C++17 – Biến đổi từng phần tử bằng transform"
summary: "Áp dụng cùng một hàm cho mỗi giá trị và ghi kết quả vào range đích."
grades: [10]
topic: "C++17 · thuật toán biến đổi"
keywords: ["C++17", "STL", "transform", "algorithm", "output iterator"]
---

## Mục tiêu
- Chọn vị trí đầu ra đủ chỗ cho kết quả.
- Phân biệt ghi đè dãy hiện có với thêm vào cuối.

## Giải thích
std::transform(first, last, out, op) áp dụng op lên từng phần tử và ghi kết quả liên tiếp từ out. Nếu out là dst.begin(), đích phải có ít nhất n vị trí đã tồn tại. Nếu dst rỗng và muốn thêm, dùng std::back_inserter(dst). Đừng truyền dst.begin() cho vector rỗng rồi hy vọng thuật toán tự tăng size. Unary transform được phép ghi kết quả vào chính vị trí đầu vào tương ứng. Khi làm vậy, op chỉ tính và trả kết quả từ giá trị nhận vào; không tự sửa phần tử đầu vào qua side effect hoặc sửa vùng làm mất hiệu lực iterator.

Với n phần tử, transform gọi op n lần và thực hiện O(n) thao tác; bộ nhớ bổ sung do container đích quyết định.

## Ví dụ
~~~cpp
#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>

int main() {
    std::vector<int> a{2, 3, 4};
    std::vector<int> binhPhuong;
    std::transform(a.begin(), a.end(), std::back_inserter(binhPhuong),
                   [](int x) { return x * x; });
    std::transform(a.begin(), a.end(), a.begin(),
                   [](int x) { return x + 1; });
    for (int x : binhPhuong) std::cout << x << " ";
    std::cout << " | ";
    for (int x : a) std::cout << x << " ";
}
~~~

back_inserter nối bình phương thành 4, 9, 16. Lần transform thứ hai ghi đè cùng dãy a thành 3, 4, 5 bằng cách chỉ đọc giá trị x rồi trả x + 1.

## Luyện tập
1. dst rỗng nhưng truyền dst.begin() làm đầu ra của transform với ba phần tử. Vì sao sai?
2. Khi đầu ra trùng đầu vào, lambda transform được tự sửa biến x hoặc phần tử nguồn qua tham chiếu không?

## Đáp án gợi ý
1. dst.begin() không trỏ tới ba phần tử đã tồn tại; thuật toán sẽ ghi ngoài vùng phần tử. Dùng back_inserter hoặc tạo sẵn ba phần tử.
2. Không. Lambda nên chỉ trả giá trị mới từ đối số; thuật toán gán kết quả vào vị trí đầu ra tương ứng.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-transform-tao-day-moi/).
