---
title: "Tra nhanh – Phụ thuộc và lockfile"
summary: "Ghi thư viện cần dùng trong manifest và phiên bản chính xác đã chọn trong lockfile."
grades: [11]
topic: "Kĩ thuật lập trình: quản lý phụ thuộc"
keywords: ["lớp 11", "Python", "dependency", "manifest", "lockfile"]
lesson: "ghim-phien-ban-goi-python"
---

## Hai tệp, hai câu hỏi

- **Manifest:** dự án cần thư viện nào? Cho phép khoảng phiên bản nào?
- **Lockfile:** công cụ đã chọn chính xác phiên bản nào, kể cả gói phụ thuộc bắc cầu?

```text
manifest: thu_vien_ve >= 2, < 3
lockfile: thu_vien_ve 2.4.1; phu_thuoc_x 1.8.0; ...
```

- Lưu cả hai cùng dự án nếu công cụ hỗ trợ.
- Không tự sửa lockfile bằng tay; cập nhật qua công cụ của dự án.
- Đọc thay đổi và chạy lại kiểm tra sau khi nâng phiên bản.
- Lockfile giúp lặp lại cài đặt, không chứng minh thư viện an toàn.

Ôn [bài Ghim phiên bản thư viện để tái tạo dự án](/bai-hoc/ghim-phien-ban-goi-python/).
