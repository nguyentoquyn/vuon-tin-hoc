---
title: "RAM, cache và nơi lưu trữ khác nhau ra sao?"
summary: "Theo dõi dữ liệu đi qua các tầng bộ nhớ khi máy tính mở một chương trình."
grades: [9]
topic: "Bộ nhớ và cách máy tính xử lý dữ liệu"
keywords: ["lớp 9", "RAM", "cache", "bộ nhớ", "SSD", "máy tính"]
---

## Sau bài này

- Phân biệt bộ nhớ làm việc với nơi lưu dữ liệu lâu dài.
- Giải thích vì sao cache nhỏ nhưng thường được truy cập nhanh.
- Chọn nơi lưu phù hợp cho dữ liệu đang dùng và dữ liệu cần giữ lại.

## Máy tính không đặt mọi dữ liệu ở cùng một chỗ

Khi một chương trình chạy, bộ xử lý cần đọc lệnh và dữ liệu. **Cache** giữ một phần nhỏ dữ liệu mà bộ xử lý có thể cần sớm. **RAM** chứa chương trình và dữ liệu đang được sử dụng. **SSD hoặc ổ đĩa** giữ tệp lâu dài hơn, kể cả khi tắt máy. Nhiều máy còn có thanh ghi rất nhỏ nằm ngay trong bộ xử lý.

Các tầng nhanh hơn thường có dung lượng nhỏ và giá cao hơn trên mỗi đơn vị lưu trữ. Vì vậy, cache không thay thế RAM, còn RAM không thay thế ổ lưu trữ. Khi tắt máy, nội dung RAM thông thường mất đi; ảnh đã lưu vào SSD vẫn còn.

## Ví dụ

Khi mở một tệp ảnh, máy đọc tệp từ ổ lưu trữ, đưa dữ liệu cần dùng vào RAM rồi bộ xử lý làm việc với dữ liệu đó. Nếu một phần dữ liệu được dùng lặp lại, cache có thể giữ phần ấy để lần truy cập tiếp theo nhanh hơn.

## Thực hành: chọn đúng tầng

Một máy tính đang mở trò chơi, lưu ảnh chụp màn hình và đồng thời dùng cache cho lệnh thường gặp.

1. Trò chơi đang chạy cần dữ liệu ở đâu để bộ xử lý truy cập thuận tiện?
2. Ảnh cần nằm ở đâu để vẫn còn sau khi tắt máy?
3. Cache có phải nơi phù hợp để cất toàn bộ ảnh lâu dài không? Vì sao?

### Đáp án gợi ý

1. RAM giữ chương trình và dữ liệu đang hoạt động.
2. Ổ lưu trữ như SSD giữ ảnh lâu dài.
3. Không. Cache rất nhỏ và phục vụ dữ liệu cần truy cập nhanh, không phải kho tệp lâu dài.
