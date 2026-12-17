---
title: "Tra nhanh – Cập nhật vùng hình chữ nhật bằng mảng hiệu 2D"
summary: "Ghi cập nhật hình chữ nhật bằng bốn góc rồi dựng lưới cuối."
grades: [11]
topic: "Cập nhật hàng loạt trên lưới"
keywords: ["lớp 11", "mảng hiệu", "lưới hai chiều", "cập nhật vùng"]
lesson: "cap-nhat-vung-bang-mang-hieu-2-chieu"
---

## Sáu điểm cần nhớ

- Mỗi cập nhật dùng vùng nửa mở [r1,r2) × [c1,c2).
- Ghi +x ở (r1,c1), -x ở (r2,c1), -x ở (r1,c2), +x ở (r2,c2).
- Mảng hiệu cần hàng và cột đệm để ghi các cạnh cuối.
- Cộng dồn theo hàng và cột để khôi phục giá trị từng ô.
- Chỉ lấy H × W ô đầu làm kết quả.
- Ghi Q cập nhật O(Q); dựng lưới O(HW), thích hợp khi đọc kết quả sau cùng.

Ôn [bài Cộng nhiều hình chữ nhật](/bai-hoc/cap-nhat-vung-bang-mang-hieu-2-chieu/).

