---
title: "Đếm đường đi giới hạn độ cao bằng nguyên lý phản xạ"
summary: "Phản chiếu đích để đếm đường đi chạm một ngưỡng độ cao nguyên dương."
grades: [12]
topic: "Đếm đường đi giới hạn độ cao bằng nguyên lý phản xạ"
keywords: ["lớp 12","HSG Tin học","ICPC","phản xạ","barrier path","tổ hợp"]
---

## Sau bài này

Phản chiếu đích để đếm đường đi chạm một ngưỡng độ cao nguyên dương.

## Ý tưởng và điều kiện áp dụng

Đường bắt đầu ở độ cao 0, có L bước ±1 và kết thúc ở d<H, với H là số nguyên dương. Tổng số đường tự do là C(L,(L+d)/2). Với đường xấu, giữ phần đầu tới lần đầu chạm H, rồi đảo dấu các bước sau đó. Đích mới có độ cao 2H−d. Ngược lại, mọi đường từ 0 tới 2H−d>H phải chạm H và cho một đường xấu nếu phản chiếu phần còn lại. Do đó trừ C(L,(L+2H−d)/2) khỏi số tự do. Coi tổ hợp bằng 0 khi chỉ số dưới không nguyên hoặc ở ngoài [0,L].

## Ví dụ có lời giải

L=6, d=0, H=2. Có C(6,3)=20 đường tự do. Phản xạ các đường chạm 2 cho đích mới 4, nên có C(6,5)=6 đường xấu. Còn 14 đường có độ cao luôn dưới 2.

## Luyện tập

1. Giữ L=6, d=0 và tăng H lên 4. Có bao nhiêu đường hợp lệ?
2. Với L=4, d=2, H=3, có mấy đường hợp lệ?

## Đáp án

1. Đích phản chiếu thành 8 nhưng sáu bước không tới được 8. Cả 20 đường đều hợp lệ.
2. Có C(4,3)−C(4,4)=3. Đường xấu duy nhất đi lên ba lần rồi xuống một lần.

Xem [phiếu tra nhanh](/cheatsheet/icpc-catalan-dem-duong-khong-vuot/).
