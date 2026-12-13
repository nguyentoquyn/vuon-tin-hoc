---
title: "Tách và ghép dãy bằng implicit treap"
summary: "Dùng kích thước cây con để chia một dãy tại vị trí và đảo một khúc."
grades: [12]
topic: "Tách và ghép dãy bằng implicit treap"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","treap","đảo đoạn"]
---

## Sau bài này

Dùng kích thước cây con để chia một dãy tại vị trí và đảo một khúc.

## Ý tưởng và điều kiện áp dụng

Thứ tự duyệt giữa của treap biểu diễn dãy. Khóa ngầm là vị trí, nên split(T,k) tách k phần tử đầu dựa trên kích thước nhánh trái. Merge ghép hai dãy mà toàn bộ phần trái đứng trước phần phải, chọn gốc theo ưu tiên ngẫu nhiên. Đảo đoạn bằng cờ lười đổi bên trái/phải và lan cờ khi đi sâu. Với ưu tiên độc lập và xử lý đụng độ nhất quán, độ cao kỳ vọng O(log n).

## Ví dụ có lời giải

Muốn đảo chỉ số [1,4) của [a,b,c,d,e], tách lần đầu k=1, lần hai k=3 trên phần còn lại. Đảo [b,c,d] thành [d,c,b], ghép ra [a,d,c,b,e].

## Luyện tập

1. split(T,0) và split(T,n) cho gì?
2. Vì sao phải đẩy cờ đảo trước khi split?

## Đáp án

1. Lần lượt (rỗng,T) và (T,rỗng).
2. Trái vật lý có thể chưa là trái theo thứ tự hiện tại, khiến vị trí tách bị lệch.

Xem [phiếu tra nhanh](/cheatsheet/icpc-treap-an-chi-so/).
