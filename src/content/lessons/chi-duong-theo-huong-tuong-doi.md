---
title: "Viết chỉ dẫn theo hướng cố định hoặc hướng đang nhìn"
summary: "Phân biệt lệnh theo các hướng của lưới với lệnh tiến theo hướng hiện tại của nhân vật."
grades: [6]
topic: "Hệ quy chiếu cho chỉ dẫn trên lưới"
keywords: ["lớp 6","chỉ dẫn","hướng cố định","hướng tương đối"]
---

## Sau bài này

- Giải thích cách hiểu của lệnh “đi sang đông” và “tiến”.
- Dự đoán vị trí cuối của cùng một chương trình với hai hướng khởi đầu.

## Hướng của lưới và hướng của nhân vật

Trên lưới có kí hiệu bắc ở cạnh trên, lệnh `đi sang đông 2 ô` di chuyển sang phải 2 ô của lưới. Lệnh `tiến 2 ô` di chuyển theo hướng nhân vật đang nhìn. Nếu đổi hướng ban đầu, đường đi của lệnh `tiến` có thể đổi theo.

Viết trạng thái bằng một cặp tọa độ kèm hướng. Trong lưới của bài này, bước đông tăng cột, bước bắc tăng hàng. Lệnh `đi sang đông` giữ nguyên hướng nhìn. Lệnh `rẽ phải` chỉ đổi hướng nhìn và giữ nguyên vị trí.

## Ví dụ

Từ `(2, 2)`, nhân vật nhìn bắc. Chuỗi `tiến 1 ô → rẽ phải → tiến 2 ô` đưa nhân vật đến `(2, 3)` rồi `(4, 3)`, hướng đông. Nếu nhân vật ban đầu nhìn đông, điểm cuối là `(3, 0)`, hướng nam.

## Tự luyện

1. Từ `(1, 1)` nhìn tây, thực hiện `đi sang đông 2 ô → tiến 1 ô`. Ghi vị trí và hướng cuối.
2. Viết hai lệnh theo hướng cố định để từ `(2, 2)` tới `(4, 3)` dù nhân vật đang nhìn hướng nào.

### Đáp án gợi ý

1. Di chuyển tới `(3, 1)` theo hướng cố định, rồi tiến về tây đến `(2, 1)`. Hướng nhìn cuối vẫn là tây.
2. Có thể dùng `đi sang đông 2 ô → đi sang bắc 1 ô`.
