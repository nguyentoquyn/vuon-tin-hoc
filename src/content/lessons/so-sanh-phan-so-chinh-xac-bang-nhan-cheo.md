---
title: "So sánh phân số bằng các tích nguyên"
summary: "Đưa mẫu về dấu dương rồi dùng tích chéo để so thứ tự mà không cần làm tròn."
grades: [10]
topic: "So thứ tự phân số bằng số học nguyên"
keywords: ["lớp 10","thuật toán","phân số","nhân chéo","mẫu số"]
---

## Mục tiêu

- Chuẩn hóa dấu của tử và mẫu trước khi so.
- So hai tích nguyên để xác định thứ tự hoặc bằng nhau.

## Giải thích

Với mẫu dương `b` và `d`, so `a/b` với `c/d` bằng cách so hai số nguyên `a*d` và `c*b`. Hai vế được nhân cùng mẫu chung dương `b*d` nên thứ tự giữ nguyên. Nếu mẫu âm, đổi dấu cả tử lẫn mẫu trước. Mẫu bằng 0 không hợp lệ.

Cách làm giữ so sánh chính xác với đầu vào nguyên. Trong một ngôn ngữ có độ rộng số nguyên cố định, cần xem tích có thể vượt phạm vi kiểu số hay không.

## Ví dụ

So `5/8` và `3/5`. Hai tích lần lượt là `5 × 5 = 25` và `3 × 8 = 24`, nên `5/8` lớn hơn.

## Luyện tập

1. So `-1/3` với `-2/5` bằng hai tích chéo.
2. Trước khi so `4/-7` với phân số khác, viết lại phân số thế nào?

### Đáp án gợi ý

1. So `-5` và `-6`. Vì `-5 > -6`, phân số `-1/3` lớn hơn.
2. Đổi thành `-4/7` để mẫu dương.

Xem [cheatsheet của bài](/cheatsheet/so-sanh-phan-so-chinh-xac-bang-nhan-cheo/).
