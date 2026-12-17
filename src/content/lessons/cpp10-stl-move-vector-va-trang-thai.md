---
title: "C++17 – Chuyển quyền sở hữu vector bằng move"
summary: "Hiểu std::move là cast tạo điều kiện chuyển tài nguyên chứ không tự di chuyển."
grades: [10]
topic: "C++17 · sao chép và chuyển tài nguyên"
keywords: ["C++17", "STL", "move", "vector", "value category"]
---

## Mục tiêu
- Phân biệt std::move với bản thân thao tác chuyển.
- Không giả định container nguồn sau move có size cụ thể.

## Giải thích
std::move(x) tạo một biểu thức rvalue để overload nhận rvalue có thể được chọn; nó không tự sao chép hay di chuyển dữ liệu. Với vector, move-construction thường chuyển quyền quản lý vùng phần tử thay vì chép từng giá trị. Sau khi move, đối tượng nguồn vẫn còn hợp lệ nhưng trạng thái không xác định cụ thể; có thể gán giá trị mới hoặc clear, nhưng không giả định nó rỗng. Chỉ move khi không cần tiếp tục dùng giá trị cũ như trước.

Move-construction std::vector với allocator mặc định có độ phức tạp O(1); chi phí của kiểu khác tùy API và allocator.

## Ví dụ
~~~cpp
#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> nguon{2, 4, 6};
    std::vector<int> dich = std::move(nguon);
    std::cout << dich.size() << "\n";
    nguon.clear();
}
~~~

dich nhận dữ liệu vector. nguon vẫn là đối tượng hợp lệ nhưng không dựa vào size cụ thể sau move; clear đưa nó về rỗng để dùng lại an toàn.

## Luyện tập
1. std::move(x) có tự gọi hàm move constructor ngay lập tức trong mọi trường hợp không?
2. Sau std::vector<int> b = std::move(a), có thể chắc chắn a.empty() luôn true không?

## Đáp án gợi ý
1. Không. Nó chỉ cast biểu thức để overload phù hợp có thể được chọn; thao tác xảy ra trong hàm nhận rvalue nếu kiểu có overload đó.
2. Không. a hợp lệ nhưng trạng thái không xác định cụ thể; nếu muốn dùng lại như vector rỗng, gọi a.clear().

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-move-vector-va-trang-thai/).
