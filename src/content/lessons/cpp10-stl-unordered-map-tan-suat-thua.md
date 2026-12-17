---
title: "C++17 – Đếm tần suất với unordered_map khi các giá trị cách xa nhau"
summary: "Đếm số lần xuất hiện mà không cần cấp mảng cho mọi giá trị có thể có."
grades: [10]
topic: "C++17 · unordered_map và tần suất"
keywords: ["C++17", "STL", "unordered_map", "tần suất", "lookup"]
---

## Mục tiêu
- Dùng map băm khi các giá trị có thể rất lớn nhưng số giá trị gặp ít.
- Cập nhật số đếm và nêu điều kiện an toàn của operator[].

## Giải thích
Mảng tần suất phù hợp khi miền giá trị nhỏ và đã giới hạn; nếu giá trị có thể là mã lớn, unordered_map<int, int> chỉ tạo phần tử cho khóa thực sự xuất hiện. Biểu thức ++dem[x] chèn x với giá trị mặc định 0 nếu chưa có, rồi tăng lên. Mẫu này ngắn gọn khi việc chèn là chủ ý. Nếu khóa có kiểu phức tạp, cần hash và phép bằng phù hợp.

Với n đầu vào và k khóa phân biệt, cập nhật unordered_map trung bình O(1) mỗi lần, tổng kỳ vọng O(n), bộ nhớ O(k). Trường hợp xấu có thể O(n²) tổng.

## Ví dụ
~~~cpp
#include <iostream>
#include <unordered_map>
#include <vector>

int main() {
    std::vector<int> a{1000000000, -4, 1000000000, 8};
    std::unordered_map<int, int> dem;
    for (int x : a) ++dem[x];
    std::cout << dem[1000000000] << " " << dem.size() << "\n";
}
~~~

Khóa 1000000000 xuất hiện hai lần; bảng chỉ lưu ba giá trị khác nhau thay vì cần bảng lớn tới một tỉ.

## Luyện tập
1. Dãy có 10000 phần tử nhưng chỉ chứa 3 giá trị phân biệt. Bảng tần suất cần lưu khoảng bao nhiêu khóa?
2. Nếu 10000 lần cập nhật có độ phức tạp trung bình O(1), kỳ vọng tổng thời gian là bao nhiêu?

## Đáp án gợi ý
1. Khoảng 3 khóa, một khóa cho mỗi giá trị phân biệt, thay vì một ô cho mọi số có thể biểu diễn.
2. O(n), tức tuyến tính theo số đầu vào; đây là kỳ vọng trung bình, không phải bảo đảm trường hợp xấu.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-unordered-map-tan-suat-thua/).
