---
title: "Tra nhanh – Quy hoạch động trên tập con – Chọn phần tử mốc để tránh đếm trùng"
summary: "Buộc nhóm đầu chứa một phần tử cố định để tránh xét lại thứ tự nhóm."
grades: [12]
topic: "Quy hoạch động trên tập con – Chọn phần tử mốc để tránh đếm trùng"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","subset DP","partition"]
lesson: "icpc-dp-phan-hoach-mask-cot-moc"
---

## Tra nhanh

- Đặt dp theo tập còn lại.
- Mỗi bước chọn một mốc cố định.
- Chỉ xét nhóm chứa mốc.
- Loại nhóm khỏi S.
- Cơ sở dp rỗng bằng 0.
- Cận O(3^n) khi duyệt mọi tập con.

Ôn [bài học](/bai-hoc/icpc-dp-phan-hoach-mask-cot-moc/).
