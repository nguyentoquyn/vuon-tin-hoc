---
title: "Kiểm tra và thu hồi phiên ứng dụng trên hai thiết bị"
summary: "Theo dõi phiên của từng thiết bị và xác nhận phiên được chọn đã hết hiệu lực ở dịch vụ."
grades: [10]
topic: "Quản lý phiên đăng nhập của ứng dụng"
keywords: ["lớp 10", "phiên đăng nhập", "đăng xuất", "thu hồi phiên", "thiết bị"]
---

## Mục tiêu

- Phân biệt đóng ứng dụng, đăng xuất trên một thiết bị và thu hồi một phiên từ xa.
- Đối chiếu thiết bị và thời điểm để chọn đúng phiên cần kết thúc.
- Kiểm tra lại kết quả bằng một yêu cầu mới tới dịch vụ.

## Giải thích

Khi cùng tài khoản dùng trên hai thiết bị, dịch vụ có thể cấp cho mỗi thiết bị một phiên riêng. Đóng cửa sổ chỉ dừng phần giao diện đang hiển thị. Đăng xuất trong ứng dụng kết thúc phiên dùng ở thiết bị đó theo thiết kế dịch vụ. Nếu dịch vụ có danh sách phiên, người dùng có thể chọn thu hồi một phiên khác từ xa. Dịch vụ kiểm tra trạng thái phiên mỗi khi nhận yêu cầu cần đăng nhập.

Trong danh sách phiên, đối chiếu tên thiết bị, thời điểm hoạt động hoặc thông tin mô tả có sẵn. Làm mới danh sách và kiểm tra trên thiết bị thử được phép dùng. Màn hình đang hiển thị từ trước có thể còn giữ dữ liệu đã tải. Một yêu cầu mới giúp xác nhận dịch vụ đã ngừng chấp nhận phiên.

## Ví dụ

Ứng dụng đọc bản tin đang có phiên `MT` trên máy tính và `MB` trên máy bảng. Người dùng đóng rồi mở lại ứng dụng trên máy bảng. Lượt tải bản tin mới vẫn thành công qua `MB`. Sau đó, từ trang quản lý trên máy tính, họ chọn thu hồi đúng `MB`.

| Thao tác tiếp theo | Máy tính `MT` | Máy bảng `MB` |
| --- | --- | --- |
| Yêu cầu tải một bản tin mới sau thu hồi | Vẫn tải được | Dịch vụ yêu cầu đăng nhập lại |

Trong mô hình này, thu hồi một phiên giữ phiên còn lại có hiệu lực.

## Luyện tập

1. Máy bảng vẫn hiện bài cũ sau thu hồi, nhưng tải bản tin mới yêu cầu đăng nhập. Dấu hiệu nào xác nhận phiên đã mất hiệu lực?
2. Danh sách có hai phiên ghi cùng “máy bảng”. Cần đối chiếu gì trước khi chọn một phiên?

## Đáp án gợi ý

1. Yêu cầu mới bị dịch vụ yêu cầu đăng nhập lại. Bài cũ có thể là phần dữ liệu đã tải trước đó.
2. Xem giờ hoạt động gần nhất và thông tin thiết bị có sẵn. Nếu hai mục vẫn chưa phân biệt được, tra xác nhận qua quy trình của dịch vụ trước khi chọn.

Xem [cheatsheet của bài](/cheatsheet/kiem-tra-va-thu-hoi-phien-tren-hai-thiet-bi/).
