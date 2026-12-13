---
title: "Đếm nghiệm có cận trên bằng nguyên lý bù trừ"
summary: "Đếm nghiệm không âm của tổng cố định với từng biến bị chặn bằng tổng bù trừ trên các biến vượt ngưỡng."
grades: [11]
topic: "Nguyên lý bù trừ và tổ hợp HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "bù trừ"]
---

## Mục tiêu
Tính số nghiệm của x1+...+xk=N với 0<=xi<=Ui bằng sao-vạch kết hợp bao hàm-loại trừ.

## Công thức
Bỏ cận trên, số nghiệm không âm là C(N+k-1,k-1). Với tập J các biến vượt cận, đặt yj=xj-(Uj+1) cho mỗi j thuộc J; phần tổng còn lại giảm Uj+1. Bao hàm-loại trừ cho
Σ_{J subset [k]} (-1)^|J| C(N-Σ_{j in J}(Uj+1)+k-1,k-1),
trong đó C(m,k-1)=0 nếu m<k-1 hoặc tổng còn lại âm. Dấu luân phiên sửa đếm thừa do vi phạm nhiều cận cùng lúc.

## Ví dụ có lời giải
Đếm x1+x2=5, 0<=xi<=3. Không cận trên có C(6,1)=6 nghiệm. Nghiệm vi phạm x1>=4 có cách đặt y1=x1-4, khi đó tổng còn 1 cho hai biến: C(2,1)=2. Tương tự x2>=4 có 2. Hai vi phạm đồng thời không thể xảy ra vì 5<8. Kết quả 6-2-2=2, là (2,3),(3,2).

## Bài tập và lời giải
1. Đếm x1+x2=4 với 0<=xi<=2. Lời giải: không cận có 5 nghiệm; trừ x1>=3 (2 nghiệm), x2>=3 (2 nghiệm); giao hai điều kiện rỗng, còn 1 nghiệm (2,2).
2. Tại sao biến vượt cận Ui bắt đầu từ Ui+1 chứ không phải Ui? Lời giải: giá trị Ui vẫn hợp lệ; vi phạm đầu tiên là Ui+1, vì vậy dịch đúng Ui+1 đơn vị để đếm phần bù.

Xem [cheatsheet](/cheatsheet/hsg11-nghiem-co-can-duoi-bang-bu-tru/).
