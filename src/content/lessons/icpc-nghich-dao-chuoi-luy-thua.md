---
title: "Tính nghịch đảo chuỗi lũy thừa modulo x^M"
summary: "Dùng cập nhật Newton để lấy M hệ số nghịch đảo, từ bậc 0 đến bậc M−1."
grades: [12]
topic: "Tính nghịch đảo chuỗi lũy thừa modulo x^M"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","formal power series","Newton"]
---

## Sau bài này

Dùng cập nhật Newton để lấy M hệ số nghịch đảo, từ bậc 0 đến bậc M−1.

## Ý tưởng và điều kiện áp dụng

Với M≥1, cần A·B≡1 mod x^M và chỉ giữ bậc 0 đến M−1. Hệ số tự do A[0] phải khả nghịch trong miền hệ số. Bắt đầu B=A[0]⁻¹. Nếu AB≡1 mod x^k, cập nhật B←B(2−AB) rồi cắt ở bậc 2k−1. Sai số mới 1−A·B_mới=(1−AB)² chia hết x^(2k). Lặp đến đủ M hệ số. Chi phí dựa vào hàm nhân đa thức và số lần gấp đôi.

## Ví dụ có lời giải

A=1+x, B đầu là 1. Sau một bước B=1−x mod x². Nhân lại và cập nhật đến bậc 3 cho B=1−x+x²−x³ mod x⁴.

## Luyện tập

1. A=x+x² có nghịch đảo modulo x³ không?
2. Vì sao chỉ giữ các hạng dưới bậc M?

## Đáp án

1. Không. Tích với mọi B đều có hệ số tự do 0.
2. Hạng bậc ≥M triệt tiêu theo môđun x^M và không thể đóng góp ngược vào bậc thấp.

Xem [phiếu tra nhanh](/cheatsheet/icpc-nghich-dao-chuoi-luy-thua/).
