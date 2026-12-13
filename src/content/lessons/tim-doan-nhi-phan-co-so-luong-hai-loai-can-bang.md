---
title: "Tìm đoạn nhị phân dài nhất có hai loại cân bằng"
summary: "Ghi vị trí đầu tiên của từng tổng chênh lệch để phát hiện đoạn có số 0 và số 1 bằng nhau."
grades: [10]
topic: "Tổng chênh lệch cho đoạn cân bằng"
keywords: ["lớp 10","thuật toán","tổng tiền tố","dãy nhị phân","từ điển"]
---

## Mục tiêu

- Mã hóa hai loại bằng hai mức tăng đối nhau.
- Tính độ dài đoạn khi một tổng chênh lệch lặp lại.

## Giải thích

Đọc 1 thì cộng 1 và đọc 0 thì trừ 1. Tổng sau khi đọc `k` mục là số lượng 1 trừ số lượng 0 trong `k` mục đầu. Nếu ở hai mốc số mục đã đọc mà tổng bằng nhau, phần giữa có chênh lệch 0. Lưu mốc nhỏ nhất của mỗi tổng để tạo đoạn dài nhất khi tổng ấy xuất hiện lại.

Trước mốc đầu, đã đọc 0 mục và tổng bằng 0. Giữ mốc này để phát hiện đoạn cân bằng bắt đầu tại đầu dãy.

## Ví dụ

Với `[0, 1, 1, 0, 1]`, các tổng theo số mục đã đọc là `[0, -1, 0, 1, 0, 1]`. Tổng 0 có ở mốc 0 và mốc 4 nên đoạn bốn mục đầu cân bằng. Các mốc có tổng 1 là 3 và 5, tạo đoạn dài 2.

## Luyện tập

1. Với `[1, 0, 1, 1, 0, 0]`, đoạn dài nhất dài bao nhiêu?
2. Vì sao không thay mốc đầu khi một tổng xuất hiện lần thứ hai?

### Đáp án gợi ý

1. 6. Cả dãy có ba số 1 và ba số 0.
2. Mốc nhỏ hơn cho hiệu lớn hơn với mọi mốc cùng tổng xuất hiện sau.

Xem [cheatsheet của bài](/cheatsheet/tim-doan-nhi-phan-co-so-luong-hai-loai-can-bang/).
