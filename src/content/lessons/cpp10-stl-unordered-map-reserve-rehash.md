---
title: "C++17 – Dự trữ bucket cho unordered_map"
summary: "Giảm rehash khi biết trước số phần tử cần lưu trong bảng băm."
grades: [10]
topic: "C++17 · unordered_map và bộ nhớ"
keywords: ["C++17", "STL", "unordered_map", "reserve", "rehash"]
---

## Mục tiêu
- Dùng reserve với số phần tử dự kiến.
- Biết rehash làm iterator cũ mất hiệu lực nhưng không làm hỏng tham chiếu.

## Giải thích
unordered_map::reserve(n) xin đủ số bucket cho ít nhất n phần tử theo max_load_factor hiện tại; việc này có thể gọi rehash. Rehash đổi cách phân bố phần tử, làm mọi iterator tới phần tử của bảng mất hiệu lực. Con trỏ và tham chiếu tới phần tử vẫn hợp lệ qua rehash theo quy tắc của unordered associative containers, dù iterator không còn dùng được. Hãy dự trữ trước khi lưu iterator qua các thao tác chèn có thể rehash.

reserve/rehash có chi phí trung bình tuyến tính theo số phần tử đang có, trường hợp xấu có thể bậc hai. Thao tác chèn riêng lẻ có chi phí trung bình O(1).

## Ví dụ
~~~cpp
#include <iostream>
#include <unordered_map>

int main() {
    std::unordered_map<int, int> dem;
    dem.reserve(1000);
    for (int i = 0; i < 1000; ++i) ++dem[i % 50];
    std::cout << dem.size() << "\n";
}
~~~

Bảng được dự trữ cho tới 1000 phần tử trước khi thêm, nhưng chương trình chỉ tạo 50 khóa khác nhau. reserve nhận số phần tử dự kiến, không phải số bucket chính xác.

## Luyện tập
1. Sau rehash, một iterator lấy trước đó tới phần tử có còn dùng được không?
2. Sau rehash, một tham chiếu tới mapped value có bị vô hiệu hóa không?

## Đáp án gợi ý
1. Không. Rehash vô hiệu hóa mọi iterator của unordered_map.
2. Không theo quy tắc chuẩn của unordered_map; rehash không vô hiệu hóa con trỏ hoặc tham chiếu tới phần tử, nhưng iterator bị vô hiệu hóa.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-unordered-map-reserve-rehash/).
