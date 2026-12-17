---
title: "Dự đoán quy tắc CSS thắng"
summary: "Tin học 12 · Độ ưu tiên bộ chọn: Kết quả cascade phụ thuộc nguồn, mức
  ưu tiên selector, thứ tự và một số quy tắc kế thừa. Specificity không nên được
  giải quyết bằng cách lạm dụng `!important`."
grades:
  - 12
topic: Tin học 12 · Độ ưu tiên bộ chọn
keywords:
  - lớp 12
  - Tin học 12 · Độ ưu tiên bộ chọn
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Cho `p {color: navy}`, `.warning {color: maroon}` và `main p {color: teal}`. Dự đoán màu của p.warning trong main, rồi nêu cách sửa sạch.

**Tiêu chí hoàn thành**

Giải thích được kết quả từ quy tắc, không đoán theo vị trí HTML.

## Kiến thức trọng tâm

Kết quả cascade phụ thuộc nguồn, mức ưu tiên selector, thứ tự và một số quy tắc kế thừa. Specificity không nên được giải quyết bằng cách lạm dụng `!important`.

## Ví dụ có hướng giải

Quy tắc class thường thắng selector thẻ cùng nguồn; hai selector cùng độ ưu tiên thì quy tắc viết sau thường có hiệu lực. Inline style có thứ tự ưu tiên khác.

## Gợi ý đáp án

Tính specificity: class thường trội hơn kết hợp hai thẻ, nên màu maroon. Để sửa, điều chỉnh selector có chủ đích hoặc biến dùng chung; tránh thêm !important tùy tiện.

## Sản phẩm và lưu ý

- Bảng selector–specificity–giá trị cuối.
- Một số kiểu/inline hoặc !important có quy tắc riêng; nêu rõ giả định bài tập.
