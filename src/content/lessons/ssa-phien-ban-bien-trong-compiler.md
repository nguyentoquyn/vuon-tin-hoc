---
title: "SSA đặt tên riêng cho mỗi phiên bản biến"
summary: "Theo dõi các lần gán bằng tên mới để trình biên dịch phân tích luồng dữ liệu."
grades: [12]
topic: "Biểu diễn trung gian của trình biên dịch"
keywords: ["lớp 12", "SSA", "compiler", "luồng dữ liệu", "phi node"]
---

## Mục tiêu

- Chuyển các lần gán liên tiếp thành tên phiên bản bất biến.
- Đọc nút hợp giá trị khi hai nhánh điều khiển quay lại một điểm.
- Nêu lợi ích của SSA cho phân tích và tối ưu mã.

## Một lần gán, một phiên bản

Dạng SSA (static single assignment) đặt một tên mới cho mỗi lần một giá trị được gán. Ví dụ x bắt đầu bằng 2 rồi được cộng 3 có thể biểu diễn thành x1 = 2, x2 = x1 + 3. Việc mỗi tên chỉ được định nghĩa một lần giúp lần theo nguồn của giá trị rõ hơn.

Khi hai nhánh gán giá trị khác nhau rồi nhập lại, biểu diễn SSA dùng một nút hợp, thường gọi là phi, để chọn phiên bản theo nhánh đã chạy. Đây là biểu diễn trung gian cho phân tích chương trình; mã nguồn có thể vẫn dùng một tên biến được cập nhật nhiều lần.

## Ví dụ

Nếu điều kiện đúng, gán x = 4; nếu sai, gán x = 9. Tại điểm sau nhánh, SSA tạo x3 = phi(x1, x2), chọn x1 khi theo nhánh đúng và x2 khi theo nhánh sai. Một phép nhân sau đó chỉ cần đọc x3.

## Luyện tập

1. Chuỗi x = 5; x = x + 2 được đổi thành hai tên SSA như thế nào?
2. Nút phi dùng để làm gì khi hai nhánh cùng đi tới một điểm?

## Đáp án gợi ý

1. x1 = 5; x2 = x1 + 2.
2. Chọn phiên bản giá trị đến từ nhánh điều khiển đã thực thi.

Xem [cheatsheet của bài](/cheatsheet/ssa-phien-ban-bien-trong-compiler/).
