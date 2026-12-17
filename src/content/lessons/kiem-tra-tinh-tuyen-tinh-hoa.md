---
title: "Kiểm tra tính tuyến tính hóa của các thao tác đồng thời"
summary: "Đối chiếu thời điểm gọi và kết quả thao tác với một mô hình tuần tự hợp lệ."
grades: [11]
topic: "Kiểm tra tính tuyến tính hóa"
keywords: ["lớp 11","linearizability","đồng thời","lịch gọi","mô hình tuần tự"]
---

## Mục tiêu

1. Ghi thời điểm bắt đầu, kết thúc và kết quả của mỗi thao tác đồng thời.
2. Sắp các thao tác thành một thứ tự tuần tự phù hợp với đặc tả.
3. Giữ nguyên thứ tự thực tế khi một thao tác kết thúc trước lúc thao tác khác bắt đầu.

## Một lịch gọi phải tương đương một lịch tuần tự

Tính tuyến tính hóa là cách kiểm tra một đối tượng dùng chung có hành vi như thể mỗi thao tác xảy ra nguyên tử tại một thời điểm nào đó giữa lúc được gọi và lúc trả kết quả. Nếu thao tác A trả lời trước khi B được gọi, thứ tự tuần tự phải đặt A trước B. Hai thao tác chồng thời gian có thể được xếp theo một trong hai thứ tự, miễn kết quả và trạng thái cuối khớp với đặc tả. Chỉ ghi lại một chuỗi lệnh bên trong chưa đủ; cần xét cả thời điểm gọi, phản hồi và giá trị trả về.

## Ví dụ

Một hàng đợi ban đầu có phần tử [a]. Hai lời gọi lấy đầu hàng đợi bắt đầu trước khi lời gọi nào kết thúc. Cả hai cùng trả về a. Không có thứ tự tuần tự hợp lệ: lần lấy đầu tiên trả a, còn lần thứ hai phải báo hàng đợi rỗng. Vì vậy lịch quan sát được không tuyến tính hóa được theo đặc tả hàng đợi.

## Luyện tập

1. Hàng đợi ban đầu là [x,y]. Hai thao tác lấy đầu chồng thời gian và trả về x với y, sau đó hàng đợi rỗng. Lịch này có thể tuyến tính hóa không?
2. Nếu A kết thúc trước khi B bắt đầu, khi kiểm tra lịch có được xếp B trước A không?

### Đáp án gợi ý

1. Có; xếp thao tác trả x trước thao tác trả y sẽ khớp với hàng đợi tuần tự.
2. Không. Thứ tự thời gian không chồng lấp bắt buộc A đứng trước B.

Xem [cheatsheet của bài](/cheatsheet/kiem-tra-tinh-tuyen-tinh-hoa/).

