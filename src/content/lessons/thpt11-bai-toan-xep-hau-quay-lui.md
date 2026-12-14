---
title: Giải bài toán xếp Hậu bằng quay lui
summary: Đặt lần lượt một Hậu ở mỗi hàng.
grades:
  - 11
topic: Tin học 11 · Chuyên đề Khoa học máy tính · Quay lui
keywords:
  - lớp 11
  - xếp Hậu
  - quay lui
  - đệ quy
  - đường chéo
  - ràng buộc
---

## Sau bài này

- Phát biểu được ràng buộc không ăn nhau của các quân Hậu.
- Mô tả được tìm kiếm theo từng hàng và hoàn tác khi bế tắc.
- Theo dõi được trạng thái cột và hai đường chéo.

## Ý tưởng chính

Đặt lần lượt một Hậu ở mỗi hàng. Một vị trí hợp lệ không cùng cột và không cùng đường chéo với các hàng trước. Nếu một hàng không còn vị trí hợp lệ, bỏ lựa chọn gần nhất và thử ô khác. Quay lui liệt kê có hệ thống; cắt nhánh khi ràng buộc đã bị vi phạm.

## Ví dụ

Với bàn cờ 4×4, một cách đặt theo cột từng hàng là [2, 4, 1, 3] nếu đánh số từ 1. Hai quân ở hàng r và s không cùng đường chéo khi |col[r]−col[s]| khác |r−s|.

## Thực hành

Kiểm tra bố trí [2, 4, 1, 3] trên bàn 4×4: không trùng cột và không trùng đường chéo. Nêu trạng thái nào cần hoàn tác khi hàng tiếp theo bế tắc.

## Gợi ý kiểm tra

Các cột khác nhau; cặp hàng cách nhau d hàng có độ lệch cột khác d, nên không cùng đường chéo. Khi bế tắc, gỡ quân ở hàng trước và thử cột kế tiếp.
