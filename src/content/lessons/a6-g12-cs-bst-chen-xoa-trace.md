---
title: "Chèn và tìm kiếm trên cây tìm kiếm nhị phân (BST)"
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

## Nhiệm vụ của bạn

Trace chèn 10, 5, 14, 2, 7, 6 rồi tìm 7 và 9. Ghi từng nút so sánh và kết luận.

**Tiêu chí hoàn thành**

Mọi nút trái/phải thỏa bất biến BST sau chèn.

## Kiến thức trọng tâm

Trong BST, khóa nhỏ hơn đi sang trái, lớn hơn sang phải theo quy ước không trùng. Thao tác chèn tìm vị trí lá theo so sánh; xóa có nhiều trường hợp cấu trúc.

## Ví dụ có hướng giải

Chèn 8, 4, 12, 6: 6 nhỏ hơn 8 nên sang trái, lớn hơn 4 nên sang phải. Tìm 6 theo đúng đường so sánh, không quét mọi nút.

## Gợi ý đáp án

6 trở thành con trái của 7; tìm 7 đi 10→5→7; tìm 9 đi 10→5→7→phải null. Với xóa, xác định lá/một con/hai con trước khi thay cấu trúc.

## Sản phẩm và lưu ý

- Cây sau mỗi chèn và trace hai lần tìm.
- Thống nhất cách xử lí khóa trùng trước khi so sánh.
