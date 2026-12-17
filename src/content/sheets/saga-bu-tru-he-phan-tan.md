---
title: "Tra nhanh – Saga – Hoàn tác từng bước trong giao dịch phân tán"
summary: "Nhớ cách theo dõi các giao dịch cục bộ và bù khi quy trình lỗi."
grades: [12]
topic: "Thiết kế quy trình nhiều dịch vụ"
keywords: ["lớp 12", "Saga", "compensation", "hệ phân tán"]
lesson: "saga-bu-tru-he-phan-tan"
---

## Tra cứu nhanh

- Saga chia quy trình dài thành giao dịch cục bộ theo thứ tự.
- Ghi trạng thái sau mỗi bước để biết tiến trình đang dừng ở đâu.
- Thiết kế hành động bù cho từng bước có thể đảo ngược.
- Khi lỗi, bù theo thứ tự ngược của các bước đã hoàn tất.
- Hành động bù khôi phục nghiệp vụ nhưng không xóa mọi tác dụng đã xảy ra.
- Làm bước bù chạy lại an toàn và theo dõi kết quả của nó.

Ôn [bài học](/bai-hoc/saga-bu-tru-he-phan-tan/).
