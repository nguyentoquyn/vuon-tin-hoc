---
title: "Tra nhanh về tìm phần tử đa số"
summary: "Đếm phiếu cho một ứng viên và xác nhận bằng lần duyệt thứ hai."
grades: [10]
topic: "Thuật toán trên dãy"
keywords: ["lớp 10","Boyer-Moore","phần tử đa số","ứng viên","bộ đếm","duyệt dãy"]
lesson: "tim-phan-tu-qua-nua-boyer-moore"
---

## Tìm rồi xác nhận

- **Đa số** xuất hiện nhiều hơn `n / 2` lần.
- **Đếm bằng 0** thì nhận phần tử hiện tại làm ứng viên.
- **Cùng ứng viên** cộng một phiếu chưa ghép.
- **Khác ứng viên** trừ một phiếu để ghép hai giá trị khác nhau.
- **Duyệt lần hai** đếm số lần ứng viên xuất hiện và so với `n / 2`.
- **Chi phí** là `O(n)` thời gian và `O(1)` bộ nhớ thêm.

Ôn [bài học đầy đủ](/bai-hoc/tim-phan-tu-qua-nua-boyer-moore/).
