---
title: "Dùng feature flag để mở tính năng theo từng đợt"
summary: "Tách việc đưa mã lên máy chủ khỏi lúc bật chức năng cho người dùng và có cách tắt nhanh khi phát hiện lỗi."
grades: [10]
topic: "Cờ tính năng và triển khai có kiểm soát"
keywords: ["lớp 10","feature flag","triển khai","phát hành","rollback"]
---

## Mục tiêu

- Giải thích feature flag tách việc triển khai mã khỏi việc bật chức năng.
- Lập kế hoạch mở tính năng cho nhóm nhỏ rồi mở rộng.
- Nêu cách tắt cờ và dọn cờ đã hết hạn.

## Giải thích

Một **feature flag** là lựa chọn cấu hình quyết định một chức năng có được bật hay không. Nhóm có thể đưa mã đã kiểm tra lên môi trường sử dụng nhưng để cờ tắt, sau đó bật cho nhóm thử nhỏ. Cách này giúp thu thập phản hồi và phát hiện lỗi trước khi mở rộng, nhưng không thay thế kiểm thử.

Kế hoạch cần ghi ai được dùng, điều kiện bật, chỉ số cần theo dõi và người có quyền tắt. Cờ khẩn cấp (kill switch) có thể giúp tạm ngừng chức năng gây lỗi, nhưng không sửa nguyên nhân. Nhiều cờ cũ làm tăng số nhánh cần kiểm thử; khi chức năng đã ổn định, cần xóa cờ và mã không còn dùng. Cờ không thay thế xác thực hay phân quyền.

## Ví dụ

Nhóm thêm bộ lọc lịch mới. Cờ ban đầu tắt. Sau kiểm thử, nhóm bật cho 5 người thử nghiệm; nếu lỗi tăng, tắt cờ. Nếu ổn định qua các mốc kiểm tra, nhóm mở rộng rồi xóa cờ trong một thay đổi sau.

## Luyện tập

Một tính năng mới làm ứng dụng chậm hơn ở nhóm thử nghiệm. Nêu ba bước xử lý có kiểm soát.

## Đáp án gợi ý

Tắt cờ để giảm ảnh hưởng; ghi lại phạm vi và số liệu lỗi/tốc độ; điều tra nguyên nhân, sửa và thử lại trước khi bật lại.

