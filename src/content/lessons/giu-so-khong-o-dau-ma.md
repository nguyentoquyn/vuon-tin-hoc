---
title: "Giữ chữ số 0 ở đầu mã khi nhập và lưu"
summary: "Chọn cách ghi mã có độ dài cố định để các chữ số 0 đầu được giữ đúng."
grades: [6]
topic: "Mã nhận dạng ở dạng văn bản"
keywords: ["lớp 6","số 0 đầu","mã độ dài cố định","văn bản"]
---

## Sau bài này

- Giải thích vì sao mã và số lượng cần cách lưu khác nhau.
- Kiểm tra mã theo độ dài và ký tự trước khi đối chiếu.

## Chọn cách lưu theo việc dùng dữ liệu

Mã `0058` dùng để tìm một vật trong danh sách, còn số `58` dùng để trả lời có bao nhiêu vật. Công cụ có thể rút `0058` về `58` nếu tự hiểu đây là số. Hãy khai báo trường đó là văn bản hoặc dùng cách nhập giữ nguyên ký tự.

Chỉ thêm số 0 khi quy định của bộ mã yêu cầu. Nếu bộ mã cho phép hai độ dài khác nhau, `058` và `58` có thể là hai mã riêng. Luôn xem hướng dẫn trước khi đổi dữ liệu.

## Ví dụ

Tủ dụng cụ yêu cầu bốn chữ số. Khi đọc nhãn `0074`, Linh chép nguyên bốn chữ số. Trường hợp gõ `O074` bị phát hiện khi Linh kiểm tra từng ký tự, vì ký tự đầu là chữ O.

## Luyện tập

1. Theo quy tắc bốn chữ số, các mục `0011`, `011` và `00B1` có mục nào hợp lệ?
2. Một danh sách đã biến `0058` thành `58`. Em dựa vào gì để phục hồi đáng tin cậy?

### Đáp án gợi ý

1. Chỉ `0011` hợp lệ. `011` thiếu một ký tự, còn `00B1` có chữ B.
2. Đối chiếu nhãn hoặc nguồn gốc. Nếu quy định đã xác nhận mã là bốn chữ số, có thể thêm số 0 đến đủ độ dài rồi đối chiếu.

Xem [cheatsheet Mã nhận dạng ở dạng văn bản](/cheatsheet/giu-so-khong-o-dau-ma/).
