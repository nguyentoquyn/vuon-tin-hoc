---
title: "Tự động chạy kiểm tra Python trong CI"
summary: "Thiết lập một quy trình tự chạy kiểm tra mỗi khi dự án nhận thay đổi."
grades: [11]
topic: "Tích hợp liên tục và kiểm tra phần mềm"
keywords: ["lớp 11", "CI", "Python", "kiểm thử", "tự động hóa"]
---

## Sau bài này

- Mô tả CI như quy trình tự kiểm tra các thay đổi của dự án.
- Chọn một số lệnh kiểm tra cần chạy trong pipeline.
- Giải thích vì sao lỗi CI cần được xem lại trước khi hợp nhất mã.

## Mỗi thay đổi chạy cùng các bước

CI (tích hợp liên tục) giúp tự chạy kiểm tra khi có commit hoặc pull request. Một pipeline nhỏ có thể cài phiên bản Python, cài dependency rồi chạy test và linter. Mọi người xem cùng một kết quả thay vì chỉ dựa vào máy của người viết.

Ví dụ mô tả các bước:

```text
1. Tải mã nguồn đúng commit.
2. Cài phiên bản Python và dependency đã ghim.
3. Chạy: python -m unittest
4. Chạy: ruff check src/
5. Báo thành công/thất bại để nhóm xem lại.
```

CI không chứng minh chương trình không có lỗi; bộ kiểm thử chỉ bao phủ một số trường hợp. Không đưa mật khẩu/token thật vào file cấu hình công khai. Cấu hình CI phụ thuộc nền tảng và chính sách của dự án.

## Tự luyện

CI báo một bài kiểm thử thất bại sau commit. Nêu hai bước nên làm trước khi hợp nhất thay đổi.

### Đáp án gợi ý

Đọc log để xác định bước/ca lỗi; chạy lại trên môi trường phù hợp, sửa nguyên nhân rồi gửi commit cập nhật và chờ kiểm tra lại.
