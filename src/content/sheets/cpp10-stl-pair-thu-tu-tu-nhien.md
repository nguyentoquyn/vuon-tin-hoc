---
title: "Tra nhanh – C++17 – Ghép hai giá trị bằng std::pair"
summary: "Lưu một cặp trường liên quan và hiểu thứ tự từ điển mặc định."
grades: [10]
topic: "C++17 · pair và tuple"
keywords: ["C++17", "STL", "pair", "thứ tự từ điển", "record"]
lesson: "cpp10-stl-pair-thu-tu-tu-nhien"
---

## Ghi nhớ
- pair<A, B> lưu hai giá trị trong first và second.
- Thứ tự mặc định là từ điển.
- So first trước; chỉ so second khi first tương đương.
- So sánh pair có thể gọi first hai chiều rồi second, tối đa ba phép <.
- Tạo và truy cập cặp O(1) nếu kiểu thành phần O(1).
- Logic thứ tự khác cần comparator riêng.

Ôn [bài ghép hai giá trị bằng std::pair](/bai-hoc/cpp10-stl-pair-thu-tu-tu-nhien/).
