---
title: "C++17 – Lưu giá trị duy nhất theo thứ tự với set"
summary: "Dùng set để loại giá trị trùng và duyệt theo comparator."
grades: [10]
topic: "C++17 · map và set"
keywords: ["C++17", "STL", "set", "duy nhất", "thứ tự"]
---

## Mục tiêu
- Nhận biết set chỉ giữ một bản cho mỗi giá trị tương đương.
- Dùng kết quả insert để biết giá trị mới được thêm hay đã có.

## Giải thích
std::set<Key> là container liên kết có thứ tự, chỉ giữ một khóa cho mỗi lớp tương đương theo comparator. Với comparator mặc định cho số nguyên, duyệt set cho các giá trị tăng dần. insert(value) trả pair<iterator, bool>; bool bằng true khi phần tử mới được thêm, false khi phần tử tương đương đã có. set không cung cấp truy cập theo vị trí chỉ số như vector.

Tìm, chèn và xóa theo khóa thường O(log n) với n phần tử; duyệt toàn bộ O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <set>

int main() {
    std::set<int> ma;
    auto a = ma.insert(8);
    auto b = ma.insert(3);
    auto c = ma.insert(8);
    for (int x : ma) std::cout << x << " ";
    std::cout << c.second << "\n";
}
~~~

Set chỉ chứa 3 và 8, theo thứ tự. Lần chèn 8 thứ hai không thêm phần tử nên c.second là false.

## Luyện tập
1. Chèn 5 vào set đang chứa 2, 5, 9. Size có tăng không?
2. Duyệt set n phần tử một lần có độ phức tạp nào?

## Đáp án gợi ý
1. Không, vì khóa 5 đã tương đương với phần tử hiện có và set không lưu bản trùng.
2. O(n), vì mỗi phần tử được thăm một lần.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-set-khoa-duy-nhat/).
