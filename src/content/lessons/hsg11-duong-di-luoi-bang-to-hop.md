---
title: "Đếm đường đi đơn điệu trên lưới bằng tổ hợp"
summary: "Đếm đường đi đơn điệu trên lưới bằng cách chọn vị trí bước xuống."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
---

## Mục tiêu
Đếm đường đi đơn điệu trên lưới bằng cách chọn vị trí bước xuống.

## Bài toán và giả định
Từ ô (0,0) tới (R,C), chỉ đi xuống hoặc sang phải. Mỗi đường cần R bước xuống và C bước phải, tổng R+C bước.

## Thiết kế
Chọn R vị trí trong R+C vị trí để đặt bước xuống; các vị trí còn lại là bước phải. Số đường bằng C(R+C,R). Có vật cản thì công thức trực tiếp không đủ; cần DP hoặc tách theo cấu trúc vật cản.

## Ví dụ từng bước
Từ (0,0) tới (2,3) cần 2 bước xuống, 3 bước phải. Chọn 2 vị trí xuống trong 5 vị trí được C(5,2)=10 đường. D,R,D,R,R là một trong số đó.

## Vì sao đúng
Mỗi đường xác định duy nhất tập vị trí có bước xuống; từ tập đó dựng ngược lại duy nhất cả đường. Đây là song ánh với tập con kích thước R.

## Độ phức tạp và biên
Tính tổ hợp cần O(min(R,C)) phép nhân/chia; đáp án có thể lớn. Với vật cản thường dùng DP lưới O(RC). R,C là số bước, không phải số ô: đích (2,3) có 3 hàng và 4 cột nếu đánh từ 0. Nếu một chiều bằng 0 chỉ có một đường.

## Bài tập
1. Có bao nhiêu đường từ (0,0) tới (1,2)?
2. Từ (0,0) tới (2,2), có bao nhiêu đường đơn điệu?

## Lời giải có giải thích
1. Có C(3,1)=3 đường: chọn vị trí bước xuống.
2. Cần 2 bước xuống trong 4 bước, nên có C(4,2)=6.

Xem [cheatsheet](/cheatsheet/hsg11-duong-di-luoi-bang-to-hop/).
