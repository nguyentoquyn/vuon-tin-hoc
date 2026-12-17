---
title: "Đếm cách chia tập thành k nhóm (số Stirling loại hai)"
summary: "Số Stirling loại hai đếm phân hoạch n phần tử phân biệt thành đúng k khối không rỗng."
grades: [11]
topic: "Tổ hợp và số Stirling HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "Stirling"]
---

## Mục tiêu
Dùng truy hồi số Stirling loại hai để đếm phân hoạch thành đúng k nhóm không rỗng, không đánh nhãn các nhóm.

## Định nghĩa và truy hồi
Ký hiệu S(n,k). Thêm phần tử n vào phân hoạch của n-1 phần tử. Hoặc n tạo thành khối mới, còn lại được chia thành k-1 khối: S(n-1,k-1) cách. Hoặc n được thêm vào một trong k khối đã có: k*S(n-1,k) cách. Vì vậy
S(n,k)=S(n-1,k-1)+kS(n-1,k).
Cơ sở S(0,0)=1; S(n,0)=0 khi n>0; S(n,k)=0 nếu k>n. Khối không nhãn nhưng trường hợp thêm vào một khối có k lựa chọn hiện hữu.

## Ví dụ có lời giải
S(4,2)=S(3,1)+2S(3,2)=1+2*3=7. Có 7 cách chia bốn phần tử thành hai khối; tương đương chọn một tập con không rỗng khác toàn bộ rồi đồng nhất nó với phần bù, được (2^4-2)/2=7.

## Bài tập và lời giải
1. Tính S(3,1) và S(3,3). Lời giải: chỉ một khối có một cách; ba khối đơn cũng một cách, nên cả hai bằng 1.
2. Tại sao nhánh thêm phần tử mới tạo khối dùng S(n-1,k-1)? Lời giải: phần tử mới đã chiếm một trong k khối, nên n-1 phần tử cũ phải tạo k-1 khối.

Xem [cheatsheet](/cheatsheet/hsg11-so-stirling-chia-tap-thanh-nhom/).
