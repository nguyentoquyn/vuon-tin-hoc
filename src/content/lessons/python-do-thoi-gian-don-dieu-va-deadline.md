---
title: "Đặt thời hạn chung cho nhiều bước xử lý trong Python"
summary: "Dùng đồng hồ đơn điệu để mỗi bước nhận đúng phần thời gian còn lại của cả thao tác."
grades: [12]
topic: "Lập trình Python và độ tin cậy phần mềm"
keywords: ["lớp 12","Python","monotonic","deadline","timeout","ngân sách thời gian"]
---

## Mục tiêu

- Chọn đồng hồ đơn điệu để đo thời gian đã trôi qua.
- Tính hạn chót một lần và chuyển thời gian còn lại cho từng bước.
- Xử lý trường hợp hết ngân sách trước khi bắt đầu bước mới.

## Một giới hạn cho toàn thao tác

`time.monotonic()` cho số giây từ một mốc tùy hệ thống. Các lần đọc cùng đồng hồ cho phép đo khoảng thời gian và tránh thay đổi do chỉnh giờ lịch. Tạo hạn chót bằng `monotonic() + gioi_han`. Trước mỗi bước, tính hạn trừ giá trị hiện tại. Một giá trị không dương nghĩa là hạn đã tới. [Tài liệu Python về đồng hồ đơn điệu](https://docs.python.org/3/library/time.html#time.monotonic)

Các bước phải tự hỗ trợ giới hạn thời gian hoặc có cơ chế hủy phù hợp. Tính thời gian còn lại giúp truyền đúng ngân sách cho chúng. Nếu một bước chậm hơn thời hạn đã cho, kiểm tra lại trước khi trả kết quả hoặc bắt đầu bước kế tiếp.

## Ví dụ giới hạn tổng thời gian ở 5 giây

Thao tác bắt đầu tại giá trị đồng hồ 100,0, tạo hạn chót 105,0. Bước đầu dùng 1,4 giây nên bước sau còn 3,6 giây. Bước thứ hai dùng 2,2 giây nữa nên bước cuối còn 1,4 giây.

```python
from time import monotonic


def thoi_gian_con_lai(han_chot):
    con_lai = han_chot - monotonic()
    if con_lai <= 0:
        raise TimeoutError("Hết thời gian cho toàn thao tác")
    return con_lai
```

Gọi hàm ngay trước mỗi bước cần nhận giới hạn, với đúng cùng một `han_chot` đã tạo ban đầu.

## Thực hành

1. Bắt đầu ở 40,0 với tổng hạn 4 giây. Sau bước đầu đồng hồ là 42,3. Còn bao nhiêu giây?
2. Nếu thời điểm hiện tại bằng chính hạn chót, hàm trả kết quả nào?
3. Vì sao cấp lại 4 giây độc lập cho mỗi bước có thể làm thao tác vượt quá 4 giây?

### Đáp án gợi ý

1. Hạn chót là 44,0. Còn 1,7 giây.
2. Hàm ném `TimeoutError` vì thời gian còn lại bằng 0.
3. Các khoản chờ của từng bước được cộng trong thao tác. Hai bước mỗi bước dùng 3 giây đã mất 6 giây.

Xem [cheatsheet của bài](/cheatsheet/python-do-thoi-gian-don-dieu-va-deadline/).
