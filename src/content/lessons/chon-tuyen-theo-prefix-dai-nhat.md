---
title: "Bộ định tuyến chọn tuyến khớp dài nhất"
summary: "Dùng độ dài tiền tố để chọn quy tắc định tuyến cụ thể nhất cho địa chỉ đích."
grades: [9]
topic: "Thuật toán chọn tuyến mạng"
keywords: ["lớp 9","định tuyến","prefix","longest prefix match","thuật toán"]
---

## Mục tiêu

- Đọc các tiền tố mạng đã có trong một bảng tuyến.
- Chọn tuyến khớp cụ thể nhất với địa chỉ đích.
- Mô phỏng quy tắc khớp tiền tố dài nhất trên một bảng nhỏ.

## Giải thích

Bảng định tuyến có thể chứa nhiều quy tắc mà cùng khớp một địa chỉ. Bộ định tuyến thường chọn quy tắc có nhiều bit đầu trùng nhất với địa chỉ đích, gọi là **khớp tiền tố dài nhất**. Tiền tố /24 cụ thể hơn /16, còn tuyến mặc định /0 chỉ được dùng khi không có tuyến phù hợp hơn.

Đây là một quy tắc lựa chọn, không phải phép đo đường truyền ngắn nhất. Sau khi chọn tuyến, thiết bị còn phải chuyển gói tới chặng kế tiếp và có thể dùng thêm thông tin khác như độ ưu tiên. Bài tập dưới đây chỉ xét độ dài tiền tố.

## Ví dụ

Bảng đơn giản:

| Tiền tố | Chặng kế tiếp |
| --- | --- |
| 0.0.0.0/0 | cổng mặc định |
| 203.0.0.0/16 | mạng khu vực |
| 203.0.113.0/24 | mạng máy chủ |

Đích 203.0.113.45 khớp cả ba tuyến. Tuyến /24 có nhiều bit đầu khớp nhất, nên bảng chọn “mạng máy chủ”.

## Luyện tập

Với bảng trên, tuyến nào được chọn cho 203.0.8.7? Còn 198.51.100.9?

## Đáp án gợi ý

- 203.0.8.7 khớp /16, nhưng không khớp 203.0.113.0/24, nên đi qua “mạng khu vực”.
- 198.51.100.9 không khớp hai tuyến cụ thể, nên dùng 0.0.0.0/0.

