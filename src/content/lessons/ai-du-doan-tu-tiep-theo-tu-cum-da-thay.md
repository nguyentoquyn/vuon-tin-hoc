---
title: "Dự đoán từ tiếp theo bằng bảng đếm cặp từ"
summary: "Xây mô hình ngôn ngữ nhỏ bằng cách thống kê từ liền sau mỗi từ trong một tập câu."
grades: [9]
topic: "Mô hình ngôn ngữ dựa trên tần suất"
keywords: ["lớp 9", "dự đoán từ", "cặp từ", "tần suất", "dữ liệu huấn luyện"]
---

## Mục tiêu

- Đếm số lần một từ đứng ngay sau một từ cho trước.
- Chuyển số đếm thành tỉ lệ trong cùng ngữ cảnh.
- Giải thích giới hạn của cách dự đoán chỉ nhìn một từ trước.

## Giải thích

Ta tách mỗi câu thành các từ rồi đếm từng cặp liền kề theo chiều đọc. Với một từ đã cho, mẫu số là tổng số cặp bắt đầu bằng từ đó. Có thể xếp các ứng viên theo số đếm và gợi ý từ đứng đầu. Dãy từ ở cuối câu dừng tại ranh giới câu.

Mô hình nhỏ này chỉ nhìn một từ trước. Nó sẽ cho cùng danh sách gợi ý mỗi khi gặp từ đó, kể cả khi chủ đề phía trước khác. Với từ chưa có cặp nào, bảng chưa đủ dữ liệu để tính tỉ lệ.

## Ví dụ

Tập câu gồm “bé gieo hạt”, “nhóm gieo hạt”, “bé gieo đậu” và “bé tưới cây”. Sau `gieo`, `hạt` xuất hiện hai lần, `đậu` một lần. Mô hình cho `hạt` tỉ lệ `2/3` và `đậu` tỉ lệ `1/3`, nên ưu tiên `hạt`.

## Luyện tập

1. Thêm câu “lớp gieo đậu”. Hai tỉ lệ sau `gieo` thay đổi thế nào?
2. Nếu nhận từ `cấy` vốn chưa có trong bảng, mô hình này có tính tỉ lệ theo cách cũ được không?

## Đáp án gợi ý

1. Mỗi phương án xuất hiện 2 trong 4 lần, nên đều có tỉ lệ `1/2`.
2. Chưa tính được vì tổng số cặp bắt đầu bằng `cấy` là 0. Cần báo thiếu dữ liệu hoặc dùng quy tắc dự phòng đã định.

Xem [cheatsheet của bài](/cheatsheet/ai-du-doan-tu-tiep-theo-tu-cum-da-thay/).
