---
title: "Python – Lập trình bất đồng bộ I/O với async và await"
summary: "Cho một tác vụ chờ mạng nhường lượt để chương trình xử lý tác vụ I/O khác."
grades: [11]
topic: "Lập trình bất đồng bộ trong Python"
keywords: ["lớp 11", "Python", "async", "await", "I/O"]
---

## Sau bài này

- Phân biệt một hàm bất đồng bộ với hàm thông thường.
- Dùng `await` để chờ tác vụ I/O.
- Nhận ra `asyncio` phù hợp với nhiều tác vụ chờ, không tự tăng tốc tính toán nặng.

## Chờ mà không giữ cả chương trình đứng yên

Trong một chương trình đồng bộ, chờ phản hồi mạng có thể khiến luồng hiện tại không làm việc khác. `async def` tạo coroutine; `await` nhường quyền điều khiển cho event loop trong lúc chờ.

```python
import asyncio


async def tai_ten(ten):
    await asyncio.sleep(0.1)  # minh họa thời gian chờ I/O
    return f"Đã tải {ten}"


async def main():
    ket_qua = await asyncio.gather(
        tai_ten("A"), tai_ten("B")
    )
    print(ket_qua)


asyncio.run(main())
```

`gather` cho hai coroutine tiến triển đan xen khi chúng chờ. Ví dụ dùng `sleep` để minh họa; chương trình thực tế sẽ `await` thư viện mạng bất đồng bộ. Mã tính toán liên tục không có điểm nhường sẽ chiếm event loop; khi đó cần cách xử lý khác. Không gọi `asyncio.run` lồng trong event loop đang chạy.

## Tự luyện

Vì sao `asyncio` hữu ích cho nhiều yêu cầu mạng cùng chờ, nhưng không mặc nhiên làm vòng lặp tính toán nặng nhanh hơn?

### Đáp án gợi ý

Tác vụ I/O có thể nhường lượt khi chờ, để event loop chạy tác vụ khác. Tính toán CPU liên tục không nhường nên vẫn chiếm thời gian xử lý.
