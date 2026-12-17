---
title: "Đếm chuỗi con phân biệt bằng mảng LCP và thuật toán Kasai"
summary: "Trừ phần tiền tố đã gặp khi duyệt các hậu tố theo thứ tự từ điển."
grades: [12]
topic: "Đếm chuỗi con phân biệt bằng mảng LCP và thuật toán Kasai"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","Kasai","suffix array","LCP"]
---

## Sau bài này

Trừ phần tiền tố đã gặp khi duyệt các hậu tố theo thứ tự từ điển.

## Ý tưởng và điều kiện áp dụng

Sau khi có suffix array, lưu hạng rank[i] của hậu tố i. Kasai quét i theo thứ tự vị trí gốc, so hậu tố i với hậu tố đứng trước nó trong suffix array. Sau mỗi lượt có LCP=h, lượt kế tiếp có thể bắt đầu ở max(0,h−1), trừ trường hợp không có tiền nhiệm thì đặt lại 0. Tổng quét O(n). Số chuỗi con khác nhau là n(n+1)/2 trừ tổng LCP của các cặp kề.

## Ví dụ có lời giải

Với aba, hậu tố xếp là a, aba, ba. LCP kề là 1 và 0. Có 6 lượt lấy chuỗi con tính theo vị trí, trừ 1 trùng, còn 5 loại.

## Luyện tập

1. Với aaaa, kết quả là gì?
2. Vì sao chỉ cần xét hậu tố liền trước?

## Đáp án

1. 4, gồm a, aa, aaa và aaaa.
2. Các hậu tố có chung một tiền tố luôn tạo một dải liên tiếp trong thứ tự từ điển.

Xem [phiếu tra nhanh](/cheatsheet/icpc-lcp-kasai-dem-chuoi-con/).
