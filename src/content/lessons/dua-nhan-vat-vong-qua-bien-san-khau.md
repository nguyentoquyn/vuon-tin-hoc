---
title: "Đưa nhân vật trở lại từ mép đối diện"
summary: "Viết quy tắc đi qua mép và sang cạnh đối diện mà vẫn giữ phần bước đi vượt mép."
grades: [8]
topic: "Chuyển vị trí qua biên sân khấu"
keywords: ["lớp 8","tọa độ","biên","vòng qua mép"]
---

## Sau bài này

- Tính tọa độ mới khi vượt biên trái hoặc biên phải.
- Kiểm tra cả tọa độ đúng mép và bước đi lớn hơn một ô.

## Giữ tọa độ trong dải cho phép

Mô hình dùng chỉ số cột nguyên từ 0 đến 9. Sau khi cộng lượng di chuyển, nếu cột đạt 10 trở lên thì trừ 10, nếu cột âm thì cộng 10. Chiều rộng 10 chính là số cột. Hàng giữ nguyên khi chỉ đi ngang.

Với mô hình mỗi bước có độ lớn tối đa 9 và vị trí đầu hợp lệ, tối đa một lần cộng hoặc trừ là đủ. Với bước lớn tùy ý, có thể dùng phép lấy phần dư không âm theo chiều rộng.

## Ví dụ

Từ cột 8 đi phải 3 thì tạm thành 11, rồi về cột 1. Từ cột 1 đi trái 4 thì tạm thành −3, rồi về cột 7.

## Luyện tập

1. Từ cột 0 đi trái một ô sẽ tới đâu?
2. Từ cột 8 đi phải một ô. Có cần vòng qua mép ngay không?

### Đáp án gợi ý

1. Tới cột 9 vì `−1 + 10 = 9`.
2. Chưa. Cột 9 vẫn thuộc dải hợp lệ từ 0 đến 9.

Xem [cheatsheet Chuyển vị trí qua biên sân khấu](/cheatsheet/dua-nhan-vat-vong-qua-bien-san-khau/).
