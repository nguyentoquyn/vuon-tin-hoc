---
title: "Thử một bản âm thanh hai kênh khi nghe mono"
summary: "Cộng mẫu trái và phải theo một quy tắc đơn giản để nhận biết trường hợp tín hiệu triệt tiêu."
grades: [9]
topic: "Kiểm tra bản âm thanh khi gộp kênh"
keywords: ["lớp 9","âm thanh số","stereo","mono","gộp kênh"]
---

## Mục tiêu

- Tính mẫu mono khi lấy trung bình cặp mẫu hai kênh cùng lúc.
- Nhận ra mẫu có dấu đối nhau có thể triệt tiêu.

## Giải thích

Âm thanh hai kênh có mẫu trái và phải tại cùng các mốc. Một mô hình gộp đơn giản tính `M = (L + R) / 2` tại từng mốc. Khi mẫu hai kênh bằng nhau, mẫu đầu ra giữ giá trị ấy. Khi chúng cùng độ lớn và trái dấu, tổng bằng 0. Các công cụ có thể hỗ trợ quy tắc phối khác. Trong bài, dùng đúng phép trung bình đã nêu.

Thử nghe bản gộp ở mức vừa đủ đọc nội dung. Nếu tiếng cần thiết giảm mạnh, đối chiếu hai kênh và kiểm lại cách phối.

## Ví dụ

Ba cặp mẫu cùng thời điểm là `(4, 4)`, `(6, -6)` và `(2, 0)`. Theo quy tắc trong bài, bản mono có các mẫu `4, 0, 1`. Cặp giữa triệt tiêu.

## Luyện tập

1. Nếu kênh trái có mẫu 8 và kênh phải có mẫu 2 tại cùng mốc, tính mẫu mono.
2. Hai kênh cùng dao động nhưng ở mọi mốc mẫu trái đều bằng số đối của mẫu phải. Khi dùng quy tắc trong bài, tín hiệu mono còn gì?

### Đáp án gợi ý

1. `(8 + 2) / 2 = 5`.
2. Các mẫu mono đều bằng 0 theo mô hình trung bình từng cặp.

Xem [cheatsheet của bài](/cheatsheet/thu-ban-am-thanh-hai-kenh-bang-tron-mono/).
