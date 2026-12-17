---
title: "C++17 – Sao chép vector tạo một dãy độc lập"
summary: "Hiểu chi phí và tính độc lập khi gán hoặc truyền vector theo giá trị."
grades: [10]
topic: "C++17 · sao chép dữ liệu"
keywords: ["C++17", "STL", "vector", "copy", "bộ nhớ"]
---

## Mục tiêu
- Phân biệt sao chép vector với hai tên cùng tham chiếu một vector.
- Tính chi phí khi sao chép một dãy có n phần tử.

## Giải thích
Khai báo vector<int> b = a tạo vector mới rồi sao chép các phần tử. Thay đổi một phần tử của b không đổi a, vì hai vector quản lý hai vùng phần tử riêng. Sao chép có thể hữu ích khi cần làm việc trên bản riêng, nhưng truyền một vector lớn vào hàm theo giá trị cũng có thể sao chép toàn bộ. Nếu chỉ đọc dữ liệu, tham chiếu const tránh bản sao; nếu cần nhận quyền sở hữu một giá trị tạm, có thể xem xét move sau khi đã học rõ ngữ nghĩa chuyển quyền.

Sao chép n phần tử thường tốn O(n) thời gian và O(n) bộ nhớ bổ sung. Gán vector có thể tái sử dụng vùng nhớ, nhưng vẫn phải xử lý các phần tử cần sao chép.

## Ví dụ
~~~cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{3, 6, 9};
    std::vector<int> b = a;
    b[0] = 100;
    std::cout << a[0] << " " << b[0] << "\n";
}
~~~

Kết quả là 3 và 100: b là bản sao độc lập, không phải bí danh của a. Sao chép một vector lớn có chi phí đáng kể dù cú pháp ngắn.

## Luyện tập
1. Sau vector<int> b = a, nếu đổi b[1], giá trị a[1] có đổi không?
2. Sao chép vector có n số nguyên thường cần thêm bao nhiêu thời gian và bộ nhớ?

## Đáp án gợi ý
1. Không. b chứa bản sao riêng của từng phần tử nên sửa một dãy không sửa dãy kia.
2. Cả hai thường là O(n): phải đọc và tạo bản sao cho từng phần tử.

Xem [cheatsheet của bài](/cheatsheet/cpp10-stl-sao-che-doc-lap/).
