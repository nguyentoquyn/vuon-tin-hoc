---
title: "Đếm đúng một lần khi người chơi giữ phím"
summary: "So sánh trạng thái phím hiện tại và lần trước để nhận đúng thời điểm một lần nhấn bắt đầu."
grades: [8]
topic: "Chuyển trạng thái phím trong Scratch"
keywords: ["lớp 8","Scratch","trạng thái trước","lần nhấn mới"]
---

## Sau bài này

- Cài điều kiện chỉ đúng khi phím chuyển từ thả sang nhấn.
- Lần theo một chuỗi trạng thái để kiểm tra số lần được đếm.

## Ghi nhớ trạng thái ở lần đọc trước

Trong vòng lặp, khối hỏi phím đang nhấn có thể trả lời “đúng” trong nhiều lượt khi người chơi giữ phím. Muốn đếm mỗi lần bắt đầu nhấn, cần lưu trạng thái ở lượt trước. Dùng hai biến `truoc` và `hien_tai` với 0 là thả, 1 là nhấn.

```text
đặt truoc = 0
đặt so_lan = 0
lặp mãi
    đặt hien_tai = 1 nếu phím đang nhấn, ngược lại đặt 0
    nếu hien_tai = 1 và truoc = 0
        tăng so_lan thêm 1
    đặt truoc = hien_tai
```

Cập nhật biến `truoc` sau khi kiểm điều kiện. Các lần nhấn và thả quá nhanh giữa hai lượt đọc có thể không được ghi nhận.

## Ví dụ

Sáu lượt đọc cho `0, 1, 1, 0, 1, 0`. Lượt 2 và lượt 5 có cặp trước–hiện tại là `0 → 1`, nên bộ đếm tăng hai lần.

## Luyện tập

1. Chuỗi `0, 1, 1, 1, 0` tạo mấy lần tăng?
2. Nếu gán `truoc = hien_tai` trước khi kiểm tra, vì sao bộ đếm không tăng?

### Đáp án gợi ý

1. Một lần, ở lượt 2.
2. Hai biến luôn bằng nhau tại chỗ kiểm tra nên không thể có cặp `0 → 1`.

Xem [cheatsheet Chuyển trạng thái phím trong Scratch](/cheatsheet/phat-hien-lan-nhan-phim-moi-scratch/).
