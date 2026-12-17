---
title: "Tra nhanh – Chuẩn hóa bảng quan hệ"
summary: "Tách dữ liệu lặp thành các bảng và nối bằng khóa chính, khóa ngoại."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "cơ sở dữ liệu", "chuẩn hóa", "khóa ngoại"]
lesson: "chuan-hoa-bang-quan-he"
---

## Khi tách bảng

1. Mỗi bảng mô tả một loại đối tượng.
2. Mỗi cột chứa một giá trị cho mỗi hàng.
3. Chọn khóa chính để nhận diện duy nhất một hàng.
4. Dùng khóa ngoại để liên kết bảng.
5. Với quan hệ nhiều-nhiều, tạo bảng nối có khóa ghép.

Ví dụ: `ThanhVien(ma_tv, ho_ten)`; `CauLacBo(ma_clb, ten_clb)`; `DangKy(ma_tv, ma_clb, ngay_dk)`. Cặp `(ma_tv, ma_clb)` có thể là khóa chính của bảng đăng ký.

Ôn [bài Chuẩn hóa bảng quan hệ](/bai-hoc/chuan-hoa-bang-quan-he/).
