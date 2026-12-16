---
title: "Thực hành CS: Trace chèn và tìm trên cây BST"
summary: "Chuyên đề Tin học 12 CS · Cây tìm kiếm nhị phân: Trong BST, khóa nhỏ
  hơn đi sang trái, lớn hơn sang phải theo quy ước không trùng. Thao tác chèn
  tìm vị trí lá theo so sánh; xóa có nhiều trường hợp cấu trúc."
grades:
  - 12
topic: Chuyên đề Tin học 12 CS · Cây tìm kiếm nhị phân
keywords:
  - lớp 12
  - Chuyên đề Tin học 12 CS · Cây tìm kiếm nhị phân
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Chuyên đề Tin học 12 CS · Cây tìm kiếm nhị phân.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Trong BST, khóa nhỏ hơn đi sang trái, lớn hơn sang phải theo quy ước không trùng. Thao tác chèn tìm vị trí lá theo so sánh; xóa có nhiều trường hợp cấu trúc.

## Ví dụ có hướng giải

Chèn 8, 4, 12, 6: 6 nhỏ hơn 8 nên sang trái, lớn hơn 4 nên sang phải. Tìm 6 theo đúng đường so sánh, không quét mọi nút.

## Nhiệm vụ luyện tập

Trace chèn 10, 5, 14, 2, 7, 6 rồi tìm 7 và 9. Ghi từng nút so sánh và kết luận.

### Gợi ý đáp án

6 trở thành con trái của 7; tìm 7 đi 10→5→7; tìm 9 đi 10→5→7→phải null. Với xóa, xác định lá/một con/hai con trước khi thay cấu trúc.

## Tự rà soát

- Mọi nút trái/phải thỏa bất biến BST sau chèn.
- Cây sau mỗi chèn và trace hai lần tìm.
- Thống nhất cách xử lí khóa trùng trước khi so sánh.
