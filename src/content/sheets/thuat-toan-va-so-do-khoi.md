---
title: "Tra nhanh – Thuật toán và sơ đồ khối"
summary: "Tách dữ liệu vào, xử lí và kết quả; đọc các ký hiệu chính và nhánh đúng–sai."
grades: [6]
topic: "Thuật toán và biểu diễn thuật toán"
keywords: ["lớp 6", "thuật toán", "sơ đồ khối", "tuần tự", "rẽ nhánh", "lặp"]
lesson: "thuat-toan"
---

## Trước khi viết chương trình

1. Xác định **đầu vào** đã biết.
2. Nêu **đầu ra** cần tạo.
3. Mô tả **xử lí** chuyển đầu vào thành đầu ra.
4. Chọn dữ liệu thử và tính trước kết quả mong đợi.

Thuật toán là các bước đủ rõ, giải đúng nhiệm vụ và kết thúc sau hữu hạn bước.

## Ký hiệu sơ đồ khối

- **Hình bầu dục** — bắt đầu hoặc kết thúc.
- **Hình bình hành** — nhập hoặc xuất dữ liệu.
- **Hình chữ nhật** — thao tác, phép tính.
- **Hình thoi** — điều kiện; các mũi tên ra cần ghi đúng/sai.
- **Mũi tên** — hướng thực hiện.

## Ví dụ: tìm số lớn hơn

```text
Nhập a, b
Nếu a >= b thì
    Xuất a
Ngược lại
    Xuất b
Kết thúc
```

Với `a = 6`, `b = 9`, điều kiện sai nên xuất `9`. Nếu hai số bằng nhau, `a >= b` vẫn đúng và xuất ra một số lớn nhất.

## Tự rà soát

- Có điểm bắt đầu và kết thúc chưa?
- Mọi nhánh điều kiện có đường đi tiếp không?
- Có đường nào lặp mãi mà không tiến tới điểm dừng không?
- Đầu ra có được tạo cho từng trường hợp không?

Xem ví dụ sơ đồ ở [bài học Thuật toán](/bai-hoc/thuat-toan/).
