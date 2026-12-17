---
title: "Tra nhanh – Tối ưu chia để trị cho DP"
summary: "Tính DP phân đoạn nhanh khi vị trí tối ưu đơn điệu."
grades: [10]
topic: "Tối ưu quy hoạch động phân đoạn"
keywords: ["lớp 10","DP","chia để trị","Monge"]
lesson: "divide-conquer-optimization-cho-dp-phan-doan"
---

## Tra nhanh
- Trạng thái thường là dp_g[i] cho g nhóm đầu phủ i phần tử.
- Thử k<i để chọn đầu mút của nhóm trước.
- Tối ưu cần vị trí k tốt nhất không giảm theo i.
- Tính trạng thái giữa rồi chia miền cho hai nửa.
- Tính đơn điệu phụ thuộc cost; phải được chứng minh.
- Nếu điều kiện chưa rõ, đừng cắt bỏ các vị trí ứng viên.

Ôn [bài học](/bai-hoc/divide-conquer-optimization-cho-dp-phan-doan/).
