---
title: "Phân biệt chế độ người dùng và chế độ nhân"
summary: "Hiểu vì sao chương trình thường yêu cầu hệ điều hành thực hiện thao tác đặc quyền."
grades: [11]
topic: "Hệ điều hành: chế độ thực thi và quyền"
keywords: ["lớp 11", "user mode", "kernel mode", "hệ điều hành", "system call"]
---

## Mục tiêu

1. Mô tả chế độ người dùng hạn chế lệnh đặc quyền.
2. Giải thích lời gọi hệ thống chuyển yêu cầu tới nhân hệ điều hành.
3. Nêu cách kiểm tra quyền trước khi thao tác trên tài nguyên.

## Kiến thức

Bộ xử lý có thể chạy với mức quyền khác nhau. Ứng dụng thông thường chạy ở chế độ người dùng, nơi một số lệnh truy cập phần cứng hoặc đổi bảng bộ nhớ bị cấm. Khi cần đọc tệp, gửi dữ liệu mạng hay xin thêm bộ nhớ, chương trình gọi giao diện hệ thống; nhân kiểm tra yêu cầu rồi thực hiện thao tác được phép ở chế độ đặc quyền. Việc chuyển chế độ không có nghĩa mọi yêu cầu đều được chấp nhận: quyền của người dùng và trạng thái hệ thống vẫn phải được kiểm tra.

## Ví dụ

Ứng dụng xin mở /lop/diem.csv. Nó gửi lời gọi đọc tệp; nhân hệ điều hành kiểm tra quyền đọc của tiến trình rồi trả dữ liệu hoặc lỗi. Ứng dụng không tự đọc trực tiếp mọi vùng đĩa tùy ý.

## Luyện tập

1. Vì sao ứng dụng không nên tự chạy mọi lệnh phần cứng đặc quyền?
2. Nếu người dùng không có quyền đọc tệp, lời gọi hệ thống nên làm gì?

### Đáp án gợi ý

1. Một lỗi hoặc chương trình độc hại có thể làm hỏng dữ liệu hay chiếm tài nguyên của toàn hệ thống.
2. Từ chối và trả lỗi thay vì cung cấp nội dung tệp.

Xem [cheatsheet của bài](/cheatsheet/che-do-nguoi-dung-va-che-do-nhan-he-dieu-hanh/).

