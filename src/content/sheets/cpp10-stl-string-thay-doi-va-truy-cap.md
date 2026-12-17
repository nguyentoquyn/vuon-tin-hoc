---
title: "Tra nhanh – C++17 – Thay đổi chuỗi với std::string"
summary: "Dùng chuỗi sở hữu dữ liệu, truy cập ký tự và xử lý kích thước hợp lệ."
grades: [10]
topic: "C++17 · string"
keywords: ["C++17", "STL", "string", "ký tự", "chuỗi"]
lesson: "cpp10-stl-string-thay-doi-va-truy-cap"
---

## Ghi nhớ
- std::string sở hữu và quản lý dãy ký tự.
- size() đếm đối tượng char; chuỗi UTF-8 có số byte, không phải số chữ Unicode.
- at(size()) ném ngoại lệ; `operator[](size())` chỉ đọc được char null, không được ghi khác null.
- push_back thêm một ký tự vào cuối.
- size và truy cập ký tự là O(1).
- push_back khấu hao O(1), đôi khi phải cấp phát lại O(n).

Ôn [bài thay đổi chuỗi với std::string](/bai-hoc/cpp10-stl-string-thay-doi-va-truy-cap/).
