---
title: "Tra nhanh – Nén ký tự lặp liên tiếp"
summary: "Duyệt một lượt, chốt nhóm ký tự khi gặp ký tự mới và lưu số lần lặp."
grades: [8]
topic: "Thuật toán xử lý chuỗi"
keywords: ["lớp 8", "chuỗi", "nén", "ký tự lặp"]
lesson: "nen-chuoi-ma-do-dai"
---

## Mẫu xử lý

1. Khởi tạo nhóm đầu từ ký tự thứ nhất, số lượng bằng 1.
2. Nếu ký tự kế tiếp giống nhóm hiện tại, tăng số lượng.
3. Nếu khác, lưu `(ký_tự, số_lượng)` rồi mở nhóm mới.
4. Sau vòng lặp, nhớ lưu nhóm cuối.

Ví dụ `aaabbc` → `[('a', 3), ('b', 2), ('c', 1)]`. Chỉ gom các ký tự **liền nhau**; đây là minh họa thuật toán, không phải mã hóa bảo mật.

Ôn [bài Nén các ký tự lặp liên tiếp](/bai-hoc/nen-chuoi-ma-do-dai/).
