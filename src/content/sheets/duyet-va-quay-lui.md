---
title: "Tra nhanh – Duyệt lựa chọn và quay lui"
summary: "Xác định trạng thái, thử từng lựa chọn hợp lệ và khôi phục trạng thái trước khi sang nhánh khác."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: duyệt và quay lui"
keywords: ["lớp 11", "quay lui", "đệ quy", "cắt nhánh", "hoàn tác"]
lesson: "duyet-va-quay-lui"
---

## Chọn, thử, hoàn tác

1. Xác định phần lời giải đã xây dựng và điều kiện dừng.
2. Chỉ bỏ một nhánh khi chắc chắn nhánh đó không thể cho lời giải hợp lệ.
3. Thêm một lựa chọn, gọi đệ quy rồi gỡ chính lựa chọn vừa thêm.

## Ví dụ chọn hai số khác nhau

Liệt kê các cặp có thứ tự lấy từ 1, 2, 3.

```python
def thu(cap):
    if len(cap) == 2:
        print(*cap)
        return
    for x in (1, 2, 3):
        if x in cap:
            continue
        cap.append(x)
        thu(cap)
        cap.pop()

thu([])
```

## Tự kiểm tra

Sau khi in `1 2`, thao tác `pop()` đưa danh sách về `[1]` để thử tiếp `1 3`. Có 3 cách chọn số đầu và 2 cách chọn số sau, nên cần in đủ 6 cặp.
