---
title: "Mã hóa phân hoạch tập bằng chuỗi tăng trưởng"
summary: "Biểu diễn mỗi phân hoạch tập không nhãn duy nhất bằng chuỗi mà nhãn mới chỉ xuất hiện theo thứ tự kế tiếp."
grades: [11]
topic: "Tổ hợp và chuẩn hóa nhãn HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "phân hoạch"]
---

## Mục tiêu
Mã hóa phân hoạch một tập có thứ tự phần tử thành restricted growth string (RGS) và chứng minh không đếm lặp do đổi tên các khối.

## Định nghĩa
Với phần tử 1,...,n, đặt nhãn a1=0. Mỗi ai với i>1 phải thỏa ai<=1+max(a1,...,a(i-1)). Nhãn bằng nhau nghĩa là phần tử ở cùng khối; nhãn mới được tạo đúng theo thứ tự xuất hiện đầu tiên. Ví dụ, nhãn 0,1,0,2 mô tả các khối {1,3},{2},{4}.

## Vì sao mã hóa một-một
Từ phân hoạch, gán 0 cho khối chứa phần tử đầu; quét phần tử theo thứ tự, khi gặp khối chưa xuất hiện thì cấp nhãn kế tiếp. Cách gán bị xác định duy nhất. Ngược lại, một RGS xác định duy nhất các nhóm cùng nhãn. Do đó phân hoạch không nhãn được chuẩn hóa thành đúng một chuỗi.
Để liệt kê, ở vị trí tiếp theo chỉ thử các nhãn 0 đến max đã có cộng 1. Số nhãn cuối cùng chính là số khối.

## Ví dụ có lời giải
Chuỗi 0,1,0,2 tạo ba khối: phần tử 1 và 3; phần tử 2; phần tử 4. Chuỗi 0,2,1 bị loại vì nhãn 2 xuất hiện khi nhãn 1 chưa từng xuất hiện; nếu đổi tên hai khối thì chuẩn hóa lại thành 0,1,2.

## Bài tập và lời giải
1. Phân hoạch {1,4},{2,3} có RGS nào? Lời giải: 0,1,1,0; khối chứa 1 nhận nhãn đầu tiên.
2. Nêu một RGS độ dài 4 có đúng hai nhãn. Lời giải: 0,1,0,1 hợp lệ; nhãn 1 xuất hiện sau nhãn 0 và hai nhãn đều được dùng.

Xem [cheatsheet](/cheatsheet/hsg11-ma-hoa-phan-hoach-bang-chuoi-tang/).
