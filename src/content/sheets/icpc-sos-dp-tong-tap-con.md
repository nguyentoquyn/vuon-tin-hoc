---
title: "Tra nhanh · Tính tổng trên mọi tập con của mặt nạ"
summary: "Dùng SOS DP để thay việc liệt kê lại từng tập con."
grades: [12]
topic: "Tính tổng trên mọi tập con của mặt nạ"
keywords: ["lớp 12","HSG Tin học","ICPC","Đa thức và biến đổi rời rạc","SOS DP","zeta transform"]
lesson: "icpc-sos-dp-tong-tap-con"
---

## Tra nhanh

- Khởi tạo F bằng mảng gốc.
- Xử lý từng bit riêng.
- Chỉ cập nhật mask đang có bit.
- Lấy nguồn là mask bỏ bit.
- Tổng chứa cả tập rỗng.
- Cận O(B·2^B).

Ôn [bài học](/bai-hoc/icpc-sos-dp-tong-tap-con/).
