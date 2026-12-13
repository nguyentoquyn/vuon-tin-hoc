---
title: "Mã màu RGB trong ảnh số"
summary: "Kết hợp cường độ đỏ, xanh lá và xanh dương để tạo màu trên màn hình."
grades: [7]
topic: "Mã hóa màu trong hình ảnh số"
keywords: ["lớp 7", "RGB", "pixel", "màu", "hex"]
---

## Sau bài này

- Mô tả một màu RGB bằng ba giá trị đỏ, xanh lá và xanh dương.
- Đọc một mã màu thập lục phân dạng `#RRGGBB`.
- Nhận ra màn hình và cách hiển thị có thể làm màu thực tế khác đôi chút.

## Ba kênh màu

Trong mô hình RGB, mỗi thành phần đỏ (R), xanh lá (G) và xanh dương (B) có thể nhận giá trị từ 0 đến 255. Ba số được kết hợp để tạo màu. `RGB(255, 0, 0)` là đỏ mạnh, `RGB(0, 0, 0)` là đen và `RGB(255, 255, 255)` là trắng.

Mã web `#RRGGBB` viết mỗi kênh bằng hai chữ số thập lục phân. Chẳng hạn `#FF8000` có R=`FF` (255), G=`80` (128), B=`00` (0), tạo màu cam. Vì mỗi kênh có 256 mức, có `256 × 256 × 256 = 16 777 216` tổ hợp số RGB. Màn hình, độ sáng và cấu hình màu có thể khiến cùng mã trông khác nhau.

## Ví dụ

Muốn tạo màu xám, ba kênh thường có giá trị bằng nhau, như `RGB(128,128,128)`. Nếu chỉ tăng một kênh, màu chuyển về phía đỏ, xanh lá hoặc xanh dương.

## Thực hành: đọc mã màu

1. Mã `#00FF00` có giá trị RGB nào?
2. Mã `#808080` có ba kênh bằng nhau. Vì sao màu này thuộc nhóm xám?

### Đáp án gợi ý

1. `RGB(0,255,0)`, màu xanh lá mạnh.
2. Ba kênh đỏ, xanh lá, xanh dương có cường độ bằng nhau nên không nghiêng về một màu cơ bản nào.
