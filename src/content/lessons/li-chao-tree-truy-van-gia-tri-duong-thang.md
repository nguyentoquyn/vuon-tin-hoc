---
title: "Li Chao tree: truy vấn giá trị đường thẳng"
summary: "Duy trì nhiều hàm tuyến tính và tìm giá trị nhỏ nhất tại một hoành độ."
grades: [10]
topic: "Cấu trúc dữ liệu cho các hàm tuyến tính"
keywords: ["lớp 10","Li Chao tree","đường thẳng","truy vấn min"]
---

## Sau bài này
- Nêu được bài toán chèn đường thẳng và truy vấn min tại x.
- Giải thích vì sao hai đường thẳng có thể đổi thứ tự tối đa một lần.
- Theo dõi đường thẳng nào được lưu trên đường truy vấn.

## Chia miền x thành các đoạn

Li Chao tree lưu các đường thẳng (y=mx+b) trên một miền x đã biết. Mỗi nút ứng với một đoạn. Khi chèn đường mới, so sánh nó với đường đang lưu tại điểm giữa. Giữ đường tốt hơn tại điểm giữa ở nút, rồi đẩy đường còn lại xuống nửa mà nó có thể tốt hơn. Hai đường thẳng cắt nhau nhiều nhất một lần, nên đường còn lại chỉ cần đi về một phía.

Khi truy vấn tại x, đi từ nút gốc tới lá tương ứng với x. Lấy giá trị nhỏ nhất trong các đường gặp trên đường đi đó. Bất biến cần giữ là: mọi đường có thể cho giá trị nhỏ nhất tại x phải được lưu trên đường truy vấn của x.

Ví dụ miền x từ 0 đến 8 có (f(x)=2x+1) và (g(x)=-x+7). Tại x=0, f cho 1 còn g cho 7; tại x=8, f cho 17 còn g cho −1. Hai đường đổi thứ tự quanh x=2. Cây có thể giữ g ở nút lớn và f ở nhánh bên trái; truy vấn x=0 gặp cả hai ứng viên, còn x=8 gặp g.

Với miền nguyên dài C, chèn và truy vấn thường mất O(log C). Nếu chỉ truy vấn một tập x cố định, có thể nén tọa độ thành các x đó. Cần tránh tràn số khi tính mx+b.

## Luyện tập
1. Trong ví dụ, đường nào cho giá trị nhỏ hơn tại x=0? Còn tại x=8?
2. Vì sao khi chèn một đường mới chỉ cần đẩy nó về một phía của đoạn?

### Đáp án gợi ý
1. Tại 0, f cho 1 nên f nhỏ hơn. Tại 8, g cho −1 nên g nhỏ hơn.
2. Hiệu của hai hàm tuyến tính cũng là hàm tuyến tính, nên dấu chỉ có thể đổi tối đa một lần trên đoạn.

Tham khảo: [Convex hull trick và Li Chao tree](https://cp-algorithms.com/geometry/convex_hull_trick.html).

Xem [cheatsheet của bài](/cheatsheet/li-chao-tree-truy-van-gia-tri-duong-thang/).
---