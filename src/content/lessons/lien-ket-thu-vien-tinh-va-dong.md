---
title: "Liên kết thư viện tĩnh và thư viện dùng chung"
summary: "So sánh mã thư viện được ghép vào chương trình với phụ thuộc được nạp riêng khi chạy."
grades: [12]
topic: "Đóng gói và liên kết chương trình"
keywords: ["lớp 12", "static linking", "dynamic linking", "thư viện", "phụ thuộc"]
---

## Mục tiêu

- Mô tả khác biệt giữa ghép mã thư viện vào chương trình và nạp thư viện dùng chung.
- So sánh kích thước bản phát hành với yêu cầu môi trường lúc chạy.
- Nêu một rủi ro cập nhật hoặc tương thích của mỗi lựa chọn.

## Mã đi cùng chương trình hay thư viện được chia sẻ

Với liên kết tĩnh, phần mã thư viện cần thiết được đưa vào tệp chương trình khi liên kết. Bản phát hành có thể lớn hơn, nhưng không cần tìm đúng bản thư viện riêng ở mỗi máy. Với liên kết động, tệp chương trình tham chiếu tới thư viện dùng chung để nạp lúc chạy; nhiều chương trình có thể cùng dùng một thư viện trên máy.

Thư viện dùng chung giúp sửa một lỗi ở thư viện mà không cần ghép lại mọi chương trình, nhưng bản thay thế phải giữ giao diện tương thích và có mặt đúng nơi. Bản liên kết tĩnh mang bản mã riêng nên có thể tiếp tục chứa phiên bản cũ cho tới khi được xây dựng lại.

## Ví dụ

Hai công cụ nhỏ cùng dùng thư viện vẽ biểu đồ 20 MB. Liên kết tĩnh có thể đưa phần mã cần dùng vào từng tệp, làm hai tệp lớn hơn. Liên kết động có thể cài một bản thư viện chung, nhưng cả hai công cụ cần phiên bản tương thích khi chạy.

## Luyện tập

1. Chọn liên kết nào có thể làm tệp phát hành lớn hơn nhưng giảm phụ thuộc thư viện trên máy đích?
2. Sau khi cập nhật thư viện dùng chung, vì sao vẫn phải kiểm tra các chương trình đang dùng nó?

## Đáp án gợi ý

1. Liên kết tĩnh.
2. Phiên bản mới có thể đổi giao diện hoặc hành vi mà chương trình cũ dựa vào.

Xem [cheatsheet của bài](/cheatsheet/lien-ket-thu-vien-tinh-va-dong/).
