---
title: "Tra nhanh – Tham chiếu và sao chép"
summary: "Kiểm tra hai tên có cùng trỏ một danh sách hay đang dùng bản sao nông."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "tham chiếu", "copy", "danh sách"]
lesson: "tham-chieu-va-sao-chep-danh-sach"
---

## Ghi nhớ

```python
b = a          # cùng một danh sách
b = a.copy()   # danh sách ngoài mới, bản sao nông
b = list(a)    # cũng là bản sao nông
b = a[:]       # cũng là bản sao nông
```

- Sửa qua một tên ở trường hợp đầu sẽ thấy thay đổi qua tên kia.
- Với danh sách số/chuỗi, sửa phần tử của bản sao nông không sửa gốc.
- Danh sách con bên trong vẫn có thể được chia sẻ.
- Cần sao chép lồng nhau: tìm hiểu `copy.deepcopy(a)`.

Xem [bài Tham chiếu và sao chép danh sách](/bai-hoc/tham-chieu-va-sao-chep-danh-sach/).

