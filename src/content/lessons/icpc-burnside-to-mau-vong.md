---
title: "Đếm cách tô màu vòng tay khi được phép xoay và lật"
summary: "Dùng Burnside trên nhóm đối xứng của đa giác, tính riêng các trục phản xạ khi số hạt chẵn."
grades: [12]
topic: "Đếm cách tô màu vòng tay khi được phép xoay và lật"
keywords: ["lớp 12","HSG Tin học","ICPC","Tổ hợp và trò chơi","Burnside","bracelet","nhóm nhị diện"]
---

## Sau bài này

Dùng Burnside trên nhóm đối xứng của đa giác, tính riêng các trục phản xạ khi số hạt chẵn.

## Ý tưởng và điều kiện áp dụng

Giả sử n≥3 hạt, mỗi hạt có thể nhận một trong q màu. Hai cách tô cùng một vòng tay nếu biến đổi được bằng phép xoay hoặc lật. Với một phép biến đổi, mọi hạt thuộc cùng chu trình phải cùng màu để cấu hình giữ nguyên. Mỗi chu trình có q cách chọn màu.

Phép xoay s vị trí có gcd(n,s) chu trình. Khi n lẻ, mỗi trục phản xạ đi qua một đỉnh và trung điểm cạnh đối diện, giữ một hạt cố định và đổi chỗ các cặp còn lại, tạo (n+1)/2 chu trình. Khi n chẵn, có n/2 trục qua hai hạt đối diện, tạo n/2+1 chu trình, và n/2 trục qua hai khe đối diện, tạo n/2 chu trình. Cộng số cách cố định của cả n phép quay lẫn n phép lật rồi chia 2n. Khi tính theo modulo, chỉ chia bằng nghịch đảo nếu 2n khả nghịch.

## Ví dụ có lời giải

Với n=6 và q=2, tổng từ các phép quay là 64+2+4+8+4+2=84. Ba trục qua hai hạt, mỗi trục giữ 2⁴=16 cách. Ba trục qua hai khe, mỗi trục giữ 2³=8 cách. Có (84+48+24)/12=13 vòng tay. Khi chỉ xét phép quay, kết quả là 84/6=14.

## Luyện tập

1. Với n=5 và hai màu, có bao nhiêu vòng tay?
2. Một phép lật qua hai khe của vòng 8 hạt cố định bao nhiêu cách tô với ba màu?

## Đáp án

1. Tổng phép quay là 32+4·2=40. Năm phép lật, mỗi phép có ba chu trình nên đóng góp 40. Lấy (40+40)/10=8.
2. Có bốn cặp hạt đổi chỗ và không có hạt nào đứng yên. Số cách là 3⁴=81.

Xem [phiếu tra nhanh](/cheatsheet/icpc-burnside-to-mau-vong/).
