---
title: "Tìm mục bằng bảng chỉ vị trí nhóm"
summary: "Dùng một bảng nhỏ để tìm đoạn có thể chứa khóa rồi kiểm tra các mục bên trong đoạn."
grades: [7]
topic: "Chỉ mục thưa trong tìm kiếm"
keywords: ["lớp 7","chỉ mục","nhóm khóa","tìm kiếm"]
---

## Sau bài này

- Lập bảng ghi khoảng vị trí cho mỗi nhóm khóa.
- Dùng bảng để thu hẹp phần danh sách cần dò.

## Tra cứu qua hai bước

Giả sử danh sách mã có nhiều tiền tố, chẳng hạn `A`, `B`, `C`, và tất cả mục cùng tiền tố nằm liền nhau. Ta có thể lập một bảng nhỏ ghi tiền tố, vị trí đầu và vị trí cuối từng nhóm. Bảng chỉ vị trí trỏ vào đoạn của danh sách, còn mã đầy đủ nằm ở danh sách chính.

Khi tìm, lấy tiền tố từ khóa, tra bảng chỉ vị trí rồi dò đoạn tương ứng. Nếu tiền tố vắng mặt, có thể báo không tìm thấy ngay. Nếu thứ tự danh sách đổi, cập nhật lại bảng để khoảng vị trí vẫn trỏ đúng đoạn.

## Ví dụ

Trong kho đạo cụ của trường, `A` chỉ mục 1–8, `B` chỉ mục 9–16 và `C` chỉ mục 17–21. Tìm `B-07` bằng cách dò mục 9–16. Bảng cho biết đoạn cần đọc, còn vị trí cụ thể của `B-07` phải xác định trong đoạn.

## Tự luyện

1. Có các nhóm `M: 1–4`, `N: 5–7`, `Q: 8–12`. Để tìm `Q-28`, cần đọc khoảng nào? Còn `P-06`?
2. Chèn một mục mới vào giữa nhóm M, trước vị trí 4 hiện tại. Cập nhật ba khoảng thế nào?

### Đáp án gợi ý

1. Chỉ dò từ vị trí 8 đến 12. Với `P-06`, có thể báo vắng vì bảng chỉ vị trí đầy đủ và chưa có nhóm P.
2. M kéo dài thành 1–5. N dịch thành 6–8 và Q dịch thành 9–13.
