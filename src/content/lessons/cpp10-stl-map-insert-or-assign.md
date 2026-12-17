---
title: "C++17 – Cập nhật hoặc chèn bằng insert_or_assign"
summary: "Ghi giá trị mới cho khóa có sẵn hoặc thêm cặp khóa–giá trị."
grades: [10]
topic: "C++17 · map và cập nhật"
keywords: ["C++17", "STL", "insert_or_assign", "map"]
---

## Mục tiêu
- Chọn insert_or_assign khi luôn muốn giá trị mới thắng.
- Phân biệt thao tác cập nhật với try_emplace.

## Giải thích
insert_or_assign(key, value) chèn cặp nếu key chưa có; nếu đã có, nó gán mapped value mới. Kết quả cũng là pair<iterator, bool>, nhưng bool báo phần tử được chèn mới, không phải báo phép gán thành công. Khác try_emplace, API này chủ định thay giá trị cũ khi khóa trùng. Nếu muốn chỉ chèn và giữ dữ liệu cũ, dùng try_emplace hoặc insert.

Trên std::map, tìm/chèn/cập nhật theo khóa O(log n), cộng chi phí gán mapped value nếu khóa đã tồn tại.

## Ví dụ
~~~cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<int, std::string> trangThai{{7, "cho"}};
    auto [it, moi] = trangThai.insert_or_assign(7, "xong");
    std::cout << moi << " " << it->second << "\n";
}
~~~

Khóa 7 đã tồn tại nên mapped value đổi thành xong, còn moi là false vì không chèn khóa mới.

## Luyện tập
1. Khóa đã có và insert_or_assign thay giá trị. Cờ bool trả về là true hay false?
2. Nếu muốn giữ nguyên giá trị cũ khi khóa đã tồn tại, chọn insert_or_assign hay try_emplace?

## Đáp án gợi ý
1. False, vì cờ báo phần tử có được chèn mới không; trường hợp này chỉ gán lại giá trị.
2. Chọn try_emplace, vì nó không ghi đè mapped value khi khóa đã có.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-map-insert-or-assign/).
