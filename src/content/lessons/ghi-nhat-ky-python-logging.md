---
title: "Ghi nhật ký chương trình với logging"
summary: "Dùng mức log để ghi lại sự kiện và lỗi mà không biến mọi thông tin thành print."
grades: [10]
topic: "Ghi nhận sự kiện trong chương trình Python"
keywords: ["lớp 10", "Python", "logging", "log", "gỡ lỗi"]
---

## Sau bài này

- Nêu được vai trò của nhật ký chương trình.
- Chọn mức `INFO`, `WARNING` hoặc `ERROR` cho tình huống phù hợp.
- Tránh ghi mật khẩu, token hay dữ liệu cá nhân vào log.

## Log giúp lần theo điều đã xảy ra

`print()` hữu ích khi thử nhanh. Khi chương trình lớn hơn, thư viện `logging` cho phép gắn mức độ và định dạng cho từng thông báo. `DEBUG` phục vụ chi tiết khi phát triển; `INFO` ghi sự kiện bình thường; `WARNING` báo điều đáng chú ý; `ERROR` báo thao tác thất bại.

```python
import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")

logging.info("Bắt đầu đọc danh sách")
so_dong = 12
logging.info("Đã đọc %d dòng", so_dong)
logging.warning("Có 1 dòng thiếu điểm")
```

Thông báo nên đủ để hiểu sự kiện nhưng không để lộ bí mật. Nếu ghi ra tệp, hãy xác định ai được đọc, giữ trong bao lâu và xóa khi hết mục đích. Tránh thêm tên, địa chỉ, mật khẩu hoặc token nếu không thật sự cần.

## Ví dụ

Khi nhập dữ liệu, `INFO` có thể ghi số dòng đã xử lý; `WARNING` có thể ghi số dòng sai định dạng; `ERROR` có thể báo không đọc được tệp. Không cần ghi toàn bộ nội dung chứa thông tin cá nhân.

## Thực hành: chọn mức log

Chọn `INFO`, `WARNING` hay `ERROR`:

1. Chương trình bắt đầu nạp tệp.
2. Có một dòng không chuyển được sang số, chương trình vẫn tiếp tục.
3. Tệp cần thiết không tồn tại nên chương trình không thể chạy tiếp.

### Đáp án gợi ý

1. `INFO`.
2. `WARNING`.
3. `ERROR`.
