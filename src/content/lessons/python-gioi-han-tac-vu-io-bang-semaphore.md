---
title: "Python – Giới hạn số tác vụ I/O đang chạy bằng asyncio.Semaphore"
summary: "Đặt giới hạn đồng thời quanh một đoạn dùng chung tài nguyên và giữ thứ tự kết quả trả về."
grades: [12]
topic: "Điều phối đồng thời trong Python"
keywords: ["lớp 12", "asyncio", "Semaphore", "async with", "giới hạn đồng thời"]
---

## Mục tiêu

- Giải thích ý nghĩa của số lượt cấp phép ban đầu.
- Bao phần thao tác cần giới hạn bằng `async with semaphore`.
- Phân biệt số tác vụ được lập lịch với số tác vụ đang giữ lượt.

## Giải thích

Một `asyncio.Semaphore(n)` quản lý `n` lượt sử dụng đồng thời. Tác vụ lấy một lượt khi vào `async with`; nếu chưa còn lượt, nó chờ và nhường điều khiển. Khi rời khối, lượt được trả, kể cả khi tác vụ trong khối phát sinh lỗi.

Tạo một semaphore dùng chung cho các tác vụ phải chịu cùng giới hạn. Đặt khối bảo vệ bao đúng đoạn sử dụng tài nguyên. Chọn giới hạn dựa trên sức chứa của thành phần cần dùng chung. [Tài liệu semaphore của asyncio](https://docs.python.org/3/library/asyncio-sync.html#semaphore).

## Ví dụ

Ví dụ giả lập công việc chờ đọc từ bộ chuyển đổi dữ liệu. Bốn tác vụ được lập lịch, nhưng nhiều nhất hai tác vụ ở cùng lúc trong đoạn chờ.

```python
import asyncio

async def doc_gia_lap(so, gioi_han):
    async with gioi_han:
        await asyncio.sleep(0.05)
        return so * so

async def main():
    gioi_han = asyncio.Semaphore(2)
    ket_qua = await asyncio.gather(
        *(doc_gia_lap(so, gioi_han) for so in (10, 20, 30, 40))
    )
    print(ket_qua)

asyncio.run(main())  # [100, 400, 900, 1600]
```

`gather` trả giá trị theo thứ tự truyền các thao tác vào.

## Luyện tập

1. Thay giới hạn trong ví dụ bằng 1. Bao nhiêu tác vụ có thể cùng ở trong đoạn `async with`?
2. Điều gì xảy ra nếu mỗi tác vụ tự tạo một semaphore riêng có hai lượt?

## Đáp án gợi ý

1. Nhiều nhất một tác vụ ở trong đoạn đó tại một thời điểm.
2. Mỗi tác vụ giữ bộ đếm riêng, nên chúng không cùng chia giới hạn 2. Cần truyền cùng một semaphore cho mọi tác vụ.

Xem [cheatsheet của bài](/cheatsheet/python-gioi-han-tac-vu-io-bang-semaphore/).
