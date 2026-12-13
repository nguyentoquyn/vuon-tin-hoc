---
title: "Tìm kiếm nhị phân trong dãy giảm dần"
summary: "Đổi quy tắc thu hẹp đoạn khi những số lớn nằm về bên trái của dãy."
grades: [7]
topic: "Hướng rẽ của tìm kiếm nhị phân"
keywords: ["lớp 7","thứ tự giảm","tìm kiếm nhị phân","vị trí giữa"]
---

## Sau bài này

- Chọn đúng nửa dãy để giữ lại sau khi so với phần tử giữa.
- Ghi các vị trí giữa mà thuật toán đã kiểm tra trong một ví dụ.

## Nửa trái giữ những giá trị lớn hơn

Trong một dãy giảm dần, giá trị lớn nằm về bên trái. Giữ hai đầu `trái` và `phải` của đoạn đang xét. Vị trí giữa là phần nguyên của `(trái + phải) ÷ 2`. Khi phần tử giữa bằng khóa, tìm thấy một vị trí. Khi khóa lớn hơn phần tử giữa, đặt đầu phải thành `giữa − 1`. Khi khóa nhỏ hơn, đặt đầu trái thành `giữa + 1`.

Hai nhánh đều bỏ vị trí đã kiểm tra. Nếu đầu trái vượt đầu phải, đoạn đã hết. Quy tắc phụ thuộc thứ tự của dãy, nên hãy xác định dãy tăng hay giảm trước khi dò.

## Ví dụ

Dãy `96, 88, 75, 61, 49, 35, 20` được đánh số từ 1. Tìm `88` bắt đầu ở vị trí 4 có `61`. Khóa lớn hơn nên giữ đoạn 1–3. Ở giữa đoạn là vị trí 2 có `88`, kết thúc.

## Tự luyện

1. Trong dãy ví dụ, ghi thứ tự vị trí giữa khi tìm `35`.
2. Dãy `40, 30, 20, 10` đánh số từ 1. Ghi đoạn còn lại sau hai lần so khi tìm `25`.

### Đáp án gợi ý

1. So vị trí 4 có `61`, giữ 5–7. So vị trí 6 có `35`, tìm thấy. Thứ tự là 4, 6.
2. Lần một so vị trí 2 có `30`, giữ 3–4. Lần hai so vị trí 3 có `20`, đặt đầu phải thành 2. Đoạn 3–2 đã rỗng.
