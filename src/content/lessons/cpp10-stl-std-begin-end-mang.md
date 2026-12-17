---
title: "C++17 – Dùng std::begin và std::end thống nhất"
summary: "Lấy iterator đầu và sau-cuối từ container hoặc mảng C."
grades: [10]
topic: "C++17 · iterator và range"
keywords: ["C++17", "STL", "std::begin", "std::end", "array"]
---

## Mục tiêu
- Dùng API tự do để lấy đầu và cuối của một range.
- Tránh suy ra độ dài mảng từ con trỏ sau khi truyền vào hàm.

## Giải thích
std::begin(range) và std::end(range) trong <iterator> cung cấp mốc duyệt cho container chuẩn và cả mảng C khi mảng còn nguyên kiểu mảng. Với C array, std::end trả con trỏ ngay sau phần tử cuối. Nếu mảng đã chuyển thành con trỏ khi truyền vào hàm, hàm không còn biết số phần tử; hãy truyền thêm kích thước hoặc dùng std::array/vector.

Lấy iterator đầu/cuối của vector, std::array và mảng C là O(1). Duyệt đoạn n phần tử tốn O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <iterator>

int main() {
    int a[]{3, 1, 4};
    for (auto it = std::begin(a); it != std::end(a); ++it)
        std::cout << *it << " ";
}
~~~

begin trỏ tới a[0], end trỏ ngay sau a[2]. Vòng lặp dừng trước khi giải tham chiếu iterator end.

## Luyện tập
1. Mảng int a[5] còn nguyên kiểu trong hàm. std::end(a) trỏ tới phần tử nào?
2. Một tham số hàm nhận int* p. Tại sao std::end(p) không thể suy ra mốc cuối của mảng gốc?

## Đáp án gợi ý
1. Nó trỏ ngay sau phần tử cuối a[4], không phải một phần tử để đọc.
2. p chỉ là con trỏ, không mang theo số phần tử. Cần truyền kích thước riêng hoặc dùng kiểu container giữ kích thước.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-std-begin-end-mang/).
