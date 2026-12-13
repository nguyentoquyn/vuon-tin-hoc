---
title: "Thiết kế API REST trả dữ liệu JSON"
summary: "Mô hình hóa tài nguyên và chọn phương thức HTTP phù hợp cho một API nhỏ."
grades: [12]
topic: "Dịch vụ web và API"
keywords: ["lớp 12", "REST", "API", "HTTP", "JSON", "tài nguyên"]
---

## Sau bài này

- Giải thích API là hợp đồng để chương trình trao đổi dữ liệu.
- Thiết kế đường dẫn quanh tài nguyên thay vì tên nút bấm.
- Chọn phương thức và mã trạng thái HTTP phù hợp cho thao tác cơ bản.

## Mỗi URL đại diện một tài nguyên

API cho phép ứng dụng yêu cầu dữ liệu hoặc gửi thay đổi tới một dịch vụ. Trong REST, đường dẫn thường biểu diễn tài nguyên, còn phương thức HTTP cho biết thao tác mong muốn. Ví dụ dịch vụ thư viện có tài nguyên `books`:

| Yêu cầu | Ý nghĩa | Phản hồi thường gặp |
| --- | --- | --- |
| `GET /api/books` | Đọc danh sách | `200 OK` và mảng JSON |
| `GET /api/books/7` | Đọc sách số 7 | `200 OK` hoặc `404 Not Found` |
| `POST /api/books` | Tạo sách mới | `201 Created` và tài nguyên vừa tạo |
| `PATCH /api/books/7` | Sửa một phần sách số 7 | `200 OK` hoặc `404 Not Found` |
| `DELETE /api/books/7` | Xóa sách số 7 | `204 No Content` hoặc `404 Not Found` |

Ví dụ phản hồi JSON:

```json
{
  "id": 7,
  "title": "Nhập môn dữ liệu",
  "available": true
}
```

Phía Python có thể gửi yêu cầu đọc bằng thư viện chuẩn `urllib`:

```python
from urllib.request import Request, urlopen

yeu_cau = Request("https://api.example/api/books/7", method="GET")
# Ví dụ minh họa: chỉ gọi khi có API thử nghiệm và được phép sử dụng.
# with urlopen(yeu_cau, timeout=5) as phan_hoi:
#     du_lieu = phan_hoi.read()
```

Một yêu cầu `GET` nên chỉ đọc dữ liệu. `POST`, `PATCH`, `DELETE` thường làm thay đổi trạng thái nên dịch vụ cần kiểm tra dữ liệu và quyền trước khi xử lý. API thực tế còn phải giới hạn dữ liệu nhận, xử lý lỗi và bảo vệ thông tin riêng tư.

## Tự luyện

Thiết kế yêu cầu để đọc sách số 12, tạo sách mới và sửa riêng trường `available`. Mã nào phù hợp nếu sách số 12 không tồn tại?

### Đáp án gợi ý

- `GET /api/books/12` để đọc.
- `POST /api/books` với thân yêu cầu JSON để tạo.
- `PATCH /api/books/12` với `{"available": false}` để sửa một phần.
- `404 Not Found` nếu tài nguyên số 12 không tồn tại.
