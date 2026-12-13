---
title: "Đọc một chuỗi so sánh liên tiếp trong Python"
summary: "Diễn giải từng phép so cặp và nhận ra cách Python đánh giá biểu thức đứng giữa."
grades: [9]
topic: "Chuỗi toán tử so sánh trong Python"
keywords: ["lớp 9","Python","so sánh liên tiếp","biểu thức","điều kiện"]
---

## Mục tiêu

- Viết lại một chuỗi so sánh thành các phép so cặp có cùng điều kiện.
- Lần theo biểu thức giữa khi điều kiện thứ nhất đúng hoặc sai.

## Giải thích

Cú pháp `a < b <= c` yêu cầu cả `a < b` và `b <= c`. Các phép so đọc theo cặp liền nhau. Python chỉ tính biểu thức ở giữa một lần. Nếu phép so đầu sai, phép so sau có thể dừng trước khi tính toán hạng tiếp theo. Dùng toán tử biên phù hợp với yêu cầu, như `<` cho mốc nằm ngoài và `<=` cho mốc được tính.

Khi trộn nhiều toán tử, viết các phép so cặp ra nháp để tự kiểm cách đọc. Chẳng hạn `a != b != c` kiểm hai cặp kề và chưa so `a` với `c`.

## Ví dụ

Quầy mượn thiết bị nhận lượt mới từ phút 15 đến trước phút 45 của tiết. Điều kiện `15 <= phut < 45` cho `True` tại 15, `True` tại 44 và `False` tại 45. Có thể đọc như hai phép so cùng đúng, giữ nguyên hai loại biên.

## Luyện tập

1. Với `a = 1`, `b = 2`, `c = 1`, biểu thức `a != b != c` trả gì và có kiểm `a != c` không?
2. Viết điều kiện chuỗi để kiểm số điểm nằm trong đoạn từ 0 đến 10, kể cả hai đầu.

### Đáp án gợi ý

1. `True`, vì hai cặp kề lần lượt là 1 khác 2 và 2 khác 1. Biểu thức chưa kiểm cặp `a`, `c`.
2. `0 <= diem <= 10`.

Xem [cheatsheet của bài](/cheatsheet/python-doc-chuoi-so-sanh-lien-tiep/).
