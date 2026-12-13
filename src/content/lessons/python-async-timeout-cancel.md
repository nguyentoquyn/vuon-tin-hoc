---
title: "Timeout và hủy tác vụ bất đồng bộ trong Python"
summary: "Giới hạn thời gian chờ và xử lý tác vụ bị hủy để không giữ tài nguyên mãi."
grades: [11]
topic: "Lập trình bất đồng bộ trong Python"
keywords: ["lớp 11", "Python", "asyncio", "timeout", "cancel"]
---

## Sau bài này

- Đặt giới hạn thời gian cho một coroutine.
- Nhận biết timeout thường dẫn tới hủy tác vụ đang chờ.
- Dọn tài nguyên trong `finally` và không che lỗi hủy.

## Chờ có giới hạn

Một yêu cầu mạng có thể chờ quá lâu. `asyncio.wait_for` trả timeout nếu coroutine chưa hoàn thành trong thời gian cho phép:

```python
import asyncio


async def cho_phan_hoi():
    try:
        await asyncio.sleep(10)  # mô phỏng dịch vụ chậm
        return "xong"
    finally:
        print("minh họa vị trí cần đóng tài nguyên")


async def main():
    try:
        return await asyncio.wait_for(cho_phan_hoi(), timeout=2)
    except asyncio.TimeoutError:
        return "hết thời gian chờ"
```

`wait_for` thường yêu cầu hủy coroutine khi hết hạn; phần `finally` giúp giải phóng tài nguyên. Lệnh `print` trong ví dụ chỉ đánh dấu vị trí: mã thực tế cần đóng phản hồi hoặc kết nối đã mở ở đó. Mã thực tế cần xử lý đúng hủy và không nuốt ngoại lệ `CancelledError`, nếu không hệ thống có thể khó dừng. Ngưỡng timeout nên theo mục tiêu dịch vụ; không thử tải hệ thống thật nếu không được phép.

## Tự luyện

Vì sao nên đóng phản hồi mạng trong `finally` khi tác vụ bị timeout?

### Đáp án gợi ý

Timeout có thể hủy coroutine giữa lúc chờ. `finally` giúp giải phóng kết nối hoặc tài nguyên ngay cả khi đường chạy không hoàn tất bình thường.
