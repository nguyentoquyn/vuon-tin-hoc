---
title: "Loại mục ít được dùng gần đây nhất trong cache LRU"
summary: "Ghi lại thứ tự sử dụng để xác định chính xác mục bị loại khi bộ nhớ đệm đầy."
grades: [11]
topic: "Chính sách thay thế bộ nhớ đệm"
keywords: ["lớp 11", "cache", "LRU", "cache hit", "cache miss"]
---

## Mục tiêu

- Cập nhật thứ tự gần đây khi một mục được tìm thấy trong cache.
- Chọn mục phải loại khi thêm mục mới vào cache đầy.
- Phân biệt thứ tự truy cập với thứ tự đưa mục vào cache.

## Giải thích

LRU (least recently used) giữ các mục vừa được sử dụng. Theo dõi một danh sách từ lâu chưa dùng nhất ở trái đến vừa dùng nhất ở phải. Nếu truy cập một mục đang có, chuyển mục ấy sang phải. Nếu mục chưa có, nạp vào phía phải. Khi cache đã đầy, trước hết loại mục ngoài cùng bên trái.

Một mục được nạp lâu có thể vẫn ở trong cache nhờ vừa được đọc. Vì vậy, để tính lần loại kế tiếp cần theo dõi thời điểm sử dụng mới nhất của từng mục.

## Ví dụ

Cache của ứng dụng bản đồ giữ tối đa hai vùng. Chuỗi yêu cầu `A, B, A, C, B` tạo các trạng thái sau.

| Lần đọc | Kết quả | Trạng thái sau lần đọc |
| --- | --- | --- |
| A | Trượt, nạp A | A |
| B | Trượt, nạp B | A, B |
| A | Trúng, A thành mục mới dùng | B, A |
| C | Trượt, loại B | A, C |
| B | Trượt, loại A | C, B |

Lần đọc A thứ hai đã đổi ứng viên bị loại khi C tới.

## Luyện tập

1. Cache có `[P, Q]` theo thứ tự cũ tới mới. Đọc `P` rồi `R`. Mục nào bị loại?
2. Với sức chứa 1 và chuỗi `H, H, K, H`, có bao nhiêu lần trúng cache?

## Đáp án gợi ý

1. Đọc `P` đổi thứ tự thành `[Q, P]`. Khi nạp `R`, bỏ `Q`.
2. Có một lần trúng, ở lần đọc `H` thứ hai. `K` thay chỗ `H`, nên lần đọc `H` cuối trượt.

Xem [cheatsheet của bài](/cheatsheet/bo-dem-lru-theo-thu-tu-truy-cap/).
