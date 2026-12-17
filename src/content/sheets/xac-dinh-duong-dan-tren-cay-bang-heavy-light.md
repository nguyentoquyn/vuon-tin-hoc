---
title: "Tra nhanh – Heavy-Light Decomposition – Chia đường đi trên cây thành các đoạn"
summary: "Tách một đường đi trên cây thành các đoạn liên tiếp để truy vấn."
grades: [11]
topic: "Phân rã cây và truy vấn đường đi"
keywords: ["lớp 11", "HLD", "cây", "đường đi", "truy vấn đoạn"]
lesson: "xac-dinh-duong-dan-tren-cay-bang-heavy-light"
---

## Sáu điểm cần nhớ

- Kích thước cây con giúp chọn con nặng có cây con lớn nhất.
- Cạnh tới con nhẹ bắt đầu chuỗi mới; nút cùng chuỗi được đánh số liên tiếp.
- Trong truy vấn u-v, xử lý chuỗi của đầu mút sâu hơn trước.
- Mỗi đoạn lấy từ đầu chuỗi tới nút hiện tại, rồi chuyển lên cha đầu chuỗi.
- Khi hai nút cùng chuỗi, xử lý đoạn cuối giữa hai vị trí.
- Đường được tách thành O(log N) đoạn; cấu trúc tổng/cực trị phải được chọn riêng.

Ôn [bài Heavy-Light trên cây](/bai-hoc/xac-dinh-duong-dan-tren-cay-bang-heavy-light/).

