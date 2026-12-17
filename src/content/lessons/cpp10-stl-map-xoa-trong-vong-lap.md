---
title: "C++17 – Xóa map trong khi duyệt"
summary: "Dùng iterator trả về từ erase để xóa an toàn phần tử phù hợp."
grades: [10]
topic: "C++17 · iterator của map"
keywords: ["C++17", "STL", "map", "erase", "iterator"]
---

## Mục tiêu
- Duyệt và xóa các phần tử theo điều kiện.
- Không dùng iterator đã bị xóa.

## Giải thích
Trong map, xóa một phần tử không làm mất hiệu lực iterator tới các phần tử khác. Overload erase(iterator) trả iterator tới phần tử kế tiếp, vì vậy có thể cập nhật iterator trong nhánh xóa. Khi không xóa, tăng iterator bình thường. Dùng điều kiện it != end() trước khi giải tham chiếu. Cách viết này tránh lỗi tăng iterator đã bị xóa và không bỏ qua phần tử kế tiếp.

Xóa bằng iterator trong map có chi phí khấu hao O(1) cho vị trí đã biết; nếu cần tìm theo khóa, tìm kiếm cần O(log n). Duyệt n phần tử là O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <map>

int main() {
    std::map<int, int> diem{{1, 4}, {2, 8}, {3, 5}, {4, 9}};
    for (auto it = diem.begin(); it != diem.end();) {
        if (it->second < 6) it = diem.erase(it);
        else ++it;
    }
    std::cout << diem.size() << "\n";
}
~~~

Các phần tử có điểm 4 và 5 bị xóa. erase trả iterator tới phần tử kế tiếp; map còn hai phần tử.

## Luyện tập
1. Sau it = m.erase(it), iterator it mới trỏ tới đâu?
2. Trong map, xóa một phần tử có làm mọi iterator khác treo như cấp phát lại vector không?

## Đáp án gợi ý
1. Nó trỏ tới phần tử ngay sau phần tử vừa xóa, hoặc end() nếu phần tử xóa là cuối.
2. Không. Xóa map chỉ vô hiệu hóa iterator và tham chiếu tới phần tử bị xóa; iterator tới phần tử khác vẫn hợp lệ.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-map-xoa-trong-vong-lap/).
