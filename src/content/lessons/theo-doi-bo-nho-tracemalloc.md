---
title: "Theo dõi bộ nhớ Python với tracemalloc"
summary: "So sánh các ảnh chụp phân bổ bộ nhớ để tìm dòng đang tạo nhiều đối tượng."
grades: [11]
topic: "Công cụ phát triển và phân tích chương trình"
keywords: ["lớp 11", "Python", "tracemalloc", "bộ nhớ"]
---

## Sau bài này

- Bật theo dõi bộ nhớ ở đầu chương trình.
- So sánh hai snapshot để tìm nơi tăng bộ nhớ.
- Phân biệt số liệu do tracemalloc theo dõi với toàn bộ RAM của hệ điều hành.

## Chụp trước và sau

`tracemalloc` ghi nhận phân bổ bộ nhớ trong Python. Bắt đầu theo dõi trước đoạn cần quan sát, chụp snapshot, chạy công việc rồi chụp lần nữa:

```python
import tracemalloc


def tao_du_lieu():
    return ["mau du lieu" * 20 for _ in range(10_000)]


tracemalloc.start()
truoc = tracemalloc.take_snapshot()
du_lieu = tao_du_lieu()
sau = tracemalloc.take_snapshot()

for dong in sau.compare_to(truoc, "lineno")[:5]:
    print(dong)
```

Snapshot giúp xem vị trí mã nguồn gắn với chênh lệch cấp phát. Chỉ số `current` và `peak` có thể lấy bằng `tracemalloc.get_traced_memory()`. Công cụ không đo mọi phần bộ nhớ gốc mà thư viện C hoặc hệ điều hành sử dụng; kết quả là manh mối để điều tra, không phải tổng dung lượng RAM chính xác.

## Tự luyện

Vì sao cần gọi `tracemalloc.start()` trước khi tạo danh sách muốn đo?

### Đáp án gợi ý

Vì công cụ chỉ ghi nhận các cấp phát xảy ra sau khi bắt đầu theo dõi; danh sách tạo trước đó không có đủ thông tin để so sánh.
