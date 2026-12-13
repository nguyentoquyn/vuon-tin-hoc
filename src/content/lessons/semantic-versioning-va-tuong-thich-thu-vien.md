---
title: "Đọc phiên bản thư viện theo quy tắc semver"
summary: "Phân biệt thay đổi tương thích, thêm tính năng và sửa lỗi qua major, minor, patch."
grades: [11]
topic: "Quản lý phiên bản phần mềm"
keywords: ["lớp 11", "semantic versioning", "major", "minor", "patch", "thư viện"]
---

## Mục tiêu

1. Đọc số phiên bản dạng MAJOR.MINOR.PATCH.
2. Liên hệ major với thay đổi phá tương thích, minor với tính năng tương thích và patch với sửa lỗi.
3. Không xem số phiên bản là bảo đảm tuyệt đối nếu dự án không tuân thủ quy ước.

## Kiến thức

SemVer biểu diễn phiên bản phát hành theo dạng MAJOR.MINOR.PATCH. Trong quy ước phổ biến cho API ổn định, tăng MAJOR báo thay đổi có thể phá tương thích; tăng MINOR thêm tính năng tương thích ngược; tăng PATCH sửa lỗi mà không đổi giao diện công khai. Dự án cần nêu rõ phần nào là API công khai và tuân theo quy ước. Nhãn phiên bản đơn lẻ không bảo đảm mọi gói đều tuân thủ, nhất là trước bản 1.0.

## Ví dụ

Thư viện từ 2.4.1 lên 2.4.2 báo một bản sửa nhỏ theo quy ước; 2.5.0 có thể thêm hàm tương thích; 3.0.0 báo khả năng có thay đổi cần người dùng cập nhật mã.

## Luyện tập

1. Trong quy ước trên, phiên bản 1.7.3 lên 1.8.0 thường biểu thị loại thay đổi nào?
2. SemVer có bảo đảm mọi nhà phát triển đều giữ tương thích đúng quy tắc không?

### Đáp án gợi ý

1. Thêm tính năng tương thích ngược hoặc thay đổi MINOR.
2. Không; dự án phải công bố và thực hiện quy ước của mình.

Xem [cheatsheet của bài](/cheatsheet/semantic-versioning-va-tuong-thich-thu-vien/).

