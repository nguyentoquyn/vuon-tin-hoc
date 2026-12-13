---
title: "Lưu thời điểm rõ múi giờ trong Python"
summary: "Phân biệt thời điểm có múi giờ với giờ địa phương mơ hồ và chuyển thời gian về UTC để lưu nhất quán."
grades: [10]
topic: "Ngày giờ và múi giờ trong Python"
keywords: ["lớp 10","Python","datetime","UTC","múi giờ","timestamp"]
---

## Mục tiêu

- Nhận biết đối tượng ngày giờ có thông tin múi giờ.
- Chuyển một thời điểm sang UTC trước khi lưu hoặc so sánh.
- Phân biệt thời điểm với cách hiển thị theo giờ địa phương.

## Giải thích

Chuỗi “8 giờ sáng” chưa đủ để xác định thời điểm nếu không biết ngày và múi giờ. Trong Python, datetime **naive** không gắn múi giờ; datetime **aware** có thông tin múi giờ để chuyển đổi và so sánh đúng. Trộn hai loại có thể gây lỗi hoặc kết quả khó hiểu.

Một cách làm thường dùng là nhận dữ liệu có độ lệch múi giờ, chuyển thành UTC để lưu và khi hiển thị thì đổi sang múi giờ người xem. UTC là mốc thống nhất, không phải giờ địa phương của mọi người. Khi tạo giờ địa phương, dùng cơ sở dữ liệu múi giờ thay vì tự cộng một số giờ nếu có quy tắc đổi giờ theo mùa.

## Ví dụ

~~~python
from datetime import datetime, timezone

gio_co_mui_gio = datetime.fromisoformat("2026-10-21T08:00:00+07:00")
gio_utc = gio_co_mui_gio.astimezone(timezone.utc)

print(gio_utc.isoformat())
~~~

Kết quả là 2026-10-21T01:00:00+00:00. Đây vẫn là cùng một thời điểm, chỉ được viết theo UTC.

## Luyện tập

1. Vì sao chuỗi 2026-10-21 08:00 có thể chưa đủ để so sánh lịch?
2. 08:00 ở UTC+7 tương ứng mấy giờ UTC?
3. Nên lưu thời điểm hay chuỗi giờ địa phương không có múi giờ?

## Đáp án gợi ý

1. Không biết độ lệch múi giờ nên không xác định được thời điểm tuyệt đối.
2. 01:00 UTC cùng ngày.
3. Lưu thời điểm có múi giờ hoặc UTC; chỉ chuyển sang giờ địa phương khi cần hiển thị.

