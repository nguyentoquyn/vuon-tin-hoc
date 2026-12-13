---
title: "Chọn thuật toán từ giới hạn đầu vào"
summary: "Dùng giới hạn n để loại cách quá chậm và chọn lời giải phù hợp trước khi viết code."
grades: [10]
topic: "Lập trình thi đấu · Giới hạn và thuật toán"
keywords: ["C++17", "giới hạn đầu vào", "độ phức tạp", "chọn thuật toán", "lập trình thi đấu"]
---

## Mục tiêu

- Ước lượng số thao tác từ giới hạn lớn nhất của n.
- Đối chiếu độ phức tạp với giới hạn thời gian và bộ nhớ.

## Giải thích

Đọc giới hạn trước khi cài đặt. Với n = 100000, vòng đôi O(n²) có thể lên khoảng 10 tỷ cặp, quá lớn trong nhiều giới hạn thi; sắp xếp O(n log n) chỉ khoảng vài triệu mức so sánh. Đây là ước lượng để chọn hướng, không phải thời gian chạy chính xác.

Thời gian thực phụ thuộc máy, trình biên dịch, hằng số và cách cài đặt. Hãy tính trên giá trị lớn nhất được phép, xét tổng n nếu có nhiều test, và tính bộ nhớ của cấu trúc dữ liệu. Nếu có T test mỗi test n phần tử, tổng công việc phụ thuộc tổng n qua mọi test.

## Ví dụ minh họa

Bài cần kiểm tra có cặp trùng trong n = 100000 số. So sánh mọi cặp là O(n²); sắp xếp rồi so sánh hàng xóm là O(n log n), phù hợp hơn cho quy mô này.

~~~cpp
// Phác thảo: đọc dãy, sắp xếp, so sánh các phần tử kề nhau.
// Không cần lưu mọi cặp chỉ để phát hiện giá trị trùng.
~~~

## Luyện tập

1. Với n = 100000, khoảng n²/2 cặp có phù hợp để duyệt đầy đủ trong bài contest thông thường không?
2. Có T test, mỗi test tối đa n phần tử. Nếu thuật toán tuyến tính, tổng thời gian phụ thuộc vào đại lượng nào?

### Đáp án có giải thích

1. Không thường phù hợp: khoảng 5 tỷ cặp là rất lớn. Cần tìm hướng tốt hơn như sắp xếp O(n log n) hoặc cấu trúc phù hợp.
2. Phụ thuộc tổng số phần tử qua tất cả test, ký hiệu Σn, nên thời gian là O(Σn) thay vì chỉ xét một test riêng.

[Mở cheatsheet của bài](/cheatsheet/cp10-constraints-choose-algorithm/)