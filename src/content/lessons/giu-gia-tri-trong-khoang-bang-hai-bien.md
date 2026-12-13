---
title: "Giữ giá trị trong khoảng bằng hai biên"
summary: "Sửa giá trị vượt dưới hoặc trên thành biên gần nhất rồi dùng kết quả cho bước tiếp theo."
grades: [8]
topic: "Chặn giá trị vào khoảng hợp lệ"
keywords: ["lớp 8","cận dưới","cận trên","giới hạn"]
---

## Sau bài này

- Viết ba trường hợp đầu vào thấp hơn, nằm trong và cao hơn khoảng.
- Tính kết quả bị chặn và dùng nó để cập nhật giao diện.

## Giữ nguyên phần nằm trong khoảng

Một giá trị như lượng sáng mô phỏng có thể cần nằm trong đoạn từ `thấp` đến `cao`, với `thấp ≤ cao`. Nếu giá trị vừa tính thấp hơn `thấp`, dùng `thấp`. Nếu nó cao hơn `cao`, dùng `cao`. Trong các trường hợp còn lại, giữ giá trị vừa tính.

Thứ tự thông thường là tính giá trị mới, chặn vào khoảng rồi cập nhật hiển thị. Hành vi này phù hợp khi em muốn giá trị ghim ở biên. Những bài toán cần yêu cầu nhập lại khi sai sẽ có cách xử lý riêng.

## Ví dụ

Mô phỏng vòi tưới có mức từ 2 đến 8. Mức hiện tại 7, tăng thêm 3 cho kết quả mới 10. Chặn thành 8 và vẽ đúng 8 vạch. Nếu tiếp tục giảm 9, mức mới là `8 − 9 = −1`, kết quả chặn là 2.

## Tự luyện

1. Chặn lần lượt các giá trị `−4, 3, 8, 11` vào khoảng `[3, 8]`.
2. Nếu quy tắc dùng khoảng `[5, 5]`, đầu vào `4`, `5` và `6` cho những kết quả nào?

### Đáp án gợi ý

1. Kết quả tương ứng là `3, 3, 8, 8`.
2. Cả ba cho 5. Khi hai biên bằng nhau, chỉ một giá trị nằm trong khoảng.
