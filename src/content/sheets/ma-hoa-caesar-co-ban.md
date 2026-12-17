---
title: "Tra nhanh – Mã hóa Caesar"
summary: "Dịch vị trí chữ cái A–Z bằng độ lệch và phép chia dư."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "Caesar", "ký tự", "modulo"]
lesson: "ma-hoa-caesar-co-ban"
---

## Công thức và mã

Với vị trí chữ cái `p` từ 0 đến 25, độ lệch `k`:

```text
vị trí mới = (p + k) % 26
```

```python
vi_tri = ord(chu) - ord("A")
chu_moi = chr((vi_tri + k) % 26 + ord("A"))
```

- Với độ lệch 3: `X → A`, `Y → B`, `Z → C`.
- `% 26` giữ vị trí trong phạm vi 0–25.
- Chỉ công thức này xử lý A–Z; hãy giữ nguyên ký tự ngoài phạm vi đã chọn.
- Caesar dễ bị thử hết khóa, tuyệt đối không dùng để bảo mật dữ liệu thật.

Xem [bài Mã hóa Caesar](/bai-hoc/ma-hoa-caesar-co-ban/).

