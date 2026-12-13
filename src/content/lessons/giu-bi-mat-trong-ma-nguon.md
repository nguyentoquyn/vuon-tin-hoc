---
title: "Giữ bí mật ngoài mã nguồn"
summary: "Không để mật khẩu và khóa truy cập trong tệp chương trình, lịch sử Git hoặc bản ghi công khai."
grades: [12]
topic: "An toàn phần mềm: quản lý bí mật"
keywords: ["lớp 12", "mã nguồn", "API key", "biến môi trường", "bí mật"]
---

## Sau bài này

- Nhận diện được dữ liệu bí mật trong dự án như mật khẩu và khóa truy cập.
- Biết vì sao xóa một dòng khỏi phiên bản mới chưa chắc xóa được bí mật khỏi lịch sử.
- Chọn cách lưu bí mật tách khỏi mã nguồn và cách xử lý nếu lỡ công khai.

## Mã nguồn có thể được chia sẻ

Khi viết ứng dụng, em có thể cần mật khẩu cơ sở dữ liệu hoặc khóa truy cập một dịch vụ. Nếu viết thẳng vào mã:

```python
API_KEY = "khoa-that-cua-du-an"
```

thì bất cứ ai đọc tệp hoặc lịch sử Git đều có thể thấy bí mật. Xóa dòng đó trong commit sau không xóa nó khỏi commit cũ đã lưu. Vì vậy, không đưa khóa thật, mật khẩu hoặc mã xác nhận vào mã nguồn, ảnh chụp màn hình hay nhật ký chương trình.

Ở máy cá nhân, có thể đọc giá trị từ **biến môi trường** thay vì ghi thẳng vào tệp Python:

```python
import os

api_key = os.environ.get("APP_API_KEY")
if not api_key:
    raise RuntimeError("Chưa cấu hình khóa truy cập")
```

Tệp cấu hình riêng như .env cần được bỏ khỏi Git bằng .gitignore; không gửi tệp đó cùng mã nguồn công khai. Biến môi trường giúp tách cấu hình khỏi chương trình nhưng không phải phép mã hóa: người có quyền truy cập môi trường chạy vẫn có thể xem được. Dự án lớn nên dùng kho quản lý bí mật do tổ chức cung cấp và cấp quyền tối thiểu cần thiết.

Nếu lỡ đưa khóa thật lên nơi chia sẻ, hãy coi như khóa đã bị lộ: báo người phụ trách, thu hồi hoặc đổi khóa ngay, rồi kiểm tra lịch sử và nơi đã chia sẻ. Chỉ xóa khỏi tệp hiện tại là chưa đủ.

## Luyện tập: phát hiện bí mật bị lộ

Một bạn đã commit tệp config.py có mật khẩu thật. Sau đó bạn xóa mật khẩu khỏi tệp và commit lần nữa. Hãy nêu ba bước tiếp theo để xử lý an toàn.

### Đáp án gợi ý

1. Báo người phụ trách và thu hồi/đổi mật khẩu hoặc khóa đã lộ.
2. Chuyển cấu hình sang biến môi trường/kho bí mật; thêm tệp riêng vào .gitignore.
3. Kiểm tra lịch sử và nơi đã chia sẻ; xóa dấu vết theo quy trình, nhưng vẫn coi khóa cũ là đã lộ.
