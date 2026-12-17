---
title: "C++17 – Chọn container liên kết theo yêu cầu"
summary: "Cân nhắc thứ tự, khóa duy nhất, bản trùng và chi phí tra cứu."
grades: [10]
topic: "C++17 · lựa chọn container"
keywords: ["C++17", "STL", "map", "set", "unordered_map", "lựa chọn"]
---

## Mục tiêu
- So sánh map/set với unordered_map/unordered_set.
- Chọn cấu trúc theo thứ tự và số lần xuất hiện cần giữ.

## Giải thích
map và set có thứ tự theo comparator, lưu khóa duy nhất, và cung cấp thao tác logarithmic. unordered_map và unordered_set không có thứ tự duyệt; thao tác trung bình hằng số nhưng trường hợp xấu tuyến tính. Dùng map khi cần giá trị ứng với khóa; set khi chỉ cần lưu thành viên. Dùng phiên bản unordered khi không cần thứ tự và muốn tra cứu trung bình nhanh. Nếu cần giữ khóa lặp, xem multimap hoặc multiset. Các độ phức tạp chưa tính chi phí hash hoặc so sánh kiểu tùy chỉnh.

Với n phần tử, map/set thường O(log n); unordered containers trung bình O(1), xấu nhất O(n). Bộ nhớ phụ và hằng số thời gian phụ thuộc hiện thực.

## Ví dụ
~~~cpp
#include <iostream>
#include <map>
#include <set>
#include <unordered_map>
#include <unordered_set>

int main() {
    std::set<int> thuTu{4, 2, 4};
    std::unordered_set<int> thanhVien{4, 2, 4};
    std::cout << *thuTu.begin() << " " << thanhVien.size() << "\n";
}
~~~

set duyệt phần tử nhỏ nhất trước; unordered_set không hứa thứ tự. Cả hai loại bỏ bản trùng tương đương.

## Luyện tập
1. Bài cần in tất cả khóa theo thứ tự tăng. Chọn map hay unordered_map?
2. Bài chỉ cần kiểm tra một giá trị có xuất hiện hay không, không cần thứ tự. Cấu trúc nào có tra cứu trung bình O(1)?

## Đáp án gợi ý
1. map, vì map duy trì thứ tự comparator khi duyệt.
2. unordered_set nếu chỉ cần thành viên; unordered_map nếu mỗi khóa còn gắn với dữ liệu.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-chon-container-lien-ket/).
