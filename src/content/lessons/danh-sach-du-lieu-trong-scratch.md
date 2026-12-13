---
title: "Lưu nhiều giá trị trong danh sách Scratch"
summary: "Dùng danh sách để lưu một nhóm mục, thêm mục mới và xem mục theo thứ tự."
grades: [5]
topic: "Lập trình trực quan: danh sách dữ liệu"
keywords: ["lớp 5", "Scratch", "danh sách", "dữ liệu", "thêm mục"]
---

## Sau bài này

- Giải thích khi nào một danh sách tiện hơn nhiều biến riêng lẻ.
- Thêm, đọc và xóa mục trong danh sách Scratch.
- Nhận biết Scratch đánh số mục từ 1.

## Một danh sách giữ nhiều mục cùng loại

Nếu trò chơi cần nhớ ba món đồ người chơi nhặt được, có thể tạo ba biến riêng. Khi số món tăng, cách đó khó quản lý. Danh sách `do_vat` lưu nhiều mục dưới cùng một tên.

```text
xóa tất cả khỏi danh sách do_vat
thêm chìa_khóa vào do_vat
thêm bản_đồ vào do_vat
thêm đèn_pin vào do_vat
nói mục 2 của do_vat
```

Kết quả ở bước cuối là `bản_đồ`. Trong Scratch, mục đầu danh sách có số thứ tự **1**. Điều này khác với chỉ số thường gặp trong Python, nơi phần tử đầu là chỉ số 0.

## Giữ danh sách đúng trạng thái

Khi bắt đầu trò chơi mới, xóa tất cả mục cũ trước khi thêm dữ liệu mới. Khi người chơi dùng một món đồ, có thể xóa đúng mục đó. Nếu không đặt lại danh sách, lượt chơi mới có thể kế thừa đồ từ lượt trước.

## Luyện tập

Tạo danh sách `mon_an` gồm ba món. Khi bấm cờ xanh, xóa mục cũ, thêm ba món mới và nói tên mục số 1.

1. Trong Scratch, mục đầu danh sách mang số thứ tự nào?
2. Vì sao xóa dữ liệu cũ khi bắt đầu lượt chơi mới?
3. Nếu danh sách có 5 món rồi thêm một món, có cần tạo thêm một biến riêng không?

### Đáp án gợi ý

1. Số 1.
2. Để dữ liệu lượt trước không lẫn vào lượt mới.
3. Không; thêm mục vào chính danh sách.
