---
title: "Ngăn tiến trình chờ mãi bằng cơ chế tăng ưu tiên"
summary: "Nhận ra starvation trong lập lịch ưu tiên và cách aging giảm thời gian chờ vô hạn."
grades: [11]
topic: "Hệ điều hành: công bằng trong lập lịch"
keywords: ["lớp 11", "lập lịch", "starvation", "aging", "tiến trình"]
---

## Mục tiêu

1. Phân biệt ưu tiên cao với thứ tự đến trước.
2. Mô tả starvation khi công việc ưu tiên thấp liên tục bị bỏ lượt.
3. Giải thích aging tăng dần ưu tiên của tiến trình chờ lâu.

## Kiến thức

Trong bộ lập lịch ưu tiên nghiêm ngặt, tiến trình mức thấp có thể bị trì hoãn mỗi khi việc mức cao mới đến. Nếu việc ưu tiên cao cứ xuất hiện, một tiến trình có thể chờ vô hạn; hiện tượng đó gọi là starvation. Aging điều chỉnh điểm ưu tiên theo thời gian chờ, chẳng hạn mỗi 5 nhịp chờ tăng một mức, để công việc cũ cuối cùng cũng được chọn. Quy tắc phải cân bằng độ phản hồi và công bằng; aging không bảo đảm thời gian hoàn thành cố định nếu có ràng buộc khác.

## Ví dụ

Tiến trình A mức thấp chờ 10 lượt. Mỗi 4 lượt chờ, hệ thống tăng A một mức; khi A đạt mức trung bình, các việc mới cùng mức không thể luôn vượt trước nếu bộ lập lịch dùng quy tắc đến trước.

## Luyện tập

1. Một tiến trình mức thấp luôn bị việc mức cao mới vượt qua. Rủi ro gì xuất hiện?
2. Nếu aging tăng ưu tiên mỗi 4 lượt chờ, A đã chờ 8 lượt được tăng mấy mức?

### Đáp án gợi ý

1. Starvation: tiến trình có thể chờ vô hạn.
2. Hai mức, theo quy tắc đã nêu.

Xem [cheatsheet của bài](/cheatsheet/starvation-va-tang-do-uu-tien-tien-trinh/).

