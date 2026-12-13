---
title: "Cộng kỳ vọng bằng biến chỉ thị"
summary: "Biểu diễn số lần sự kiện xảy ra thành tổng biến chỉ thị để tính kỳ vọng mà không cần độc lập."
grades: [11]
topic: "Xác suất rời rạc HSG"
keywords: ["lớp 11", "HSG", "xác suất", "kỳ vọng"]
---

## Mục tiêu
Tính kỳ vọng của số sự kiện bằng cách cộng xác suất từng sự kiện và tránh giả thiết độc lập không cần thiết.

## Công cụ
Với sự kiện Ai, đặt Xi=1 nếu Ai xảy ra, ngược lại Xi=0. Khi đó X=ΣXi đếm số sự kiện xảy ra và E[Xi]=P(Ai). Tính tuyến tính cho E[X]=ΣP(Ai), dù các Xi phụ thuộc nhau. Chứng minh trực tiếp: kỳ vọng của tổng là tổng các giá trị x nhân xác suất, rồi phân phối phép cộng qua tổng hữu hạn.

## Ví dụ có lời giải
Gieo hai xúc xắc. Đặt X là số mặt 6 xuất hiện. Viết X=I1+I2. Mỗi chỉ thị có kỳ vọng 1/6, nên E[X]=1/3. Không cần xét hai lần gieo độc lập để dùng tính tuyến tính; tính độc lập chỉ cần nếu muốn tính xác suất đồng thời hoặc phương sai.

## Bài tập và lời giải
1. Trong 10 lượt tung đồng xu cân bằng, X đếm số mặt ngửa. Lời giải: X là tổng 10 chỉ thị, mỗi chỉ thị kỳ vọng 1/2, nên E[X]=5.
2. Trong một hoán vị ngẫu nhiên của n phần tử, X đếm số điểm cố định. Tính E[X]. Lời giải: với mỗi vị trí i, chỉ thị Xi bằng 1 khi phần tử i ở vị trí i, xác suất 1/n; cộng n xác suất cho E[X]=1.

Xem [cheatsheet](/cheatsheet/hsg11-ky-vong-tuyen-tinh-bien-chi-thi/).
