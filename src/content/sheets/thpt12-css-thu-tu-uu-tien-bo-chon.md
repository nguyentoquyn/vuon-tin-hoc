---
title: "Tra nhanh – Thứ tự ưu tiên của bộ chọn CSS"
summary: Phiếu thực hành và tự kiểm tra cho bài “Thứ tự ưu tiên của bộ chọn CSS”.
grades:
  - 12
topic: "Tin học 12: xây dựng trang web"
keywords:
  - lớp 12
  - CSS
  - cascade
  - độ đặc hiệu
  - bộ chọn
  - phiếu tra nhanh
lesson: thpt12-css-thu-tu-uu-tien-bo-chon
---

## Mục đích

Ôn lại thứ tự ưu tiên của bộ chọn css và tạo một dấu vết học tập có thể xem lại.

## Nhớ nhanh

CSS · cascade · độ đặc hiệu. Trước khi kết luận, nói rõ dữ liệu/đối tượng đang xét và điều kiện áp dụng.

## Quy trình thực hiện

1. Tìm phần tử và thuộc tính đang bị ghi đè.
2. Liệt kê các selector thực sự khớp.
3. So nguồn/layer, độ đặc hiệu, rồi thứ tự khai báo.
4. Sửa selector hoặc tổ chức mã để bỏ xung đột thừa.

## Tự kiểm tra

- Có thể giải thích vì sao khai báo bị gạch thay vì thêm `!important` ngay.
- Độ ưu tiên còn phụ thuộc cascade layer và nguồn; ví dụ này là quy tắc nhập môn với cùng bối cảnh.
- Ghi kết quả, bằng chứng hoặc câu hỏi còn vướng vào một dòng nhật kí.

## Câu hỏi kiểm tra nhanh

Nếu `p { color: black; }` và `.warning { color: maroon; }` cùng áp dụng lên `<p class="warning">`, màu nào thường được chọn?

**Đối chiếu:** Maroon, vì selector class có độ đặc hiệu cao hơn selector phần tử. Trường hợp nguồn, cascade layer hoặc khai báo quan trọng khác có thể bổ sung quy tắc; ở ví dụ cơ bản giả định cùng nguồn/layer.
