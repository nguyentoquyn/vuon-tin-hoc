---
title: "Đọc mã bit của chữ số trên màn hình bảy đoạn"
summary: "Ghép một bit với từng đoạn sáng và kiểm tra cách đổi mẫu bit làm đổi chữ số hiển thị."
grades: [9]
topic: "Biểu diễn chữ số trên thiết bị hiển thị"
keywords: ["lớp 9", "bảy đoạn", "mẫu bit", "chữ số", "bảng ánh xạ"]
---

## Mục tiêu

- Xác định vị trí bảy đoạn bằng tên từ a đến g.
- Đổi danh sách đoạn sáng thành mẫu bảy bit theo thứ tự đã biết.
- Đối chiếu các đoạn sáng khi hai chữ số hiển thị giống nhau.

## Giải thích

Màn hình bảy đoạn tạo hình chữ số bằng ba thanh ngang và bốn thanh dọc. Mỗi đoạn có một tên. Trong mô hình bài này, `1` nghĩa là đoạn sáng, `0` nghĩa là đoạn tắt. Ta lưu bảy bit theo thứ tự `a, b, c, d, e, f, g`.

```text
      a
    ─────
 f │     │ b
    ─────  g
 e │     │ c
    ─────
      d
```

Thứ tự bit là một phần của định dạng. Hai bên gửi và đọc mẫu cần thống nhất bit nào điều khiển đoạn nào.

## Ví dụ

Để hiện số `2`, bật `a, b, d, e, g` và tắt `c, f`, được `1101101`. Để hiện số `3`, bật `a, b, c, d, g`, được `1111001`. Hai mẫu khác ở đoạn dưới bên trái `e` và đoạn dưới bên phải `c`.

## Luyện tập

1. Đọc các đoạn sáng của `0110000`. Với hình dạng trên, chúng tạo chữ số nào?
2. Số 0 có mã `1111110`, số 8 có mã `1111111`. Nếu cả hai cùng hiện thành 0, đoạn nào nên được kiểm tra trước trong mô phỏng?

## Đáp án gợi ý

1. Hai bit bật ứng với `b` và `c`, tạo hai thanh dọc ở cạnh phải và hiển thị số 1.
2. Kiểm tra đoạn giữa `g`. Đó là điểm duy nhất có yêu cầu sáng khác nhau giữa hai mã.

Xem [cheatsheet của bài](/cheatsheet/doc-ma-bit-cho-man-hinh-bay-doan/).
