---
title: "Lower Bound – Tìm vị trí đầu tiên có giá trị lớn hơn hoặc bằng x"
summary: "Dùng tìm kiếm trên dãy có thứ tự để chọn chỗ chèn nhất quán kể cả khi có giá trị trùng."
grades: [7]
topic: "Vị trí chèn trong dãy đã xếp"
keywords: ["lớp 7","vị trí chèn","dãy tăng","biên tìm kiếm"]
---

## Sau bài này

- Phân biệt chỉ số một phần tử và vị trí có thể chèn trước hoặc sau dãy.
- Tìm vị trí chèn trước mọi phần tử bằng giá trị mới.

## Chọn chỗ đầu tiên bên phải có giá trị phù hợp

Trong dãy tăng không giảm, chèn số `x` ngay trước phần tử đầu tiên có giá trị lớn hơn hoặc bằng `x`. Nếu mọi số đều nhỏ hơn, chèn ở cuối. Với dãy có `n` phần tử đánh số từ 0, vị trí chèn có thể từ 0 đến `n`.

Để tìm nhanh, đặt `trái = 0`, `phải = n`. Khi `trái < phải`, lấy `giữa` là phần nguyên của trung bình hai biên. Chỉ số `giữa` lúc đó luôn nhỏ hơn `phải`, nên không vượt quá phần tử cuối. Nếu phần tử giữa nhỏ hơn `x`, đặt `trái = giữa + 1`. Nếu không, đặt `phải = giữa` vì đó có thể chính là khe cần tìm. Hai biên gặp nhau tại kết quả.

## Ví dụ

Dãy `[2, 5, 5, 9]`, chèn 5. Giữa ban đầu là 2, tại đó giá trị 5 nên phải thành 2. Giữa là 1, tại đó cũng 5 nên phải thành 1. Giữa là 0, tại đó là 2 nên trái thành 1. Chèn ở chỉ số 1, trước cả hai số 5.

## Luyện tập

1. Trong `[2, 5, 5, 9]`, chèn 1 và 12 riêng biệt vào chỉ số nào?
2. Khi phần tử ở giữa bằng x, vì sao vẫn thu biên phải về giữa?

### Đáp án gợi ý

1. Chèn 1 ở chỉ số 0 và chèn 12 ở chỉ số 4, ngay sau phần tử cuối.
2. Có thể có giá trị bằng x ở phía trước. Thu biên phải về giữa để tiếp tục tìm chỗ đầu tiên.

Xem [cheatsheet Vị trí chèn trong dãy đã xếp](/cheatsheet/tim-cho-chen-de-giu-thu-tu/).
