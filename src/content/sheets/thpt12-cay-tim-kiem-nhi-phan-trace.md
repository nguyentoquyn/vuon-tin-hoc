---
title: "Tra nhanh – Theo dõi từng bước trên cây tìm kiếm nhị phân"
summary: Phiếu thực hành và tự kiểm tra cho bài “Theo vết cây tìm kiếm nhị phân”.
grades:
  - 12
topic: "Chuyên đề Tin học 12: cây tìm kiếm nhị phân"
keywords:
  - lớp 12
  - cây nhị phân
  - BST
  - duyệt cây
  - tìm kiếm
  - phiếu tra nhanh
lesson: thpt12-cay-tim-kiem-nhi-phan-trace
---

## Mục đích

Ôn lại theo vết cây tìm kiếm nhị phân và tạo một dấu vết học tập có thể xem lại.

## Nhớ nhanh

cây nhị phân · BST · duyệt cây. Trước khi kết luận, nói rõ dữ liệu/đối tượng đang xét và điều kiện áp dụng.

## Quy trình thực hiện

1. Chốt quy tắc khóa trùng trước khi chèn.
2. Chèn từng khóa bằng so sánh từ gốc.
3. Trace tìm kiếm và ghi đường đi.
4. Duyệt inorder, kiểm tra thứ tự và đánh giá độ lệch cây.

## Tự kiểm tra

- Kết quả inorder tăng dần với các khóa khác nhau trong BST hợp lệ.
- Ví dụ dùng khóa số khác nhau; cây không tự cân bằng trừ khi thuật toán cấu trúc bổ sung quy tắc cân bằng.
- Ghi kết quả, bằng chứng hoặc câu hỏi còn vướng vào một dòng nhật kí.

## Câu hỏi kiểm tra nhanh

Chèn 7, 4, 9, 2, 5, 8 rồi tìm 6. Ghi các nút so sánh và kết quả inorder.

**Đối chiếu:** Cây có 7 gốc; 4 trái, 9 phải; 2 trái của 4; 5 phải của 4; 8 trái của 9. Tìm 6: 7 → 4 → 5 → phải rỗng, không tìm thấy. Inorder: 2, 4, 5, 7, 8, 9.
