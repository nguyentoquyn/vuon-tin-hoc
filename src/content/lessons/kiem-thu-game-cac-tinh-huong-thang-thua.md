---
title: "Kiểm thử tình huống thắng và thua của trò chơi"
summary: "Thử cả trường hợp vừa đạt mục tiêu lẫn trường hợp chưa đủ điều kiện kết thúc."
grades: [5]
topic: "Kiểm thử luật trò chơi"
keywords: ["lớp 5", "kiểm thử", "thắng thua", "điều kiện"]
---

## Sau bài này

- Ghi điều kiện thắng và thua trước khi chơi thử.
- Thử giá trị ngay trước, đúng bằng và sau ngưỡng.
- Kiểm tra trò chơi chỉ kết thúc một lần.

## Thử quanh điều kiện kết thúc

Nếu cần 5 điểm để thắng, hãy thử ở 4, 5 và 6 điểm. 4 chưa thắng; 5 phải thắng; 6 vẫn phải ở trạng thái thắng chứ không khởi động lại hoặc cộng thông báo nhiều lần.

Nếu thua khi hết 3 mạng, hãy thử còn 1 mạng, vừa mất mạng cuối và trạng thái sau khi đã thua. Ghi lại kết quả quan sát để người khác lặp lại được.

## Ví dụ

Luật: thắng khi điểm từ 5 trở lên. Thử điểm 4, 5 và 6 giúp phát hiện lỗi dùng `>` thay vì `>=`.

## Thực hành

Trò chơi thua khi số mạng bằng 0. Nêu ba giá trị cần thử quanh điều kiện này và kết quả mong đợi.

### Đáp án gợi ý

Với 1 mạng, vẫn chơi; với 0 mạng, hiện thua; sau khi đã thua, trò chơi không trừ thêm mạng hoặc hiện thông báo thua lặp lại.
