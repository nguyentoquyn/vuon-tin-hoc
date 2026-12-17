---
title: "Python – contextvars: cách ly trạng thái theo task"
summary: "Giữ mã yêu cầu hoặc thông tin truy vết theo task mà không dùng biến toàn cục."
grades: [10]
topic: "Ngữ cảnh cục bộ trong chương trình bất đồng bộ"
keywords: ["lớp 10","Python","contextvars","ContextVar","asyncio"]
---

## Sau bài này
- So sánh ContextVar với biến toàn cục khi nhiều task cùng chạy.
- Gắn và đọc một mã yêu cầu trong cùng ngữ cảnh.
- Khôi phục giá trị cũ bằng token sau khi xử lý xong.

## Dữ liệu theo ngữ cảnh hiện tại

Biến toàn cục dùng chung cho mọi tác vụ. Nếu hai yêu cầu cùng ghi request_id, giá trị có thể bị ghi đè khi chúng nhường lượt. ContextVar giữ một giá trị theo ngữ cảnh đang chạy; asyncio tự truyền ngữ cảnh cho task.

~~~python
import asyncio
from contextvars import ContextVar

request_id = ContextVar("request_id", default="không rõ")

async def ghi_log():
    await asyncio.sleep(0)
    print("đang xử lý", request_id.get())

async def xu_ly(ma):
    token = request_id.set(ma)
    try:
        await ghi_log()
    finally:
        request_id.reset(token)

async def main():
    await asyncio.gather(xu_ly("A17"), xu_ly("B24"))

asyncio.run(main())
~~~

Dù hai tác vụ đan xen, mỗi lần ghi log vẫn thấy mã thuộc tác vụ đó. Khai báo ContextVar ở cấp module; trong mỗi luồng xử lý, dùng token để khôi phục ngữ cảnh trước đó trong finally. Ngữ cảnh tiện cho log hoặc mã truy vết; nếu dữ liệu đã là đầu vào rõ ràng của hàm, truyền tham số thường dễ đọc hơn.

## Luyện tập
1. Hai task đặt mã lần lượt là A17 và B24. Mỗi task đọc mã nào sau await?
2. Vì sao cần gọi reset(token) trong finally?

### Đáp án gợi ý
1. Task A17 đọc A17; task B24 đọc B24 vì mỗi task có ngữ cảnh riêng.
2. Để khôi phục ngữ cảnh trước khi hàm kết thúc, cả khi có lỗi hoặc bị hủy.

Tham khảo: [contextvars trong tài liệu Python](https://docs.python.org/3/library/contextvars.html).

Xem [cheatsheet của bài](/cheatsheet/python-contextvars-cach-ly-trang-thai-moi-task/).
---