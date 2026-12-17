---
title: "Berlekamp–Massey – Tìm công thức truy hồi từ các số hạng"
summary: "Dùng sai lệch theo từng vị trí để cải thiện truy hồi trên trường."
grades: [12]
topic: "Berlekamp–Massey – Tìm công thức truy hồi từ các số hạng"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","Berlekamp–Massey","linear recurrence"]
---

## Sau bài này

Dùng sai lệch theo từng vị trí để cải thiện truy hồi trên trường.

## Ý tưởng và điều kiện áp dụng

Một điều kiện truy hồi bậc L có dạng s[i]=Σ c_j·s[i−j] khi đủ L giá trị trước. Berlekamp–Massey duyệt vị trí mới, tính sai lệch dự đoán. Khi sai lệch khác 0, dùng một truy hồi sửa đã lưu, dịch theo khoảng cách từ lần cập nhật mốc và nhân tỉ lệ sai lệch để triệt lỗi. Hệ số nằm trên trường để chia được cho sai lệch khác 0. Cận chuẩn O(n²) cho n số mẫu.

## Ví dụ có lời giải

Dãy 1,2,4,8,16 modulo 17 khớp s[i]=2s[i−1]. Dự đoán kế là 32 mod 17=15. Nếu mẫu mới là 14, truy hồi bậc 1 này bị bác bỏ tại đúng vị trí đó.

## Luyện tập

1. Vì sao mẫu hữu hạn chưa đảm bảo đúng mọi vị trí chưa quan sát?
2. Khi sai lệch bằng 0 thì xử lý gì?

## Đáp án

1. Dãy khác có thể trùng toàn bộ tiền tố nhưng khác ở phần sau. Cần giả thiết nguồn sinh có truy hồi phù hợp.
2. Giữ truy hồi hiện tại và đi tiếp tới vị trí mới.

Xem [phiếu tra nhanh](/cheatsheet/icpc-berlekamp-massey-tim-truy-hoi/).
