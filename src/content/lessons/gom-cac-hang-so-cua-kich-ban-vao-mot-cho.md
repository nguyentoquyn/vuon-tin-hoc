---
title: "Đặt tên cho các hằng số trong kịch bản"
summary: "Gom giá trị cấu hình cố định để dễ đổi luật và phân biệt với giá trị đang thay đổi khi chạy."
grades: [8]
topic: "Hằng số cấu hình trong lập trình trực quan"
keywords: ["lớp 8","hằng số","cấu hình","luật chơi"]
---

## Sau bài này

- Phân biệt giá trị dùng làm luật với trạng thái thay đổi khi chạy.
- Thay số lặp lại trong nhiều phép kiểm tra bằng một tên hằng dùng chung.

## Đặt tên theo vai trò của con số

Một hằng số là giá trị được giữ cố định trong một lần chạy. Trong mô hình lập trình trực quan chưa có kiểu hằng riêng, em có thể tạo biến mang tên quy ước như `GIOI_HAN_CHIEU_CAO`, đặt giá trị một lần lúc chuẩn bị rồi dùng nó như hằng. Các biến như `chieu_cao_hien_tai` vẫn cập nhật khi chương trình chạy.

Trước khi gom hai số bằng nhau, hỏi chúng có biểu diễn cùng một luật không. Giới hạn chiều cao 120 và mức âm lượng 120 tình cờ bằng số nhưng dùng cho hai mục đích. Đặt tên riêng để có thể đổi từng quy tắc.

## Ví dụ

Trong mô phỏng thang nâng, ba khối đều kiểm tra chiều cao 90. Đặt `TRAN_THANG ← 90` khi khởi tạo. Dùng `TRAN_THANG` trong kiểm tra nút tăng, trong hiển thị giới hạn và trong bản mô phỏng. Khi đổi trần lên 95, sửa một chỗ.

## Tự luyện

1. Một chương trình có 6 vạch trên thước, 6 phiếu ban đầu và thêm 6 vạch trong chế độ mở rộng. Chọn các tên hằng theo vai trò.
2. Trong ví dụ, `TRAN_THANG` và `chieu_cao_hien_tai` thay đổi vào thời điểm nào?

### Đáp án gợi ý

1. Có thể dùng `SO_VACH_MAC_DINH`, `PHIEU_BAN_DAU` và `VACH_THEM`. Hai số đếm vạch có vai trò khác nên giữ tên riêng.
2. `TRAN_THANG` được đặt một lần cho cấu hình, trước lần chạy. `chieu_cao_hien_tai` thay khi thang di chuyển.
