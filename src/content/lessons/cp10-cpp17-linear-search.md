---
title: "Tìm kiếm tuần tự bằng iterator trong C++"
summary: "Duyệt const_iterator đến end và báo rõ trường hợp không tìm thấy."
grades: [10]
topic: "C++17 · Tìm tuần tự bằng iterator"
keywords: ["C++17", "tìm kiếm tuần tự", "const_iterator", "end", "độ phức tạp"]
---

## Mục tiêu

- Tìm phần tử đầu tiên khớp bằng iterator thay vì chỉ số.
- So sánh iterator kết quả với end trước khi đọc giá trị.

## Giải thích

Tìm tuần tự không cần dãy sắp xếp. Bắt đầu từ cbegin(), tăng iterator tới cend(), và dừng khi tìm thấy giá trị. Hàm có thể trả iterator tìm được; nếu không có, trả cend(). Iterator cend là mốc sau phần tử cuối, không được giải tham chiếu. Người gọi phải so sánh kết quả với cend() trước khi đọc.

Duyệt mất O(n) thời gian trong trường hợp xấu và O(1) bộ nhớ phụ. Iterator chỉ còn hợp lệ khi vector không bị thao tác làm vô hiệu hóa nó; dùng kết quả ngay với container còn sống.

## Ví dụ minh họa

Hàm trả const_iterator đầu tiên có giá trị x hoặc end của đúng vector đã truyền vào.

~~~cpp
#include <iostream>
#include <vector>

std::vector<int>::const_iterator timDau(const std::vector<int>& a, int x) {
    for (auto it = a.cbegin(); it != a.cend(); ++it)
        if (*it == x) return it;
    return a.cend();
}

int main() {
    std::vector<int> a{4, 9, 2, 9};
    auto it = timDau(a, 9);
    if (it != a.cend()) std::cout << *it << '\n';
    else std::cout << "khong co\n";
}
~~~

Iterator trỏ tới giá trị 9 đầu tiên. Nếu không tìm thấy, hàm trả a.cend() và nhánh else không giải tham chiếu mốc sau-cuối.

## Luyện tập

1. Hàm trả iterator nào khi tìm 9 trong [4, 9, 2, 9]?
2. Vì sao phải so sánh kết quả với a.cend() trước khi dùng *it?

### Đáp án có giải thích

1. Iterator trỏ tới phần tử 9 ở vị trí thứ hai trong dãy, chỉ số 1; lần khớp sau không được xét.
2. Nếu không tìm thấy, kết quả là cend(), vốn không trỏ tới phần tử và không được giải tham chiếu.

[Ôn cheatsheet của bài](/cheatsheet/cp10-cpp17-linear-search/)
