---
title: "Đếm thứ tự xử lý công việc trên cây phụ thuộc"
summary: "Dùng công thức hook length của cây gốc khi cha luôn đứng trước con."
grades: [12]
topic: "Đếm thứ tự xử lý công việc trên cây phụ thuộc"
keywords: ["lớp 12","HSG Tin học","ICPC","Tổ hợp và trò chơi","tree hook length","linear extension"]
---

## Sau bài này

Dùng công thức hook length của cây gốc khi cha luôn đứng trước con.

## Ý tưởng và điều kiện áp dụng

Mỗi công việc là một đỉnh. Cha phải xong trước con, không có ràng buộc thêm. Sau u, trộn các thứ tự hợp lệ của cây con bằng hệ số đa thức theo kích thước từng nhánh. Tích lũy đệ quy làm triệt tiêu các giai thừa trung gian, cho số thứ tự n!/Π size[u]. Sau lượt tính size O(n), tính tích hoặc làm modulo nguyên tố p>n để mọi size có nghịch đảo.

## Ví dụ có lời giải

Gốc 1 có con 2,3, và 2 có con 4. Kích thước cây con là 4,2,1,1. Số thứ tự 4!/(4·2)=3. Sau 1, ba cách là 2,4,3; 2,3,4; 3,2,4.

## Luyện tập

1. Cây đường thẳng n đỉnh, gốc ở đầu, có bao nhiêu thứ tự?
2. Nếu thêm yêu cầu 3 phải trước 4 trong ví dụ, công thức gốc còn đủ không?

## Đáp án

1. 1, vì mỗi đỉnh phải đứng sau mọi đỉnh trước nó trên đường.
2. Không. Ràng buộc mới nối giữa hai nhánh và làm mất tính độc lập khi trộn.

Xem [phiếu tra nhanh](/cheatsheet/icpc-hook-length-dem-thu-tu-cay/).
