---
title: "Tạo mã khó đoán bằng secrets trong Python"
summary: "Chọn công cụ ngẫu nhiên phù hợp: mô phỏng cần tái lập, mã xác thực cần khó đoán."
grades: [10]
topic: "Ngẫu nhiên an toàn trong Python"
keywords: ["lớp 10", "Python", "secrets", "random", "bảo mật"]
---

## Sau bài này

- Phân biệt số giả ngẫu nhiên phục vụ mô phỏng với mã cần khó đoán.
- Dùng thư viện `secrets` để tạo token thử nghiệm trong Python.
- Không ghi token vào màn hình công khai, nhật ký hoặc kho mã nguồn.

## Không phải mọi số ngẫu nhiên đều dành cho bảo mật

Mô-đun `random` tạo số giả ngẫu nhiên hữu ích cho trò chơi, lấy mẫu và mô phỏng. Nếu đặt cùng seed, có thể tái tạo dãy để kiểm tra thí nghiệm. Điều đó thuận tiện cho việc học nhưng không phù hợp để tạo bí mật đăng nhập.

Mô-đun `secrets` dùng nguồn ngẫu nhiên phù hợp hơn cho token và mã khó đoán. Ví dụ:

```python
import secrets

token_thu_nghiem = secrets.token_urlsafe(24)
print("Đã tạo một token thử nghiệm.")
```

Không in token thật ra màn hình chia sẻ. Ứng dụng thực tế cần truyền bí mật qua kênh phù hợp, giới hạn thời hạn và tránh lưu trong mã nguồn. Không tự nghĩ ra thuật toán tạo mật khẩu.

## Ví dụ

Một bài mô phỏng rút thăm cần có thể chạy lại với cùng seed, nên có thể dùng `random.Random(seed)`. Mã đặt lại mật khẩu cần khó đoán, nên ứng dụng dùng công cụ phù hợp như `secrets`.

## Thực hành: chọn thư viện

Chọn `random` hay `secrets` cho từng trường hợp:

1. Tạo kết quả xúc xắc cho trò chơi minh họa.
2. Tạo token dùng một lần để thử nghiệm chức năng đăng nhập giả lập.

### Đáp án gợi ý

1. `random` phù hợp vì cần mô phỏng và có thể cần tái lập khi kiểm tra.
2. `secrets` phù hợp hơn cho giá trị khó đoán. Không dùng token thật trong bài tập chia sẻ.
