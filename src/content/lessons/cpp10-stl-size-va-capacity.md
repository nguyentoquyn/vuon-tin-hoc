---
title: "C++17 – Phân biệt size và capacity của vector"
summary: "Đọc đúng số phần tử đang có và sức chứa đã cấp phát của vector."
grades: [10]
topic: "C++17 · vector và bộ nhớ"
keywords: ["C++17", "STL", "vector", "size", "capacity"]
---

## Mục tiêu
- Phân biệt số phần tử hợp lệ với dung lượng đã dự trữ.
- Chọn at hoặc chỉ số với điều kiện phần tử thật sự tồn tại.

## Giải thích
std::vector<T> lưu một dãy phần tử cùng kiểu theo thứ tự. size() là số phần tử đã tồn tại; capacity() là số chỗ có thể dùng trước khi cần cấp phát vùng nhớ mới. reserve(k) có thể tăng capacity nhưng không thêm phần tử, vì vậy chỉ số hợp lệ vẫn thuộc [0, size()). Dùng v.at(i) để nhận ngoại lệ nếu i ngoài phạm vi; v[i] nhanh nhưng đòi hỏi người gọi tự bảo đảm điều kiện chỉ số.

Lấy size(), capacity() và truy cập theo chỉ số đều O(1). reserve(k) có thể phải chuyển n phần tử hiện có nên có chi phí O(n) khi cấp phát lại.

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{4, 8};
    v.reserve(10);
    std::cout << v.size() << " " << v.capacity() << " " << v.at(1) << "\n";
}
~~~

Kết quả bắt đầu bằng 2 vì vector vẫn chỉ có hai phần tử, dù capacity ít nhất là 10. Không được đọc v[2] sau reserve: vị trí đó chưa chứa phần tử.

## Luyện tập
1. Sau vector<int> a(5); a.reserve(12); a.size() bằng bao nhiêu? Có thể đọc a[7] không?
2. Khi muốn tạo 8 số 0 rồi ghi vào chỉ số 7, nên dùng reserve(8) hay vector<int>(8)?

## Đáp án gợi ý
1. size() vẫn bằng 5. Không thể đọc a[7], vì reserve chỉ dành sức chứa chứ không tạo thêm phần tử.
2. Dùng vector<int>(8), vì cách này tạo 8 phần tử. reserve(8) chỉ cấp chỗ và không tạo a[7].

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-size-va-capacity/).
