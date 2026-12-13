---
title: "Nhật ký hệ thống tệp giúp phục hồi sau gián đoạn"
summary: "Theo dõi cách ghi lại thay đổi để hệ thống tệp khôi phục trạng thái nhất quán."
grades: [11]
topic: "Hệ điều hành: nhật ký hệ thống tệp"
keywords: ["lớp 11", "hệ thống tệp", "journaling", "nhật ký", "phục hồi"]
---

## Mục tiêu

1. Nêu mục đích của nhật ký trước khi cập nhật cấu trúc tệp.
2. Mô tả kiểm tra hoặc áp dụng lại giao dịch còn dang dở khi khởi động.
3. Phân biệt nhật ký phục hồi với bản sao lưu dữ liệu.

## Kiến thức

Khi tạo, đổi tên hoặc xóa tệp, hệ thống có thể phải cập nhật nhiều cấu trúc như thư mục và thông tin lưu trữ. Nếu mất điện giữa chừng, một phần thay đổi có thể đã ghi còn phần khác chưa ghi. Hệ thống tệp có nhật ký ghi trước các thao tác dự định hoặc thông tin khôi phục; sau khi khởi động, nó kiểm tra giao dịch hoàn tất và phục hồi trạng thái theo quy tắc. Nhật ký giúp bảo vệ tính nhất quán của cấu trúc, nhưng không giữ lại mọi phiên bản cũ như bản sao lưu.

## Ví dụ

Khi đổi tên bang.txt thành lop.txt, hệ thống phải cập nhật mục tên trong thư mục. Nếu máy tắt giữa thao tác, nhật ký có thể cho biết giao dịch đã hoàn thành hay cần hoàn tác để thư mục không trỏ tới nửa trạng thái.

## Luyện tập

1. Máy tắt giữa lúc đổi tên tệp. Nhật ký có thể giúp gì khi khởi động lại?
2. Tệp bị xóa nhầm hôm qua có chắc khôi phục được chỉ nhờ journaling không?

### Đáp án gợi ý

1. Giúp hoàn tất hoặc hoàn tác thay đổi dang dở để cấu trúc thư mục nhất quán.
2. Không; cần bản sao lưu hoặc cơ chế lưu phiên bản để khôi phục nội dung cũ.

Xem [cheatsheet của bài](/cheatsheet/nhat-ky-he-thong-tep-sau-mat-dien/).

