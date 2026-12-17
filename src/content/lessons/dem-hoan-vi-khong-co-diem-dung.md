---
title: "Đếm hoán vị không có điểm cố định (Derangement)"
summary: "Dùng truy hồi để đếm cách xếp mà không ai nhận đúng vị trí ban đầu."
grades: [9]
topic: "Hoán vị tránh vị trí cố định"
keywords: ["lớp 9","hoán vị","đệ quy","truy hồi","đếm"]
---

## Sau bài này
- Giải thích điểm dừng là phần tử ở lại đúng vị trí gốc.
- Lập truy hồi cho số hoán vị không có điểm dừng.
- Tính số cách với n nhỏ bằng bảng từ giá trị trước.

## Cố định người đầu rồi xét hai trường hợp

Gọi D(n) là số cách xếp n người sao cho không ai về đúng chỗ. Người đầu có n - 1 lựa chọn khác chỗ cũ. Sau khi chọn vị trí đó, người ở vị trí vừa chọn có hai khả năng: nhận chỗ đầu hoặc vẫn phải đi chỗ khác. Hai trường hợp dẫn tới truy hồi D(n) = (n - 1)(D(n - 1) + D(n - 2)).

Giá trị đầu là D(0)=1 và D(1)=0. Bài này đếm mọi hoán vị thỏa điều kiện, không quan tâm tổng khoảng cách hoặc ưu tiên.

## Ví dụ

D(2) = 1 × (D(1)+D(0)) = 1. Hai người chỉ có một cách đổi chỗ để không ai ở đúng vị trí.

## Luyện tập
1. Tính D(3).
2. Vì sao D(1)=0?

### Đáp án gợi ý
1. D(3)=2 × (D(2)+D(1))=2.
2. Người duy nhất chỉ có một chỗ, nên không thể đổi khỏi vị trí gốc.

Xem [cheatsheet của bài](/cheatsheet/dem-hoan-vi-khong-co-diem-dung/).
