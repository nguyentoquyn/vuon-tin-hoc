---
title: "Theo dõi DFS và xác định các thành phần liên thông"
summary: "Chuyên đề Tin học 12 CS · Duyệt đồ thị: DFS đi sâu theo cạnh chưa
  thăm; thứ tự cụ thể phụ thuộc thứ tự xét láng giềng và cách dùng đệ quy/ngăn
  xếp. Chạy từ một đỉnh chỉ thăm được thành phần chứa đỉnh đó."
grades:
  - 12
topic: Chuyên đề Tin học 12 CS · Duyệt đồ thị
keywords:
  - lớp 12
  - Chuyên đề Tin học 12 CS · Duyệt đồ thị
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Nhiệm vụ của bạn

Với cạnh A-B, A-C, B-D, E-F, thực hiện DFS từ A, ghi stack/đường đệ quy và nêu đỉnh chưa thăm.

**Tiêu chí hoàn thành**

Không thăm lặp vô hạn và mỗi thành phần được tính riêng.

## Kiến thức trọng tâm

DFS đi sâu theo cạnh chưa thăm; thứ tự cụ thể phụ thuộc thứ tự xét láng giềng và cách dùng đệ quy/ngăn xếp. Chạy từ một đỉnh chỉ thăm được thành phần chứa đỉnh đó.

## Ví dụ có hướng giải

Đồ thị A–B, A–C, B–D; bắt đầu A và xét láng giềng theo chữ cái có thể cho A,B,D,C. Ghi quy ước thứ tự để trace tái lập được.

## Gợi ý đáp án

Thăm A rồi B rồi D, quay lại A rồi C (nếu xét chữ cái); E,F chưa thăm vì thành phần khác. Khởi chạy thêm từ E để duyệt toàn đồ thị.

## Sản phẩm và lưu ý

- Bảng stack/visited theo bước và hai thành phần.
- DFS có thể cho thứ tự khác nếu thứ tự kề khác; nêu quy ước.
