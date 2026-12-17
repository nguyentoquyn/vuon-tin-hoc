---
title: "C++17 – unordered_map – Hệ số tải và cách đặt trước dung lượng"
summary: "Hiểu tỷ lệ tải và thời điểm bảng băm thay đổi số bucket."
grades: [10]
topic: "C++17 · unordered_map và bộ nhớ"
keywords: ["C++17", "STL", "unordered_map", "load_factor", "bucket"]
---

## Mục tiêu
- Đọc load_factor và max_load_factor của bảng.
- Dự trữ dung lượng theo số phần tử dự kiến trước khi thêm.

## Giải thích
load_factor() là tỷ lệ số phần tử trên số bucket hiện tại. max_load_factor() cho ngưỡng tải tối đa mà container dùng để quyết định tăng bucket khi cần. reserve(n) yêu cầu đủ bucket để chứa ít nhất n phần tử theo ngưỡng tải hiện tại; không phải reserve(n) bucket. Thay đổi max_load_factor trước khi reserve nếu thật sự cần điều chỉnh, nhưng với bài contest, reserve theo số khóa ước tính thường đã đủ.

load_factor và max_load_factor là O(1). reserve có thể thực hiện rehash, thường O(n) và trường hợp xấu có thể O(n²).

## Ví dụ
~~~cpp
#include <iostream>
#include <unordered_map>

int main() {
    std::unordered_map<int, int> dem;
    dem.max_load_factor(0.7f);
    dem.reserve(200);
    std::cout << dem.bucket_count() << " "
              << dem.load_factor() << "\n";
}
~~~

reserve(200) hướng tới sức chứa cho ít nhất 200 phần tử theo load factor hiện thời. Số bucket in ra do thư viện chọn, không nhất thiết bằng 200.

## Luyện tập
1. load_factor bằng 0.5 có nghĩa gì nếu bảng có 40 phần tử?
2. reserve(300) có yêu cầu đúng 300 bucket không?

## Đáp án gợi ý
1. Số bucket hiện tại xấp xỉ 80, vì load factor bằng số phần tử chia cho số bucket.
2. Không. Nó yêu cầu khả năng chứa ít nhất 300 phần tử theo max_load_factor; thư viện chọn số bucket phù hợp.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-unordered-map-load-factor/).
