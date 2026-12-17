---
title: "C++17 – Lưu nhiều bản ghi chung khóa bằng multimap"
summary: "Giữ nhiều giá trị cho một khóa và duyệt các bản ghi theo nhóm."
grades: [10]
topic: "C++17 · multimap"
keywords: ["C++17", "STL", "multimap", "khóa trùng", "bản ghi"]
---

## Mục tiêu
- Phân biệt map với multimap khi khóa lặp là dữ liệu có ý nghĩa.
- Dùng equal_range để duyệt mọi phần tử của một khóa.

## Giải thích
std::multimap<Key, Value> giữ thứ tự theo khóa như map nhưng cho phép nhiều cặp có khóa tương đương. equal_range(key) trả cặp iterator xác định đoạn chứa các phần tử tương đương khóa đó; có thể duyệt đoạn này để xem mọi bản ghi. Không giả định thứ tự tương đối của những mapped value cùng khóa trừ quy tắc được API bảo đảm cho thao tác cụ thể; nếu thứ tự đó quan trọng, hãy lưu thứ tự thành một trường rõ ràng.

Tìm đoạn bằng equal_range cần O(log n); duyệt k bản ghi khớp thêm O(k).

## Ví dụ
~~~cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::multimap<int, std::string> lich;
    lich.emplace(10, "Toan");
    lich.emplace(10, "Tin");
    lich.emplace(12, "Van");
    auto [dau, cuoi] = lich.equal_range(10);
    for (auto it = dau; it != cuoi; ++it)
        std::cout << it->second << " ";
}
~~~

equal_range(10) bao đúng hai bản ghi Toan và Tin; khóa 12 nằm ngoài đoạn được trả về.

## Luyện tập
1. Với 20 bản ghi và 3 bản ghi có khóa 5, equal_range rồi duyệt cần thêm bao nhiêu bước để đọc cả nhóm?
2. Nếu mỗi khóa chỉ được phép có một bản ghi, nên dùng map hay multimap?

## Đáp án gợi ý
1. Ba bước duyệt sau khi tìm đoạn; tổng là O(log n + 3).
2. Dùng map, vì map giới hạn một phần tử cho mỗi khóa tương đương.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-multimap-nhieu-gia-tri-mot-khoa/).
