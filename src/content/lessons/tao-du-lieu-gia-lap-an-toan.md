---
title: "Tạo dữ liệu giả lập an toàn cho dự án"
summary: "Dùng ví dụ nhân tạo có cấu trúc giống dữ liệu thật mà không lấy thông tin của bạn bè."
grades: [8]
topic: "Dữ liệu thử nghiệm bảo vệ quyền riêng tư"
keywords: ["lớp 8", "dữ liệu giả lập", "quyền riêng tư", "kiểm thử"]
---

## Sau bài này

- Phân biệt dữ liệu thật với dữ liệu giả lập.
- Tạo mẫu dữ liệu hư cấu để thử biểu đồ hoặc chương trình.
- Kiểm tra dữ liệu giả lập không chứa thông tin cá nhân thật.

## Thử chương trình mà không dùng hồ sơ thật

Khi kiểm tra ứng dụng hoặc biểu đồ, không nhất thiết phải lấy tên, ngày sinh hay điểm thật của học sinh. Có thể tạo dữ liệu giả lập có cùng kiểu trường nhưng dùng mã rõ là kiểm thử, như `TEST01`, và giá trị ví dụ do nhóm tự đặt.

```text
ma_thu,so_sach_muon
TEST01,2
TEST02,0
TEST03,4
```

Dữ liệu giả lập phải thể hiện các trường hợp cần thử, như giá trị 0, nhiều sách hoặc ô thiếu. Không lấy danh sách thật rồi chỉ đổi tên; ngày tháng, trường lớp hoặc chi tiết khác vẫn có thể nhận diện người. Ghi rõ dữ liệu là hư cấu để không ai hiểu nhầm kết quả là khảo sát thật.

## Thực hành

Nhóm làm ứng dụng theo dõi số bước đọc sách. Nêu ba dòng dữ liệu giả lập có thể dùng để thử và một cách tránh nhầm chúng với dữ liệu thật.

### Đáp án gợi ý

Ví dụ `TEST01, 1`, `TEST02, 0`, `TEST03, 5`. Dùng mã thử hiển thị rõ và ghi chú toàn bộ bảng là dữ liệu hư cấu; không sao chép tên hay số liệu của bạn bè.
