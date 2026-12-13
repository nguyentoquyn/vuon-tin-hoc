---
title: "Polling và ngắt giúp thiết bị phản ứng với sự kiện"
summary: "So sánh cách bộ xử lí hỏi thiết bị theo chu kỳ với cách thiết bị báo khi có sự kiện."
grades: [9]
topic: "Polling và ngắt trong hệ thống máy tính"
keywords: ["lớp 9","polling","ngắt","CPU","thiết bị vào ra","sự kiện"]
---

## Mục tiêu

- Mô tả polling và ngắt ở mức hệ thống.
- So sánh độ trễ phản ứng với công việc bộ xử lí phải làm.
- Chọn cách phù hợp cho nút bấm hoặc cảm biến đơn giản.

## Giải thích

Với **polling** (thăm dò), bộ xử lí kiểm tra trạng thái thiết bị theo chu kỳ: “Nút đã được bấm chưa?”. Cách này dễ hình dung nhưng có thể lặp nhiều lần trong khi không có thay đổi. Nếu kiểm tra thưa, sự kiện có thể được phát hiện chậm.

Với **ngắt**, thiết bị báo cho bộ xử lí khi cần chú ý. Bộ xử lí tạm dừng công việc hiện tại ở một ranh giới an toàn, lưu trạng thái cần thiết, xử lý sự kiện ngắn rồi tiếp tục. Ngắt giúp tránh hỏi liên tục, nhưng bộ xử lý ngắt cần ngắn gọn và hệ thống vẫn phải xử lý các giới hạn như nhiều sự kiện cùng lúc. Một nút cơ học có thể rung tạo nhiều tín hiệu; phần mềm thường cần lọc rung (debounce).

## Ví dụ

- Polling: kiểm tra công tắc cửa mỗi 100 ms.
- Ngắt: công tắc báo ngay khi cửa đổi trạng thái, rồi chương trình ghi thời điểm sự kiện.

Nếu ứng dụng chấp nhận trễ nhỏ và thiết bị đơn giản, polling có thể đủ. Nếu cần phản ứng nhanh và tiết kiệm lượt kiểm tra, ngắt có thể phù hợp hơn.

## Luyện tập

1. Vì sao polling mỗi 1 ms có thể lãng phí khi nút ít được bấm?
2. Điểm mạnh của ngắt là gì?
3. Vì sao không nên làm một bộ xử lý ngắt kéo dài?

## Đáp án gợi ý

1. Bộ xử lí kiểm tra lặp nhiều lần dù trạng thái không đổi.
2. Thiết bị có thể báo sự kiện mà không cần chờ lượt hỏi kế tiếp.
3. Nó giữ bộ xử lí khỏi công việc khác và có thể làm chậm xử lý sự kiện khác.

