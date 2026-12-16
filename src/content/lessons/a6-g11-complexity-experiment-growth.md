---
title: "Thí nghiệm: So tăng trưởng một vòng và hai vòng"
summary: "Tin học 11 CS · Thực hành độ phức tạp: Đo thời gian trên máy bị ảnh
  hưởng bởi tải, bộ nhớ đệm và triển khai. So sánh nhiều kích thước, lặp đo và
  dùng số phép toán lý thuyết giúp rút ra xu hướng đáng tin hơn."
grades:
  - 11
topic: Tin học 11 CS · Thực hành độ phức tạp
keywords:
  - lớp 11
  - Tin học 11 CS · Thực hành độ phức tạp
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 CS · Thực hành độ phức tạp.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Đo thời gian trên máy bị ảnh hưởng bởi tải, bộ nhớ đệm và triển khai. So sánh nhiều kích thước, lặp đo và dùng số phép toán lý thuyết giúp rút ra xu hướng đáng tin hơn.

## Ví dụ có hướng giải

Khi n tăng gấp đôi, vòng đơn thường tăng xấp xỉ 2 lần; vòng đôi toàn phần tăng gần 4 lần. Một phép đo có thể lệch do nhiễu hệ thống.

## Nhiệm vụ luyện tập

Thiết kế bảng thử n=100, 200, 400 cho thuật toán O(n) và O(n²); ghi đại lượng và cách giảm nhiễu.

### Gợi ý đáp án

Ghi số phép toán/ thời gian qua nhiều lần, lấy trung vị; không chạy đồng thời tác vụ nặng; so tỉ lệ tăng, nhưng giải thích đây là quan sát trên máy và mã cụ thể.

## Tự rà soát

- Không khái quát từ một số đo duy nhất.
- Bảng kích thước, phép toán và số đo lặp.
- Có thể dùng đếm vòng thay vì thời gian máy nếu môi trường hạn chế.
