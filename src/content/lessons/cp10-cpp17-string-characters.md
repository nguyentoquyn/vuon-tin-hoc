---
title: "Chuỗi string và ký tự trong C++17"
summary: "Lưu văn bản bằng string, truy cập ký tự và chọn cin hay getline để đọc."
grades: [10]
topic: "C++17 · Chuỗi ký tự"
keywords: ["C++17", "string", "ký tự", "chuỗi", "getline"]
---

## Mục tiêu

- Duyệt ký tự trong phạm vi của một string.
- Chọn cách đọc phù hợp cho một từ hoặc cả dòng.

## Giải thích

`std::string` trong `<string>` lưu dãy ký tự. Chỉ số bắt đầu từ 0; nếu chuỗi dài n thì `s[i]` hợp lệ khi 0 ≤ i < n. `size()` trả số đơn vị char được lưu.

`cin >> s` đọc một từ và dừng tại khoảng trắng. `getline(cin, s)` đọc cả dòng. Sau `cin >> n`, ký tự xuống dòng còn trong luồng; trước getline tiếp theo cần bỏ phần còn lại của dòng, chẳng hạn dùng `cin.ignore` với `<limits>`. Trong UTF-8, một chữ tiếng Việt có thể chiếm nhiều byte, nên mỗi char không nhất thiết là một chữ nhìn thấy.

## Ví dụ minh họa

Đếm chữ `a` trong một từ ASCII. Vòng range-for lần lượt nhận từng char; so sánh phân biệt chữ thường và chữ hoa.

~~~cpp
#include <iostream>
#include <string>

int main() {
    std::string s;
    std::cin >> s;
    int dem = 0;
    for (char c : s) {
        if (c == 'a') ++dem;
    }
    std::cout << dem << '\n';
    return 0;
}
~~~

## Luyện tập

1. Với chuỗi `bananas`, chương trình đếm được mấy chữ `a`?
2. Cần đọc cả dòng `lap trinh C++`. Nên dùng `cin >> s` hay `getline(cin, s)`?

### Đáp án có giải thích

1. Có 3 chữ `a`. Vòng lặp xét từng char trong `bananas`.
2. Dùng getline vì dòng có khoảng trắng; `cin >> s` chỉ đọc từ đầu tiên rồi dừng.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-string-characters/)