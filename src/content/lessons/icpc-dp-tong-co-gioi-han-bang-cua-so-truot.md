---
title: "Đếm cách đạt tổng có giới hạn bằng cửa sổ trượt"
summary: "Dùng một tổng cửa sổ để cập nhật mỗi trạng thái DP trong thời gian hằng số."
grades: [12]
topic: "Đếm cách đạt tổng có giới hạn bằng cửa sổ trượt"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","tổng có giới hạn","sliding window","đếm"]
---

## Sau bài này

Dùng một tổng cửa sổ để cập nhật mỗi trạng thái DP trong thời gian hằng số.

## Ý tưởng và điều kiện áp dụng

Các biến x_i, cận u_i và tổng đích S đều là số nguyên, với u_i≥0 và S≥0. Cần đếm các bộ (x_1,…,x_k) có tổng đúng S và thỏa 0≤x_i≤u_i. Sau khi xử lý i biến, dp[s] đếm các bộ của i biến đầu có tổng s. Khởi tạo dp[0]=1, các ô khác bằng 0. Khi thêm biến có chặn U, new[s] là tổng dp[j] với max(0,s−U)≤j≤s.

Quét s từ 0 tới S, đưa dp[s] vào tổng cửa sổ, bỏ dp[s−U−1] nếu chỉ số đó không âm, rồi lưu tổng vào new[s]. Hai lớp tách biệt để cửa sổ luôn đọc dữ liệu trước khi thêm biến. Mỗi lớp cần O(S+1) phép cộng hoặc trừ, toàn bài O(k·(S+1)) thời gian và O(S+1) bộ nhớ. Nếu tính theo modulo, chuẩn hóa sau phép trừ.

## Ví dụ có lời giải

Với x+y+z=5 và mọi biến ≤2, sau biến đầu dp=[1,1,1,0,0,0]. Sau biến thứ hai, dp=[1,2,3,2,1,0]. Với biến thứ ba, ô tổng 5 lấy các ô 3,4,5 của lớp cũ, được 2+1+0=3 cách.

## Luyện tập

1. Với x≤1, y≤3 và tổng bằng 3, có mấy nghiệm không âm?
2. Thêm một biến có chặn U=0 làm thay đổi hàng DP thế nào?

## Đáp án

1. Hai, là (0,3) và (1,2). Sau khi thêm y, cửa sổ ở tổng 3 lấy cả hai ô hữu hạn của lớp x.
2. Không đổi. Cửa sổ tại s chỉ chứa dp[s], vì biến mới buộc bằng 0.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-tong-co-gioi-han-bang-cua-so-truot/).
