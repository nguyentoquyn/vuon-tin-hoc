---
title: "Gộp các khoảng hoạt động để tính tổng thời gian"
summary: "Sắp xếp mốc bắt đầu rồi gộp khoảng trùng hoặc chạm nhau để mỗi phút được tính một lần."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9","gộp khoảng","mốc thời gian","sắp xếp","khoảng nửa mở"]
---

## Mục tiêu

- Biểu diễn một lượt hoạt động bằng khoảng [bắt đầu, kết thúc).
- Gộp các khoảng có phần chung hoặc nối tiếp nhau.
- Tính tổng độ dài khi mỗi phút chỉ được tính một lần.

## Duyệt theo mốc bắt đầu

Khoảng `[2, 6)` kéo dài 4 phút, từ mốc 2 đến ngay trước mốc 6. Giả sử mọi khoảng đều có mốc kết thúc lớn hơn mốc bắt đầu. Sắp xếp theo mốc bắt đầu rồi giữ một khoảng đang gộp. Nếu khoảng tới bắt đầu trước hoặc đúng mốc kết thúc đang giữ, lấy mốc kết thúc lớn hơn. Nếu có khe trống, ghi khoảng đang giữ rồi mở khoảng mới. Ghi cả khoảng cuối sau khi duyệt. Với danh sách rỗng, kết quả cũng rỗng.

## Ví dụ tính thời gian phòng được sử dụng

Nhật ký ghi các khoảng `[6, 9)`, `[1, 4)`, `[3, 6)` và `[12, 15)`. Sau khi sắp xếp, giữ `[1, 4)`. Gộp với `[3, 6)` được `[1, 6)`, rồi gộp với `[6, 9)` được `[1, 9)` vì không có khe trống ở mốc 6. Khoảng `[12, 15)` tách riêng. Tổng thời gian là `(9 - 1) + (15 - 12) = 11` phút.

## Thực hành

1. Gộp `[8, 10)`, `[2, 7)`, `[4, 5)` và `[7, 8)`. Tính tổng số phút.
2. Giữ mốc kết thúc nào khi đang có `[1, 9)` và nhận `[3, 5)`?
3. Cặp nào có khe trống, `[0, 2)` với `[2, 4)` hay `[0, 2)` với `[3, 4)`? Khe dài bao nhiêu?

### Đáp án gợi ý

1. Kết quả là `[2, 10)`, dài 8 phút.
2. Giữ 9 vì khoảng mới nằm trọn trong khoảng hiện tại.
3. Cặp thứ hai có khe `[2, 3)` dài một phút. Cặp đầu nối liền ở mốc 2.

Xem [cheatsheet của bài](/cheatsheet/gop-khoang-thoi-gian-trung-nhau/).
