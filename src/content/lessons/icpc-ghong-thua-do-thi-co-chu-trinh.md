---
title: "Phân tích trạng thái thắng, thua và hòa bằng duyệt ngược"
summary: "Lan kết quả từ các trạng thái hết nước đi và để lại vùng có thể kéo dài."
grades: [12]
topic: "Phân tích trạng thái thắng, thua và hòa bằng duyệt ngược"
keywords: ["lớp 12","HSG Tin học","ICPC","Tổ hợp và trò chơi","game graph","retrograde analysis"]
---

## Sau bài này

Lan kết quả từ các trạng thái hết nước đi và để lại vùng có thể kéo dài.

## Ý tưởng và điều kiện áp dụng

Một trạng thái là đỉnh gồm vị trí và người đến lượt. Nếu không còn nước đi thì thua. Duyệt đồ thị cạnh đảo. Khi gặp trạng thái thua, mọi tiền nhiệm chưa rõ có thể đi vào nó nên thắng. Khi gặp trạng thái thắng, giảm số nước đi chưa bị bác của tiền nhiệm. Nếu tất cả nước đều dẫn đến trạng thái thắng của đối thủ, tiền nhiệm thua. Trạng thái còn chưa rõ là hòa nếu chơi vô hạn được tính hòa. Tổng O(V+E).

## Ví dụ có lời giải

A→B, B không có bước, C→D và D→C. B thua, A thắng. C và D luôn có một nước tiếp diễn và không nối tới A,B, nên hòa.

## Luyện tập

1. Nếu thêm cạnh C→B, C thành trạng thái gì?
2. Tại sao không dùng DFS với cờ đang thăm để gán ngay hòa?

## Đáp án

1. Thắng vì có thể đưa đối thủ đến B thua. D chỉ đi tới C nên sau đó thua.
2. Một vòng vẫn có thể có lối ra dẫn đến thắng hoặc thua, phải lan kết quả hết rồi mới phân loại vùng chưa rõ.

Xem [phiếu tra nhanh](/cheatsheet/icpc-ghong-thua-do-thi-co-chu-trinh/).
