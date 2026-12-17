---
title: "Theo dõi từng bước trên cây tìm kiếm nhị phân"
summary: Chèn khóa, lần theo nhánh trái/phải và duyệt cây để kiểm tra tính chất tìm kiếm.
grades:
  - 12
topic: "Chuyên đề Tin học 12: cây tìm kiếm nhị phân"
keywords:
  - lớp 12
  - cây nhị phân
  - BST
  - duyệt cây
  - tìm kiếm
---

## Sau bài này

- Chèn các khóa vào cây theo quy tắc nhỏ trái, lớn phải.
- Trace quá trình tìm khóa có/không có.
- Giải thích vì sao duyệt inorder cho dãy tăng khi BST thỏa điều kiện.

## Ý tưởng cốt lõi

Cây tìm kiếm nhị phân (BST) đặt khóa nhỏ hơn nút về cây con trái và khóa lớn hơn về cây con phải; quy ước xử lí khóa trùng phải được nêu riêng. Tìm kiếm so sánh tại nút rồi đi một nhánh. Cây lệch mạnh có thể gần như danh sách, nên thời gian không luôn logarit.

## Ví dụ có hướng giải

Chèn 8, 3, 10, 1, 6: 8 là gốc; 3 sang trái; 10 sang phải; 1 nằm trái của 3; 6 nằm phải của 3. Tìm 6 so 8 → trái, 3 → phải, gặp 6. Inorder cho 1, 3, 6, 8, 10.

Vẽ nút theo thứ tự chèn; ghi mỗi so sánh; thử khóa hiện có và khóa vắng; duyệt inorder bằng trái–nút–phải; nếu có trùng, áp dụng đúng quy ước đã đặt. Đếm số nút phải ghé thay vì khẳng định cây luôn cân bằng.

## Thử áp dụng

Chèn 7, 4, 9, 2, 5, 8 rồi tìm 6. Ghi các nút so sánh và kết quả inorder.

### Gợi ý đáp án

Cây có 7 gốc; 4 trái, 9 phải; 2 trái của 4; 5 phải của 4; 8 trái của 9. Tìm 6: 7 → 4 → 5 → phải rỗng, không tìm thấy. Inorder: 2, 4, 5, 7, 8, 9.

## Tự rà soát

- Kết quả inorder tăng dần với các khóa khác nhau trong BST hợp lệ.
- Ví dụ dùng khóa số khác nhau; cây không tự cân bằng trừ khi thuật toán cấu trúc bổ sung quy tắc cân bằng.
