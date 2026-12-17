---
title: "Khi nào cách xếp thùng First Fit cho kết quả chưa tối ưu?"
summary: "Nhận ra first-fit chỉ là heuristic qua một phản ví dụ nhỏ."
grades: [11]
topic: "Phân tích tham lam HSG"
keywords: ['lớp 11', 'HSG', 'tham lam', 'tối ưu']
---

## Mục tiêu
Nhận ra first-fit chỉ là heuristic qua một phản ví dụ nhỏ.

## Mô hình
Thùng dung lượng 10; first-fit đưa mỗi vật vào thùng đầu tiên còn chỗ.

## Cách làm
Theo thứ tự 4,4,4,4,6,6: hai thùng đầu đạt tải 8, rồi hai số 6 phải mở hai thùng mới.

## Theo dấu
First-fit dùng 4 thùng. Ghép (6,4),(6,4),(4,4) dùng 3, nên quy tắc không tối ưu mọi đầu vào.

## Vì sao đúng
Một phản ví dụ đủ bác bỏ khẳng định tối ưu tổng quát; nó không chứng minh heuristic luôn dùng nhiều thùng hơn tối ưu.

## Độ phức tạp và điều kiện
Dò tuần tự thùng có thể mất O(nm) với n vật và m thùng; cấu trúc phù hợp có thể tăng tốc nhưng không đổi tính đúng. Kết quả phụ thuộc thứ tự vật; first-fit khác first-fit-decreasing.

## Luyện tập
1. Vật 4,4,4,4,6,6 dùng bao nhiêu thùng với first-fit?
2. Có cách hợp lệ nào dùng 3 thùng không?

## Đáp án có giải thích
1. Bốn thùng: hai thùng 4+4 và hai thùng riêng cho 6.
2. Có: (6,4),(6,4),(4,4).

Xem [cheatsheet](/cheatsheet/hsg11-canh-bao-first-fit-dong-goi/).