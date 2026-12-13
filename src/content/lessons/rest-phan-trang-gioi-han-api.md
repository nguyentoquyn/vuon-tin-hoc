---
title: "Phân trang và giới hạn yêu cầu cho API"
summary: "Chia phản hồi lớn thành các phần và kiểm soát tốc độ gọi dịch vụ."
grades: [12]
topic: "Thiết kế và vận hành API web"
keywords: ["lớp 12", "REST", "pagination", "rate limit", "API"]
---

## Sau bài này

- Giải thích vì sao API không nên trả hàng triệu bản ghi cùng lúc.
- Đọc tham số giới hạn và con trỏ trang kế tiếp.
- Nêu mục đích của giới hạn tốc độ và phản hồi `429`.

## Trả vừa đủ cho mỗi lượt

Phân trang chia danh sách dài thành các phản hồi nhỏ. Một API có thể nhận `limit=20` để trả tối đa 20 mục và gửi `next_cursor` để đọc tiếp. Con trỏ thường ổn định hơn số trang khi dữ liệu liên tục thay đổi; cách triển khai cụ thể tùy dịch vụ.

Ví dụ yêu cầu:

```http
GET /api/books?limit=20
```

Phản hồi minh họa:

```json
{
  "items": [{"id": 7, "title": "Nhập môn dữ liệu"}],
  "next_cursor": "mã-do-dịch-vụ-cấp"
}
```

Giới hạn tốc độ (rate limit) giảm quá tải và lạm dụng. Nếu gửi quá nhiều yêu cầu, dịch vụ có thể trả `429 Too Many Requests`, đôi khi kèm thời gian chờ. Ứng dụng nên đọc hướng dẫn, chờ rồi thử lại có kiểm soát; không gửi vòng lặp yêu cầu liên tục.

## Tự luyện

API trả `next_cursor = null`. Điều đó thường cho biết gì?

### Đáp án gợi ý

Thường là không còn trang tiếp theo. Luôn kiểm tra hợp đồng cụ thể của API đang dùng.
