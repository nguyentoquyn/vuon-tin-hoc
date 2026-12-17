---
title: "Hirschberg – Tìm dãy con chung dài nhất với bộ nhớ tuyến tính"
summary: "Dùng điểm ghép Hirschberg để phục hồi LCS mà không giữ toàn bảng."
grades: [12]
topic: "Hirschberg – Tìm dãy con chung dài nhất với bộ nhớ tuyến tính"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","Hirschberg","LCS"]
---

## Sau bài này

Dùng điểm ghép Hirschberg để phục hồi LCS mà không giữ toàn bảng.

## Ý tưởng và điều kiện áp dụng

Chia A ở giữa. Tính các độ dài LCS giữa nửa trái A và mọi tiền tố B bằng hai hàng DP. Tương tự cho nửa phải A với mọi hậu tố B bằng cách đảo hướng. Chọn k tối đa tổng hai độ dài, rồi đệ quy cặp (A_trái,B[:k]) và (A_phải,B[k:]). Ghép hai nghiệm con. Tổng thời gian O(|A||B|), không gian làm việc O(|B|) cho các hàng nếu giải phóng trước khi đệ quy, cộng ngăn xếp.

## Ví dụ có lời giải

A=abc, B=bac. Tách A thành a và bc. Chọn k=0 thì nửa trái có LCS rỗng và nửa phải khớp bc, tổng độ dài 2. Có thể chọn k=2 để thu ac, cũng độ dài 2.

## Luyện tập

1. Nếu A chỉ dài một ký tự, khôi phục thế nào?
2. Cần giữ cả hai bảng DP đầy đủ trước khi chia tiếp không?

## Đáp án

1. Trả ký tự nếu nó có trong B, nếu không trả dãy rỗng.
2. Không. Chỉ cần các vector độ dài cuối để chọn k.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-duong-lcs-qua-hai-nua/).
