---
title: "C++17 – Chuyển quyền sở hữu bằng unique_ptr"
summary: "Dùng move để chuyển một chủ sở hữu duy nhất của tài nguyên."
grades: [10]
topic: "C++17 · smart pointer"
keywords: ["C++17", "STL", "unique_ptr", "move", "ownership"]
---

## Mục tiêu
- Hiểu unique_ptr không thể sao chép.
- Chuyển quyền bằng std::move và kiểm tra nullptr sau chuyển.

## Giải thích
std::unique_ptr<T> biểu diễn quyền sở hữu độc nhất một đối tượng; khi unique_ptr bị hủy, đối tượng được giải phóng. Không thể sao chép vì sẽ tạo hai chủ sở hữu độc lập cùng xóa một tài nguyên. Có thể chuyển quyền bằng std::move. Sau move, unique_ptr nguồn rỗng; kiểm tra if (p) hoặc p != nullptr trước khi giải tham chiếu. Nếu chỉ cần dữ liệu tự động trong phạm vi hàm, biến cục bộ thông thường đơn giản hơn.

Move unique_ptr thông thường O(1), không di chuyển đối tượng được sở hữu; dereference O(1).

## Ví dụ
~~~cpp
#include <iostream>
#include <memory>
#include <utility>

int main() {
    auto a = std::make_unique<int>(42);
    auto b = std::move(a);
    if (!a) std::cout << "a rong ";
    std::cout << *b << "\n";
}
~~~

Quyền sở hữu chuyển từ a sang b; a rỗng, b sở hữu giá trị 42. Không giải tham chiếu a sau chuyển.

## Luyện tập
1. Có thể viết auto b = a nếu a là unique_ptr<int> không?
2. Sau chuyển quyền, nên kiểm tra gì trước khi dùng *a?

## Đáp án gợi ý
1. Không, vì unique_ptr không cho sao chép. Dùng std::move(a) để chuyển quyền.
2. Kiểm tra a != nullptr; sau move a thường rỗng và không được giải tham chiếu.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-unique-ptr-chuyen-quyen/).
