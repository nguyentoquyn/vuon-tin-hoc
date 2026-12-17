---
title: "C++17 – Quản lý bộ nhớ tự động bằng RAII"
summary: "Ưu tiên container và smart pointer để tài nguyên được giải phóng đúng lúc."
grades: [10]
topic: "C++17 · quản lý bộ nhớ"
keywords: ["C++17", "STL", "RAII", "vector", "unique_ptr", "memory"]
---

## Mục tiêu
- Giải thích container tự quản lý vùng nhớ của phần tử.
- Dùng make_unique thay cho cặp new/delete khi cần sở hữu đơn.

## Giải thích
RAII gắn vòng đời tài nguyên với vòng đời đối tượng. std::vector tự giải phóng vùng chứa khi rời phạm vi; std::unique_ptr tự xóa đối tượng mà nó sở hữu. Cách này tránh nhiều nhánh return bị quên delete và giảm rò rỉ bộ nhớ. Trong bài contest, dùng vector cho một dãy động thay vì new[] thủ công. Chỉ dùng unique_ptr khi cần sở hữu động một đối tượng đơn; nó không phải lý do để cấp phát mọi biến lên heap.

Tạo unique_ptr bằng make_unique tốn chi phí cấp phát một đối tượng; hủy nó giải phóng O(1) tài nguyên. vector giải phóng phần tử theo số lượng phần tử.

## Ví dụ
~~~cpp
#include <iostream>
#include <memory>
#include <vector>

int main() {
    auto diem = std::make_unique<int>(95);
    std::vector<int> lichSu{80, 88, *diem};
    std::cout << lichSu.size() << " " << lichSu.back() << "\n";
}
~~~

unique_ptr tự hủy đối tượng int khi ra khỏi phạm vi; vector tự hủy bộ nhớ của ba điểm. Không cần gọi delete thủ công.

## Luyện tập
1. Một hàm có nhiều return và mỗi nhánh phải delete cùng con trỏ. Rủi ro nào giảm khi dùng RAII?
2. Muốn lưu dãy n số nguyên có kích thước lúc chạy, nên dùng vector hay new[] thủ công?

## Đáp án gợi ý
1. Giảm nguy cơ quên delete hoặc giải phóng lặp; destructor tự giải phóng khi đối tượng RAII rời phạm vi.
2. Dùng vector<int>; nó quản lý kích thước, bộ nhớ và giải phóng tự động.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-raii-container-va-smart-pointer/).
