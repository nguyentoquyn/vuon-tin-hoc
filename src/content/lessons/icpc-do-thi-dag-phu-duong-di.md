---
title: "Phủ các đỉnh của DAG bằng ít đường đi nhất"
summary: "Chuyển phép nối đuôi đường rời nhau thành bài ghép trên hai bản sao của DAG."
grades: [12]
topic: "Phủ các đỉnh của DAG bằng ít đường đi nhất"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","minimum path cover","DAG"]
---

## Sau bài này

Chuyển phép nối đuôi đường rời nhau thành bài ghép trên hai bản sao của DAG.

## Ý tưởng và điều kiện áp dụng

Tạo bản sao trái và phải của mỗi đỉnh, cạnh trái u đến phải v khi DAG có cung u→v. Mỗi cạnh ghép chọn một hậu nhiệm của u và một tiền nhiệm của v. Do giới hạn một cạnh tại mỗi bản sao, các nối ghép tạo thành đường hoặc chu trình. DAG loại trừ chu trình, nên M cạnh ghép trên n đỉnh cho n−M đường. Mỗi phủ bằng đường rời đỉnh cũng tạo một ghép tương ứng, chứng minh lấy M cực đại cho kết quả tối ưu.

## Ví dụ có lời giải

DAG có 1→2, 1→3, 2→4, 3→4. Ghép 1_trái–2_phải và 2_trái–4_phải cho đường 1→2→4. Đỉnh 3 đứng riêng. Không thể ghép 3 cạnh vì chỉ có hai đầu phải {2,3} cạnh tranh cho cùng đầu trái 1, còn 4 chỉ nhận một cạnh.

## Luyện tập

1. DAG là 1→2→3. Số đường tối thiểu?
2. Vì sao kết luận n−M hỏng với đồ thị chỉ có u→v và v→u?

## Đáp án

1. Một. Ghép 1_trái–2_phải và 2_trái–3_phải.
2. Ghép có thể chọn cả hai cung, tạo một chu trình, trong khi số đường cần không thể bằng 0.

Xem [phiếu tra nhanh](/cheatsheet/icpc-do-thi-dag-phu-duong-di/).
