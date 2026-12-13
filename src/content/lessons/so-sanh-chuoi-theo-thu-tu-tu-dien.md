---
title: "Xếp mã chữ bằng cách so từ trái sang phải"
summary: "Mô phỏng việc so sánh hai mã theo bảng thứ tự ký tự cho trước."
grades: [7]
topic: "Thứ tự từ điển của chuỗi"
keywords: ["lớp 7","chuỗi ký tự","từ điển","tiền tố"]
---

## Sau bài này

- Tìm ký tự khác nhau đầu tiên và dùng nó để quyết định thứ tự.
- Xử lý trường hợp một chuỗi là phần đầu của chuỗi kia.

## Ký tự khác đầu tiên quyết định

Cho quy ước A đứng trước B, B trước C, rồi đến các chữ cái tiếp theo. Với hai chuỗi chỉ gồm chữ in hoa, so ký tự thứ nhất, rồi đến thứ hai nếu bằng nhau. Ở chỗ khác đầu tiên, chuỗi có ký tự đứng trước sẽ xếp trước. Nếu đã hết một chuỗi và các ký tự vừa so đều bằng nhau, chuỗi ngắn xếp trước.

Khi dùng chữ có dấu hoặc số, trước tiên cần xác định quy tắc của công cụ hoặc của bài toán.

## Ví dụ

So `BA` với `AB`. Ngay ký tự đầu, A đứng trước B, nên `AB` xếp trước. So `A` với `AC`. Sau khi so chữ A, chuỗi `A` đã hết, nên nó xếp trước.

## Luyện tập

1. Xếp tăng dần `AB`, `AC`, `A`, `BA` theo quy ước trên.
2. So `CAC` với `CBA`. Ký tự ở đâu quyết định kết quả?

### Đáp án gợi ý

1. Thứ tự là `A`, `AB`, `AC`, `BA`.
2. Ký tự thứ hai quyết định. A đứng trước B, nên `CAC` xếp trước `CBA`.

Xem [cheatsheet Thứ tự từ điển của chuỗi](/cheatsheet/so-sanh-chuoi-theo-thu-tu-tu-dien/).
