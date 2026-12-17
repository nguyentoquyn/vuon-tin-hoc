---
title: "Tra nhanh – Cây Fenwick (BIT) – Tính tổng tiền tố"
summary: "Cập nhật điểm và truy vấn tổng trên đoạn bằng các khối lũy thừa của 2."
grades: [11]
topic: "Cấu trúc dữ liệu cho tổng đoạn"
keywords: ["lớp 11", "Fenwick", "BIT", "tổng đoạn"]
lesson: "cay-fenwick-tong-tich-luy"
---

## Công thức cốt lõi

- `lowbit(i) = i & -i`.
- Cập nhật nội bộ: `i += lowbit(i)`.
- Truy vấn tiền tố: `i -= lowbit(i)`.
- Dùng chỉ số ngoài từ 0 thì chuyển sang `i = index + 1` khi cập nhật.
- Tổng nửa mở `[l, r)` = `prefix_sum(r) - prefix_sum(l)`.
- Cập nhật điểm và truy vấn: `O(log n)`; bộ nhớ: `O(n)`.

Ôn [bài Cây Fenwick cho tổng tiền tố](/bai-hoc/cay-fenwick-tong-tich-luy/).
