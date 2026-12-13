---
title: "Chọn cây bao trùm có hướng khi xuất hiện chu trình"
summary: "Co chu trình các cạnh vào rẻ nhất trong Edmonds–Chu–Liu."
grades: [12]
topic: "Chọn cây bao trùm có hướng khi xuất hiện chu trình"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","arborescence","Chu–Liu"]
---

## Sau bài này

Co chu trình các cạnh vào rẻ nhất trong Edmonds–Chu–Liu.

## Ý tưởng và điều kiện áp dụng

Với gốc r, một arborescence hướng ra cho mỗi v≠r đúng một cạnh vào và có đường từ r đến v. Bỏ khuyên u→u, kể cả cạnh trở thành khuyên sau khi co. Chọn cạnh vào rẻ nhất cho mỗi v≠r. Nếu sinh chu trình C, phải thay ít nhất một cạnh được chọn của C bằng cạnh đến từ ngoài. Khi co C, cạnh ngoài u→v nhận chi phí hiệu chỉnh w(u,v)−minIn(v), là tiền tăng thêm nếu v là điểm mở chu trình. Đệ quy trên đồ thị co và lưu đích thật để phục hồi. Bản đơn giản có thể đạt O(VE).

## Ví dụ có lời giải

r→a=6, r→b=5, b→a=1, a→b=2. Hai cạnh được chọn tạo chu trình có tổng 3. Chi phí chui vào qua a là 6−1=5, qua b là 5−2=3. Chọn r→b và b→a cho tổng 6.

## Luyện tập

1. Nếu r→a giảm còn 3, nghiệm là gì?
2. Nếu r không tới được một đỉnh thì có arborescence không?

## Đáp án

1. Chui qua a với phụ phí 2, lấy r→a và a→b, tổng 5.
2. Không. Phải kiểm tra điều kiện có đường từ gốc.

Xem [phiếu tra nhanh](/cheatsheet/icpc-canh-dau-vao-cay-co-huong/).
