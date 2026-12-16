---
title: Trung vị, tứ phân vị và độ phân tán
summary: Tính và diễn giải trung vị, tứ phân vị, khoảng biến thiên trên dữ liệu nhỏ.
grades:
  - 12
topic: "Chuyên đề Tin học ứng dụng 12: phân tích dữ liệu bảng tính"
keywords:
  - lớp 12
  - trung vị
  - tứ phân vị
  - độ phân tán
  - thống kê
---

## Sau bài này

- Sắp xếp số liệu và tìm trung vị đúng theo số phần tử.
- Diễn giải Q1, Q3 và khoảng tứ phân vị.
- Nêu quy ước phần mềm có thể dùng khi chia đôi mẫu.

## Ý tưởng cốt lõi

Trung vị là giá trị giữa sau khi sắp xếp; nếu số phần tử chẵn, thường lấy trung bình hai giá trị giữa. Q1 và Q3 mô tả các mốc chia dữ liệu; khoảng tứ phân vị IQR = Q3 − Q1. Các phần mềm có thể áp dụng quy ước nội suy khác nhau, nên báo cáo cách tính khi kết quả cần so sánh.

## Ví dụ có hướng giải

Thời gian đi học giả lập (phút): 8, 10, 10, 12, 14, 18, 21. Trung vị là 12. Nếu chia đôi bỏ trung vị, nửa dưới 8,10,10 có Q1=10; nửa trên 14,18,21 có Q3=18; IQR=8.

Sao chép dữ liệu, bỏ khoảng trắng và kiểm tra đơn vị; sắp tăng dần; tìm vị trí giữa; tính Q1/Q3 theo quy ước đã nêu; so độ rộng IQR giữa nhóm. Đừng kết luận điểm ngoại lai chỉ bằng một dấu cắt mà không xem bối cảnh.

## Thử áp dụng

Với dãy 2, 4, 6, 8, 10, 12, hãy tính trung vị và IQR theo cách chia hai nửa không bỏ phần tử giữa vì dãy chẵn.

### Gợi ý đáp án

Trung vị = (6+8)/2 = 7. Nửa dưới 2,4,6 có Q1=4; nửa trên 8,10,12 có Q3=10; IQR=6.

## Tự rà soát

- Kết quả nêu cả quy ước tính và đơn vị của dữ liệu.
- Dữ liệu nhỏ chỉ để luyện tính toán; không suy rộng nhận xét về cá nhân.
