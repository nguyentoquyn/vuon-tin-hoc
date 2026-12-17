---
title: "Aliens Trick – Tối ưu quy hoạch động bằng chi phí phạt"
summary: "Hạ số chiều trạng thái khi chi phí phạt điều khiển số lựa chọn một cách đơn điệu."
grades: [12]
topic: "Aliens Trick – Tối ưu quy hoạch động bằng chi phí phạt"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","Lagrangian relaxation","Aliens trick"]
---

## Sau bài này

Hạ số chiều trạng thái khi chi phí phạt điều khiển số lựa chọn một cách đơn điệu.

## Ý tưởng và điều kiện áp dụng

Gọi F(k) là điểm lớn nhất khi chọn đúng k lần. Để dùng tìm kiếm nhị phân trên số nguyên, giả sử mọi k từ 0 đến m khả thi, F(k) nguyên, và các hiệu Δ_k=F(k)−F(k−1) không tăng theo k. Đó là điều kiện lõm rời rạc. Với mức phạt λ nguyên, giải bài không giới hạn số lượt chọn để lấy G(λ)=max_k(F(k)−λk). Nếu có nhiều nghiệm hòa, trả số lượt lớn nhất c(λ).

Khi λ tăng, c(λ) không tăng. Với K≥1, tìm số nguyên λ lớn nhất có c(λ)≥K, trên một khoảng có đầu dưới thỏa và đầu trên không thỏa. Vì các Δ_k nguyên và không tăng, mốc này là Δ_K. Tại λ=Δ_K, k=K cũng đạt G(λ), ngay cả khi quy tắc hòa trả số lượt lớn hơn K. Điểm cần tìm bằng G(λ)+λK. Trường hợp K=0 tính trực tiếp. Nếu F thiếu tính lõm hoặc không đạt số lượt K, giá trị G(λ)+λK chỉ là cận trên, chưa bảo đảm có nghiệm đạt cận.

## Ví dụ có lời giải

Chọn tự do các món điểm 6,4,1. Các hiệu Δ lần lượt là 6,4,1. Với K=2, mốc là λ=4. Có thể chọn món 6 và chọn hoặc bỏ món 4 mà điểm phạt vẫn 2. Quy tắc hòa giữ hai món, cho điểm gốc 2+4·2=10.

## Luyện tập

1. Khi λ=7 thì có món nào nên chọn không?
2. Điểm phạt cộng λK có đảm bảo đạt được nếu không có nghiệm tối ưu gồm K lựa chọn?

## Đáp án

1. Không. Mỗi món cho điểm ròng âm, chọn rỗng giúp điểm phạt bằng 0.
2. Chưa. Cần chứng minh tính hỗ trợ của K hoặc đưa ra phép dựng khác.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-tran-loi-phan-thuong-k/).
