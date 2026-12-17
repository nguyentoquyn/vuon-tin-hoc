---
title: "Kiểm tra các thư viện Python có lỗ hổng đã biết"
summary: "Đọc cảnh báo phiên bản thư viện và lập kế hoạch cập nhật có kiểm tra."
grades: [11]
topic: "An toàn chuỗi cung ứng phần mềm"
keywords: ["lớp 11", "Python", "dependency", "lỗ hổng", "pip-audit"]
---

## Sau bài này

- Giải thích dependency là thư viện mà dự án phụ thuộc.
- Dùng công cụ kiểm tra phiên bản đã biết có cảnh báo bảo mật.
- Cân nhắc tương thích và kiểm thử trước khi cập nhật.

## Thư viện cũng có phiên bản

Dự án thường dùng gói bên ngoài để tiết kiệm công sức. Một phiên bản cũ có thể có lỗ hổng đã được công bố. Công cụ như `pip-audit` đối chiếu môi trường với cơ sở dữ liệu cảnh báo đã biết:

```text
python -m pip install pip-audit
pip-audit
```

Cú pháp/entry point có thể đổi theo phiên bản công cụ; làm theo tài liệu của môi trường học. Cảnh báo cần xem tên gói, phiên bản bị ảnh hưởng và phiên bản sửa. Cập nhật một gói có thể làm thay đổi hành vi, vì vậy hãy cập nhật trong môi trường thử nghiệm, chạy kiểm thử và ghi phiên bản mới.

Không có cảnh báo không đồng nghĩa gói hoàn toàn an toàn; cơ sở dữ liệu có thể chưa biết lỗ hổng mới. Chỉ quét dự án được phép kiểm tra.

## Tự luyện

Một công cụ báo thư viện đang dùng có phiên bản sửa lỗi. Vì sao không nên chỉ cập nhật trực tiếp trên hệ thống thật?

### Đáp án gợi ý

Phiên bản mới có thể không tương thích; cần thử trên môi trường riêng, chạy kiểm thử và chuẩn bị cách quay lại nếu có lỗi.
