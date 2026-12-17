---
title: "Tra nhanh – Dùng tô màu để chứng minh hình không thể lát"
summary: "Tra nhanh: Dùng bất biến màu để chứng minh hai ô không thể phủ bằng domino."
grades: [11]
topic: "Bất biến hình học tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
lesson: "hsg11-bat-bien-mau-trong-bai-toan-domino"
---

## Tra nhanh
- Mô hình: Tô các ô đen trắng như bàn cờ; một domino 1×2 luôn phủ đúng một ô mỗi màu.
- Quy tắc: Đếm số ô còn lại từng màu; nếu lệch nhau thì không thể lát hết.
- Trace: Bảng 8×8 có 32 ô đen, 32 trắng. Bỏ hai góc đối diện cùng màu còn 30 và 32.
- Lập luận: Mỗi domino che đúng một ô mỗi màu, nên sau khi phủ 30 domino vẫn còn 2 ô trắng không thể che riêng.
- Chi phí: Đếm màu là O(1); đây là điều kiện cần, không đủ để chứng minh mọi bảng cân màu đều lát được.
- Biên cần kiểm: Hai góc đối diện cùng màu; bỏ hai góc kề khác màu thì số màu còn cân bằng.; Trước khi dùng, xác nhận mọi miếng lát có cùng chữ ký màu.

Ôn [bài học](/bai-hoc/hsg11-bat-bien-mau-trong-bai-toan-domino/).