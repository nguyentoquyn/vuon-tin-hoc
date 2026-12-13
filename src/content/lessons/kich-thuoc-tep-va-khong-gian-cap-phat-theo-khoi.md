---
title: "Tính phần lưu trữ cấp phát cho tệp theo khối"
summary: "Làm tròn số byte tệp theo đơn vị cấp phát và giải thích phần trống ở khối cuối."
grades: [9]
topic: "Đơn vị cấp phát của hệ thống tệp"
keywords: ["lớp 9", "khối", "kích thước tệp", "cấp phát", "làm tròn lên"]
---

## Mục tiêu

- Phân biệt số byte nội dung và số byte đã cấp phát.
- Tính số khối cần thiết khi mỗi khối có kích thước cố định.
- Giải thích vì sao nhiều tệp nhỏ có thể chừa nhiều khoảng trống.

## Giải thích

Một hệ thống tệp có thể cấp không gian theo khối cố định. Nếu khối dài `4 096 B`, một tệp có `4 097 B` nội dung cần hai khối trong mô hình này. Khối cuối còn chỗ vì các khối được cấp theo đơn vị nguyên.

Ta tính bằng cách chia số byte nội dung cho kích thước khối và làm tròn lên. Ví dụ xét tệp thường có nội dung, một khối chỉ cấp cho một tệp và bỏ qua thành phần quản lý. Hệ thống thật có thể có nén hoặc lưu tệp nhỏ theo cách khác.

## Ví dụ

Ba tệp chứa `600 B`, `4 096 B` và `7 000 B`. Với khối `4 096 B`, số khối tương ứng là `1`, `1`, `2`. Tổng cấp phát là `16 384 B`. Ba tệp thực chứa `11 696 B`, nên phần còn trống trong các khối là `4 688 B`.

## Luyện tập

1. Tệp `8 192 B` và tệp `8 193 B` lần lượt cần mấy khối `4 096 B`?
2. Hai tệp `2 000 B` cần bao nhiêu byte cấp phát? So với một tệp `4 000 B` trong cùng mô hình.

## Đáp án gợi ý

1. Lần lượt là 2 khối và 3 khối. Một byte vượt mốc đầy cần thêm khối.
2. Hai tệp cần `2 × 4 096 = 8 192 B`. Một tệp `4 000 B` cần `4 096 B`.

Xem [cheatsheet của bài](/cheatsheet/kich-thuoc-tep-va-khong-gian-cap-phat-theo-khoi/).
