---
title: "Chuyển đề bài thành thuật toán rồi thành code"
summary: "Tách yêu cầu đầu vào, đầu ra, trường hợp biên và các bước thuật toán trước khi viết C++."
grades: [10]
topic: "Lập trình thi đấu · Quy trình giải bài"
keywords: ["C++17", "đọc đề", "thuật toán", "cài đặt", "lập trình thi đấu"]
---

## Mục tiêu

- Viết lại yêu cầu thành đầu vào, đầu ra và điều kiện cần thỏa.
- Chọn cách làm rồi biến từng bước thành code kiểm tra được.

## Giải thích

Trước khi gõ code, xác định chính xác dữ liệu đọc vào, điều cần in và giới hạn. Tự tạo ví dụ nhỏ, gồm trường hợp biên. Sau đó mô tả thuật toán bằng lời hoặc giả mã; chỉ khi từng bước đủ rõ mới dịch sang C++.

Một cách cài đặt dễ kiểm tra tách phần đọc, phần tính và phần in. So sánh thuật toán với giới hạn để chắc chắn đủ nhanh, chọn kiểu số theo kết quả lớn nhất có thể, rồi kiểm tra đầu ra đúng định dạng. Nếu code sai, bảng truy vết hoặc kiểm thử nhỏ giúp khoanh vùng giai đoạn có vấn đề.

## Ví dụ minh họa

Đề yêu cầu đếm số chẵn trong n số nguyên. Đầu vào: n và dãy; đầu ra: số phần tử chia hết cho 2. Biến dem bắt đầu 0, mỗi số chẵn tăng dem một lần; n=0 cho kết quả 0 nếu đề cho phép.

~~~cpp
#include <iostream>

int main() {
    int n, dem = 0;
    std::cin >> n;
    for (int i = 0; i < n; ++i) {
        int x;
        std::cin >> x;
        if (x % 2 == 0) ++dem;
    }
    std::cout << dem << '\n';
}
~~~

## Luyện tập

1. Trước khi chọn kiểu cho tổng một dãy, thông tin nào của đề giúp ước lượng kiểu cần dùng?
2. Vì sao nên thử n=0 hoặc n=1 nếu các giới hạn đề cho phép?

### Đáp án có giải thích

1. Số phần tử tối đa, miền giá trị từng phần tử và yêu cầu dấu của kết quả; từ đó ước lượng giá trị tổng lớn nhất.
2. Đây là các trường hợp biên dễ làm lộ lỗi khởi tạo, truy cập phần tử đầu/cuối và vòng lặp chạy thừa.

[Mở cheatsheet của bài](/cheatsheet/cp10-implementation-from-statement/)