---
title: Xây dựng thanh điều hướng rõ ràng
summary: Tạo điều hướng nhất quán, tên liên kết dễ hiểu và trạng thái trang hiện tại dễ nhận ra.
grades:
  - 12
topic: "Tin học 12: định hướng Tin học ứng dụng · xây dựng website"
keywords:
  - lớp 12
  - thanh điều hướng
  - HTML
  - liên kết
  - website
---

## Sau bài này

- Tổ chức liên kết chính trong vùng điều hướng có ý nghĩa.
- Dùng nhãn ngắn, mô tả đích đến và trạng thái đang xem.
- Kiểm tra bàn phím, màn hình hẹp và trang con.

## Ý tưởng cốt lõi

Vùng `nav` nhóm các liên kết điều hướng quan trọng. Một site nhỏ nên dùng nhãn nhất quán và thứ tự dự đoán được; trang hiện tại có thể được đánh dấu bằng văn bản/thuộc tính phù hợp, không chỉ đổi màu. Trên màn hình nhỏ, các liên kết cần đủ khoảng cách và dễ dùng bằng bàn phím.

## Ví dụ có hướng giải

Các nhãn “Trang chủ”, “Hoạt động”, “Lịch”, “Liên hệ” mô tả đích đến. Trên trang Lịch, liên kết đó có chỉ báo hiện tại; người dùng có thể dùng Tab/Enter để di chuyển và thấy focus.

Vẽ thứ tự trang; tạo danh sách liên kết trong `nav`; viết URL tương đối; đặt trạng thái hiện tại; thêm kiểu focus nhìn thấy; thử Tab/Shift+Tab/Enter; kiểm tra khi màn hình hẹp và khi tên liên kết dài.

## Thử áp dụng

Nêu hai kiểm tra bàn phím cho thanh điều hướng và một cách báo trang hiện tại không dựa riêng vào màu.

### Gợi ý đáp án

Tab đi qua liên kết theo thứ tự; Enter mở trang và focus nhìn thấy. Có thể dùng nhãn “(đang xem)” hoặc `aria-current="page"` cùng kiểu chữ/biểu tượng rõ.

## Tự rà soát

- Người dùng biết mình đang ở trang nào và có thể đi trang khác chỉ bằng bàn phím.
- Không biến mọi liên kết nội dung thành thanh điều hướng; chỉ giữ điểm đến chính để tránh quá tải.
