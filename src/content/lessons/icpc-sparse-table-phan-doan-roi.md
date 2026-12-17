---
title: "Disjoint Sparse Table – Truy vấn đoạn trên dãy tĩnh"
summary: "Tiền xử lý các tiền tố và hậu tố gặp nhau tại một điểm chia."
grades: [12]
topic: "Disjoint Sparse Table – Truy vấn đoạn trên dãy tĩnh"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","disjoint sparse table","associative query"]
---

## Sau bài này

Tiền xử lý các tiền tố và hậu tố gặp nhau tại một điểm chia.

## Ý tưởng và điều kiện áp dụng

Chia mảng thành các khối lũy thừa hai. Tại mỗi mức, chuẩn bị hậu tố của nửa trái tới giữa và tiền tố từ giữa đi sang nửa phải. Với truy vấn [l,r] có l<r, bit khác nhau cao nhất của l XOR r cho mức mà hai đầu nằm ở hai nửa của cùng một khối. Gộp đúng hai phần rời nhau theo thứ tự, nên phép kết hợp không cần lũy đẳng. Dựng O(n log n), hỏi O(1) nếu xác định bit cao nhất O(1).

## Ví dụ có lời giải

Mảng [2,4,5,7], hỏi [1,3]. Bit khác cao nhất của 1 XOR 3 là bit 1. Quanh mốc 2, phần trái là [4] và phần phải [5,7]. Tổng bằng 4+12=16.

## Luyện tập

1. Đoạn [2,2] nên xử lý thế nào?
2. Tại sao sparse table chồng đoạn dùng cho min có thể sai nếu đổi sang tổng?

## Đáp án

1. Trả về phần tử 5. XOR hai đầu bằng 0, không có bit cao nhất.
2. Phần bị chồng được cộng hai lần. Disjoint sparse table dùng hai phần không giao nhau.

Xem [phiếu tra nhanh](/cheatsheet/icpc-sparse-table-phan-doan-roi/).
