---
title: "Thuật toán Hungarian cho bài toán phân công"
summary: "Dùng cận theo hàng và cột để chứng minh một phép gán đạt chi phí nhỏ nhất."
grades: [12]
topic: "Thuật toán Hungarian cho bài toán phân công"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","Hungarian","thế đối ngẫu"]
---

## Sau bài này

Dùng cận theo hàng và cột để chứng minh một phép gán đạt chi phí nhỏ nhất.

## Ý tưởng và điều kiện áp dụng

Với ma trận chi phí vuông c, chọn thế u theo hàng và v theo cột sao cho u_i+v_j ≤ c_ij. Tổng mọi thế là cận dưới của chi phí bất kỳ phép gán nào. Hungarian sửa thế khi chưa thể tăng ghép qua các cạnh bằng dấu bằng. Khi có ghép hoàn chỉnh toàn cạnh bằng, chi phí đạt cận dưới. Bản cài đặt chuẩn giữ độ chùng nhỏ nhất ở từng cột, đạt O(n³) thời gian và O(n²) bộ nhớ gồm ma trận.

## Ví dụ có lời giải

Ma trận có hai hàng [4,1] và [2,3]. Chọn u=[1,2], v=[0,0]. Cạnh hàng 1–cột 2 và hàng 2–cột 1 chặt, tạo phép gán chi phí 3 đúng bằng tổng thế.

## Luyện tập

1. Nếu cột 1 có chi phí mới [6,4] còn cột 2 giữ [1,3], phép gán nào tối ưu?
2. Có thể tăng tùy ý một u nếu đang thiếu cạnh chặt không?

## Đáp án

1. Chọn 1→2 và 2→1, chi phí 1+4=5. Cách kia có chi phí 6+3=9.
2. Không. Phải giữ toàn bộ bất đẳng thức u_i+v_j ≤ c_ij.

Xem [phiếu tra nhanh](/cheatsheet/icpc-hungarian-gan-viec/).
