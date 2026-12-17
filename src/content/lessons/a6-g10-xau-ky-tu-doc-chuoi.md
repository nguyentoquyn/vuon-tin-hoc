---
title: "Tách thông tin từ chuỗi ký tự"
summary: "Tin học 10 · Xâu kí tự: Xâu là dãy kí tự; có thể duyệt theo vị trí
  hoặc theo từng kí tự. Chuỗi không đổi tại chỗ trong Python; thao tác tạo chuỗi
  mới thay vì sửa một kí tự trực tiếp."
grades:
  - 10
topic: Tin học 10 · Xâu kí tự
keywords:
  - lớp 10
  - Tin học 10 · Xâu kí tự
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Cho mã `LIB-12-A`; đề xuất cách lấy ba thành phần và nêu phản hồi nếu mã thiếu dấu gạch.

**Tiêu chí hoàn thành**

Xử lí được cả mẫu đúng và xâu thiếu/thừa phần.

## Kiến thức trọng tâm

Xâu là dãy kí tự; có thể duyệt theo vị trí hoặc theo từng kí tự. Chuỗi không đổi tại chỗ trong Python; thao tác tạo chuỗi mới thay vì sửa một kí tự trực tiếp.

## Ví dụ có hướng giải

Từ mã giả `CLB-2026-07`, cắt theo dấu gạch để lấy nhóm, năm và tháng; kiểm tra số phần trước khi truy cập.

## Gợi ý đáp án

Dùng `split('-')`, kiểm tra danh sách có đúng ba phần rồi gán tên biến. Nếu thiếu phần, báo mã không đúng định dạng thay vì truy cập chỉ số không tồn tại.

## Sản phẩm và lưu ý

- Bảng ca mẫu và đầu ra chương trình.
- Mã là dữ liệu hư cấu; không phân tích mã định danh thật.
