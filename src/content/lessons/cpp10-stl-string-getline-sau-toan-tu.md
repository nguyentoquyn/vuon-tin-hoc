---
title: "C++17 – Dùng getline sau khi nhập dữ liệu bằng cin"
summary: "Dọn phần còn lại của dòng trước khi gọi getline."
grades: [10]
topic: "C++17 · nhập chuỗi"
keywords: ["C++17", "STL", "string", "getline", "cin"]
---

## Mục tiêu
- Giải thích ký tự xuống dòng còn trong bộ đệm sau operator>>.
- Dùng ignore trước getline khi cần đọc cả dòng kế tiếp.

## Giải thích
Toán tử >> đọc một giá trị rồi dừng trước ký tự phân cách; khi nhập số, ký tự xuống dòng người dùng gõ thường vẫn còn trong luồng. Gọi getline ngay sẽ đọc phần còn lại đó, có thể là một dòng rỗng. Sau khi đọc token cuối cùng trên dòng, dùng cin.ignore(numeric_limits<streamsize>::max(), '\n') để bỏ phần còn lại tới xuống dòng. Không gọi ignore trước mọi getline một cách máy móc nếu trước đó đã dùng getline và không còn ký tự dư.

Đọc một dòng có độ dài m cần O(m) thời gian và O(m) vùng chứa cho chuỗi. ignore đọc tối đa tới dấu xuống dòng.

## Ví dụ
~~~cpp
#include <iostream>
#include <limits>
#include <string>

int main() {
    int lop;
    std::string hoTen;
    std::cin >> lop;
    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
    std::getline(std::cin, hoTen);
    std::cout << lop << ": " << hoTen << "\n";
}
~~~

Sau khi nhập 10 rồi nhấn Enter, ignore bỏ dấu xuống dòng còn lại; getline tiếp theo đọc cả họ tên, kể cả khoảng trắng.

## Luyện tập
1. Sau std::cin >> n, getline tiếp theo thường nhận gì nếu người dùng đã nhấn Enter?
2. Khi nào nên dùng ignore với numeric_limits<streamsize>::max()?

## Đáp án gợi ý
1. Nó có thể nhận phần còn lại rỗng của dòng đang đọc vì ký tự xuống dòng chưa bị lấy khỏi luồng.
2. Khi cần bỏ toàn bộ phần còn lại của dòng hiện tại trước khi đọc một dòng mới, chẳng hạn sau khi trích một số bằng >>.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-string-getline-sau-toan-tu/).
