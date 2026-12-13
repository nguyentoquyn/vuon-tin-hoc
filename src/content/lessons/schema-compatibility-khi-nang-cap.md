---
title: "Kiểm tra tương thích schema khi nâng cấp dịch vụ"
summary: "Phân biệt reader tương thích dữ liệu cũ với consumer tương thích dữ liệu do phiên bản mới ghi."
grades: [12]
topic: "Tiến hóa schema giữa các phiên bản"
keywords: ["lớp 12", "schema compatibility", "backward compatibility", "forward compatibility", "dịch vụ"]
---

## Mục tiêu

- Mô tả backward compatibility giữa reader mới và dữ liệu cũ.
- Mô tả forward compatibility khi consumer cũ đọc dữ liệu mới.
- Phân tích việc thêm trường tùy chọn khác với đổi hoặc xóa trường bắt buộc.

## Producer và consumer có thể nâng cấp lệch nhau

Trong một hệ thống, producer ghi bản ghi còn consumer đọc bản ghi đó. Chúng không phải lúc nào cũng được nâng cấp cùng lúc. Backward compatibility thường hỏi liệu reader mới có đọc được dữ liệu do phiên bản cũ ghi không. Forward compatibility thường hỏi liệu reader cũ có bỏ qua hoặc hiểu an toàn dữ liệu do phiên bản mới ghi không. Tên gọi có thể khác đôi chút theo công cụ, nên cần kiểm tra quy ước cụ thể.

Thêm trường tùy chọn có giá trị mặc định thường dễ tương thích hơn đổi tên trường đang dùng hoặc xóa trường bắt buộc. Khi đổi schema, cần thử cả tổ hợp producer–consumer phiên bản cũ và mới.

## Ví dụ

Phiên bản 1 ghi {ma: 7, ten: "An"}. Phiên bản 2 thêm trường ghi_chu tùy chọn. Reader mới có thể gán ghi_chu là rỗng khi đọc bản v1. Reader cũ có thể bỏ qua trường mới nếu định dạng hỗ trợ bỏ qua trường chưa biết. Đổi ten thành ho_ten mà không giữ bí danh có thể làm một phía không đọc được bản ghi.

## Luyện tập

1. Reader mới đọc bản ghi cũ và dùng giá trị mặc định cho trường ghi_chu vừa thêm. Đây gần với backward hay forward compatibility?
2. Vì sao xóa ngay một trường bắt buộc có thể làm consumer cũ lỗi?

## Đáp án gợi ý

1. Backward compatibility: reader mới đọc dữ liệu cũ.
2. Consumer cũ còn cần trường đó; dữ liệu mới không còn cung cấp giá trị mà nó mong đợi.

Xem [cheatsheet của bài](/cheatsheet/schema-compatibility-khi-nang-cap/).
