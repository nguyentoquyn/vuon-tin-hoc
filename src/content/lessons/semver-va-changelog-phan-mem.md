---
title: "Ghi phiên bản phần mềm theo SemVer"
summary: "Dùng major, minor và patch để báo rõ mức độ thay đổi của một gói phần mềm."
grades: [10]
topic: "Quản lý phiên bản phát hành"
keywords: ["lớp 10","SemVer","phiên bản","changelog","phát hành"]
---

## Mục tiêu

- Đọc phiên bản theo dạng major.minor.patch.
- Chọn mức tăng phiên bản theo mức độ tương thích của thay đổi.
- Ghi một mục changelog ngắn giúp người dùng biết điều gì đã đổi.

## Giải thích

Semantic Versioning (SemVer) dùng ba phần số như 2.4.1. Với một thư viện đã công bố giao diện, **major** tăng khi có thay đổi không tương thích; **minor** tăng khi thêm chức năng mà vẫn giữ cách dùng cũ; **patch** tăng khi sửa lỗi mà không đổi giao diện công khai.

Changelog ghi những thay đổi quan trọng theo phiên bản, nhất là thay đổi ảnh hưởng người dùng. Quy tắc phiên bản là cam kết của nhóm, không phải bằng chứng phần mềm không có lỗi. Nếu dự án còn thử nghiệm, nhóm cần nói rõ trạng thái đó thay vì hứa tương thích như một sản phẩm ổn định.

## Ví dụ

Gói thư viện đang ở phiên bản 2.4.1:
- Sửa lỗi làm tròn mà không đổi cách gọi hàm → 2.4.2.
- Thêm hàm tùy chọn mới, giữ nguyên hàm cũ → 2.5.0.
- Đổi tên hàm mà người dùng phải sửa mã → 3.0.0.

## Luyện tập

Một bản phát hành chỉ sửa thông báo lỗi chính tả; một bản khác đổi kiểu kết quả của hàm công khai. Chọn phần nào của phiên bản cần tăng cho từng trường hợp.

## Đáp án gợi ý

Sửa thông báo không đổi giao diện thường tăng patch. Đổi kiểu kết quả có thể làm mã cũ hỏng nên cần đánh giá như thay đổi không tương thích và tăng major.

