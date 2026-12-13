---
title: "Chứng minh mệnh đề theo n bằng quy nạp"
summary: "Chứng minh cơ sở, giả thiết quy nạp và bước chuyển để suy ra mệnh đề đúng cho mọi số nguyên n trong miền."
grades: [11]
topic: "Chứng minh quy nạp HSG"
keywords: ["lớp 11", "HSG", "quy nạp", "chứng minh"]
---

## Mục tiêu
Tổ chức chứng minh quy nạp để không bỏ sót miền bắt đầu hoặc giả thiết dùng trong bước chuyển.

## Cấu trúc
Với mệnh đề P(n), n>=n0: (1) chứng minh P(n0); (2) giả sử P(k) đúng với một k>=n0; (3) từ đó suy ra P(k+1); kết luận P(n) đúng với mọi n>=n0. Cơ sở là điểm neo, bước quy nạp là mắt xích. Nếu kết luận cần hai giá trị trước, một cơ sở đơn có thể không đủ.

## Ví dụ có lời giải
Chứng minh 1+2+...+n=n(n+1)/2. Cơ sở n=1: hai vế bằng 1. Giả sử tổng đến k bằng k(k+1)/2. Thêm k+1: k(k+1)/2+(k+1)=(k+1)(k+2)/2, đúng công thức cho k+1. Vậy kết luận đúng với mọi n dương.

## Bài tập và lời giải
1. Chứng minh 1+3+...+(2n-1)=n². Lời giải: cơ sở n=1 đúng. Nếu tổng đến k là k², thêm số lẻ tiếp theo 2k+1 cho k²+2k+1=(k+1)².
2. Vì sao không thể dùng cơ sở n=2 nếu mệnh đề yêu cầu mọi n>=1 mà không xử lý n=1? Lời giải: chuỗi suy luận từ bước k sang k+1 chỉ đi về phía trước; không suy ra trường hợp nằm trước cơ sở.

Xem [cheatsheet](/cheatsheet/hsg11-quy-nap-co-so-ro-rang/).
