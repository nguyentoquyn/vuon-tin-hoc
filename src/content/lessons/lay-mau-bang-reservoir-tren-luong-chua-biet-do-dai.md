---
title: "Lấy mẫu reservoir từ luồng chưa biết độ dài"
summary: "Duy trì mẫu ngẫu nhiên đều mà không cần biết trước tổng số bản ghi."
grades: [9]
topic: "Lấy mẫu trực tuyến trên luồng dữ liệu"
keywords: ["lớp 9","reservoir sampling","luồng dữ liệu","lấy mẫu ngẫu nhiên"]
---

## Sau bài này
- Duy trì một mẫu cố định khi dữ liệu đến từng bản ghi.
- Giải thích xác suất giữ lại mỗi mục trong reservoir cỡ 1.
- Nêu giới hạn bộ nhớ của phương pháp.

## Một vị trí mẫu vẫn công bằng

Với reservoir cỡ 1, giữ bản ghi đầu tiên. Khi bản ghi thứ i đến, chọn ngẫu nhiên số j trong 1..i. Nếu j=1 thì thay bản ghi đang giữ; nếu không thì giữ nguyên. Sau i bản ghi, mỗi bản ghi có xác suất 1/i nằm trong mẫu.

Với reservoir cỡ k, giữ k bản ghi đầu. Tại bản ghi i>k, chọn j trong 1..i; nếu j≤k thì thay mục thứ j trong reservoir. Luồng có thể dài tùy ý nhưng bộ nhớ chỉ giữ k mục.

## Ví dụ

Với cỡ mẫu 1, bản ghi thứ hai được chọn ngay khi đến. Khi bản ghi thứ ba đến, xác suất giữ nó là 1/3; nếu không chọn, bản ghi thứ hai tiếp tục ở mẫu. Qua năm bản ghi, mỗi mục có xác suất 1/5 được giữ.

## Luyện tập
1. Reservoir cỡ 3 giữ tối đa bao nhiêu bản ghi khi luồng có hàng triệu mục?
2. Với cỡ mẫu 1, xác suất mục đầu vẫn còn sau khi đọc 4 mục là bao nhiêu?

### Đáp án gợi ý
1. Ba bản ghi.
2. 1/4; nó không bị thay ở các lượt 2, 3, 4 với xác suất 1/2 × 2/3 × 3/4.

Xem [cheatsheet của bài](/cheatsheet/lay-mau-bang-reservoir-tren-luong-chua-biet-do-dai/).
