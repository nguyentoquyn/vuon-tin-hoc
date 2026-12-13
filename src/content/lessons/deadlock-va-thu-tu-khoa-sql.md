---
title: "Deadlock và thứ tự khóa trong giao dịch SQL"
summary: "Nhận ra hai giao dịch chờ lẫn nhau và giảm nguy cơ bằng thứ tự truy cập thống nhất."
grades: [11]
topic: "Đồng thời và điều phối giao dịch"
keywords: ["lớp 11", "SQL", "deadlock", "khóa", "giao dịch"]
---

## Sau bài này

- Mô tả chu trình chờ gây deadlock.
- Giải thích vì sao một giao dịch có thể bị hệ quản trị hủy.
- Nêu cách giảm nguy cơ deadlock trong thiết kế.

## Hai bên cùng chờ

Giao dịch A khóa hàng 1 rồi xin khóa hàng 2. Giao dịch B khóa hàng 2 rồi xin hàng 1. A chờ B, B chờ A: không bên nào tiến được. Hệ quản trị thường phát hiện chu trình và chọn một giao dịch làm nạn nhân để rollback; chi tiết tùy sản phẩm.

```text
A giữ hàng 1 ── chờ hàng 2 ──┐
                             │ deadlock
B giữ hàng 2 ── chờ hàng 1 ──┘
```

Một cách giảm rủi ro là mọi giao dịch truy cập nhiều hàng theo cùng thứ tự, chẳng hạn tăng dần theo mã. Giữ giao dịch ngắn, chuẩn bị truy vấn hiệu quả và xử lý lỗi có thể thử lại có giới hạn. Không thử lại mù quáng nếu thao tác gửi thư, thanh toán hoặc ghi nhận bên ngoài có thể bị lặp. Quy tắc khóa cụ thể phụ thuộc hệ quản trị.

## Tự luyện

Hai giao dịch luôn khóa hàng có mã nhỏ trước, rồi mới đến mã lớn. Điều này phá được kiểu chu trình chờ ví dụ trên vì sao?

### Đáp án gợi ý

Hai giao dịch không còn giữ hai hàng theo thứ tự ngược nhau, nên tránh được chu trình chờ đó. Deadlock vẫn có thể xuất hiện từ các nguyên nhân khác.
