---
title: "Tra nhanh – Đếm đường đi trên lưới"
summary: "Tính số đường tới mỗi ô từ ô phía trên và ô phía bên trái."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "quy hoạch động", "lưới", "đường đi"]
lesson: "quy-hoach-dong-duong-di-luoi"
---

## Trạng thái và chuyển

- `dp[r][c]`: số đường hợp lệ tới ô `(r, c)`.
- Ô tường: `dp[r][c] = 0`.
- Ô đầu mở: `dp[0][0] = 1`.
- Ô khác: `dp[r][c] = dp[r-1][c] + dp[r][c-1]`.
- Công thức giả sử chỉ đi phải và xuống; đổi luật đi thì đổi quan hệ chuyển.

**Tối ưu bộ nhớ:** xử lý từng hàng, giữ một mảng `dp` dài bằng số cột. Thời gian `O(h × w)`, bộ nhớ `O(w)`.

Ôn [bài Đếm đường đi trên lưới](/bai-hoc/quy-hoach-dong-duong-di-luoi/).
