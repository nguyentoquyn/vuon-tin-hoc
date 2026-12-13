---
title: "Tính xác suất có điều kiện trên mẫu đã lọc"
summary: "Dùng P(A|B)=P(A∩B)/P(B) và đếm trong không gian B khi các kết quả đồng khả năng."
grades: [11]
topic: "Xác suất có điều kiện HSG"
keywords: ["lớp 11", "HSG", "xác suất", "đếm"]
---

## Mục tiêu
Thu hẹp không gian mẫu khi đã biết B xảy ra, rồi tính phần trong không gian còn lại thỏa A.

## Công thức
Khi P(B) > 0, ta có P(A|B) = P(A∩B) / P(B). Nếu các kết quả đồng khả năng, hãy lấy số kết quả thỏa cả A và B chia cho số kết quả thỏa B. Nếu các kết quả có xác suất khác nhau, hãy cộng xác suất của từng kết quả thuộc A∩B để tìm tử số và làm tương tự với B để tìm mẫu số.

## Ví dụ có lời giải
Chọn đều một số từ 1 đến 10. Biết số được chọn chẵn. Không gian sau lọc là {2,4,6,8,10}, gồm 5 kết quả. Trong đó số chia hết cho 4 là 4,8, có 2, nên xác suất có điều kiện là 2/5. Mẫu số không còn là 10 vì thông tin đã thay đổi không gian.

## Bài tập và lời giải
1. Tung xúc xắc đều, biết kết quả lớn hơn 4. Xác suất ra 6? Lời giải: chỉ còn {5,6}; một trong hai cho 1/2.
2. Rút ngẫu nhiên một lá từ bộ bài 52 lá, mỗi lá có cơ hội được rút như nhau. Biết lá đó màu đỏ, xác suất rút được lá cơ là bao nhiêu? Lời giải: trong 26 lá đỏ có 13 cơ, nên 13/26=1/2.

Xem [cheatsheet](/cheatsheet/hsg11-xac-suat-co-dieu-kien-bang-dem/).
