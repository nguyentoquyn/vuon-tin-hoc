---
title: "Nhận luồng sự kiện một chiều bằng Server-Sent Events"
summary: "Đọc khung sự kiện trên HTTP và dùng mã sự kiện để xử lý lần kết nối lại."
grades: [12]
topic: "Giao tiếp web thời gian thực"
keywords: ["lớp 12","SSE","EventSource","text/event-stream","Last-Event-ID"]
---

## Mục tiêu

- Đọc tên, mã và dữ liệu trong một sự kiện SSE.
- Mô tả vai trò của dòng trống và cách ghép nhiều dòng dữ liệu.
- Giải thích cách phối hợp với máy chủ khi kết nối lại.

## Luồng văn bản mở lâu

Máy khách mở một kết nối HTTP bằng `EventSource`. Máy chủ trả luồng UTF-8 với loại nội dung `text/event-stream` rồi gửi sự kiện theo thời gian. Trong một khối, `event` đặt tên sự kiện, `id` ghi mã và `data` chứa nội dung. Dòng trống kết thúc khối. Nhiều dòng `data` trong một khối được ghép với ký tự xuống dòng.

Trình duyệt có thể tự kết nối lại sau gián đoạn. Khi đã có mã sự kiện phù hợp, nó gửi `Last-Event-ID`. Máy chủ cần lưu và tra được lịch sử nếu muốn gửi tiếp từ mốc đó. Máy khách có thể dùng mã để nhận biết sự kiện đã xử lý. [WHATWG về Server-Sent Events](https://html.spec.whatwg.org/multipage/server-sent-events.html)

## Ví dụ báo lượt phục vụ

Máy chủ nội bộ gửi một cập nhật cho bảng điện tử.

```text
id: 27
event: luot
data: {"ban": 3, "so": 42}

```

Ứng dụng đăng ký bộ nghe `source.addEventListener("luot", nhanLuot)`. Bộ nghe đọc dữ liệu từ `event.data` và mã từ `event.lastEventId`. Kết thúc màn hình theo dõi có thể gọi `source.close()`.

## Thực hành

1. Nếu giữ hai dòng `data: trước` và `data: sau` trong một khối, `event.data` có nội dung thế nào?
2. Máy khách nhận xong mã 27 rồi ngắt. Bên nào quyết định có gửi lại các sự kiện sau 27 hay không?
3. Sự kiện tên `luot` đi tới bộ nghe đã đăng ký bằng tên nào?

### Đáp án gợi ý

1. Chuỗi gồm “trước”, một dấu xuống dòng rồi “sau”.
2. Máy chủ xử lý mốc mà máy khách gửi và quyết định phát lại dựa trên lịch sử còn lưu.
3. `addEventListener("luot", ...)` nhận sự kiện đã đặt tên `luot`.

Xem [cheatsheet của bài](/cheatsheet/http-truyen-su-kien-sse/).
