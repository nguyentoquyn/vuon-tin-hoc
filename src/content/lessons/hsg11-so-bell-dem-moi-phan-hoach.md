---
title: "Đếm cách phân hoạch tập hợp (số Bell)"
summary: "Số Bell Bn đếm cách chia n phần tử phân biệt thành các khối không rỗng, không gắn nhãn cho khối."
grades: [11]
topic: "Tổ hợp và phân hoạch tập HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "Bell"]
---

## Mục tiêu
Định nghĩa số Bell, lập truy hồi đếm theo khối chứa một phần tử cố định và tính giá trị nhỏ bằng bảng.

## Định nghĩa và truy hồi
B_n là số phân hoạch tập {1,...,n} thành các khối không rỗng, với B_0=1 (phân hoạch rỗng). Xét khối chứa phần tử n+1. Chọn k trong n phần tử cũ để cùng khối đó: có C(n,k) cách; phân hoạch các n-k phần tử còn lại có B_(n-k) cách. Cộng k=0..n:
B_(n+1)=Σ C(n,k)B_(n-k)=Σ C(n,k)B_k.
Mỗi phân hoạch được đếm đúng một lần vì khối chứa n+1 là duy nhất.

## Ví dụ có lời giải
B0=1. B1=1. B2=C(1,0)B0+C(1,1)B1=2. B3=C(2,0)B0+C(2,1)B1+C(2,2)B2=1+2+2=5. B4=1+3+6+5=15. Các nhóm không có nhãn; đổi tên nhãn khối không tạo cách mới.

## Bài tập và lời giải
1. Có bao nhiêu cách phân hoạch ba phần tử? Lời giải: theo truy hồi, B3=5; gồm một khối, ba cách có một khối hai phần tử, và một cách chia thành ba khối đơn.
2. Vì sao không đếm chọn k người vào một khối cố định rồi nhân B_n? Lời giải: phần còn lại chỉ có n-k phần tử và được phân hoạch theo B_(n-k); khối chứa n+1 đã xác định nên không thể nhân với số phân hoạch của toàn bộ n.

Xem [cheatsheet](/cheatsheet/hsg11-so-bell-dem-moi-phan-hoach/).
