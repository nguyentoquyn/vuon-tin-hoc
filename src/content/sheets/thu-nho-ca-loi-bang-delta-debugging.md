---
title: "Tra nhanh – Thu nhỏ đầu vào gây lỗi bằng cách bỏ từng phần"
summary: "Ôn các bước và điểm cần kiểm tra về tối giản ca kiểm thử gây lỗi."
grades: [11]
topic: "Tối giản ca kiểm thử gây lỗi"
keywords: ["lớp 11", "gỡ lỗi", "delta debugging", "ca kiểm thử", "tối giản đầu vào"]
lesson: "thu-nho-ca-loi-bang-delta-debugging"
---

## Tra nhanh

- Trước tiên định nghĩa rõ dấu hiệu lỗi cần giữ.
- Chia đầu vào thành phần; thử loại đoạn và phần bù.
- Nếu lỗi cần nhiều phần, không đòi từng nửa tự gây lỗi.
- Tăng số phần chia để tìm đoạn nhỏ có thể bỏ.
- Thử bỏ từng đơn vị ở cuối để xác nhận ca tối giản.
- Ca 1-minimal chưa chắc là nhỏ nhất toàn cục.

Ôn [bài học](/bai-hoc/thu-nho-ca-loi-bang-delta-debugging/).

