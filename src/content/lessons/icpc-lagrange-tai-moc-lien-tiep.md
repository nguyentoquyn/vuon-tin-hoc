---
title: "Nội suy Lagrange với các điểm cách đều một đơn vị"
summary: "Dùng tiền tố và hậu tố tích để nội suy một điểm trong thời gian tuyến tính."
grades: [12]
topic: "Nội suy Lagrange với các điểm cách đều một đơn vị"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","nội suy Lagrange","đa thức"]
---

## Sau bài này

Dùng tiền tố và hậu tố tích để nội suy một điểm trong thời gian tuyến tính.

## Ý tưởng và điều kiện áp dụng

Nếu đa thức bậc không quá d, d+1 giá trị ở 0..d xác định đa thức. Hạng của y_i tại x có tử là tích (x−j) với mọi j≠i và mẫu i!·(−1)^(d−i)·(d−i)!. Tính mọi tử bằng tích tiền tố và hậu tố. Với modulo p nguyên tố, cần d<p để mẫu khả nghịch. Nếu x trùng một mốc modulo p, trả y_i trực tiếp. Tiền xử lý giai thừa nghịch đảo cho một lần hỏi O(d).

## Ví dụ có lời giải

Cho P(0)=1, P(1)=2, P(2)=5, bậc tối đa 2. Tại x=3, ba trọng số Lagrange là 1,−3,3. Kết quả 1−6+15=10.

## Luyện tập

1. Dùng cùng giá trị, P(4) bằng bao nhiêu?
2. Nếu d≥p, có nguy cơ gì?

## Đáp án

1. 17. Đa thức khớp cả ba giá trị là x²+1.
2. Hai mốc khác nhau trùng modulo p và một số mẫu số không có nghịch đảo.

Xem [phiếu tra nhanh](/cheatsheet/icpc-lagrange-tai-moc-lien-tiep/).
