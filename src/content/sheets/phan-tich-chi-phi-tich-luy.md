---
title: "Tra nhanh – Chi phí khấu hao của mảng động"
summary: "Một số lần thêm tốn O(n), nhưng tổng n lần thêm vẫn có chi phí O(n)."
grades: [11]
topic: "Tổ chức dữ liệu trong chương trình"
keywords: ["lớp 11", "mảng động", "amortized", "append", "độ phức tạp"]
lesson: "phan-tich-chi-phi-tich-luy"
---

## Khi mảng đầy

- Cấp vùng lớn hơn, thường theo cấp số nhân.
- Chép các phần tử cũ, rồi ghi phần tử mới.
- Mỗi lần mở rộng tốn `O(n)`.
- Qua `n` lần thêm, số lần chép là `1 + 2 + 4 + … < 2n`.
- Tổng `O(n)` → chi phí khấu hao mỗi lần thêm `O(1)`.

Chi phí khấu hao là trung bình qua chuỗi thao tác; có lần thêm riêng lẻ vẫn chậm.

Ôn [bài Chi phí tích lũy của mảng động](/bai-hoc/phan-tich-chi-phi-tich-luy/).
