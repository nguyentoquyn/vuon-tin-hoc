---
title: "Tìm chữ số khác 0 cuối cùng của n giai thừa"
summary: "Tách thừa số 5 rồi dùng phép chia modulo 5 và tính chẵn để lấy chữ số cuối."
grades: [12]
topic: "Tìm chữ số khác 0 cuối cùng của n giai thừa"
keywords: ["lớp 12","HSG Tin học","ICPC","chữ số cuối","giai thừa","số học modulo"]
---

## Sau bài này

Tách thừa số 5 rồi dùng phép chia modulo 5 và tính chẵn để lấy chữ số cuối.

## Ý tưởng và điều kiện áp dụng

Gọi e là số mũ 5 trong n!, lấy bằng tổng floor(n/5^j). Đặt U(n)=n!/5^e mod 5. Khi n=5q+r, mỗi khối đủ năm số có tích các phần tử không chia hết 5 bằng 4!≡−1 mod 5. Các bội 5 sau khi bỏ một thừa số 5 cho lại tích q! và cần xử lý tiếp các thừa số 5 còn lại. Do đó U(n)≡(−1)^q·r!·U(q) mod 5, với U(0)=1. Bỏ e chữ số 0 nghĩa là chia thêm 2^e, nên chữ số cần tìm đồng dư U(n)·3^e mod 5 vì 3 là nghịch đảo của 2. Với n≥2 chữ số này chẵn do số mũ 2 lớn hơn e. Hai điều kiện xác định duy nhất chữ số từ 0 đến 9. Tổng chi phí O(log(n+1)) nếu tính lũy thừa nhanh.

## Ví dụ có lời giải

Với n=10 có e=2. U(10)≡(−1)^2·0!·U(2)=2. Sau khi chia tiếp thừa số 2, phần dư modulo 5 là 2·3²≡3. Chữ số chẵn đồng dư 3 là 8, kiểm tra 10!=3628800.

## Luyện tập

1. Với n=7, U(7) và chữ số cuối khác 0 là gì?
2. Vì sao cần xử lý riêng n=0 và n=1?

## Đáp án

1. U(7)≡−2≡3 mod 5, e=1, nên phần dư sau khi bỏ số 0 là 3·3≡4. Chữ số chẵn tương ứng là 4.
2. Hai giai thừa bằng 1. Chữ số cuối là 1 và không thỏa giả thiết chữ số chẵn của n≥2.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dem-mu-trong-giai-thua-legendre/).
