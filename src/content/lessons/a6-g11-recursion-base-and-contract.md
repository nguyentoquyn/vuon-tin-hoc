---
title: "Luyện đệ quy: Viết hợp đồng và trường hợp cơ sở"
summary: "Chuyên đề Tin học 11 CS · Đệ quy: Hàm đệ quy cần trường hợp cơ sở dừng
  và lời gọi tới bài toán nhỏ hơn. Hợp đồng giúp chỉ rõ kết quả cho từng đầu
  vào, tránh lời gọi không tiến về cơ sở."
grades:
  - 11
topic: Chuyên đề Tin học 11 CS · Đệ quy
keywords:
  - lớp 11
  - Chuyên đề Tin học 11 CS · Đệ quy
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Chuyên đề Tin học 11 CS · Đệ quy.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Hàm đệ quy cần trường hợp cơ sở dừng và lời gọi tới bài toán nhỏ hơn. Hợp đồng giúp chỉ rõ kết quả cho từng đầu vào, tránh lời gọi không tiến về cơ sở.

## Ví dụ có hướng giải

Tổng 1..n: n=0 trả 0; n>0 trả n + tổng(n−1). Mỗi lời gọi giảm n nên tới 0.

## Nhiệm vụ luyện tập

Định nghĩa đệ quy tính số chữ số của số nguyên không âm; nêu cơ sở và phép giảm.

### Gợi ý đáp án

Cơ sở n<10 trả 1; bước khác trả 1 + so_chu_so(n//10). Với n=0, quy ước trả 1 chữ số.

## Tự rà soát

- Mọi đầu vào hợp lệ đều có đường tới trường hợp cơ sở.
- Sơ đồ lời gọi cho n=0, n=7, n=42.
- Thử giới hạn nhỏ để tránh ngăn xếp lời gọi quá sâu.
