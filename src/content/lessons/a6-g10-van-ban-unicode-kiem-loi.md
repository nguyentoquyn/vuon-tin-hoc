---
title: "Phòng lỗi: Kiểm tra văn bản tiếng Việt và mã hóa"
summary: "Tin học 10 · Kiểu dữ liệu và văn bản: Máy tính lưu văn bản bằng các
  giá trị số theo bảng mã. Unicode gán mã cho kí tự; UTF-8 là một cách mã hóa
  các mã đó thành byte. Lỗi dấu thường do khâu đọc và ghi dùng mã hóa không
  khớp."
grades:
  - 10
topic: Tin học 10 · Kiểu dữ liệu và văn bản
keywords:
  - lớp 10
  - Tin học 10 · Kiểu dữ liệu và văn bản
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 10 · Kiểu dữ liệu và văn bản.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Máy tính lưu văn bản bằng các giá trị số theo bảng mã. Unicode gán mã cho kí tự; UTF-8 là một cách mã hóa các mã đó thành byte. Lỗi dấu thường do khâu đọc và ghi dùng mã hóa không khớp.

## Ví dụ có hướng giải

Tệp chứa “thành phố” hiển thị đúng trong một trình soạn thảo nhưng sai trong ứng dụng khác. Lưu bản sao UTF-8, mở bằng lựa chọn cùng mã hóa rồi so sánh chữ, dấu và kí tự xuống dòng.

## Nhiệm vụ luyện tập

Một CSV có tên cột tiếng Việt bị biến thành kí tự lạ. Nêu ba bước xử lí trước khi sửa dữ liệu.

### Gợi ý đáp án

Giữ bản gốc, xác định mã hóa khi xuất, thử mở bản sao bằng UTF-8 và kiểm tra vài dòng có dấu. Nếu vẫn sai, hỏi nguồn xuất tệp thay vì sửa từng kí tự.

## Tự rà soát

- Không mất hoặc đổi dấu sau khi lưu rồi mở lại tệp.
- Ảnh chụp trước/sau và tên mã hóa đã chọn.
- Bài luyện tập trung chẩn đoán mã hóa văn bản; dùng tệp giả tự tạo.
