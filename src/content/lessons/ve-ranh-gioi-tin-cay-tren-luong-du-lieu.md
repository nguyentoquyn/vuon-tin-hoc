---
title: "Vẽ ranh giới tin cậy và đặt điểm kiểm tra trên luồng dữ liệu"
summary: "Xác định thông tin đi giữa các thành phần có quyền khác nhau và giao trách nhiệm kiểm tra."
grades: [12]
topic: "Thiết kế phòng vệ theo luồng dữ liệu"
keywords: ["lớp 12", "ranh giới tin cậy", "sơ đồ dữ liệu", "xác thực", "phân quyền"]
---

## Mục tiêu

- Vẽ ba thành phần và dữ liệu được chuyển giữa chúng.
- Xác định nơi thay đổi quyền hoặc độ tin cậy giữa hai thành phần.
- Chọn thành phần xác nhận danh tính, quyền và phạm vi dữ liệu.

## Giải thích

Một ranh giới tin cậy xuất hiện khi dữ liệu đi từ thành phần này sang thành phần khác có quyền hoặc giả định khác nhau. Vẽ thành phần, hướng dữ liệu, trường cần thiết và điểm kiểm tra. Một kiểm tra có thể xác nhận danh tính, quyền sử dụng tài nguyên hoặc miền hợp lệ của dữ liệu.

Ví dụ, trình duyệt nhập nội dung và yêu cầu thao tác. Dịch vụ ở phía nhận xác thực người dùng từ phiên do hệ thống quản lý, kiểm tra thao tác được phép và chỉ chuyển tiếp các trường cần thiết cho bước tiếp theo. Một sơ đồ tốt cho thấy nơi nào phải thực thi mỗi kiểm tra.

## Ví dụ

Dịch vụ phát thẻ phòng lab có luồng `trình duyệt → dịch vụ cấp thẻ → hàng đợi in`. Khi qua ranh giới thứ nhất, dịch vụ kiểm tra người yêu cầu có quyền cấp thẻ cho buổi đó và nội dung in vừa định dạng. Qua ranh giới thứ hai, hàng đợi chỉ tiếp nhận từ dịch vụ được cho phép. Nó nhận mã tác vụ và phần nội dung cần in cho đúng máy.

## Luyện tập

1. Ai nên kiểm tra người dùng có quyền cấp thẻ cho buổi đó?
2. Hàng đợi chỉ cần mã tác vụ và nội dung in. Khi vẽ sơ đồ, em biểu diễn trường dữ liệu ra sao?

## Đáp án gợi ý

1. Dịch vụ cấp thẻ ở phía máy chủ kiểm tra danh tính từ phiên và quyền theo buổi.
2. Ghi hai trường cần có trên mũi tên sang hàng đợi. Các trường của hồ sơ người dùng chỉ phục vụ bước kiểm tra quyền được giữ ở phía dịch vụ.

Xem [cheatsheet của bài](/cheatsheet/ve-ranh-gioi-tin-cay-tren-luong-du-lieu/).
