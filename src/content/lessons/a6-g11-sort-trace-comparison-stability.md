---
title: "So sánh từng bước sắp xếp trên cùng một dãy"
summary: "Tin học 11 CS · Sắp xếp đơn giản: Sắp xếp nổi bọt, chọn và chèn đều có
  thể tạo thứ tự tăng nhưng trạng thái trung gian khác nhau. Ghi dãy sau mỗi
  lượt giúp thấy phép đổi và số thao tác."
grades:
  - 11
topic: Tin học 11 CS · Sắp xếp đơn giản
keywords:
  - lớp 11
  - Tin học 11 CS · Sắp xếp đơn giản
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Trace hai lượt đầu của insertion sort trên `[7,3,6,2]` và nêu phần đã có thứ tự.

**Tiêu chí hoàn thành**

Sau mỗi lượt, bất biến phù hợp với thuật toán vẫn đúng.

## Kiến thức trọng tâm

Sắp xếp nổi bọt, chọn và chèn đều có thể tạo thứ tự tăng nhưng trạng thái trung gian khác nhau. Ghi dãy sau mỗi lượt giúp thấy phép đổi và số thao tác.

## Ví dụ có hướng giải

Với `[5,2,4]`, lượt đầu bubble đưa 5 về cuối; selection chọn 2 lên đầu; insertion chèn 2 trước 5 rồi chèn 4 giữa.

## Gợi ý đáp án

Chèn 3 vào trước 7: `[3,7,6,2]`; chèn 6 giữa 3 và 7: `[3,6,7,2]`. Ba phần tử đầu được sắp.

## Sản phẩm và lưu ý

- Bảng trạng thái song song của hai thuật toán.
- Dùng dãy ngắn để trace, không đánh đồng mọi thuật toán sắp xếp.
