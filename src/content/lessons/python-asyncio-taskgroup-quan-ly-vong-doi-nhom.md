---
title: "Python – asyncio TaskGroup: quản lý vòng đời nhóm tác vụ"
summary: "Gắn tác vụ con với một khối để chờ hoàn tất và xử lý lỗi theo nhóm."
grades: [10]
topic: "Điều phối tác vụ bất đồng bộ trong Python"
keywords: ["lớp 10","Python","asyncio","TaskGroup","structured concurrency"]
---

## Sau bài này
- Tạo tác vụ con thuộc một nhóm.
- Giải thích vì sao TaskGroup chỉ thoát sau khi tác vụ con kết thúc.
- Dự đoán việc hủy các tác vụ còn lại khi một tác vụ lỗi.

## Đặt tác vụ con trong cùng một phạm vi

asyncio.TaskGroup là context manager bất đồng bộ, có từ Python 3.11. Tạo tác vụ bằng group.create_task(...) bên trong async with. Khi rời khối, Python chờ các tác vụ trong nhóm kết thúc; mã sau khối có thể dùng kết quả của chúng.

~~~python
import asyncio

async def tai(ten):
    await asyncio.sleep(0.1)
    return f"xong {ten}"

async def main():
    async with asyncio.TaskGroup() as group:
        a = group.create_task(tai("A"))
        b = group.create_task(tai("B"))

    print(a.result(), b.result())

asyncio.run(main())
~~~

Kết quả được in theo thứ tự biến a, b: xong A, xong B. Thứ tự chúng hoàn tất không nhất thiết là thứ tự tạo.

Nếu tác vụ con phát sinh lỗi khác CancelledError, TaskGroup hủy các tác vụ còn lại đang chạy, chờ chúng dọn dẹp rồi báo lỗi cho bên gọi. Các lỗi có thể được gom thành ExceptionGroup. Coroutine con vẫn nên dọn tài nguyên trong try/finally và không nuốt lỗi hủy.

## Luyện tập
1. Khi ra khỏi khối TaskGroup, tác vụ b có chắc đã kết thúc chưa?
2. Nếu tác vụ A phát sinh ValueError khi B đang chạy, B có bị bỏ mặc chạy tiếp không?

### Đáp án gợi ý
1. Có. TaskGroup chờ các tác vụ con kết thúc trước khi thoát khối.
2. Không. TaskGroup yêu cầu hủy các tác vụ còn lại, chờ dọn dẹp rồi báo lỗi nhóm.

Tham khảo: [Task groups trong asyncio](https://docs.python.org/3/library/asyncio-task.html#task-groups).

Xem [cheatsheet của bài](/cheatsheet/python-asyncio-taskgroup-quan-ly-vong-doi-nhom/).
---