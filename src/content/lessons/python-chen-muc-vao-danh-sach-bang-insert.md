---
title: "Chèn một mục vào vị trí trong danh sách Python"
summary: "Dùng list.insert để thêm một phần tử và dự đoán các vị trí dịch về sau."
grades: [9]
topic: "Chèn mục và dịch chỉ số trong danh sách"
keywords: ["lớp 9","Python","list.insert","chỉ số","danh sách"]
---

## Mục tiêu

- Dự đoán chỉ số mới của các mục đứng sau điểm chèn.
- Chọn thao tác theo yêu cầu thêm mục hoặc thay nội dung ở một vị trí.

## Giải thích

`danh_sach.insert(i, gia_tri)` đặt mục mới ngay trước mục đang có ở chỉ số `i`. Với `0 <= i < len(danh_sach)`, các mục từ `i` trở về sau tiến một vị trí. Chèn tại `len(danh_sach)` thêm ở cuối. Phương thức sửa danh sách đang có và trả `None`.

Gán `danh_sach[i] = gia_tri` giữ nguyên độ dài và cập nhật mục ở chỉ số `i`. Hãy xác định mục cũ có cần giữ lại trước khi chọn thao tác.

## Ví dụ

Lịch đang là `['Mở cửa', 'Trưng bày', 'Đóng cửa']`. Lệnh `lich.insert(1, 'Kiểm tra thiết bị')` đưa việc mới lên chỉ số 1. Việc `Trưng bày` dịch sang chỉ số 2. Lịch sau chèn có bốn mục.

## Luyện tập

1. Với `['Sáng', 'Chiều']`, kết quả sau `ds.insert(0, 'Chuẩn bị')` là gì?
2. Có ba nhãn `['A', 'B', 'C']`. Nhãn `B` được đổi tên thành `X` và tổng số nhãn giữ nguyên. Viết lệnh phù hợp.

### Đáp án gợi ý

1. `['Chuẩn bị', 'Sáng', 'Chiều']`.
2. Viết `nhan[1] = 'X'`, thu được `['A', 'X', 'C']`.

Xem [cheatsheet của bài](/cheatsheet/python-chen-muc-vao-danh-sach-bang-insert/).
