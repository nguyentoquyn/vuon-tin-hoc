---
title: "Đọc dấu gạch chéo nằm trong tên một mục"
summary: "Nhận ra dấu đứng riêng để tách mục và cặp dấu liền nhau để giữ một dấu trong tên."
grades: [5]
topic: "Dấu phân cách trong chuỗi dữ liệu"
keywords: ["lớp 5", "dấu gạch chéo", "phân cách", "chuỗi", "tách mục"]
---

## Mục tiêu

- Đọc dấu gạch chéo đứng riêng như mốc sang mục kế tiếp.
- Đọc một cặp gạch chéo liên tiếp thành một dấu trong mục.
- Viết lại một danh sách ngắn theo đúng quy ước của bài.

## Giải thích

Một dòng có thể chứa nhiều tên thẻ. Trong bài này, gạch chéo `/` đứng riêng phân cách hai thẻ. Nếu dấu gạch chéo nằm trong tên thẻ, người viết ghi hai dấu `//`. Người đọc giữ một dấu `/` vào tên đang đọc rồi tiếp tục đọc tên ấy.

Ta dùng tên thẻ có chữ ở hai đầu và chỉ có dấu gạch chéo nằm giữa các từ. Đọc lần lượt từ trái sang phải để thấy dấu nào đứng một mình và dấu nào đi thành cặp.

## Ví dụ

Ba thẻ tên `Sáng`, `Đội A/B` và `Chiều` được ghi trong một dòng `Sáng/Đội A//B/Chiều`. Dấu riêng sau `Sáng` kết thúc thẻ đầu. Hai dấu giữa `A` và `B` cho một dấu `/` trong tên thẻ thứ hai. Dấu riêng trước `Chiều` bắt đầu thẻ cuối.

## Luyện tập

1. Tách dòng `Đỏ//Lam/Xanh` thành tên từng thẻ.
2. Viết một dòng cho hai thẻ `Gió/mây` và `Sóng` theo quy ước của bài.

## Đáp án gợi ý

1. Có hai thẻ `Đỏ/Lam` và `Xanh`. Cặp dấu cùng nằm trong tên thẻ đầu.
2. `Gió//mây/Sóng`. Cặp dấu ghi dấu trong tên đầu, dấu riêng tách tên tiếp theo.

Xem [cheatsheet của bài](/cheatsheet/ghi-dau-gach-cheo-ben-trong-mot-muc/).
