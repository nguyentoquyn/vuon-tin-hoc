---
title: "Cây Merkle – Xác định khối dữ liệu đã thay đổi"
summary: "So sánh hash của cây để tìm nhánh nào khác thay vì gửi lại toàn bộ bản sao."
grades: [12]
topic: "So sánh dữ liệu phân tán bằng cây hash"
keywords: ["lớp 12", "Merkle tree", "cây hash", "đồng bộ", "bản sao"]
---

## Mục tiêu

- Tạo hash lá từ các khối dữ liệu và hash cha từ hash con.
- Dùng hash gốc để kiểm tra hai bản sao có cùng nội dung không.
- Đi xuống nhánh khác nhau để xác định vùng cần so sánh lại.

## So sánh từ gốc xuống lá

Merkle tree gom các hash thành cây. Mỗi lá đại diện một khối dữ liệu; mỗi nút cha là hash của các hash con theo thứ tự đã quy định. Nếu hai bản sao có cùng hash gốc, chúng có cùng cấu trúc hash theo giả định hàm băm an toàn. Nếu gốc khác, so sánh hash hai nhánh con rồi chỉ đi sâu vào nhánh lệch.

Cây giúp tìm vùng khác nhau mà không gửi cả tập dữ liệu mỗi lần kiểm tra. Hash là dấu vết so sánh, không phải bản sao dữ liệu và không cho biết nội dung gốc của khối. Hàm băm cần chống va chạm phù hợp với mục tiêu bảo vệ.

## Ví dụ

Tệp được chia thành bốn khối A, B, C, D. Bản sao X và Y có cùng hash cho các nhánh chứa A, B và D, nhưng hash của nhánh C khác. Hai máy chỉ cần trao đổi lại khối C và xác minh hash sau khi sửa, thay vì gửi lại cả bốn khối.

## Luyện tập

1. Hai máy có cùng hash gốc. Theo giả định của bài, điều này gợi ý gì?
2. Hash gốc khác nhau, nhánh trái giống nhau còn nhánh phải khác. Nên kiểm tra tiếp nhánh nào?

## Đáp án gợi ý

1. Dữ liệu được tóm tắt trong cây có thể giống nhau; hash gốc là một dấu hiệu kiểm tra, không phải phép chứng minh tuyệt đối nếu bỏ qua giả định va chạm.
2. Đi sâu vào nhánh phải để tìm lá hoặc khối khác.

Xem [cheatsheet của bài](/cheatsheet/merkle-tree-tim-vung-ban-sao-khac/).
