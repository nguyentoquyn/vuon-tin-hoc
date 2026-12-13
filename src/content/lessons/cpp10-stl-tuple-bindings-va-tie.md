---
title: "Đọc và gán tuple trong C++17"
summary: "Dùng structured bindings để đặt tên các trường của tuple."
grades: [10]
topic: "C++17 · pair và tuple"
keywords: ["C++17", "STL", "tuple", "structured bindings", "tie"]
---

## Mục tiêu
- Gom ba trường bằng std::tuple.
- Tách tuple bằng structured bindings và gán bằng std::tie.

## Giải thích
`std::tuple<T...>` chứa một số trường có kiểu có thể khác nhau; `std::get<I>`(t) đọc trường theo vị trí I biết lúc biên dịch. Structured bindings từ C++17 cho phép viết auto [ma, diem, hopLe] = t; để đặt tên các trường dễ đọc hơn. Dùng const auto& nếu muốn tránh sao chép tuple khi chỉ đọc. std::tie(a, b) = tuple có thể gán từng trường vào biến đã có; số lượng và kiểu cần tương thích.

Truy cập `std::get<I>` và tách structured binding có chi phí hằng số đối với các kiểu trường có chi phí hằng số. Sao chép tuple có chi phí tổng theo chi phí sao chép từng trường.

## Ví dụ
~~~cpp
#include <iostream>
#include <string>
#include <tuple>

int main() {
    std::tuple<int, std::string, double> hs{12, "An", 8.5};
    const auto& [ma, ten, diem] = hs;
    std::cout << ten << " " << diem << "\n";
}
~~~

Structured binding tạo tên ma, ten, diem tương ứng ba trường. Dùng const auto& để liên kết tham chiếu chỉ đọc, không sao chép chuỗi trong tuple.

## Luyện tập
1. Trong tuple<int, string, double>, biểu thức std::get<2>(t) truy cập kiểu trường nào?
2. Khi tuple lớn và chỉ đọc, vì sao const auto& [a, b, c] thường phù hợp hơn auto [a, b, c]?

## Đáp án gợi ý
1. Trường thứ ba có kiểu double. Chỉ số trường bắt đầu từ 0.
2. Bản tham chiếu tránh sao chép các trường, còn const đảm bảo chỉ đọc qua binding.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-tuple-bindings-va-tie/).
