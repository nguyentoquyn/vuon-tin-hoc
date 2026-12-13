---
title: "Persistent segment tree: tìm phần tử thứ k trong đoạn"
summary: "So sánh hai phiên bản tiền tố để trả lời truy vấn thứ hạng trong một đoạn."
grades: [10]
topic: "Lưu nhiều phiên bản của cây đoạn"
keywords: ["lớp 10","persistent segment tree","kth","thứ hạng"]
---

## Sau bài này
- Tạo một phiên bản cây tần suất sau mỗi phần tử.
- Dùng hiệu hai phiên bản để đếm giá trị trong đoạn.
- Đi xuống cây để tìm phần tử nhỏ thứ k.

## Mỗi tiền tố có một phiên bản

Nén các giá trị thành thứ hạng 1, 2, …, V. Gốc (root_i) biểu diễn tần suất các thứ hạng trong i phần tử đầu. Khi thêm một giá trị, chỉ các nút trên đường từ gốc tới lá của thứ hạng đó thay đổi. Ta tạo bản sao cho đường này và dùng lại các nút còn lại; phiên bản cũ vẫn giữ nguyên.

Với đoạn chỉ số [l,r], lấy hiệu tần suất giữa (root_r) và (root_{l-1}). Trong mỗi nút con trái, số phần tử của đoạn bằng tổng ở cây phải trừ tổng ở cây trái. Nếu k không vượt số đó, đi trái; nếu lớn hơn, trừ số đó khỏi k rồi đi phải. Khi tới lá, thứ hạng ở lá là phần tử nhỏ thứ k.

Ví dụ dãy [4,1,3,1,2], xét vị trí 2 đến 5: đoạn là [1,3,1,2]. Số lần xuất hiện của 1 là 2, của 2 là 1 và của 3 là 1. Với k=3, hai phần tử nhỏ nhất là 1, nên nhánh trái có 2 phần tử; đi nhánh phải với k mới là 1, nhận giá trị 2.

Mỗi lần thêm một phần tử tạo O(log V) nút mới; truy vấn k-th mất O(log V). Bất biến quan trọng: hiệu hai gốc chỉ chứa đúng các phần tử trong đoạn cần hỏi. k phải nằm trong [1, r−l+1].

## Luyện tập
1. Dãy [5,2,8,2,6], đoạn vị trí 2 đến 5 là [2,8,2,6]. Phần tử nhỏ thứ hai là gì?
2. Truy vấn k=5 có hợp lệ cho đoạn gồm bốn phần tử không?

### Đáp án gợi ý
1. Sắp xếp đoạn được [2,2,6,8], phần tử nhỏ thứ hai là 2.
2. Không; k phải từ 1 đến 4.

Xem [cheatsheet của bài](/cheatsheet/persistent-segment-tree-tim-kth-trong-doan/).
---