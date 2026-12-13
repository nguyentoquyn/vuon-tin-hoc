---
title: "Tách bước biên dịch, liên kết và nạp chương trình"
summary: "Lần theo mã nguồn, tệp đối tượng, chương trình đã liên kết và thời điểm nạp để chạy."
grades: [12]
topic: "Các giai đoạn tạo và chạy chương trình"
keywords: ["lớp 12", "compiler", "linker", "loader", "tệp đối tượng"]
---

## Mục tiêu

- Phân biệt công việc dịch một đơn vị mã với việc ghép các đơn vị thành chương trình.
- Nhận biết lỗi biên dịch khác lỗi liên kết và lỗi lúc nạp.
- Xác định thông tin nào có thể chỉ được giải quyết khi chương trình bắt đầu chạy.

## Ba giai đoạn, ba câu hỏi

Trình biên dịch kiểm tra và chuyển mã nguồn của một đơn vị thành dạng máy hoặc tệp đối tượng. Bộ liên kết ghép các tệp đối tượng với thư viện và giải quyết ký hiệu, chẳng hạn hàm được khai báo ở nơi khác. Bộ nạp của hệ điều hành chuẩn bị chương trình trong bộ nhớ, ánh xạ các phần cần thiết và chuyển quyền thực thi.

Một tên hàm chưa được định nghĩa có thể qua bước biên dịch nếu chỉ có khai báo, nhưng bộ liên kết không tìm được phần cài đặt. Một thư viện dùng chung bị thiếu có thể chỉ bị phát hiện lúc nạp. Công cụ và định dạng cụ thể khác nhau giữa hệ điều hành.

## Ví dụ

Tệp giao diện khai báo hàm tinh_tong; module A gọi hàm, module B cài đặt hàm. Trình biên dịch tạo hai tệp đối tượng. Bộ liên kết ghép chúng và tìm được ký hiệu tinh_tong. Khi chạy, bộ nạp ánh xạ chương trình và các thư viện dùng chung vào bộ nhớ.

## Luyện tập

1. Mã nguồn gọi một hàm đã khai báo nhưng không có tệp nào cài đặt hàm. Giai đoạn nào thường báo lỗi?
2. Một thư viện dùng chung được chương trình cần tới nhưng không có trên máy. Lỗi có thể xuất hiện khi nào?

## Đáp án gợi ý

1. Bộ liên kết thường báo không tìm được định nghĩa của ký hiệu.
2. Bộ nạp có thể báo thiếu thư viện lúc khởi chạy.

Xem [cheatsheet của bài](/cheatsheet/buoc-bien-dich-lien-ket-nap/).
