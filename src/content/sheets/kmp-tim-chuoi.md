---
title: "Tra nhanh – Tìm chuỗi con bằng KMP"
summary: "Dùng bảng tiền tố để giữ lại phần mẫu đã khớp khi tìm chuỗi con."
grades: [11]
topic: "Thuật toán tìm kiếm chuỗi"
keywords: ["lớp 11", "KMP", "LPS", "chuỗi"]
lesson: "kmp-tim-chuoi"
---

## Quy tắc

- `lps[i]`: độ dài tiền tố dài nhất của `mau[:i+1]`, đồng thời là hậu tố thực sự.
- Khớp ký tự: tăng vị trí văn bản và vị trí trong mẫu.
- Lệch khi `j > 0`: đặt `j = lps[j-1]`; không lùi văn bản.
- Khớp đủ mẫu: ghi `vi_tri - do_dai_mau`, rồi tiếp tục từ `lps` để tìm phần chồng lấp.
- Thời gian `O(n+m)`, bộ nhớ `O(m)`.

`mau = "aba"` → `lps = [0, 0, 1]`. Ôn [bài Tìm chuỗi con nhanh bằng KMP](/bai-hoc/kmp-tim-chuoi/).
