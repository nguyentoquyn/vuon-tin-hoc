---
title: "Tính tổng đoạn bằng cách chia dãy thành các khối"
summary: "Dùng tổng đã lưu của khối trọn vẹn và duyệt từng phần tử chỉ ở hai đầu truy vấn."
grades: [11]
topic: "Chia khối cho truy vấn trên dãy"
keywords: ["lớp 11", "sqrt decomposition", "tổng đoạn", "cập nhật điểm", "chia khối"]
---

## Mục tiêu

- Chia dãy thành các khối liên tiếp và tính tổng của mỗi khối.
- Tách một truy vấn thành khối trọn vẹn và phần lẻ ở biên.
- Cập nhật tổng của đúng một khối khi thay một phần tử.

## Giải thích

Chọn kích thước khối `B` xấp xỉ căn bậc hai của số phần tử. Lưu tổng từng khối. Với khoảng `[l, r)`, cộng phần tử lẻ trước khối trọn đầu tiên, sau đó dùng tổng khối cho đoạn ở giữa, rồi cộng phần tử lẻ ở cuối. Nếu khoảng nằm hẳn trong một khối, chỉ duyệt khoảng cần lấy.

Thay `a[i]` bằng `x` làm tổng của khối `i // B` đổi một lượng `x - a[i]`. Với cách chia này, cập nhật điểm tốn `O(1)`, truy vấn tổng tốn `O(B + n/B)` và tiền xử lý tốn `O(n)`.

## Ví dụ

Dãy `[4, 1, 6, 2, 7, 0, 3, 8, 5]` chia khối độ dài 3 có các tổng `11, 9, 16`. Truy vấn `[1, 8)` lấy `1 + 6` ở đầu, dùng `9` cho các chỉ số 3 đến 5, rồi lấy `3 + 8` ở cuối. Tổng là `27`. Khi đổi phần tử chỉ số 4 từ `7` thành `10`, tổng khối giữa tăng 3 và truy vấn cũ cho `30`.

## Luyện tập

1. Trước khi cập nhật trong ví dụ, tổng của `[2, 7)` là bao nhiêu?
2. Sau khi cập nhật, tính tổng cả dãy chỉ bằng các tổng khối.

## Đáp án gợi ý

1. `6 + 9 + 3 = 18`.
2. Các tổng khối là `11, 12, 16`, cho tổng `39`.

Xem [cheatsheet của bài](/cheatsheet/tong-doan-voi-phan-khoi-can-bac-hai/).
