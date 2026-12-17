---
title: "Python – Async context manager: đóng tài nguyên bất đồng bộ"
summary: "Dùng async with để chờ mở và đóng tài nguyên có thao tác bất đồng bộ."
grades: [10]
topic: "Vòng đời tài nguyên bất đồng bộ"
keywords: ["lớp 10","Python","async with","context manager","cleanup"]
---

## Sau bài này
- Phân biệt async with với with thông thường.
- Nêu vai trò của __aenter__ và __aexit__.
- Giải thích vì sao phần dọn dẹp được gọi khi thân khối phát sinh lỗi.

## Chờ ở cả lúc mở và lúc đóng

Một số tài nguyên cần thao tác bất đồng bộ để mở hoặc đóng, chẳng hạn kết nối mạng. Context manager đồng bộ dùng __enter__/__exit__; async context manager dùng các phương thức bất đồng bộ __aenter__/__aexit__, nên câu lệnh tương ứng là async with.

~~~python
import asyncio

class Kenh:
    async def __aenter__(self):
        print("đang mở")
        await asyncio.sleep(0)  # chỗ dành cho thao tác mở I/O
        print("đã mở")
        return self

    async def __aexit__(self, kieu_loi, loi, traceback):
        print("đang đóng")
        await asyncio.sleep(0)  # chỗ dành cho thao tác đóng I/O
        print("đã đóng")
        return False

    async def gui(self, noi_dung):
        print("gửi:", noi_dung)

async def main():
    async with Kenh() as kenh:
        await kenh.gui("xin chào")

asyncio.run(main())
~~~

Khi vào khối, Python đợi __aenter__ rồi gán giá trị trả về cho kenh. Khi rời khối, Python gọi và đợi __aexit__, kể cả khi thân khối phát sinh lỗi. Trả False nghĩa là không nuốt lỗi; nếu trả True, lỗi có thể bị xem là đã xử lý. Khi task bị hủy, đường dọn dẹp cũng được bắt đầu, nhưng thao tác đóng vẫn cần xử lý cancellation đúng cách.

Async context manager khác ExitStack đồng bộ ở loại thao tác mở/đóng cần await. Chọn đúng loại theo API của tài nguyên.

## Luyện tập
1. async with gọi phương thức nào khi vào và ra khối?
2. Nếu __aexit__ trả False sau khi thân khối ném ValueError, lỗi có bị nuốt không?

### Đáp án gợi ý
1. Gọi và chờ __aenter__ khi vào, rồi gọi và chờ __aexit__ khi ra.
2. Không. False để ngoại lệ tiếp tục truyền ra ngoài.

Tham khảo: [Asynchronous context managers trong tài liệu Python](https://docs.python.org/3/reference/datamodel.html#asynchronous-context-managers).

Xem [cheatsheet của bài](/cheatsheet/python-async-context-manager-dong-tai-nguyen/).
---