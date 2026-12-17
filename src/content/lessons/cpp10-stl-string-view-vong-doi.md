---
title: "C++17 – Dùng string_view mà không làm chủ chuỗi"
summary: "Tạo view có chi phí phù hợp và giữ dữ liệu gốc còn sống."
grades: [10]
topic: "C++17 · string_view"
keywords: ["C++17", "STL", "string_view", "bộ nhớ", "vòng đời"]
---

## Mục tiêu

- Phân biệt view không sở hữu với string sở hữu dữ liệu.
- Chọn constructor theo việc độ dài đã biết hay phải dò dấu null.

## Giải thích

std::string_view giữ địa chỉ vùng ký tự và độ dài nhưng không sao chép hoặc sở hữu dữ liệu. Dựng view từ std::string có size sẵn, sao chép một view, hoặc truyền pointer kèm độ dài đã biết đều O(1). Constructor nhận riêng con trỏ kết thúc bằng ký tự null phải tìm độ dài bằng traits::length nên O(n).

Vùng gốc phải còn sống và không bị tái cấp phát trong suốt thời gian dùng view. Không trả view trỏ vào string cục bộ đã bị hủy. data() không bảo đảm có ký tự null ngay sau cuối view, nên không mặc định truyền data() cho API C.

Tạo view O(1), tạo từ con trỏ kết thúc null O(n); tạo string sở hữu từ k ký tự thường O(k) thời gian và bộ nhớ.

## Ví dụ
~~~cpp
#include <iostream>
#include <string>
#include <string_view>

int main() {
    std::string ma = "ABC-204";
    std::string_view tuString = ma;
    const char* p = "XYZ";
    std::string_view doDaiTuNull(p);
    std::string_view doDaiBietTruoc(p, 3);
    std::string_view banSao = doDaiBietTruoc;
    std::cout << tuString.substr(0, 3) << " " << doDaiTuNull
              << " " << banSao << '\n';
}
~~~

View từ ma dùng size có sẵn; view từ p phải dò ký tự kết thúc; view với độ dài 3 và bản sao chỉ giữ pointer cùng length. Các vùng dữ liệu ở đây còn sống trong suốt main.

## Luyện tập

1. Dựng string_view từ con trỏ null-terminated dài n có cần dò dữ liệu không?
2. Vì sao không thể trả view trỏ tới std::string cục bộ đã hủy?

## Đáp án gợi ý

1. Có. Constructor phải tìm ký tự null bằng traits::length, cần O(n).
2. string_view chỉ lưu địa chỉ và độ dài; khi string bị hủy, vùng dữ liệu không còn vòng đời hợp lệ.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-string-view-vong-doi/).
