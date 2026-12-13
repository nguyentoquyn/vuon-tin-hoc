---
title: "Tra nhanh · Tìm chỉ số hạng k trong cây Fenwick"
summary: "Nhảy theo lũy thừa hai để tìm tiền tố đầu tiên đạt k."
grades: [12]
topic: "Tìm chỉ số hạng k trong cây Fenwick"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","Fenwick","order statistic"]
lesson: "icpc-fenwick-tim-theo-tan-suat"
---

## Tra nhanh

- Tần suất phải không âm.
- Kiểm tra k từ 1 đến tổng.
- Bắt đầu pos=0.
- Thử mức lũy thừa giảm dần.
- Chỉ vượt khối nếu tổng còn dưới k.
- Trả về pos+1.

Ôn [bài học](/bai-hoc/icpc-fenwick-tim-theo-tan-suat/).
