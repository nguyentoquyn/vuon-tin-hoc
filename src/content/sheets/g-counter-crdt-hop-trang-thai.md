---
title: "Tra nhanh – G-counter CRDT hợp bộ đếm"
summary: "Nhớ trạng thái theo bản sao và phép hợp nhất lấy lớn nhất."
grades: [12]
topic: "Hợp nhất trạng thái đơn điệu trong hệ phân tán"
keywords: ["lớp 12", "CRDT", "G-counter", "hợp nhất"]
lesson: "g-counter-crdt-hop-trang-thai"
---

## Tra cứu nhanh

- Mỗi bản sao giữ một thành phần bộ đếm riêng của nó.
- Một bản sao chỉ tăng thành phần do mình quản lý.
- Hợp nhất hai trạng thái bằng giá trị lớn nhất theo từng thành phần.
- Tổng toàn cục bằng tổng các thành phần sau khi hợp nhất.
- Phép lấy lớn nhất không phụ thuộc thứ tự và có thể lặp lại an toàn.
- G-counter chỉ tăng; giảm bộ đếm cần một mô hình khác.

Ôn [bài học](/bai-hoc/g-counter-crdt-hop-trang-thai/).
