---
title: "Tra nhanh – Inlining hàm"
summary: "Nhớ lợi ích giảm chi phí gọi và rủi ro tăng kích thước mã."
grades: [12]
topic: "Tối ưu lời gọi hàm trong chương trình"
keywords: ["lớp 12", "inlining", "compiler", "tối ưu"]
lesson: "noi-ham-va-danh-doi-ma-chuong-trinh"
---

## Tra cứu nhanh

- Inlining thay lời gọi bằng thân hàm tại vị trí gọi.
- Hàm nhỏ được gọi nhiều có thể giảm chi phí gọi và trả về.
- Mã được chèn nhiều nơi có thể làm chương trình lớn hơn.
- Kích thước mã lớn có thể gây bất lợi cho bộ nhớ đệm lệnh.
- Tránh đổi số lần thực hiện hoặc thứ tự tác dụng phụ.
- Trình biên dịch có thể quyết định không inline hàm không phù hợp.

Ôn [bài học](/bai-hoc/noi-ham-va-danh-doi-ma-chuong-trinh/).
