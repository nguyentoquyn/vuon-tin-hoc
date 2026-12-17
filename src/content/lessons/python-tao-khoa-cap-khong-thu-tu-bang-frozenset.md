---
title: "Python – Dùng tập bất biến làm khóa cho cặp không thứ tự"
summary: "Biểu diễn một cặp hai đầu bằng frozenset để tra chung dù thứ tự nhập đổi."
grades: [10]
topic: "Khóa cặp vô hướng bằng frozenset"
keywords: ["lớp 10","Python","frozenset","khóa từ điển","cặp không thứ tự"]
---

## Mục tiêu

- Tạo một khóa chung cho hai cách viết thứ tự của cùng cặp.
- Xác định khi nào cần giữ thứ tự hoặc số lần lặp thay vì gom thành tập.

## Giải thích

Với một liên kết hai chiều, cặp `A, B` và `B, A` có thể mang cùng ý nghĩa. `frozenset((a, b))` tạo tập bất biến và có thể dùng làm khóa từ điển khi các mục bên trong phù hợp, chẳng hạn chuỗi. Cùng các phần tử tạo cùng khóa dù thứ tự đầu vào đổi.

Tập chỉ giữ mỗi giá trị một lần. Nếu quan hệ cho phép đi theo chiều cụ thể, dùng tuple `(a, b)` có thứ tự. Nếu hai đầu buộc khác nhau, kiểm `a != b` trước khi tạo khóa.

## Ví dụ

~~~python
thoi_gian = {frozenset(('Cổng', 'Vườn')): 4}
print(thoi_gian[frozenset(('Vườn', 'Cổng'))])  # → 4
~~~

Hai hướng của cùng đoạn đi bộ tra vào một mục.

## Luyện tập

1. `frozenset(('A', 'A'))` chứa bao nhiêu phần tử?
2. Khi chi phí từ A đến B khác B đến A, nên dùng khóa gì?

### Đáp án gợi ý

1. Một phần tử `A`.
2. Dùng tuple có thứ tự, như `('A', 'B')` và `('B', 'A')` là hai khóa riêng.

Xem [cheatsheet của bài](/cheatsheet/python-tao-khoa-cap-khong-thu-tu-bang-frozenset/).
