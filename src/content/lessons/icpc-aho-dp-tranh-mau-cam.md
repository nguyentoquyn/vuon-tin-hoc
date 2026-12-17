---
title: "Aho–Corasick và quy hoạch động – Đếm chuỗi không chứa mẫu cấm"
summary: "Loại chuyển tiếp vào trạng thái nhận và đếm số chuỗi theo độ dài."
grades: [12]
topic: "Aho–Corasick và quy hoạch động – Đếm chuỗi không chứa mẫu cấm"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","automaton DP","Aho–Corasick"]
---

## Sau bài này

Loại chuyển tiếp vào trạng thái nhận và đếm số chuỗi theo độ dài.

## Ý tưởng và điều kiện áp dụng

Dựng Aho–Corasick cho các mẫu cấm khác rỗng. Đánh dấu trạng thái xấu nếu có mẫu kết thúc trực tiếp hoặc qua liên kết thất bại. Với dp[i][u] là số chuỗi hợp lệ dài i kết thúc ở u, thử mỗi ký tự và chỉ cộng vào trạng thái tốt. Chuỗi có mẫu cấm sẽ bị chặn đúng tại lần đầu mẫu kết thúc. Thời gian O(L·S·A) sau khi có bảng chuyển, với độ dài L, S trạng thái, bảng chữ cái A.

## Ví dụ có lời giải

Bảng chữ {0,1}, mẫu cấm 11. Ba chuỗi dài 2 hợp lệ là 00,01,10. Trạng thái ghi đang kết thúc bằng 1 sẽ không cho thêm 1. Độ dài 3 có 000,001,010,100,101.

## Luyện tập

1. Với độ dài 0 và mọi mẫu khác rỗng, có bao nhiêu chuỗi hợp lệ?
2. Nếu một trạng thái có liên kết thất bại đến trạng thái kết thúc mẫu thì sao?

## Đáp án

1. Một, chuỗi rỗng.
2. Nó cũng xấu vì mẫu là hậu tố của phần vừa đọc.

Xem [phiếu tra nhanh](/cheatsheet/icpc-aho-dp-tranh-mau-cam/).
