---
title: "C++17 – Khởi tạo và điền std::array an toàn"
summary: "Khởi tạo rõ mọi phần tử và dùng fill khi cần đặt cùng một giá trị."
grades: [10]
topic: "C++17 · array"
keywords: ["C++17", "STL", "array", "khởi tạo", "fill"]
---

## Mục tiêu
- Phân biệt khởi tạo giá trị với đối tượng chưa khởi tạo rõ.
- Dùng fill để đặt đồng loạt phần tử của std::array.

## Giải thích
Với std::array<int, N> a{};, các phần tử số nguyên được khởi tạo thành 0. Khởi tạo các giá trị cụ thể bằng danh sách trong dấu ngoặc nhọn; những phần tử còn thiếu được khởi tạo giá trị. Phương thức fill(x) gán x cho mọi phần tử đang có. Nếu N bằng 0, container vẫn hợp lệ nhưng không có phần tử để truy cập. Dùng at(i) khi chỉ số đến từ dữ liệu cần kiểm tra.

Khởi tạo N giá trị và gọi fill đều O(N). Truy cập một phần tử O(1).

## Ví dụ
~~~cpp
#include <array>
#include <iostream>

int main() {
    std::array<int, 5> diem{};
    diem.fill(2);
    diem[1] = 8;
    for (int x : diem) std::cout << x << " ";
}
~~~

fill đặt cả năm phần tử thành 2, rồi phần tử thứ hai theo chỉ số 1 thành 8. Dãy in ra là 2, 8, 2, 2, 2.

## Luyện tập
1. Sau std::array<int, 3> a{};, giá trị ba phần tử là gì?
2. Với std::array<int, 4> a; gọi a.fill(6) cần bao nhiêu phép gán theo số phần tử?

## Đáp án gợi ý
1. Cả ba phần tử bằng 0 do khởi tạo giá trị với danh sách rỗng.
2. Bốn phép gán, tức O(N) với N = 4.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-array-khoi-tao-fill/).
