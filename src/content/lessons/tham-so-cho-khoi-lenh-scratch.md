---
title: "Dùng tham số để tùy chỉnh khối lệnh Scratch"
summary: "Truyền một giá trị vào khối riêng để dùng lại cùng thao tác với các đầu vào khác nhau."
grades: [5]
topic: "Lập trình trực quan: khối lệnh có tham số"
keywords: ["lớp 5", "Scratch", "tham số", "khối lệnh riêng", "tái sử dụng"]
---

## Sau bài này

- Nhận ra tham số là giá trị đầu vào của một khối riêng.
- Tạo khối dùng một tham số để điều khiển hành động.
- Dùng cùng một khối với nhiều giá trị khác nhau.

## Một thao tác, nhiều cách gọi

Khối riêng `di_chuyen(so_buoc)` có thể chứa lệnh di chuyển theo giá trị `so_buoc`. Gọi khối với 10 thì nhân vật đi 10 bước; gọi với 4 thì cùng thao tác được dùng cho một quãng ngắn hơn.

```text
định nghĩa di_chuyen(so_buoc)
    di chuyển so_buoc bước

khi bấm cờ xanh
di_chuyen(10)
đợi 1 giây
di_chuyen(4)
```

Phần định nghĩa khối mô tả việc sẽ làm. Mỗi lần gọi khối, chương trình đưa một giá trị vào ô `so_buoc` rồi thực hiện các lệnh bằng giá trị đó.

## Đặt tên và thử giá trị

Tên tham số nên nói rõ nó chứa gì, chẳng hạn `so_buoc` hoặc `thoi_gian_cho`. Trước khi lắp ghép thành trò chơi, thử với hai giá trị khác nhau để biết khối có thật sự dùng đầu vào hay đang cố định một con số.

## Luyện tập

Tạo khối `doi_mau(ten_mau)` để đổi nhân vật sang một màu được chọn. Gọi khối hai lần với hai màu khác nhau.

1. `so_buoc` là tên của khối hay tên của đầu vào?
2. Vì sao không nên tạo hai khối riêng chỉ để đi 10 bước và đi 4 bước?
3. Điều gì cần thử để biết tham số được dùng đúng?

### Đáp án gợi ý

1. Tên đầu vào (tham số) mà khối nhận.
2. Có thể dùng một khối chung và truyền số bước khác nhau.
3. Gọi cùng khối với hai giá trị khác nhau và quan sát kết quả.
