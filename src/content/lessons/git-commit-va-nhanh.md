---
title: "Lưu lịch sử dự án bằng Git"
summary: "Tạo các mốc thay đổi có ý nghĩa và dùng nhánh để thử tính năng mà không làm rối bản chính."
grades: [10]
topic: "Quy trình phát triển phần mềm"
keywords: ["lớp 10", "Git", "quản lý phiên bản", "commit", "nhánh", "hợp nhất"]
---

## Sau bài này

- Giải thích Git giúp theo dõi lịch sử dự án như thế nào.
- Phân biệt thư mục làm việc, vùng chuẩn bị và commit.
- Tạo nhánh cho một thay đổi rồi đưa thay đổi đó về nhánh chính.

## Mỗi commit là một mốc có thể xem lại

Khi sửa nhiều tệp, ta dễ quên mình đã thay đổi gì hoặc khó quay lại trạng thái trước đó. **Git** là hệ thống quản lý phiên bản: nó lưu lịch sử các mốc thay đổi của dự án trên máy, cho phép xem lại và so sánh chúng.

Có thể hình dung ba khu vực:

1. **Thư mục làm việc**: các tệp em đang sửa.
2. **Vùng chuẩn bị**: những thay đổi em chọn đưa vào mốc kế tiếp.
3. **Commit**: mốc đã lưu cùng thông điệp mô tả.

~~~text
git status
git add cau_hoi.py
git commit -m "Them cau hoi ve mang"
git log
~~~

Lệnh add đưa thay đổi của tệp vào vùng chuẩn bị; commit tạo mốc từ những thay đổi đã chọn. Commit nên mô tả một việc có ý nghĩa, ví dụ “Sửa cách chấm câu trả lời trống”, thay vì chỉ ghi “sửa”.

## Nhánh để thử thay đổi riêng

Nhánh là một dòng phát triển riêng trong lịch sử. Em có thể tạo nhánh cho tính năng mới, thử sửa và kiểm tra ở đó; nhánh chính vẫn giữ trạng thái ổn định trong lúc làm. Khi hoàn tất, **merge** hợp nhất lịch sử nhánh vào nhánh đang chọn.

~~~text
git switch -c them-goi-y
# sửa tệp, chạy chương trình, rồi tạo commit
git add .
git commit -m "Them goi y cho cau hoi"
git switch main
git merge them-goi-y
~~~

Nếu hai nhánh sửa cùng một đoạn theo cách không thể tự kết hợp, Git báo **xung đột hợp nhất**. Người làm cần mở tệp, chọn nội dung đúng, bỏ dấu đánh dấu xung đột rồi lưu và tạo commit hoàn tất. Không nên xóa cả một bên nếu chưa hiểu thay đổi đó làm gì.

Git lưu lịch sử thay đổi, nhưng commit chưa tự gửi bản sao lên máy chủ hay cho bạn khác xem. Việc chia sẻ từ xa là bước khác. Hãy tạo dự án thử nghiệm hoặc sao lưu trước khi chạy lệnh xóa hay ghi đè.

## Luyện tập

Em đang ở nhánh main. Hãy sắp xếp các thao tác để sửa lỗi trong một nhánh riêng, tạo mốc thay đổi rồi đưa nó về main: **git merge fix**, **git switch main**, **git switch -c fix**, **git add bai.py**, **git commit -m "Sua loi dau vao"**.

### Đáp án gợi ý

Tạo nhánh bằng **git switch -c fix**, sửa tệp, **git add bai.py**, **git commit -m "Sua loi dau vao"**, chuyển về **git switch main**, rồi **git merge fix**.
