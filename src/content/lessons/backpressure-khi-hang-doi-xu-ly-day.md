---
title: "Dùng backpressure khi khâu xử lý chậm hơn khâu tạo dữ liệu"
summary: "Giữ hàng đợi trong giới hạn bằng cách làm chậm, tạm dừng hoặc loại dữ liệu theo chính sách."
grades: [11]
topic: "Luồng dữ liệu: backpressure"
keywords: ["lớp 11", "backpressure", "hàng đợi", "luồng dữ liệu", "đồng thời"]
---

## Mục tiêu

1. Nhận ra hàng đợi tăng mãi khi tốc độ tạo vượt tốc độ xử lý.
2. Mô tả cách khâu tiêu thụ báo ngược khả năng nhận.
3. Chọn chính sách có chủ đích khi bộ đệm đạt giới hạn.

## Kiến thức

Trong pipeline, bộ tạo dữ liệu có thể gửi nhanh hơn khâu xử lý. Nếu hàng đợi không giới hạn, bộ nhớ tăng mãi; nếu giới hạn nhưng producer vẫn gửi, dữ liệu có thể bị mất. Backpressure truyền tín hiệu ngược rằng khâu sau đang đầy, để khâu trước giảm tốc, chờ, tạm ngừng hoặc áp dụng chính sách bỏ dữ liệu được phép. Chính sách phải phù hợp: không thể âm thầm bỏ bài nộp, trong khi mẫu đo thời gian thực có thể bỏ mẫu cũ theo quy tắc đã nêu.

## Ví dụ

Một cảm biến tạo 100 mẫu/giây nhưng bộ xử lý chỉ nhận 60. Với bộ đệm 200 mẫu, nó đầy sau khoảng 5 giây nếu không có điều chỉnh. Backpressure có thể yêu cầu cảm biến giảm tốc nếu hỗ trợ; nếu không, ứng dụng phải báo mất mẫu hoặc chọn giữ mẫu mới nhất.

## Luyện tập

1. Nếu producer tạo 100 mục/giây còn consumer xử lý 80, hàng đợi không giới hạn thay đổi thế nào về lâu dài?
2. Nêu một chính sách khi bộ đệm thời gian thực đã đầy.

### Đáp án gợi ý

1. Tăng trung bình 20 mục mỗi giây.
2. Có thể bỏ mẫu cũ và giữ mẫu mới nhất nếu mục tiêu là hiển thị trạng thái hiện tại, đồng thời báo chính sách.

Xem [cheatsheet của bài](/cheatsheet/backpressure-khi-hang-doi-xu-ly-day/).

