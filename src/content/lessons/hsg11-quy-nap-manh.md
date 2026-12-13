---
title: "Dùng quy nạp mạnh khi bước sau cần nhiều trường hợp"
summary: "Giả sử mọi mệnh đề trước k thay vì chỉ P(k) để xử lý truy hồi phụ thuộc nhiều giá trị nhỏ hơn."
grades: [11]
topic: "Quy nạp mạnh và truy hồi HSG"
keywords: ["lớp 11", "HSG", "quy nạp mạnh", "truy hồi"]
---

## Mục tiêu
Chọn quy nạp mạnh khi chứng minh P(k+1) cần nhiều giá trị trước, chẳng hạn mọi 1..k, hoặc khi phân tích một đối tượng thành các phần nhỏ hơn.

## Nguyên lý
Cơ sở kiểm tra đủ trường hợp nhỏ nhất. Ở bước k, giả sử P(n0),...,P(k) đều đúng rồi chứng minh P(k+1). Khác với quy nạp thường, giả thiết mạnh hơn giúp dùng bất kỳ giá trị nhỏ hơn k+1. Vẫn phải bảo đảm từng bài toán con nằm trong miền đã chứng minh.

## Ví dụ có lời giải
Mọi số nguyên n>=2 là tích các số nguyên tố. Cơ sở n=2: 2 là nguyên tố. Với n>2, nếu n nguyên tố thì xong; nếu hợp số, n=ab với 2<=a,b<n. Theo giả thiết mạnh, a và b là tích các số nguyên tố; ghép hai phân tích lại được phân tích của n.

## Bài tập và lời giải
1. Chứng minh mọi số nguyên n>=12 biểu diễn được thành 4a+5b với a,b>=0. Lời giải: cơ sở 12=4*3, 13=4*2+5, 14=4+2*5, 15=3*5. Nếu n>=16 biểu diễn được, n=4+(n-4); n-4>=12, nên biểu diễn có sẵn cộng thêm một 4.
2. Vì sao cần bốn trường hợp cơ sở trong lời giải vừa rồi? Lời giải: bước chuyển từ n-4 lên n giảm đối số 4; để áp dụng từ 16 trở đi phải có các giá trị 12,13,14,15.

Xem [cheatsheet](/cheatsheet/hsg11-quy-nap-manh/).
