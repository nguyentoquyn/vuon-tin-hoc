---
title: "Thiết kế biểu mẫu chỉ thu thập dữ liệu cần thiết"
summary: "Chọn trường dữ liệu theo mục đích, giới hạn người xem và xác định lúc kết thúc lưu trữ."
grades: [10]
topic: "Bảo vệ dữ liệu cá nhân: thiết kế thu thập dữ liệu"
keywords: ["lớp 10", "tối thiểu hóa dữ liệu", "quyền riêng tư", "biểu mẫu", "dữ liệu cá nhân"]
---

## Sau bài này

- Giải thích một trường dữ liệu giúp hoàn thành phần việc cụ thể nào.
- Đề xuất biểu mẫu thu thập ít dữ liệu cá nhân hơn mà vẫn đủ dùng.
- Xác định ai cần xem dữ liệu gốc và khi nào có thể xóa bản ghi.

## Bắt đầu từ mục đích của biểu mẫu

**Tối thiểu hóa dữ liệu** là thu thập và giữ lượng dữ liệu đủ cho mục đích đã nêu. Khi thiết kế, viết một câu mô tả việc biểu mẫu phải giúp nhóm thực hiện. Với mỗi trường, hỏi ai cần giá trị này, để làm việc gì và có thể dùng thông tin ít riêng tư hơn không.

Trường tùy chọn vẫn thu thập dữ liệu khi người dùng điền. Nếu một câu hỏi chưa phục vụ mục đích rõ ràng, bỏ nó khỏi thiết kế. Phần đầu biểu mẫu nên cho người điền biết nhóm sẽ dùng câu trả lời vào việc gì và ai có thể xem.

## Ví dụ xếp ca trực gian hàng

Câu lạc bộ cần xếp một ca cho mỗi nhóm và liên hệ khi đổi lịch. Nhà trường đã cấp cho mỗi nhóm một mã và một địa chỉ liên hệ qua trường.

| Trường được đề xuất | Quyết định | Lý do |
| --- | --- | --- |
| Mã nhóm | Giữ | Xác định nhóm cần xếp ca |
| Các ca có thể tham gia | Giữ | Chọn ca phù hợp cho mỗi nhóm |
| Địa chỉ liên hệ qua trường | Dùng danh sách liên hệ sẵn có do người phụ trách quản lí | Tổ chức có thể gửi thông báo mà tránh thu thêm số cá nhân |
| Ngày sinh, địa chỉ nhà và số điện thoại của từng thành viên | Bỏ | Mã nhóm, ca rảnh và kênh liên hệ đã đủ để xếp lịch và báo đổi ca |

Người xếp ca cần danh sách đăng ký. Các nhóm chỉ cần xem lịch đã chốt gồm mã nhóm và ca trực. Khi sự kiện kết thúc, người tổ chức kiểm tra mục đích còn lại và xóa các bản đăng ký đã hết hạn theo thời hạn đã thông báo. Nếu cần báo cáo hoạt động, có thể lưu tổng số nhóm theo từng ca.

Mã nhóm vẫn có thể liên kết với thành viên qua danh sách của trường, nên cần giới hạn quyền xem bản gốc. Trong bài thực hành thiết kế, em có thể kiểm tra biểu mẫu bằng mã và ca trực giả.

## Luyện tập

Thư viện mở một buổi hướng dẫn đóng bìa sách. Nhân viên cần giữ chỗ theo nhóm và chuẩn bị mỗi người một bộ vật liệu. Trường đã có kênh thông báo đến từng nhóm. Bản nháp hỏi mã nhóm, số người, ngày sinh của từng bạn và địa chỉ nhà.

1. Em giữ trường nào và bỏ trường nào? Giải thích theo mục đích.
2. Người chuẩn bị vật liệu cần xem bản đăng ký chi tiết hay một bản tổng hợp nào?
3. Khi buổi hướng dẫn đã kết thúc và đã xử lí xong thay đổi, có thể giữ dữ liệu nào cho báo cáo số người tham gia?

### Đáp án gợi ý

1. Giữ mã nhóm để đặt chỗ và số người để tính số bộ. Bỏ ngày sinh và địa chỉ nhà vì mã nhóm, số người và kênh liên hệ của trường đủ cho công việc.
2. Nếu chỉ chuẩn bị chung một loại bộ, tổng số người là đủ. Người kiểm tra chỗ có thể cần mã nhóm và số người của từng nhóm.
3. Có thể giữ số người tham gia đã tổng hợp và xóa bản đăng ký chi tiết khi hết thời hạn lưu.
