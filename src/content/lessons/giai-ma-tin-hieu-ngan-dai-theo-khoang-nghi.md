---
title: "Phân biệt ký hiệu theo độ dài tín hiệu"
summary: "Chia tín hiệu thành từng cụm theo khoảng nghỉ và giữ riêng độ dài của từng lần phát."
grades: [6]
topic: "Biểu diễn thông điệp bằng độ dài tín hiệu"
keywords: ["lớp 6","độ dài","nhịp","ký hiệu"]
---

## Sau bài này

- Dùng khoảng nghỉ để nhận ra nơi kết thúc một tín hiệu.
- Đọc chuỗi ký hiệu từ các tín hiệu ngắn và dài theo quy ước.

## Kiến thức

Mô hình dùng một nhịp sáng cho N và ba nhịp sáng liên tiếp cho D. Một hoặc nhiều nhịp tắt ngăn hai ký hiệu. Đầu tiên đánh dấu các cụm sáng liên tiếp, sau đó đổi độ dài mỗi cụm thành ký hiệu. Cụm dài hai nhịp chưa được gán ký hiệu nên cần báo không hợp lệ.

## Ví dụ

Dãy S T S S S T S, với S là sáng và T là tắt, có các cụm sáng dài 1, 3 và 1. Theo quy ước, dãy biểu diễn N D N.

## Tự luyện

1. Dãy S S S T T S biểu diễn gì?
2. Dãy S T S S T S có hợp lệ không?

### Đáp án gợi ý

1. D N. Hai nhịp tắt liên tiếp vẫn chỉ là khoảng ngăn giữa hai cụm sáng.
2. Không hợp lệ vì cụm sáng ở giữa dài 2, chưa có ký hiệu tương ứng.
