---
title: "Giữ phần thời gian dư khi hoạt cảnh đổi khung"
summary: "Trừ đúng thời lượng mỗi khung đã đi qua để hình không chậm dần khi mốc cập nhật bị lệch."
grades: [8]
topic: "Tích lũy thời gian qua các lần vẽ"
keywords: ["lớp 8","hoạt cảnh","thời gian dư","bộ đếm"]
---

## Sau bài này

- Trừ đúng độ dài khung mỗi lần đủ thời gian đổi khung.
- Dự đoán việc đổi nhiều hơn một khung nếu một lần cập nhật tới muộn.

## Kiến thức

Trong mô hình, mỗi khung kéo dài 100 ms. Mỗi lần cập nhật, cộng lượng thời gian mới vào biến dư. Chừng nào biến dư còn từ 100 trở lên, chuyển thêm một khung và trừ 100. Sau đó, giữ phần chưa đủ để tính ở lượt sau. Nếu đặt biến dư về 0 sau mỗi chuyển, những phần dư nhỏ bị mất và hoạt cảnh có thể chậm.

## Ví dụ

Biến dư là 80 ms, lượt vẽ tiếp đến sau 45 ms. Tổng 125 ms, đổi một khung và giữ lại 25 ms.

## Tự luyện

1. Nếu dư 25 ms và lần cập nhật tiếp đến sau 190 ms, đổi bao nhiêu khung và còn bao nhiêu?
2. Dư đúng 100 ms. Cần đổi khung chưa?

### Đáp án gợi ý

1. Tổng 215 ms, đổi hai khung và giữ 15 ms.
2. Có. Đúng 100 ms là đủ một khung theo quy tắc.
