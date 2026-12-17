---
title: "Python – asyncio.timeout: đặt deadline cho cả quy trình"
summary: "Giới hạn tổng thời gian của một khối có nhiều thao tác await."
grades: [10]
topic: "Deadline trong quy trình bất đồng bộ"
keywords: ["lớp 10","Python","asyncio.timeout","deadline","timeout"]
---

## Sau bài này
- Đặt thời hạn cho một khối có nhiều lần await.
- Phân biệt deadline chung với wait_for cho một awaitable.
- Bắt TimeoutError ở phía ngoài khối timeout.

## Một chiếc đồng hồ cho nhiều bước

Có từ Python 3.11, asyncio.timeout(seconds) tạo context manager bất đồng bộ. Mốc thời gian bao phủ mọi thao tác await bên trong; thời gian không bắt đầu lại sau mỗi bước.

~~~python
import asyncio

async def main():
    try:
        async with asyncio.timeout(1.5):
            await asyncio.sleep(1)  # chờ dịch vụ chính
            await asyncio.sleep(1)  # chờ phần bổ sung
    except TimeoutError:
        print("hết deadline chung")

asyncio.run(main())
~~~

Bước đầu kết thúc sau khoảng một giây; bước thứ hai bị ngắt khi tổng thời gian đạt khoảng 1,5 giây. asyncio.timeout hủy task hiện tại khi deadline đến rồi chuyển việc hủy thành TimeoutError khi thoát context manager. Vì vậy, bắt lỗi ở phía ngoài async with.

asyncio.wait_for(awaitable, seconds) đặt giới hạn cho một awaitable cụ thể. asyncio.timeout thường tiện hơn khi nhiều bước cần chia chung ngân sách thời gian. Deadline không đảm bảo thao tác bên ngoài dừng tức thì; coroutine cần hợp tác với cơ chế hủy và dọn tài nguyên đúng cách.

## Luyện tập
1. Hai bước mỗi bước chờ 1 giây nằm trong timeout 1,5 giây. Bước nào có thể bị ngắt?
2. Nên bắt TimeoutError bên trong hay bên ngoài khối async with asyncio.timeout(...)?

### Đáp án gợi ý
1. Bước thứ hai có thể bị ngắt khi tổng thời gian vượt 1,5 giây.
2. Bắt bên ngoài; context manager chuyển hủy thành TimeoutError khi khối thoát.

Tham khảo: [Timeouts trong asyncio](https://docs.python.org/3/library/asyncio-task.html#timeouts).

Xem [cheatsheet của bài](/cheatsheet/python-asyncio-timeout-deadline-cho-quy-trinh/).
---