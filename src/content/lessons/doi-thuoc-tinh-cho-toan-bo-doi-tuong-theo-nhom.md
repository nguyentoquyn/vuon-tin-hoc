---
title: "Áp cùng thay đổi cho những vật đang được chọn"
summary: "Duyệt một danh sách chọn rồi dịch các đối tượng để giữ khoảng cách giữa chúng."
grades: [8]
topic: "Biến đổi đồng loạt theo tập chọn"
keywords: ["lớp 8","danh sách đối tượng","biến đổi","khoảng cách"]
---

## Sau bài này

- Xác định phạm vi ảnh hưởng bằng tập đang chọn.
- Dự đoán tọa độ mới khi cộng cùng độ dời cho mọi thành viên.

## Kiến thức

Mỗi vật có tọa độ riêng. Lấy danh sách các vật đã chọn, rồi cộng cùng dx và dy vào tọa độ từng vật. Hiệu tọa độ giữa hai vật được chọn giữ nguyên vì cả hai được cộng như nhau. Vật ngoài tập chọn giữ vị trí cũ.

## Ví dụ

A(1, 2), B(4, 3), C(5, 6). Chọn A và B rồi dịch (2, −1). A tới (3, 1), B tới (6, 2), C giữ (5, 6). B vẫn lệch A (3, 1).

## Tự luyện

1. Chọn B và C rồi dịch (0, 3) trên vị trí ban đầu. Vật nào không đổi?
2. Nếu A được thêm vào danh sách chọn hai lần, lỗi gì có thể xảy ra trong một vòng duyệt thông thường?

### Đáp án gợi ý

1. A không đổi. B thành (4, 6) và C thành (5, 9).
2. A có thể bị dịch hai lần. Dùng một mã duy nhất cho mỗi vật trước khi áp thay đổi.
