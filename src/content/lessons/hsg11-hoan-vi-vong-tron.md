---
title: "Xếp người quanh bàn tròn bằng cách cố định một người"
summary: "Đếm cách xếp n người phân biệt khi mọi phép quay được xem là cùng một cách nhưng phép lật vẫn khác."
grades: [11]
topic: "Hoán vị vòng tròn HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "hoán vị"]
---

## Mục tiêu
Dùng phép cố định gốc để đếm thứ tự vòng tròn và nêu rõ phép đối xứng nào được bỏ qua.

## Quy ước và chứng minh
Có n người phân biệt và không có ghế đánh dấu. Hai bố trí được xem là giống nhau nếu một phép quay đưa bố trí này sang bố trí kia; phép lật gương vẫn tạo cách khác. Có n! thứ tự nếu tạm đặt ghế mốc, nhưng mỗi bố trí vòng được biểu diễn đúng n lần do có n lựa chọn người ngồi ghế mốc. Vì mọi người phân biệt, phép quay khác đồng nhất không giữ nguyên bố trí. Số cách là n!/n=(n-1)!. Tương đương, cố định một người rồi sắp n-1 người quanh họ.

## Ví dụ có lời giải
Năm người A,B,C,D,E có 4!=24 cách. A-B-C-D-E và C-D-E-A-B cùng một bố trí vì chỉ khác điểm bắt đầu khi đọc vòng; A-E-D-C-B là bố trí khác vì nó đảo chiều, mà phép lật không được đồng nhất.

## Bài tập và lời giải
1. Xếp 6 người quanh bàn tròn có bao nhiêu cách theo quy ước này? Lời giải: cố định một người, xếp 5 người khác, được 5!=120.
2. Nếu mỗi ghế được đánh số, công thức còn là (n-1)! không? Lời giải: không; ghế đánh số tạo mốc cố định nên đổi chỗ do quay làm thay đổi người ngồi từng ghế, có n! cách.

Xem [cheatsheet](/cheatsheet/hsg11-hoan-vi-vong-tron/).
