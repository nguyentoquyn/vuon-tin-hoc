---
title: Bài toán Tháp Hà Nội bằng đệ quy
summary: "Muốn chuyển n đĩa từ A sang C với B làm trung gian: chuyển n−1 đĩa
  A→B, chuyển đĩa lớn nhất A→C, rồi chuyển n−1 đĩa B→C."
grades:
  - 11
topic: Tin học 11 · Chuyên đề Khoa học máy tính · Đệ quy
keywords:
  - lớp 11
  - Tháp Hà Nội
  - đệ quy
  - trường hợp cơ sở
  - thuật toán
---

## Sau bài này

- Mô tả được ba cọc và luật di chuyển đĩa.
- Phân rã được bài toán n đĩa thành các bài toán n−1 đĩa.
- Tính được số lần di chuyển tối thiểu theo quy luật.

## Ý tưởng chính

Muốn chuyển n đĩa từ A sang C với B làm trung gian: chuyển n−1 đĩa A→B, chuyển đĩa lớn nhất A→C, rồi chuyển n−1 đĩa B→C. Trường hợp cơ sở là một đĩa, cần đúng một lượt. Số lượt T(n)=2T(n−1)+1, do đó T(n)=2^n−1.

## Ví dụ

Với hai đĩa, chuyển nhỏ A→B, lớn A→C, nhỏ B→C: ba bước. Với ba đĩa, quy tắc cần bảy bước; không được đặt đĩa lớn lên đĩa nhỏ.

## Thực hành

Viết thứ tự di chuyển cho n=3 và giải thích vì sao trường hợp cơ sở n=1 kết thúc lời gọi đệ quy.

## Gợi ý kiểm tra

A→C (đĩa nhỏ), A→B (đĩa giữa), C→B (đĩa nhỏ), A→C (đĩa lớn), B→A, B→C, A→C. Khi n=1, chỉ chuyển một đĩa, không gọi tiếp bài toán nhỏ hơn.
