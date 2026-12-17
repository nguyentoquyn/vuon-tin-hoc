---
title: "C++17 – Duy trì thứ tự khóa bằng std::map"
summary: "Lưu các khóa duy nhất theo thứ tự và tìm giá trị trong cây cân bằng."
grades: [10]
topic: "C++17 · map và set"
keywords: ["C++17", "STL", "map", "thứ tự khóa", "tra cứu"]
---

## Mục tiêu
- Chọn map khi cần duyệt khóa theo thứ tự.
- Ước lượng chi phí cập nhật và tra cứu theo số phần tử.

## Giải thích
std::map<Key, Value> lưu các cặp khóa–giá trị, giữ khóa duy nhất và sắp theo comparator. Duyệt từ begin() tới end() cho khóa theo thứ tự tăng theo comparator mặc định. map thường được hiện thực bằng cây tìm kiếm cân bằng; không phụ thuộc vào chi tiết hiện thực để dùng API. Khác vector, map không cung cấp truy cập theo vị trí i; mỗi thao tác tìm kiếm, chèn hoặc xóa thường có logarit theo số phần tử.

Với n cặp, find, chèn và xóa theo khóa là O(log n). Duyệt toàn bộ là O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<int, std::string> ten;
    ten[12] = "Mai";
    ten[5] = "An";
    for (const auto& [ma, t] : ten) {
        std::cout << ma << ":" << t << "\n";
    }
}
~~~

Dù thêm mã 12 trước, khi duyệt map mã 5 xuất hiện trước 12. Các structured bindings của C++17 đặt tên cho khóa và giá trị trong từng phần tử.

## Luyện tập
1. Có n khóa trong map. Tìm một khóa bằng find có độ phức tạp điển hình nào?
2. Nếu chỉ cần kiểm tra thành viên trung bình rất nhanh và không cần thứ tự, map có thể là lựa chọn tối ưu nhất không?

## Đáp án gợi ý
1. O(log n), vì map duy trì thứ tự qua cấu trúc cân bằng.
2. Không nhất thiết. unordered_map thường có tra cứu trung bình O(1), còn map tốn O(log n) nhưng duy trì thứ tự và có bảo đảm logarithmic.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-map-thu-tu-va-truy-cap/).
