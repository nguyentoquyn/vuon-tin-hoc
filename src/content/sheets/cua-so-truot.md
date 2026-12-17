---
title: "Tra nhanh – Cửa sổ trượt có độ dài cố định (Sliding Window)"
summary: "Cập nhật tổng đoạn liên tiếp bằng cách trừ phần tử rời đi và cộng phần tử mới."
grades: [7]
topic: "Thuật toán trên dãy"
keywords: ["lớp 7", "cửa sổ trượt", "tổng đoạn", "thuật toán"]
lesson: "cua-so-truot"
---

## Quy tắc cập nhật

Với cửa sổ dài `k`, tổng đầu tiên là `sum(ds[0:k])`. Khi cửa sổ bắt đầu ở `i`, dịch sang phải một ô:

```text
tổng_mới = tổng_cũ - ds[i] + ds[i + k]
```

- Kiểm tra `1 <= k <= len(ds)`.
- Số cửa sổ là `n - k + 1`.
- Cách cập nhật một lượt dùng `O(n)` thời gian; tính mỗi tổng từ đầu có thể cần `O(nk)`.

Ôn [bài Tính tổng các cửa sổ](/bai-hoc/cua-so-truot/).
