---
title: "Định lý Sprague–Grundy và cách kết hợp các trò chơi"
summary: "Tính mex của các trạng thái kế tiếp rồi XOR các trò con."
grades: [12]
topic: "Định lý Sprague–Grundy và cách kết hợp các trò chơi"
keywords: ["lớp 12","HSG Tin học","ICPC","Tổ hợp và trò chơi","Sprague–Grundy","mex"]
---

## Sau bài này

Tính mex của các trạng thái kế tiếp rồi XOR các trò con.

## Ý tưởng và điều kiện áp dụng

Với trò chơi vô tư có quy tắc đi cuối thắng và trạng thái hữu hạn không chu trình, g(s)=mex tập g của mọi nước đi. Trạng thái hết nước đi có g=0. Khi mỗi lượt chỉ được thay đổi một trò con, giá trị Grundy toàn bộ là XOR của các g con. XOR 0 là thế thua nếu hai người đi tối ưu. Có thể tính g theo thứ tự tô pô ngược của đồ thị trạng thái.

## Ví dụ có lời giải

Một đống cho bỏ 1 hoặc 2 viên. g[0]=0,g[1]=1,g[2]=2,g[3]=0. Hai đống kích thước 1 và 2 cho XOR 1 XOR 2=3, thế thắng. Bỏ một viên từ đống 2 cho hai giá trị 1 và 1.

## Luyện tập

1. Hai đống đều có g=2 là thế gì?
2. Có áp dụng ngay nếu mỗi lượt được đổi đồng thời cả hai đống không?

## Đáp án

1. Thua nếu chơi tối ưu, vì 2 XOR 2=0.
2. Không. Định lý tổng yêu cầu nước đi chỉ đổi một thành phần.

Xem [phiếu tra nhanh](/cheatsheet/icpc-grundy-tong-tro-choi/).
