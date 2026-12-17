---
title: "Python – Dùng vòng lặp while với điều kiện dừng"
summary: "Lặp lại một nhóm lệnh khi điều kiện còn đúng và cập nhật trạng thái để vòng lặp kết thúc."
grades: [6]
topic: "Điều khiển vòng lặp trong Python"
keywords: ["lớp 6", "Python", "while", "vòng lặp", "điều kiện dừng"]
---

## Sau bài này

- Đọc điều kiện tiếp tục của vòng lặp while.
- Theo dõi cách biến đổi một biến sau mỗi lượt.
- Phát hiện trường hợp quên cập nhật khiến vòng lặp không dừng.

## Lặp khi điều kiện còn đúng

Vòng lặp while kiểm tra điều kiện trước mỗi lượt. Nếu điều kiện đúng, thân lặp chạy; sau đó chương trình quay lại kiểm tra. Khi điều kiện sai, chương trình đi tiếp sau vòng lặp.

Để vòng lặp kết thúc, phần thân thường cần làm thay đổi ít nhất một giá trị liên quan đến điều kiện. Nếu không có bước cập nhật, điều kiện có thể luôn đúng và chương trình lặp mãi.

## Ví dụ: đếm số lần kiểm tra

    con_lai = 3
    while con_lai > 0:
        print("Còn", con_lai, "lượt kiểm tra")
        con_lai = con_lai - 1
    print("Đã hết lượt")

Giá trị của con_lai lần lượt là 3, 2, 1 rồi 0. Khi nó bằng 0, điều kiện con_lai > 0 sai và vòng lặp dừng.

## Luyện tập

1. Theo dấu chương trình trên: dòng “Còn 2 lượt kiểm tra” được in trước hay sau dòng “Còn 1 lượt kiểm tra”?
2. Nếu bỏ dòng cập nhật con_lai = con_lai - 1, điều gì có thể xảy ra?
3. Sửa chương trình để đếm từ 5 xuống 1 rồi dừng ở 0.

### Đáp án gợi ý

1. “Còn 2 lượt kiểm tra” được in trước.
2. con_lai luôn bằng 3, điều kiện luôn đúng, nên chương trình không dừng theo cách dự kiến.
3. Đặt con_lai = 5, giữ điều kiện con_lai > 0 và giảm con_lai đi 1 ở cuối mỗi lượt.
