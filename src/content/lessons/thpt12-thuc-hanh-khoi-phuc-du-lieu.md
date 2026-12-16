---
title: Thực hành khôi phục dữ liệu từ bản sao
summary: Mô phỏng sự cố bằng tệp giả, khôi phục từ bản sao và xác nhận nội dung sau khôi phục.
grades:
  - 12
topic: "Chuyên đề Tin học ứng dụng 12: cài đặt và bảo vệ dữ liệu"
keywords:
  - lớp 12
  - khôi phục dữ liệu
  - bản sao
  - kiểm tra
  - thực hành
---

## Sau bài này

- Phân biệt bản làm việc với bản sao lưu.
- Thực hiện quy trình khôi phục trên thư mục thử nghiệm.
- Kiểm tra tên, ngày và nội dung trước khi tiếp tục sử dụng.

## Ý tưởng cốt lõi

Khôi phục là đưa bản dữ liệu có thể dùng trở lại từ bản sao. Trước khi thay thế tệp, cần biết bản nào mới, tệp nào bị ảnh hưởng và có được phép khôi phục không. Cách an toàn là thử trong thư mục riêng, so sánh kết quả và giữ bản lỗi để điều tra nếu chính sách cho phép.

## Ví dụ có hướng giải

Thư mục thử có `lich-v1.csv`; bản sao là `lich-v2.csv`. Sau khi mô phỏng xóa bản làm việc, nhóm chép bản sao vào thư mục khôi phục, mở bảng, kiểm tra số hàng và ngày cập nhật, rồi mới đánh dấu thử nghiệm thành công.

Dùng tệp giả không chứa thông tin cá nhân; ghi trạng thái ban đầu; sao lưu vào vị trí thử; đổi tên hoặc xóa bản làm việc trong thư mục mô phỏng; chép bản sao về thư mục khôi phục; mở và kiểm tra nội dung; ghi thời gian và kết quả.

## Thử áp dụng

Bản khôi phục mở được nhưng thiếu hai dòng mới nhất. Có thể kết luận sao lưu đã đạt yêu cầu không?

### Gợi ý đáp án

Chưa. Phải so với mục tiêu phục hồi và thời điểm bản sao; ghi nhận mất dữ liệu trong khoảng giữa hai lần sao lưu, rồi đề xuất lịch hoặc cách lưu phù hợp hơn.

## Tự rà soát

- Kết quả phục hồi được đánh giá bằng tiêu chí nội dung và thời điểm, không chỉ bằng thao tác sao chép.
- Chỉ thao tác trên dữ liệu thử và thiết bị được phép; không xóa hoặc ghi đè tệp lớp để tạo tình huống.
