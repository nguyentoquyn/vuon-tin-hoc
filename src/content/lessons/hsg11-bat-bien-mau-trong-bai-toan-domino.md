---
title: "Dùng tô màu để chứng minh hình không thể lát"
summary: "Dùng bất biến màu để chứng minh hai ô không thể phủ bằng domino."
grades: [11]
topic: "Bất biến hình học tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
---

## Mục tiêu
Dùng bất biến màu để chứng minh hai ô không thể phủ bằng domino.

## Mô hình
Tô các ô đen trắng như bàn cờ; một domino 1×2 luôn phủ đúng một ô mỗi màu.

## Cách làm
Đếm số ô còn lại từng màu; nếu lệch nhau thì không thể lát hết.

## Theo dấu
Bảng 8×8 có 32 ô đen, 32 trắng. Bỏ hai góc đối diện cùng màu còn 30 và 32.

## Vì sao đúng
Mỗi domino che đúng một ô mỗi màu, nên sau khi phủ 30 domino vẫn còn 2 ô trắng không thể che riêng.

## Độ phức tạp và điều kiện
Đếm màu là O(1); đây là điều kiện cần, không đủ để chứng minh mọi bảng cân màu đều lát được. Hai góc đối diện cùng màu; bỏ hai góc kề khác màu thì số màu còn cân bằng.; Trước khi dùng, xác nhận mọi miếng lát có cùng chữ ký màu.

## Luyện tập
1. Bỏ hai ô đen khỏi bảng. Có thể lát phần còn lại bằng domino không?
2. Bỏ hai ô kề khác màu có bị lập luận màu này loại không?

## Đáp án có giải thích
1. Không; còn 30 đen và 32 trắng.
2. Không; còn 31 ô mỗi màu, nên cần lập luận khác.

Xem [cheatsheet](/cheatsheet/hsg11-bat-bien-mau-trong-bai-toan-domino/).