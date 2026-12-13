---
title: "Duyệt lưới chữ nhật theo vòng xoắn"
summary: "Thu dần bốn biên để đi theo vòng xoắn và xử lý phần chỉ còn một hàng hoặc một cột."
grades: [9]
topic: "Duyệt lưới bằng bốn biên"
keywords: ["lớp 9","ma trận","vòng xoắn","biên","truy vết"]
---

## Mục tiêu

- Xác định thứ tự duyệt bốn cạnh của một lớp lưới.
- Dừng đúng khi biên giao nhau để tránh đọc lại ô.

## Giải thích

Dùng bốn biên gồm hàng trên, hàng dưới, cột trái và cột phải. Đọc hàng trên từ trái sang phải rồi tăng hàng trên. Nếu phần còn lại vẫn có ô, đọc cột phải từ trên xuống rồi giảm cột phải. Tương tự, đọc hàng dưới từ phải sang trái rồi giảm hàng dưới, sau đó đọc cột trái từ dưới lên rồi tăng cột trái. Trước mỗi cạnh, kiểm tra hàng trên chưa vượt hàng dưới và cột trái chưa vượt cột phải.

Mỗi lần đọc xong một cạnh, phần chưa đọc vẫn có dạng hình chữ nhật hoặc đã rỗng. Việc thu một biên loại đúng các ô vừa đi qua khỏi lần đọc tiếp theo.

## Ví dụ

Lưới có hàng `A B C`, `D E F` và `G H I`. Hàng trên cho `A B C`, cột phải còn `F I`, hàng dưới còn `H G`, cột trái còn `D`. Sau khi thu các biên, phần giữa chỉ có `E`. Kết quả là `A B C F I H G D E`.

## Luyện tập

1. Duyệt vòng xoắn lưới 2 hàng `1 2 3` và `4 5 6`.
2. Với lưới chỉ có một hàng, ở bước nào nên dừng và vì sao?

### Đáp án gợi ý

1. `1 2 3 6 5 4`.
2. Dừng sau khi đọc hàng trên. Tăng hàng trên làm nó vượt hàng dưới, nên phần còn lại rỗng.

Xem [cheatsheet của bài](/cheatsheet/duyet-ma-tran-theo-vong-xoan/).
