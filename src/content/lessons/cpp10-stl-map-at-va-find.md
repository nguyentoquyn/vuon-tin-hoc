---
title: "C++17 – Đọc map an toàn bằng at và find"
summary: "Chọn cách tra cứu theo việc khóa có bắt buộc phải tồn tại hay không."
grades: [10]
topic: "C++17 · map và tra cứu"
keywords: ["C++17", "STL", "map", "at", "find"]
---

## Mục tiêu
- Phân biệt find trả iterator với at trả tham chiếu.
- Xử lý trường hợp khóa không có mà không chèn phần tử mới.

## Giải thích
find(key) trả iterator tới phần tử hoặc end() khi không có; cách này phù hợp khi thiếu là trường hợp bình thường cần xử lý. at(key) trả tham chiếu tới mapped value và ném std::out_of_range nếu không tìm thấy. Cả hai không chèn khóa. Tránh dùng iterator sau khi xóa phần tử tương ứng; map chỉ vô hiệu hóa iterator tới phần tử bị xóa, còn iterator khác tiếp tục hợp lệ.

Với std::map có n phần tử, find và at đều cần O(log n).

## Ví dụ
~~~cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<int, std::string> ten{{2, "Binh"}, {7, "Chi"}};
    auto it = ten.find(7);
    if (it != ten.end()) std::cout << it->second << "\n";
    std::cout << ten.at(2) << "\n";
}
~~~

find được kiểm tra với end() trước khi đọc second; at truy cập khóa 2 đã biết tồn tại. Cả hai đều không thêm khóa mới.

## Luyện tập
1. find(10) trả về ten.end(). Có được đọc it->second không?
2. at(10) làm gì khi khóa 10 chưa có? Map có bị thêm khóa không?

## Đáp án gợi ý
1. Không. end() không trỏ tới phần tử. Phải kiểm tra it != end() trước khi truy cập.
2. Nó ném std::out_of_range và không chèn khóa 10.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-map-at-va-find/).
