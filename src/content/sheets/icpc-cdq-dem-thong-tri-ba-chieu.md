---
title: "Tra nhanh · Đếm điểm bị thống trị trong ba chiều bằng CDQ"
summary: "Chia theo x, trộn theo y và hỏi Fenwick theo z."
grades: [12]
topic: "Đếm điểm bị thống trị trong ba chiều bằng CDQ"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","CDQ divide and conquer","dominance"]
lesson: "icpc-cdq-dem-thong-tri-ba-chieu"
---

## Tra nhanh

- Sắp theo x,y,z và gom trùng.
- CDQ cung cấp thứ tự theo x.
- Trộn theo y không giảm.
- Fenwick cộng m tại z của mỗi nhóm trái, rồi hỏi tiền tố z.
- Gỡ lượng m đã chèn và cộng m−1 cho từng bản sao trong nhóm.
- Cận thường O(n log² n).

Ôn [bài học](/bai-hoc/icpc-cdq-dem-thong-tri-ba-chieu/).
