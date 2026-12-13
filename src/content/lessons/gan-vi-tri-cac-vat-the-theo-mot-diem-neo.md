---
title: "Gắn vị trí các vật thể theo một điểm neo"
summary: "Dùng độ lệch cố định so với điểm neo để dời cả cụm mà giữ nguyên bố cục bên trong."
grades: [8]
topic: "Tọa độ tương đối của một cụm vật thể"
keywords: ["lớp 8","điểm neo","độ lệch","tọa độ tương đối"]
---

## Sau bài này

- Tính tọa độ của vật từ điểm neo và độ lệch.
- Cập nhật cả cụm khi điểm neo đổi vị trí.

## Vị trí của mỗi phần được tính từ cùng một mốc

Khi tạo nhân vật gồm thân, nhãn và biểu tượng, chọn một điểm neo cho cả cụm. Với từng phần, lưu độ lệch `(dx, dy)` so với điểm neo. Nếu neo ở `(x, y)`, đặt phần ở `(x + dx, y + dy)` trong mỗi lượt cần cập nhật.

Dời cả cụm bằng cách đổi điểm neo rồi tính lại tọa độ cho từng phần. Các độ lệch giữ nguyên nên bố cục bên trong giữ nguyên. Ghi hệ tọa độ đang dùng, đặc biệt là chiều tăng của y, để đặt đúng phần trên hoặc dưới.

## Ví dụ

Mô hình toa xe có neo ở `(20, 10)`. Hai bánh lệch `(-4, -2)` và `(4, -2)`. Vị trí bánh là `(16, 8)` và `(24, 8)`. Sau khi neo sang `(25, 13)`, bánh ở `(21, 11)` và `(29, 11)`.

## Tự luyện

1. Neo là `(10, 10)`, nhãn lệch `(2, 5)`. Sau khi neo tới `(6, 11)`, nhãn ở đâu?
2. Muốn đặt một biểu tượng từ neo `(18, 10)` đến vị trí `(14, 13)`, ghi độ lệch nào?

### Đáp án gợi ý

1. Nhãn ở `(8, 16)`.
2. Ghi `(-4, 3)` vì `14 − 18 = −4` và `13 − 10 = 3`.
