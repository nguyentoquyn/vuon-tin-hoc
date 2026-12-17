---
title: "Kiểm thử thời hạn bằng đồng hồ giả lập trong Python"
summary: "Dùng hàm cung cấp thời gian có thể thay thế để kiểm tra đúng ngưỡng mà không cần chờ."
grades: [11]
topic: "Kiểm thử và thiết kế phần mềm"
keywords: ["lớp 11","Python","đồng hồ giả","kiểm thử","thời hạn","monotonic"]
---

## Mục tiêu

- Nhận biết chỗ chương trình phụ thuộc đồng hồ.
- Truyền hàm đọc giờ làm tham số có thể thay thế.
- Kiểm tra các thời điểm trước, đúng và sau ngưỡng.

## Tách nguồn thời gian khỏi quy tắc

Để kiểm tra quy tắc hết hạn sau 5 giây, mã cần biết thời điểm bắt đầu và thời điểm hiện tại từ cùng một nguồn. Trong chương trình thật, dùng đồng hồ đơn điệu phù hợp để đo khoảng thời gian. Trong ca kiểm thử, truyền hàm trả mốc định sẵn, rồi đổi mốc trực tiếp để quan sát trạng thái ở mỗi ngưỡng. [Tài liệu Python về monotonic](https://docs.python.org/3/library/time.html#time.monotonic)

## Ví dụ kiểm tra phiếu chờ

```python
from time import monotonic


class PhieuCho:
    def __init__(self, gioi_han, dong_ho=monotonic):
        self.dong_ho = dong_ho
        self.moc_het_han = dong_ho() + gioi_han

    def het_han(self):
        return self.dong_ho() >= self.moc_het_han


thoi_diem = [100]
phieu = PhieuCho(5, dong_ho=lambda: thoi_diem[0])
for moc in (104, 105, 106):
    thoi_diem[0] = moc
    print(moc, phieu.het_han())
```

Các giá trị lần lượt là `False`, `True`, `True`. Nguồn thời gian giả bắt đầu ở 100, nên đúng mốc 105 là hết hạn theo quy ước.

## Thực hành

1. Bắt đầu ở 200, giới hạn 8. Nêu ba mốc để kiểm tra trước, đúng và sau hạn.
2. Đổi phép so sánh từ `>=` sang `>` làm thay đổi kết quả ở mốc nào trong ví dụ?
3. Nếu phép kiểm thử dùng giờ thật và ngủ đúng 5 giây, vì sao khó kiểm tra chính xác ranh giới?

### Đáp án gợi ý

1. Ví dụ 207, 208 và 209, với kết quả `False, True, True`.
2. Mốc 105 đổi từ `True` thành `False`.
3. Hệ điều hành và thời gian xử lý có thể khiến mã chạy muộn hơn mốc định trước. Đồng hồ giả đặt được giá trị đúng mốc cần kiểm tra.

Xem [cheatsheet của bài](/cheatsheet/python-truyen-dong-ho-de-kiem-thu/).
