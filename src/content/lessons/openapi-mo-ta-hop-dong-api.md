---
title: "Mô tả yêu cầu và phản hồi của API bằng OpenAPI"
summary: "Ghi rõ đường dẫn, phương thức, dữ liệu vào và phản hồi để nhóm dùng chung một hợp đồng."
grades: [12]
topic: "Tài liệu hóa dịch vụ web"
keywords: ["lớp 12", "OpenAPI", "API", "hợp đồng", "JSON"]
---

## Sau bài này

- Nhận biết các phần cơ bản của mô tả OpenAPI.
- Nối một đường dẫn HTTP với phương thức và mã phản hồi.
- Giải thích vì sao mô tả máy đọc được giúp kiểm tra khách và máy chủ.

## Một hợp đồng có thể xem chung

OpenAPI là định dạng mô tả API HTTP. Tài liệu có thể liệt kê đường dẫn, phương thức, tham số, schema dữ liệu và phản hồi. Người xây ứng dụng khách và máy chủ có thể đọc cùng hợp đồng thay vì đoán tên trường.

```yaml
openapi: 3.0.3
info:
  title: Thu vien demo
  version: "1.0.0"
paths:
  /api/books:
    get:
      responses:
        "200":
          description: Danh sach sach
```

Ví dụ chỉ nêu đường dẫn GET và phản hồi thành công; một tài liệu thực tế cần mô tả schema JSON, lỗi, bảo mật và tham số nếu có. Công cụ có thể đọc đặc tả để tạo tài liệu xem được hoặc ca kiểm thử, nhưng người viết vẫn cần xác nhận hợp đồng khớp triển khai.

## Tự luyện

Một API đổi tên trường JSON từ `title` sang `name` mà không đổi tài liệu. Lỗi nào có thể xảy ra?

### Đáp án gợi ý

Ứng dụng khách theo tài liệu vẫn tìm `title`, nên có thể không hiển thị tên sách. Cần đồng bộ đặc tả, máy chủ và khách, hoặc quản lý phiên bản thay đổi.
