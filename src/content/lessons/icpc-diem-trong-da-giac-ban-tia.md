---
title: "Kiểm tra điểm trong đa giác bằng phương pháp Ray Casting"
summary: "Đếm lần cắt tia với quy ước nửa mở để tránh đếm đôi ở đỉnh."
grades: [12]
topic: "Kiểm tra điểm trong đa giác bằng phương pháp Ray Casting"
keywords: ["lớp 12","HSG Tin học","ICPC","Hình học tính toán","point in polygon","ray casting"]
---

## Sau bài này

Đếm lần cắt tia với quy ước nửa mở để tránh đếm đôi ở đỉnh.

## Ý tưởng và điều kiện áp dụng

Trước hết kiểm điểm nằm trên cạnh để trả trạng thái biên. Với phần còn lại, bắn tia ngang sang phải. Chỉ xét cạnh có một đầu cao hơn y điểm và đầu kia không cao hơn. Nếu giao với đường ngang có x lớn hơn x điểm, đảo cờ trong/ngoài. Quy tắc nửa mở tránh đếm đôi khi tia qua đỉnh và bỏ cạnh ngang. Có thể so bằng tích chéo với chiều cạnh được chuẩn hóa, tránh số thực. Thời gian O(n).

## Ví dụ có lời giải

Hình vuông từ (0,0) tới (4,4). Điểm (2,2) gặp cạnh x=4 đúng một lần khi bắn sang phải, nên ở trong. Điểm (−1,2) gặp ở x=0 và x=4, nên ở ngoài.

## Luyện tập

1. Điểm (4,2) phân loại thế nào?
2. Vì sao bỏ cạnh ngang khỏi lượt đếm?

## Đáp án

1. Trên biên, vì nằm ngay trên cạnh phải của hình vuông.
2. Cạnh ngang có thể trùng tia, còn việc nằm trên cạnh đã được xử lý riêng.

Xem [phiếu tra nhanh](/cheatsheet/icpc-diem-trong-da-giac-ban-tia/).
