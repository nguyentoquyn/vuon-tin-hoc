---
title: "Tìm chuỗi ngày liên tiếp có cùng kết quả"
summary: "Theo dõi độ dài đoạn đang đọc và giữ kết quả dài nhất đã gặp."
grades: [7]
topic: "Độ dài đoạn liên tiếp bằng nhau"
keywords: ["lớp 7","ngày liên tiếp","độ dài đoạn","lượt duyệt"]
---

## Sau bài này

- Phân biệt độ dài liên tiếp với tổng số lần xuất hiện.
- Dò một dãy để tìm độ dài đoạn các mục giống nhau đứng liền nhau.

## Bộ đếm trở về một khi giá trị đổi

Với dãy còn phần tử, đặt độ dài hiện tại và dài nhất đều bằng 1 tại phần tử đầu. Khi đọc phần tử tiếp theo, nếu nó giống mục liền trước, tăng độ dài hiện tại thêm 1. Nếu khác, bắt đầu đoạn mới với độ dài 1. Sau mỗi lượt, cập nhật dài nhất nếu đoạn hiện tại đã dài hơn. Dãy rỗng có độ dài đoạn dài nhất bằng 0.

Có thể ghi thêm vị trí bắt đầu để chỉ rõ đoạn nào đạt kỷ lục.

## Ví dụ

Dãy `N, N, M, N, N, N` cho các độ dài hiện tại `1, 2, 1, 1, 2, 3`. Kết quả là 3 dù chữ N xuất hiện tổng cộng 5 lần.

## Luyện tập

1. Với `A, B, B, A, B, B, B`, ghi các độ dài hiện tại và kết quả.
2. Một đoạn mới có độ dài hiện tại là 2, dài nhất đã ghi là 4. Sau một mục giống ngay trước, hai giá trị là bao nhiêu?

### Đáp án gợi ý

1. Các độ dài là `1, 1, 2, 1, 1, 2, 3` và dài nhất là 3.
2. Hiện tại tăng lên 3. Dài nhất vẫn là 4.

Xem [cheatsheet Độ dài đoạn liên tiếp bằng nhau](/cheatsheet/tim-doan-lien-tiep-dai-nhat-cung-gia-tri/).
