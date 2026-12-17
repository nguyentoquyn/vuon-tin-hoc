---
title: "C++17 – Dự trữ vector trước khi thêm nhiều phần tử"
summary: "Dùng reserve khi biết trước lượng phần tử để hạn chế cấp phát lại."
grades: [10]
topic: "C++17 · vector và bộ nhớ"
keywords: ["C++17", "STL", "vector", "reserve", "push_back"]
---

## Mục tiêu
- Giải thích lợi ích của dự trữ dung lượng trước khi thêm.
- Không nhầm chi phí trung bình của push_back với mọi lần thêm.

## Giải thích
Khi vector đầy, push_back cần xin vùng nhớ lớn hơn rồi chuyển các phần tử sang vùng mới. C++ không quy định một công thức tăng capacity cụ thể, nhưng số lần cấp phát lại trong quá trình thêm liên tiếp được kiểm soát để push_back có độ phức tạp khấu hao O(1). Nếu biết trước cần n phần tử, reserve(n) giảm số lần cấp phát; nó không làm từng thao tác thêm trở thành luôn luôn O(1) trong mọi trường hợp.

Một lần push_back có thể O(n) khi phải chuyển n phần tử; chi phí khấu hao của nhiều lần push_back là O(1) mỗi lần. Tổng n lần thêm từ vector rỗng là O(n).

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> diem;
    diem.reserve(4);
    for (int x : {6, 7, 8, 9}) diem.push_back(x);
    std::cout << diem.size() << " " << diem.capacity() << "\n";
}
~~~

Dự trữ bốn chỗ trước vòng lặp tránh yêu cầu cấp phát khi thêm bốn số này. Chương trình chỉ nên dựa vào capacity ít nhất bằng 4, không dựa vào một con số tăng dung lượng cụ thể.

## Luyện tập
1. Một vector rỗng nhận 10000 lần push_back. Tổng công việc thêm là tuyến tính hay bậc hai theo số lần thêm?
2. Nếu biết trước sẽ thêm 500 phần tử, reserve(500) giúp điều gì và không giúp điều gì?

## Đáp án gợi ý
1. Tuyến tính tổng thể O(n), nhờ chi phí khấu hao O(1) mỗi lần; vài lần riêng lẻ vẫn có thể chuyển nhiều phần tử.
2. Nó hạn chế cấp phát lại trong quá trình thêm 500 phần tử. Nó không tạo sẵn 500 phần tử để truy cập bằng chỉ số.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-reserve-chi-truoc/).
