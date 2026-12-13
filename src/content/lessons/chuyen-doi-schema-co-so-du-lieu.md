---
title: "Thay đổi cấu trúc cơ sở dữ liệu bằng migration"
summary: "Quản lý thay đổi bảng có kế hoạch để ứng dụng và dữ liệu tiếp tục tương thích."
grades: [11]
topic: "Bảo trì và phát triển cơ sở dữ liệu"
keywords: ["lớp 11", "database migration", "schema", "cơ sở dữ liệu"]
---

## Sau bài này

- Giải thích migration là một thay đổi schema có phiên bản.
- Sắp xếp các bước thêm cột an toàn khi dữ liệu đang có.
- Nêu vai trò sao lưu, kiểm tra và kế hoạch quay lui.

## Thay đổi theo từng bước

Ứng dụng và cơ sở dữ liệu cùng dựa vào tên bảng, cột và ràng buộc. Đổi cấu trúc đột ngột có thể làm phiên bản ứng dụng cũ không chạy. **Migration** ghi lại các thay đổi theo thứ tự để môi trường phát triển, kiểm thử và sử dụng có thể áp dụng nhất quán.

Ví dụ muốn thêm cột `ghi_chu` cho hồ sơ, có thể thêm cột cho phép `NULL`, cập nhật ứng dụng hỗ trợ cả bản cũ và bản mới, điền dữ liệu nếu cần, rồi mới thêm ràng buộc chặt hơn. Trước khi thay đổi thật, cần sao lưu, thử trên dữ liệu giả và có kế hoạch khôi phục.

```text
1. Tạo migration có mã/phiên bản.
2. Thử áp dụng trên bản sao dữ liệu.
3. Kiểm tra ứng dụng cũ và mới tương thích.
4. Sao lưu rồi mới áp dụng vào môi trường được phép.
5. Theo dõi kết quả và biết cách quay lui.
```

Migration không tự bảo đảm dữ liệu đúng; cần kiểm tra khóa, ràng buộc và các bản ghi sau khi chuyển đổi.

## Tự luyện

Vì sao nên thử migration trên bản sao dữ liệu trước khi áp dụng vào hệ thống quan trọng?

### Đáp án gợi ý

Để phát hiện lỗi và kiểm tra tác động mà không làm hỏng dữ liệu đang được sử dụng; bản sao cũng giúp chuẩn bị cách khôi phục.
