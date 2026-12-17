---
title: "C++17 – Hiểu substr tạo một chuỗi con mới"
summary: "Dự đoán chi phí và giới hạn chỉ số của std::string::substr."
grades: [10]
topic: "C++17 · string và sao chép"
keywords: ["C++17", "STL", "string", "substr", "copy"]
---

## Mục tiêu
- Dùng substr với vị trí bắt đầu và độ dài mong muốn.
- Nhận biết substr trả bản sao có chi phí theo số ký tự.

## Giải thích
std::string::substr(pos, count) trả một std::string mới chứa đoạn bắt đầu tại pos, nhiều nhất count ký tự. Nếu pos lớn hơn size(), hàm ném std::out_of_range. Nếu count vượt phần còn lại, đoạn được cắt tới cuối chuỗi. Vì kết quả là chuỗi sở hữu riêng, sửa nó không đổi chuỗi gốc; để chỉ quan sát một đoạn không sao chép, có thể cân nhắc string_view nhưng phải kiểm soát vòng đời dữ liệu.

Tạo kết quả gồm k ký tự cần O(k) thời gian và O(k) bộ nhớ. Các quy tắc chuẩn cho string cho phép chi phí tỷ lệ với độ dài đoạn.

## Ví dụ
~~~cpp
#include <iostream>
#include <string>

int main() {
    std::string ma = "A17-BC";
    std::string nhom = ma.substr(4, 20);
    nhom[0] = 'Z';
    std::cout << nhom << " " << ma << "\n";
}
~~~

substr lấy từ vị trí 4 đến cuối nên nhom ban đầu là BC; count 20 không làm truy cập vượt chuỗi. Đổi nhom không sửa ma.

## Luyện tập
1. Với s = "robot", gọi s.substr(2, 2) nhận được gì?
2. Nếu s.size() bằng 5, substr(6) làm gì? Nếu substr(3, 99) thì sao?

## Đáp án gợi ý
1. Nhận "bo": bắt đầu ở chỉ số 2 và lấy tối đa hai ký tự.
2. substr(6) ném std::out_of_range vì vị trí bắt đầu lớn hơn size. substr(3, 99) lấy phần còn lại từ vị trí 3 tới cuối.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-string-substr-ban-sao/).
