---
title: "Chuyển tiêu điểm có chủ đích khi ứng dụng một trang đổi tuyến"
summary: "Cập nhật tiêu đề tài liệu và chọn điểm bắt đầu đọc sau một lần điều hướng đã hoàn tất."
grades: [12]
topic: "Điều hướng động dễ truy cập"
keywords: ["lớp 12", "SPA", "tiêu điểm", "document.title", "điều hướng"]
---

## Mục tiêu

- Nhận ra điều hướng trong một trang có thể để tiêu điểm ở nội dung cũ.
- Đặt tiêu đề tài liệu và hướng tiêu điểm tới đầu vùng mới sau khi giao diện đã cập nhật.
- Phân biệt điều hướng lớn, quay lại và cập nhật một phần nhỏ trên cùng trang.

## Giải thích

Trong ứng dụng một trang (SPA), đổi URL có thể chỉ thay vùng nội dung. Quá trình điều hướng cần cho người dùng biết trang đã đổi. Khi đến tuyến mới, cập nhật tiêu đề tài liệu và đợi đề mục hoặc vùng chính xuất hiện trước khi đưa tiêu điểm tới điểm bắt đầu đọc hợp lý. Một đề mục với `tabindex="-1"` nhận tiêu điểm qua mã mà không tạo thêm điểm dừng Tab tự nhiên.

Khi dùng nút Quay lại, ứng dụng có thể khôi phục vị trí từng đọc hoặc điều khiển trước đó nếu còn hợp lệ. Cập nhật nhỏ như đổi số kết quả lọc thường giữ tiêu điểm tại điều khiển đang dùng và cung cấp phản hồi phù hợp.

## Ví dụ

Người dùng mở tuyến Danh sách lịch bảo trì từ trang Tổng quan. Nội dung mới đã có đề mục sau.

```html
<main>
  <h1 id="ten-tuyen" tabindex="-1">Lịch bảo trì</h1>
  <p>Chọn một ca để xem chi tiết.</p>
</main>
```

Sau lúc giao diện hoàn tất, trình xử lý điều hướng đặt tiêu đề và đưa tiêu điểm tới đề mục.

```js
document.title = "Lịch bảo trì | Xưởng mô hình";
document.getElementById("ten-tuyen").focus();
```

## Luyện tập

1. Vì sao gọi `.focus()` trước khi vùng mới xuất hiện có thể thất bại?
2. Người dùng đổi bộ lọc trong trang Lịch bảo trì. Vị trí tiêu điểm nào giúp họ điều chỉnh tiếp dễ hơn?

## Đáp án gợi ý

1. Lúc đó chưa có phần tử đích để lấy tiêu điểm hoặc giao diện còn đang thay nội dung cũ.
2. Giữ tiêu điểm ở điều khiển bộ lọc vừa dùng và thông báo lại kết quả theo thiết kế của trang.

Xem [cheatsheet của bài](/cheatsheet/web-quan-ly-tieu-diem-khi-doi-tuyen-spa/).
