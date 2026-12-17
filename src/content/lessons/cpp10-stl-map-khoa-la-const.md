---
title: "C++17 – Vì sao không thể sửa trực tiếp khóa trong std::map?"
summary: "Hiểu khóa map là const để cấu trúc thứ tự vẫn hợp lệ."
grades: [10]
topic: "C++17 · map và iterator"
keywords: ["C++17", "STL", "map", "const key", "iterator"]
---

## Mục tiêu
- Nhận biết kiểu value_type của map có khóa bất biến.
- Đổi khóa bằng cách xóa phần tử cũ rồi chèn khóa mới.

## Giải thích
Phần tử map có kiểu cặp mà trường khóa là const Key; điều này ngăn chương trình sửa khóa trực tiếp thông qua iterator. Nếu đổi khóa ngay tại chỗ, thứ tự cây có thể sai và tìm kiếm không còn đúng. Muốn đổi khóa, trước hết tìm khóa đích và chọn chính sách nếu nó đã tồn tại. Nếu đích chưa có, giữ mapped value, xóa phần tử cũ rồi chèn khóa mới; không xóa nguồn trước khi biết việc đổi có xung đột hay không. Khi duyệt, cặp structured binding theo tham chiếu giữ khóa chỉ đọc nhưng mapped value có thể sửa.

Tìm, xóa và chèn O(log n) trong map. Sao chép string dài L thêm O(L), nên ví dụ đổi khóa tổng O(log n + L).

## Ví dụ
~~~cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<int, std::string> bang{{3, "An"}};
    auto it = bang.find(3);
    if (it != bang.end() && bang.find(8) == bang.end()) {
        std::string ten = it->second;
        bang.erase(it);
        bang.emplace(8, ten);
    }
    std::cout << bang.begin()->first << "\n";
}
~~~

Mã lưu mapped value, xóa khóa 3 rồi chèn lại dưới khóa 8. Cố gán it->first = 8 sẽ không biên dịch vì khóa là const.

## Luyện tập
1. Vì sao map không cho sửa key qua iterator?
2. Nếu khóa 8 đã tồn tại, có nên xóa khóa 3 trước khi quyết định ghi đè không?

## Đáp án gợi ý
1. Sửa khóa có thể phá thứ tự mà map dựa vào để tìm kiếm; khóa được xem là bất biến trong phần tử.
2. Không. Kiểm tra khóa 8 trước khi xóa; nếu có xung đột thì giữ khóa 3 cho tới khi chọn chính sách gộp hoặc từ chối rõ ràng.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-map-khoa-la-const/).
