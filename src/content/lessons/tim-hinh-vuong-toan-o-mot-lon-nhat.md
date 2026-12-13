---
title: "Tìm hình vuông toàn ô 1 lớn nhất trong lưới"
summary: "Tính cạnh tốt nhất có góc dưới phải ở mỗi ô từ ba ô đã đọc."
grades: [10]
topic: "Quy hoạch động tìm hình vuông trong lưới nhị phân"
keywords: ["lớp 10","thuật toán","quy hoạch động","lưới nhị phân","hình vuông"]
---

## Mục tiêu

- Xác định trạng thái cạnh hình vuông gắn với góc dưới phải.
- Tính một ô mới từ các vị trí phía trên, trái và chéo trên trái.

## Giải thích

Đặt `S[i][j]` là độ dài cạnh lớn nhất của hình vuông toàn 1 có góc dưới phải tại ô `(i,j)`. Nếu ô là 0, kết quả của nó bằng 0. Nếu ô là 1, lấy `1 + min(tren, trai, cheo)` với các giá trị S ở trên, trái và chéo trên trái. Dùng giá trị 0 cho vị trí bên ngoài. Ba hình vuông kế bên đủ lớn sẽ che kín phần của hình mở rộng, và ô hiện tại hoàn thành góc cuối.

Duyệt từng hàng từ trái sang phải. Cạnh lớn nhất trong mọi ô là đáp án.

## Ví dụ

Lưới ba hàng là `0 1 1 1`, `1 1 1 1` và `0 1 1 1`. Ba cột bên phải tạo hình vuông cạnh 3. Tại góc dưới phải, các giá trị phía trên, trái và chéo lần lượt là 2, 2, 2, nên giá trị mới là 3.

## Luyện tập

1. Nếu một ô 1 có ba giá trị lân cận là 2, 1, 3, cạnh lớn nhất kết thúc ở đó là bao nhiêu?
2. Lưới `1 1 1 / 1 0 1 / 1 1 1` có hình vuông toàn 1 lớn nhất cạnh bao nhiêu?

### Đáp án gợi ý

1. Cạnh 2, theo `1 + min(2, 1, 3)`.
2. Cạnh 1. Mỗi hình vuông cạnh 2 trong lưới này đều chứa tâm 0.

Xem [cheatsheet của bài](/cheatsheet/tim-hinh-vuong-toan-o-mot-lon-nhat/).
