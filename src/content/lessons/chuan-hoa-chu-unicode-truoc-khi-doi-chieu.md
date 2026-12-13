---
title: "Đối chiếu chữ có dấu sau khi chuẩn hóa"
summary: "Giải thích vì sao chữ nhìn giống nhau có thể được lưu khác nhau và cách chuẩn hóa trước khi so."
grades: [8]
topic: "Chuẩn hóa Unicode khi so văn bản"
keywords: ["lớp 8","Unicode","ký tự ghép","NFC"]
---

## Sau bài này

- Nhận ra dạng ký tự ghép và dạng có sẵn bằng một ví dụ có dấu.
- Chọn cách so khớp giữ nguyên ý nghĩa của dấu tiếng Việt.

## Cùng một chữ nhìn thấy có thể có hai dãy mã

Unicode có trường hợp một chữ có dấu được biểu diễn bằng một ký tự có sẵn, hoặc bằng chữ gốc đi kèm một dấu kết hợp. Hai dãy nhìn giống nhau nhưng phép so theo từng mã có thể thấy khác. Chuẩn hóa cả hai về dạng NFC đưa các cách biểu diễn tương đương chính tắc về cùng dạng trước khi đối chiếu.

NFC giữ dấu và không tự đổi chữ hoa thành chữ thường. Nếu yêu cầu còn có quy tắc bỏ khoảng trắng ở hai đầu hay phân biệt hoa thường, mô tả và xử lý quy tắc ấy riêng.

## Ví dụ

Một tệp ghi `ê` bằng ký tự U+00EA, tệp kia ghi `e` U+0065 rồi dấu mũ U+0302. Khi chuẩn hóa NFC, cả hai thành U+00EA, giúp phép so khớp nhận cùng một chữ.

## Luyện tập

1. Nếu một tên ghi “Lan” và tên kia ghi “Lán”, NFC có coi hai tên là giống nhau không?
2. Vì sao cần áp dụng cùng bước chuẩn hóa cho cả từ cần tìm và danh sách?

### Đáp án gợi ý

1. Không. Dấu sắc phân biệt hai cách viết và NFC giữ dấu.
2. Hai bên cần dùng cùng quy ước mã hóa ký tự tương đương để việc so khớp nhất quán.

Xem [cheatsheet Chuẩn hóa Unicode khi so văn bản](/cheatsheet/chuan-hoa-chu-unicode-truoc-khi-doi-chieu/).
