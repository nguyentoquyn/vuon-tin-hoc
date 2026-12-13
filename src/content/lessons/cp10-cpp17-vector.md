---
title: "Lưu dãy kích thước thay đổi bằng vector"
summary: "Tạo vector theo kích thước đầu vào, thêm phần tử và duyệt đúng phạm vi hiện có."
grades: [10]
topic: "C++17 · Vector"
keywords: ["C++17", "vector", "dãy động", "size", "push_back"]
---

## Mục tiêu

- Chọn vector khi kích thước chỉ biết lúc chạy.
- Dùng size và push_back mà không truy cập phần tử chưa tồn tại.

## Giải thích

`std::vector<T>` là dãy có kích thước thay đổi trong thư viện `<vector>`. `vector<int> a(n)` tạo n phần tử int, được khởi tạo bằng 0. `push_back(x)` thêm phần tử cuối, còn `size()` cho số phần tử hiện có.

Chỉ số hợp lệ là 0 đến `size()-1`, nếu vector không rỗng. `operator[]` không kiểm tra biên; `at(i)` kiểm tra và ném ngoại lệ nếu i ngoài phạm vi. Trước khi lấy phần tử cuối, hãy bảo đảm vector có ít nhất một phần tử.

## Ví dụ minh họa

Đọc n số vào vector và cộng chúng. Với n = 3, các giá trị 4, 1, 6 cho tổng 11.

~~~cpp
#include <iostream>
#include <vector>

int main() {
    int n;
    std::cin >> n;
    std::vector<int> a(n);
    long long tong = 0;
    for (int i = 0; i < n; ++i) {
        std::cin >> a[i];
        tong += a[i];
    }
    std::cout << tong << '\n';
    return 0;
}
~~~

## Luyện tập

1. Sau `std::vector<int> a(4);`, vector có bao nhiêu phần tử và các int bắt đầu bằng giá trị nào?
2. Vector có 3 phần tử. Chỉ số cuối là gì, và `a[3]` có hợp lệ không?

### Đáp án có giải thích

1. Có 4 phần tử, mỗi int ban đầu bằng 0.
2. Chỉ số cuối là 2; `a[3]` không hợp lệ vì nằm ngoài phạm vi. `operator[]` không tự kiểm tra.

[Mở cheatsheet của bài](/cheatsheet/cp10-cpp17-vector/)