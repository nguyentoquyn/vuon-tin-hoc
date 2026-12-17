---
title: "C++17 – Kiểm tra phần tử có trong unordered_set"
summary: "Lưu tập giá trị đã thấy để kiểm tra lặp lại nhanh theo trung bình."
grades: [10]
topic: "C++17 · unordered_set"
keywords: ["C++17", "STL", "unordered_set", "membership", "hash"]
---

## Mục tiêu
- Dùng insert để vừa thử thêm vừa biết giá trị đã tồn tại.
- So sánh chi phí trung bình với trường hợp xấu.

## Giải thích
unordered_set giữ các giá trị duy nhất, dùng hash để chọn bucket và không duy trì thứ tự. insert(x) trả pair<iterator, bool>; bool true nếu giá trị mới được thêm, false nếu giá trị tương đương đã có. Mẫu này dùng được để kiểm tra lần đầu xuất hiện trong khi quét dãy. Với khóa tùy chỉnh, phải cung cấp hash và phép so sánh bằng tương thích.

n lần insert có thời gian kỳ vọng O(n) tổng và O(k) bộ nhớ cho k giá trị riêng; trường hợp xấu có thể O(n²).

## Ví dụ
~~~cpp
#include <iostream>
#include <unordered_set>
#include <vector>

int main() {
    std::vector<int> a{4, 7, 4, 9};
    std::unordered_set<int> daThay;
    for (int x : a) {
        auto [it, moi] = daThay.insert(x);
        std::cout << x << ":" << moi << " ";
    }
}
~~~

Giá trị 4 đầu tiên có cờ true, lần xuất hiện thứ hai có false. Cờ này báo có chèn mới hay không.

## Luyện tập
1. insert(7) lần hai vào unordered_set trả bool nào?
2. Vì sao unordered_set không phù hợp nếu đầu ra phải luôn liệt kê giá trị tăng dần?

## Đáp án gợi ý
1. false, vì phần tử tương đương đã có và set vẫn chỉ giữ một bản.
2. Thứ tự duyệt của nó không được bảo đảm. Dùng set nếu cần duyệt theo thứ tự.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-unordered-set-kiem-tra-thanh-vien/).
