---
title: "C++17 – Chèn có điều kiện bằng try_emplace"
summary: "Thêm cặp vào map mà không thay thế giá trị đã có."
grades: [10]
topic: "C++17 · map và chèn dữ liệu"
keywords: ["C++17", "STL", "try_emplace", "map"]
---

## Mục tiêu
- Dùng try_emplace khi khóa có thể đã tồn tại.
- Đọc cờ bool và iterator do thao tác trả về.

## Giải thích
try_emplace(key, args...) chèn một phần tử chỉ khi khóa chưa tồn tại. Kết quả là pair gồm iterator và bool: bool bằng true nếu có chèn, false nếu khóa đã có. Khi khóa đã có, mapped object không được tạo từ các đối số của try_emplace; tuy nhiên, biểu thức đối số vẫn được đánh giá trước khi gọi hàm. API này hữu ích khi muốn giữ giá trị cũ và tránh dựng mapped object không cần thiết.

Trong std::map, tìm vị trí và chèn tốn O(log n); chi phí dựng giá trị phụ thuộc constructor khi thật sự chèn.

## Ví dụ
~~~cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<int, std::string> ten{{4, "An"}};
    auto [it, daChen] = ten.try_emplace(4, "Binh");
    std::cout << daChen << " " << it->second << "\n";
}
~~~

Khóa 4 đã có nên daChen là false và giá trị vẫn là An. iterator it trỏ tới phần tử hiện có.

## Luyện tập
1. try_emplace trên khóa đã tồn tại trả bool bằng gì và có thay mapped value không?
2. Nếu khóa chưa có và mapped type là string, try_emplace(8, 5, 'x') sẽ tạo giá trị nào?

## Đáp án gợi ý
1. Bool là false; giá trị đang có không bị thay thế.
2. Nó truyền các đối số cho constructor của string, tạo năm ký tự x khi chèn thành công.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-map-try-emplace/).
