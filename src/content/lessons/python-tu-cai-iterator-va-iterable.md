---
title: "Python – Viết iterable có thể duyệt lại và iterator giữ vị trí"
summary: "Cài __iter__ và __next__ để tách dữ liệu mô tả dãy khỏi trạng thái của từng lượt duyệt."
grades: [12]
topic: "Lập trình hướng đối tượng bằng Python"
keywords: ["lớp 12","Python","iterator","iterable","__iter__","__next__","StopIteration"]
---

## Mục tiêu

- Giải thích cách `for` lấy iterator và hỏi phần tử tiếp theo.
- Cài `__next__` để cập nhật vị trí và báo hết dãy.
- Tạo các lượt duyệt độc lập từ cùng một iterable.

## Đối tượng dãy và trạng thái duyệt

Iterable hỗ trợ `iter(obj)`. Iterator nhận lệnh `next(it)` và giữ vị trí đang đọc. Khi hết, iterator ném `StopIteration`. Nếu muốn một đối tượng dãy có thể duyệt lại, `__iter__` của nó có thể tạo một iterator mới ở vị trí đầu. Trên chính iterator, `__iter__` trả lại `self`.

## Ví dụ duyệt các mốc cách đều

```python
class LuotDuyet:
    def __init__(self, dau, cuoi, buoc):
        self._moc = dau
        self._cuoi = cuoi
        self._buoc = buoc

    def __iter__(self):
        return self

    def __next__(self):
        if self._moc >= self._cuoi:
            raise StopIteration
        ket_qua = self._moc
        self._moc += self._buoc
        return ket_qua


class DayMoc:
    def __init__(self, dau, cuoi, buoc):
        if buoc <= 0:
            raise ValueError("Bước phải dương")
        self._dau = dau
        self._cuoi = cuoi
        self._buoc = buoc

    def __iter__(self):
        return LuotDuyet(self._dau, self._cuoi, self._buoc)


day = DayMoc(2, 9, 3)
luot = iter(day)
print(next(luot), list(luot), list(day))
```

Kết quả là `2 [5, 8] [2, 5, 8]`. `list(luot)` tiếp tục lượt đang dở. `list(day)` tạo lượt mới.

## Thực hành

1. Với `day` trên, lấy hai iterator độc lập rồi gọi `next` mỗi đối tượng một lần. Hai kết quả là gì?
2. Nếu gọi `next(luot)` sau khi chạy đoạn mẫu, kết quả nào xảy ra?
3. `list(DayMoc(7, 7, 2))` cho gì?

### Đáp án gợi ý

1. Cả hai trả 2 vì từng iterator bắt đầu riêng.
2. `StopIteration` vì iterator đã được `list(luot)` duyệt đến hết.
3. `[]` vì mốc đầu đã bằng mốc cuối, mà mốc cuối bị loại.

Xem [cheatsheet của bài](/cheatsheet/python-tu-cai-iterator-va-iterable/).
