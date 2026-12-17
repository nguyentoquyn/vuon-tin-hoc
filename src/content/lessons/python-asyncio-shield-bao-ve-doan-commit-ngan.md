---
title: "Python – asyncio.shield: chặn hủy lan tới tác vụ con"
summary: "Hiểu giới hạn của shield và cách quản lý task tiếp tục chạy sau khi caller bị hủy."
grades: [10]
topic: "Hủy tác vụ và tác vụ con trong asyncio"
keywords: ["lớp 10","Python","asyncio.shield","cancellation","task"]
---

## Sau bài này
- Phân biệt hủy caller với hủy awaitable được shield.
- Giải thích vì sao caller vẫn nhận CancelledError.
- Nêu cách theo dõi task còn chạy sau khi caller bị hủy.

## Shield bảo vệ con, không xóa hủy của bên gọi

asyncio.shield(awaitable) ngăn việc caller bị hủy tự động truyền sang awaitable bên trong. Nếu caller bị hủy khi đang đợi, caller vẫn nhận CancelledError; tác vụ bên trong có thể tiếp tục chạy.

~~~python
import asyncio

pending_writes = set()

def track(task):
    pending_writes.add(task)

    def finished(done_task):
        pending_writes.discard(done_task)
        if not done_task.cancelled() and done_task.exception() is not None:
            print("lỗi khi ghi:", done_task.exception())

    task.add_done_callback(finished)

async def ghi_ban_ghi():
    await asyncio.sleep(0.2)
    print("đã ghi")

async def xu_ly():
    task_ghi = asyncio.create_task(ghi_ban_ghi())
    track(task_ghi)
    await asyncio.shield(task_ghi)
~~~

Nếu caller của xu_ly bị hủy khi đang đợi, caller nhận CancelledError nhưng task_ghi không bị hủy chỉ do lần hủy đó. Hàm track giữ tham chiếu tới task đến khi hoàn tất và callback thu nhận lỗi nếu có.

Một ví dụ sử dụng có thể là bảo vệ một bước ghi ngắn khi hệ thống đang đóng yêu cầu. Nhưng shield không đảm bảo dữ liệu đã được lưu bền vững, không ngăn task bên trong tự lỗi và không có nghĩa là bỏ qua yêu cầu dừng. Ứng dụng cần chính sách khi shutdown để đợi hoặc hủy các lần ghi còn lại; tránh để task chạy mồ côi.

## Luyện tập
1. Caller bị hủy khi đang await shield(task). Ai nhận CancelledError ngay?
2. Vì sao hàm track giữ task trong pending_writes?

### Đáp án gợi ý
1. Caller nhận CancelledError; task con không bị hủy chỉ vì caller bị hủy.
2. Để task tiếp tục được giám sát, thu nhận kết quả hoặc lỗi và có chính sách dừng phù hợp.

Tham khảo: [Shielding from cancellation trong asyncio](https://docs.python.org/3/library/asyncio-task.html#shielding-from-cancellation).

Xem [cheatsheet của bài](/cheatsheet/python-asyncio-shield-bao-ve-doan-commit-ngan/).
---