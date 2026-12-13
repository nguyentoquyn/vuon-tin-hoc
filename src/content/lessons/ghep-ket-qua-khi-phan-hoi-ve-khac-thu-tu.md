---
title: "Nhận ra thao tác nào phản hồi trước trong mô phỏng"
summary: "So mốc nhận lệnh và mốc có kết quả khi hai thao tác kết thúc theo thứ tự khác nhau."
grades: [6]
topic: "Thứ tự yêu cầu và thứ tự kết quả"
keywords: ["lớp 6","yêu cầu","phản hồi","thứ tự hoàn tất"]
---

## Sau bài này

- Ghép mỗi phản hồi với đúng mã yêu cầu.
- Phân biệt thứ tự gửi với thứ tự hoàn tất.

## Kiến thức

Trong trình mô phỏng, hai lệnh có thể chạy đồng thời. Lệnh gửi trước có thể mất lâu hơn. Gắn mã cho mỗi lần gửi để khi có kết quả, ta biết nó thuộc lệnh nào. Nếu giao diện chỉ đọc kết quả theo thứ tự xuất hiện, nó có thể gán nhầm vào lệnh được gửi trước.

## Ví dụ

Trạm số gửi lệnh X “đo nhiệt” ở giây 1, gửi Y “đếm thẻ” ở giây 2. Y trả kết quả ở giây 3, X ở giây 5. Ô kết quả đếm thẻ nhận giá trị của Y dù X được gửi trước.

## Tự luyện

1. Mã A gửi lúc 2 và hoàn tất lúc 7. B gửi lúc 3 và hoàn tất lúc 6. Mã nào hoàn tất trước?
2. Kết quả hiện giá trị 12 nhưng không có mã. Cả X và Y đều đang chờ. Có thể khẳng định kết quả thuộc X vì X gửi trước không?

### Đáp án gợi ý

1. B hoàn tất trước vì mốc 6 đứng trước mốc 7.
2. Chưa đủ căn cứ. Cần mã, nhãn phép đo hoặc dấu hiệu xác định yêu cầu tương ứng.
