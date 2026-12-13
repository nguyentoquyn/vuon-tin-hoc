---
title: "Hàm băm giúp đối chiếu tính toàn vẹn của tệp"
summary: "So sánh dấu vân tay dữ liệu để phát hiện tệp thay đổi, nhưng không coi đó là bằng chứng nguồn gửi."
grades: [8]
topic: "Tính toàn vẹn dữ liệu"
keywords: ["lớp 8", "hàm băm", "tính toàn vẹn", "tệp"]
---

## Sau bài này

- Mô tả hàm băm tạo ra một giá trị tóm tắt từ dữ liệu.
- Dùng giá trị băm để so sánh hai bản tệp.
- Phân biệt kiểm tra thay đổi với xác thực người gửi.

## Một dấu vân tay cho nội dung

Hàm băm nhận dữ liệu đầu vào và tạo chuỗi đầu ra có độ dài cố định. Với cùng dữ liệu và cùng thuật toán, giá trị băm giống nhau. Thay đổi nhỏ trong tệp thường làm giá trị băm khác, vì vậy người dùng có thể đối chiếu hai tệp.

```text
Tệp A ── hàm băm ── mã tóm tắt A
Tệp B ── hàm băm ── mã tóm tắt B
So sánh hai mã: giống nhau là dấu hiệu nội dung giống.
```

Nếu kẻ xấu thay cả tệp lẫn mã băm được đăng cùng chỗ, việc so sánh không chứng minh nguồn đáng tin. Muốn xác thực nguồn cần một kênh đáng tin hoặc cơ chế mật mã phù hợp. Không nhập tệp riêng tư vào trang băm trực tuyến không rõ nguồn.

## Thực hành

Trang tải tệp đưa mã băm; em tính mã băm từ tệp đã tải và thấy hai mã khác nhau. Em nên làm gì?

### Đáp án gợi ý

Không mở hoặc dùng tệp như dự định; kiểm tra nguồn tải và tải lại qua kênh chính thức hoặc hỏi người lớn. Hai mã khác nhau cho thấy nội dung không khớp với bản được công bố.
