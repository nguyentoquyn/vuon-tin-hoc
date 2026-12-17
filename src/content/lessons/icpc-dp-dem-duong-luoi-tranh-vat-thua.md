---
title: "Đếm đường đi trên lưới lớn có ít chướng ngại vật"
summary: "Dùng tổ hợp các bước và trừ đường theo chướng ngại đầu tiên gặp."
grades: [12]
topic: "Đếm đường đi trên lưới lớn có ít chướng ngại vật"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","lattice path","combinatorics DP"]
---

## Sau bài này

Dùng tổ hợp các bước và trừ đường theo chướng ngại đầu tiên gặp.

## Ý tưởng và điều kiện áp dụng

Chỉ cho đi phải hoặc xuống. Từ (a,b) đến (c,d) với tọa độ không giảm, số đường tự do là C((c−a)+(d−b),c−a). Sắp các ô chặn cùng ô đích theo thứ tự tô pô tăng tọa độ, có thể dùng từ điển (hàng,cột). Với mỗi điểm p, lấy đường tự do từ đầu rồi trừ dp[q] nhân số đường q→p cho từng ô chặn q trước đó. dp[q] đếm đường gặp q là chướng ngại đầu. Xét riêng nếu đầu hoặc đích bị chặn.

## Ví dụ có lời giải

Từ (0,0) đến (2,2) có 6 đường tự do. Chặn (1,1), có C(2,1)=2 đường đến đó và 2 đường đi tiếp, loại 4. Còn 2.

## Luyện tập

1. Nếu không có chướng ngại thì còn mấy đường?
2. Vì sao không trừ tất cả đường tự do qua mỗi q một cách độc lập?

## Đáp án

1. 6 như tổ hợp ban đầu.
2. Một đường qua nhiều chướng ngại sẽ bị trừ lặp. Quy tắc chướng ngại đầu chia các nhóm rời nhau.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-dem-duong-luoi-tranh-vat-thua/).
