---
title: "Tra nhanh – Bài toán Tháp Hà Nội bằng đệ quy"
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
lesson: thpt11-thap-ha-noi-de-quy
---

## Nhớ nhanh

- Mô tả được ba cọc và luật di chuyển đĩa.
- Phân rã được bài toán n đĩa thành các bài toán n−1 đĩa.
- Tính được số lần di chuyển tối thiểu theo quy luật.

## Quy trình

1. Ghi trường hợp n=1.
2. Tách n đĩa thành hai bài n−1 và một bước chuyển đĩa lớn.
3. Với n nhỏ, liệt kê bước và kiểm tra luật kích thước.

## Kiểm tra

Viết thứ tự di chuyển cho n=3 và giải thích vì sao trường hợp cơ sở n=1 kết thúc lời gọi đệ quy.

A→C (đĩa nhỏ), A→B (đĩa giữa), C→B (đĩa nhỏ), A→C (đĩa lớn), B→A, B→C, A→C. Khi n=1, chỉ chuyển một đĩa, không gọi tiếp bài toán nhỏ hơn.

Ôn [Bài toán Tháp Hà Nội bằng đệ quy](/bai-hoc/thpt11-thap-ha-noi-de-quy/).
