---
title: "Tra nhanh – Tính subnet IPv4"
summary: "Dùng tiền tố CIDR và kích thước khối để tìm dải địa chỉ của một subnet."
grades: [9]
topic: "Phân mạng IPv4 và tiền tố CIDR"
keywords: ["lớp 9","IPv4","subnet","CIDR","mặt nạ mạng"]
lesson: "chia-mang-ipv4-theo-prefix"
---

## Tra nhanh

1. IPv4 có 32 bit; /p dành p bit đầu cho phần mạng.
2. Số bit máy là 32−p; một khối có 2^(32−p) địa chỉ.
3. Địa chỉ mạng có toàn bit máy bằng 0.
4. Địa chỉ quảng bá có toàn bit máy bằng 1.
5. Trong subnet IPv4 thông thường, bỏ hai địa chỉ mạng và quảng bá khi đếm máy dùng được.
6. Tìm bội của kích thước khối chứa địa chỉ cần xét.

## Ví dụ

192.0.2.70/26 thuộc khối .64–.127; mạng .64, quảng bá .127, máy .65–.126.

Ôn [bài Chia mạng IPv4 bằng tiền tố CIDR](/bai-hoc/chia-mang-ipv4-theo-prefix/).

