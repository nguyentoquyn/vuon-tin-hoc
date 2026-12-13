---
title: "ABI thống nhất cách hàm trao đổi dữ liệu"
summary: "Đọc quy ước gọi hàm về tham số, giá trị trả về và thanh ghi để ghép các module."
grades: [12]
topic: "Giao diện nhị phân giữa các module"
keywords: ["lớp 12", "ABI", "calling convention", "hàm", "liên kết"]
---

## Mục tiêu

- Nêu vai trò của ABI khi các module đã biên dịch cần gọi lẫn nhau.
- Nhận biết tham số, giá trị trả về và thanh ghi cần bảo toàn theo quy ước.
- Giải thích vì sao hai module phải tuân theo cùng một giao diện nhị phân.

## Lời gọi cần một thỏa thuận thấp cấp

Giao diện nhị phân ứng dụng (ABI) quy định cách mã đã biên dịch trao đổi ở mức máy: tham số được đặt ở thanh ghi hay trên ngăn xếp, giá trị trả về ở đâu, thanh ghi nào bên gọi phải giữ, cách căn chỉnh dữ liệu và cách đặt tên ký hiệu. ABI khác API ở chỗ lập trình viên có thể nhìn thấy lời gọi hàm trong mã nguồn, còn ABI cần tương thích giữa tệp máy và môi trường chạy.

Nếu module A nghĩ tham số đầu tiên nằm ở một thanh ghi còn module B đọc ở vị trí khác, chương trình có thể nhận giá trị sai dù cả hai tệp đều liên kết được. Quy ước phụ thuộc kiến trúc và hệ điều hành; không nên tự trộn các module đã xây dựng theo ABI không tương thích.

## Ví dụ

Một hàm nhận số nguyên n và trả tổng. Theo quy ước minh họa, bên gọi đặt n vào R0, bên được gọi đọc R0 và đặt kết quả vào R0. Nếu một module lại mong tham số nằm trên ngăn xếp, nó sẽ đọc sai vị trí; bộ dịch phải tạo lời gọi theo cùng một ABI.

## Luyện tập

1. Theo quy ước minh họa, tham số và kết quả của hàm nằm ở đâu?
2. Vì sao hai thư viện có cùng tên hàm trong mã nguồn vẫn có thể không tương thích ở mức nhị phân?

## Đáp án gợi ý

1. Bên gọi đặt tham số n vào R0; hàm trả kết quả trong R0.
2. Chúng có thể dùng ABI khác nhau về vị trí tham số, quy tắc lưu thanh ghi, bố cục dữ liệu hoặc quy ước ký hiệu.

Xem [cheatsheet của bài](/cheatsheet/abi-va-quy-uoc-truyen-tham-so/).
