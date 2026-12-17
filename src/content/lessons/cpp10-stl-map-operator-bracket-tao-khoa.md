---
title: "C++17 – Cẩn thận map::operator[] tự tạo khóa"
summary: "Tránh vô tình sửa map chỉ vì muốn đọc giá trị của một khóa."
grades: [10]
topic: "C++17 · map và tra cứu"
keywords: ["C++17", "STL", "map", "operator[]", "tra cứu"]
---

## Mục tiêu
- Biết operator[] chèn khóa chưa tồn tại.
- Chọn find hoặc at khi chỉ muốn đọc.

## Giải thích
Trong map, biểu thức m[key] trả tham chiếu tới giá trị ánh xạ. Nếu key chưa có, operator[] chèn cặp mới và khởi tạo giá trị mặc định; với int, giá trị mặc định là 0. Vì vậy một phép đọc có thể thay đổi size của map. Dùng find để kiểm tra sự tồn tại mà không sửa container, hoặc at nếu muốn đọc một khóa phải có và chấp nhận ngoại lệ khi khóa thiếu.

operator[] và find trong map có O(log n) chi phí. Chèn khóa thiếu có thêm việc tạo giá trị mặc định.

## Ví dụ
~~~cpp
#include <iostream>
#include <map>

int main() {
    std::map<int, int> diem{{3, 8}};
    std::cout << diem.size() << "\n";
    int x = diem[9];
    std::cout << x << " " << diem.size() << "\n";
}
~~~

Ban đầu map có một phần tử. Đọc diem[9] đã chèn khóa 9 với giá trị mặc định 0, nên kích thước tăng thành hai.

## Luyện tập
1. Với map<string, int> dem rỗng, biểu thức dem["mèo"] dùng để in có thể gây tác dụng phụ gì?
2. Bạn muốn đọc khóa 4 và báo thiếu nếu chưa có, không chèn. Nên chọn find hay operator[]?

## Đáp án gợi ý
1. Nó chèn khóa "mèo" với giá trị int mặc định 0, làm map đổi size.
2. Dùng find (hoặc at nếu muốn ngoại lệ). find không sửa map và cho biết liệu iterator có bằng end() hay không.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-map-operator-bracket-tao-khoa/).
