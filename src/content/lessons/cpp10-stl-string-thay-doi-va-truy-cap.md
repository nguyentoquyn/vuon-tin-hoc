---
title: "C++17 – Thay đổi chuỗi với std::string"
summary: "Dùng chuỗi sở hữu dữ liệu, truy cập ký tự và xử lý kích thước hợp lệ."
grades: [10]
topic: "C++17 · string"
keywords: ["C++17", "STL", "string", "ký tự", "chuỗi"]
---

## Mục tiêu
- Phân biệt độ dài chuỗi với chỉ số ký tự hợp lệ.
- Cập nhật chuỗi qua API chuẩn và tránh truy cập ngoài phạm vi.

## Giải thích
std::string sở hữu một dãy ký tự có thể thay đổi. size() trả số đối tượng char hiện có; với UTF-8, đó là số byte chứ không phải số chữ Unicode; các vị trí hợp lệ là 0 đến size() − 1. at(i) ném std::out_of_range khi i >= size(). `operator[](i)` đọc ký tự nếu i < size(); tại đúng i = size(), đọc trả char null, nhưng không được ghi giá trị khác char null vào vị trí này. push_back thêm một ký tự, clear xóa nội dung. Chuỗi chuẩn vẫn có thể chứa ký tự byte 0 ở giữa, nên không đồng nhất size() với thao tác xử lý một chuỗi C kết thúc bằng ký tự 0.

size() là O(1), truy cập một ký tự O(1), push_back có chi phí khấu hao O(1) và có thể O(n) khi cấp phát lại.

## Ví dụ
~~~cpp
#include <iostream>
#include <string>

int main() {
    std::string ten = "Lan";
    ten.at(0) = 'M';
    ten.push_back('!');
    std::cout << ten << " " << ten.size() << "\n";
}
~~~

Chuỗi trở thành Man! và có bốn ký tự. Đọc ten[ten.size()] trả char null để tương thích kết thúc chuỗi, nhưng vị trí này không thuộc size(); at(ten.size()) ném std::out_of_range.

## Luyện tập
1. Với string s có nội dung abc, s[s.size()] đọc được giá trị nào?
2. Với string s có size() bằng 3, at(s.size()) làm gì?

## Đáp án gợi ý
1. s[s.size()] đọc được char null, tức giá trị char{}; nó không làm size tăng.
2. at(s.size()) ném std::out_of_range vì vị trí size() không thuộc các ký tự của chuỗi.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-string-thay-doi-va-truy-cap/).
