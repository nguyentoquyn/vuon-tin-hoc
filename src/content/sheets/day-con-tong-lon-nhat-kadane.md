---
title: "Tra nhanh – Kadane tìm đoạn con có tổng lớn nhất"
summary: "Cập nhật tổng tốt nhất kết thúc tại vị trí hiện tại bằng cách nối hoặc bắt đầu lại."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "Kadane", "dãy liên tiếp", "quy hoạch động"]
lesson: "day-con-tong-lon-nhat-kadane"
---

## Cập nhật mỗi phần tử `x`

```text
ket_thuc = max(x, ket_thuc + x)
tot_nhat = max(tot_nhat, ket_thuc)
```

- `ket_thuc`: đoạn tốt nhất phải dừng tại vị trí này.
- Khởi tạo bằng phần tử đầu để xử lý dãy toàn âm.
- Mỗi phần tử xét một lần: `O(n)` thời gian, `O(1)` bộ nhớ.
- Dãy rỗng cần quy ước kết quả rõ ràng.

Ôn [bài Đoạn liên tiếp có tổng lớn nhất](/bai-hoc/day-con-tong-lon-nhat-kadane/).
