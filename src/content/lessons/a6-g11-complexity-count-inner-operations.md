---
title: "Bài tập: Đếm thao tác trong vòng lặp lồng"
summary: "Tin học 11 CS · Độ phức tạp: Độ phức tạp mô tả xu hướng số thao tác
  khi kích thước đầu vào tăng. Hai vòng lặp lồng không luôn là n²; cận trong có
  thể phụ thuộc biến ngoài hoặc dừng sớm."
grades:
  - 11
topic: Tin học 11 CS · Độ phức tạp
keywords:
  - lớp 11
  - Tin học 11 CS · Độ phức tạp
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 CS · Độ phức tạp.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Độ phức tạp mô tả xu hướng số thao tác khi kích thước đầu vào tăng. Hai vòng lặp lồng không luôn là n²; cận trong có thể phụ thuộc biến ngoài hoặc dừng sớm.

## Ví dụ có hướng giải

`for i in range(n): for j in range(n):` chạy n² cặp; nếu j chạy từ 0 đến i, tổng cặp là n(n+1)/2, vẫn cùng bậc n².

## Nhiệm vụ luyện tập

Ước lượng số lần in của vòng i từ 1..n, vòng j từ 1..i.

### Gợi ý đáp án

Tổng 1+2+…+n = n(n+1)/2, tăng bậc n². Với n=4 có 10 lần.

## Tự rà soát

- Lập luận dựa trên số lượt thay vì máy chạy một lần.
- Biểu thức tổng và bảng n=4,8,16.
- Đây là ước lượng tăng trưởng, không phải thời gian tuyệt đối.
