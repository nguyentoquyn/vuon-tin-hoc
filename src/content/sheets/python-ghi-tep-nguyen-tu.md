---
title: "Tra nhanh – Ghi tệp Python theo cách giảm nguy cơ lưu dở"
summary: "Ghi xong vào tệp tạm trước khi thay thế tệp chính."
grades: [10]
topic: "Ghi tệp an toàn và thay thế nguyên tử"
keywords: ["lớp 10","Python","ghi tệp","os.replace","tính nguyên tử"]
lesson: "python-ghi-tep-nguyen-tu"
---

## Tra nhanh

1. Ghi đè trực tiếp có thể để lại tệp thiếu nếu chương trình dừng giữa chừng.
2. Tạo tệp tạm trong cùng thư mục với tệp đích.
3. Ghi đầy đủ rồi đóng tệp tạm trước khi thay thế.
4. Dùng thao tác thay thế tên như os.replace.
5. Nếu bước ghi thất bại, giữ tệp chính và dọn tệp tạm.
6. Thay thế nguyên tử không tự bảo đảm độ bền sau mất điện.

## Ví dụ

Ghi score mới vào tệp tạm, đóng nó, rồi thay score.json; không thay nếu ghi lỗi.

Ôn [bài Ghi tệp Python theo cách giảm nguy cơ lưu dở](/bai-hoc/python-ghi-tep-nguyen-tu/).

