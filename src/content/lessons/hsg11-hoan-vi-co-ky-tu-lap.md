---
title: "Đếm chuỗi khác nhau từ các ký tự lặp"
summary: "Đếm hoán vị của một đa tập ký tự bằng cách chia n! cho các hoán vị nội bộ của từng nhóm giống nhau."
grades: [11]
topic: "Hoán vị đa tập HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "hoán vị"]
---

## Mục tiêu
Giải thích phép chia trong công thức hoán vị lặp và xác định khi nào hai ký tự được xem là giống nhau.

## Mô hình và công thức
Có n ký tự, trong đó loại i xuất hiện ci lần và Σci=n. Nếu tạm đánh số các bản sao, có n! cách xếp. Khi bỏ nhãn phụ, mỗi chuỗi được tính ci! lần do đổi chỗ các bản sao của loại i; các nhóm độc lập nên số chuỗi là n!/(∏ci!). Công thức giả sử chỉ thứ tự loại ký tự được quan sát, không có điều kiện cấm vị trí.

## Ví dụ có lời giải
BANANA có sáu vị trí: A lặp 3, N lặp 2, B lặp 1. Số chuỗi khác nhau là 6!/(3!2!)=60. Chẳng hạn đổi chỗ hai bản A được đánh số không tạo chuỗi chữ mới, nên phải bỏ đếm trùng đó.

## Bài tập và lời giải
1. Số chuỗi khác nhau tạo từ MISS gồm bốn chữ cái có bao nhiêu? Lời giải: S lặp hai lần, M và I mỗi chữ một lần; 4!/2!=12.
2. Nếu hai chữ A có màu khác nhau và màu được nhìn thấy, mẫu số có chia 2! không? Lời giải: không. Đổi hai chữ A màu khác tạo một chuỗi quan sát được khác, nên chúng là hai loại phân biệt.

Xem [cheatsheet](/cheatsheet/hsg11-hoan-vi-co-ky-tu-lap/).
