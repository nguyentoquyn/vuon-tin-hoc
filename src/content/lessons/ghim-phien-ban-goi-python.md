---
title: "Ghim phiên bản thư viện để tái tạo dự án"
summary: "Phân biệt danh sách phụ thuộc với lockfile để cài lại đúng các phiên bản thư viện."
grades: [11]
topic: "Kĩ thuật lập trình: quản lý phụ thuộc"
keywords: ["lớp 11", "Python", "thư viện", "phụ thuộc", "lockfile", "tái tạo môi trường"]
---

## Sau bài này

- Phân biệt thư viện dự án gọi trực tiếp với thư viện phụ thuộc được cài kèm.
- Giải thích manifest và lockfile lưu thông tin khác nhau.
- Chọn cách cập nhật thư viện có thể kiểm tra và lặp lại.

## Vì sao ghi rõ phiên bản?

Một chương trình có thể dùng thư viện bên ngoài. Nếu chỉ ghi “cài thư viện A”, hôm nay máy này có thể cài bản mới nhất còn máy khác cài bản cũ hơn. Một thay đổi nhỏ trong thư viện có thể làm hành vi hoặc giao diện chương trình đổi theo.

**Manifest** là tệp mô tả những thư viện mà dự án cần trực tiếp và các giới hạn phiên bản cho phép. Ví dụ:

```text
thu_vien_ve >= 2.0, < 3.0
thu_vien_doc_du_lieu >= 1.4, < 2.0
```

Thư viện A có thể cần thêm thư viện B; B lại có thể cần thư viện C. Các gói được cài gián tiếp như vậy gọi là phụ thuộc bắc cầu. **Lockfile** ghi lại kết quả đã phân giải: phiên bản cụ thể của các thư viện liên quan để máy khác có thể dựng lại môi trường gần như giống hệt.

Manifest trả lời “dự án cho phép dùng những thư viện nào?”. Lockfile trả lời “lần dựng đã chọn chính xác phiên bản nào?”. Tên và cách tạo lockfile phụ thuộc công cụ quản lý gói của dự án; không nên tự đoán cú pháp hoặc sửa nội dung lockfile bằng tay.

Với ứng dụng cần chạy ổn định, thường lưu cả hai tệp cùng mã nguồn. Khi cập nhật, hãy chủ động chạy công cụ cập nhật, đọc những phiên bản thay đổi, rồi chạy lại các kiểm tra liên quan. Không cập nhật mọi gói ngay trước buổi trình diễn nếu chưa thử lại.

Lockfile giúp lặp lại việc cài đặt, nhưng không tự làm thư viện an toàn hay tương thích với mọi hệ điều hành. Chỉ lấy gói từ nguồn đáng tin cậy và cập nhật bản sửa lỗi bảo mật theo kế hoạch.

## Luyện tập: chuyển dự án sang máy khác

Một dự án dùng hai thư viện trực tiếp. Danh sách cho biết khoảng phiên bản được chấp nhận; lockfile ghi phiên bản chính xác của hai thư viện đó cùng các gói phụ thuộc được cài kèm.

1. Tệp nào giúp người đọc biết dự án cần chức năng gì?
2. Tệp nào giúp cài lại cùng kết quả đã chọn?
3. Vì sao không nên xóa lockfile rồi cài bản mới nhất ngay trước khi chia sẻ?

### Đáp án gợi ý

1. Manifest mô tả các phụ thuộc trực tiếp và khoảng phiên bản được chấp nhận.
2. Lockfile ghi kết quả phân giải phiên bản cụ thể, gồm cả phụ thuộc bắc cầu.
3. Bản mới có thể đổi hành vi hoặc không tương thích; cần cập nhật có chủ đích và kiểm tra lại.
