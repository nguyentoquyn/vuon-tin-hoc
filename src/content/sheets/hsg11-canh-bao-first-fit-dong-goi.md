---
title: "Tra nhanh – Khi nào cách xếp thùng First Fit cho kết quả chưa tối ưu?"
summary: "Tra nhanh: Nhận ra first-fit chỉ là heuristic qua một phản ví dụ nhỏ."
grades: [11]
topic: "Phân tích tham lam HSG"
keywords: ['lớp 11', 'HSG', 'tham lam', 'tối ưu']
lesson: "hsg11-canh-bao-first-fit-dong-goi"
---

## Tra nhanh
- Mô hình: Thùng dung lượng 10; first-fit đưa mỗi vật vào thùng đầu tiên còn chỗ.
- Quy tắc: Theo thứ tự 4,4,4,4,6,6: hai thùng đầu đạt tải 8, rồi hai số 6 phải mở hai thùng mới.
- Trace: First-fit dùng 4 thùng. Ghép (6,4),(6,4),(4,4) dùng 3, nên quy tắc không tối ưu mọi đầu vào.
- Lập luận: Một phản ví dụ đủ bác bỏ khẳng định tối ưu tổng quát; nó không chứng minh heuristic luôn dùng nhiều thùng hơn tối ưu.
- Chi phí: Dò tuần tự thùng có thể mất O(nm) với n vật và m thùng; cấu trúc phù hợp có thể tăng tốc nhưng không đổi tính đúng.
- Biên cần kiểm: Kết quả phụ thuộc thứ tự vật; first-fit khác first-fit-decreasing.

Ôn [bài học](/bai-hoc/hsg11-canh-bao-first-fit-dong-goi/).