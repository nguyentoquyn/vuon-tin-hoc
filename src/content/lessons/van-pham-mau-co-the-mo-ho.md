---
title: "Nhận ra văn phạm có thể tạo hai cách phân tích"
summary: "Phát hiện biểu thức có nhiều cây phân tích khi quy tắc chưa nêu độ ưu tiên."
grades: [11]
topic: "Văn phạm hình thức và tính mơ hồ"
keywords: ["lớp 11", "văn phạm", "cây phân tích", "độ ưu tiên", "ngôn ngữ hình thức"]
---

## Mục tiêu

1. Đọc một quy tắc sinh chuỗi và xác định cấu trúc nó cho phép.
2. Nhận ra một chuỗi có thể có nhiều cây phân tích.
3. Giải thích vai trò của quy tắc độ ưu tiên và kết hợp.

## Kiến thức

Văn phạm hình thức dùng các quy tắc để sinh chuỗi. Văn phạm được gọi là mơ hồ nếu có một chuỗi được tạo ra bởi hơn một cây phân tích khác nhau. Chẳng hạn quy tắc E → E+E | E*E | id không nói phép nào ưu tiên hơn. Vì vậy id+id*id có thể được hiểu là (id+id)*id hoặc id+(id*id). Bộ phân tích cần văn phạm hoặc quy tắc ưu tiên rõ để chọn một cấu trúc.

## Ví dụ

Với các số 2, 3, 4, hai cây trên cho (2+3)*4 = 20 và 2+(3*4) = 14. Một hệ thống ngôn ngữ thường quy định phép nhân ưu tiên hơn phép cộng, hoặc yêu cầu dấu ngoặc để loại bỏ cách hiểu khác.

## Luyện tập

1. Vì sao quy tắc E → E+E | id chưa đủ để phân tích 1+2+3 theo một cách duy nhất?
2. Nêu một cách làm rõ cấu trúc của biểu thức 1+2*3.

### Đáp án gợi ý

1. Nó chưa quy định phép cộng kết hợp trái hay phải, nên có thể tạo (1+2)+3 hoặc 1+(2+3).
2. Dùng quy tắc độ ưu tiên nhân trước cộng, hoặc viết 1+(2*3) bằng dấu ngoặc.

Xem [cheatsheet của bài](/cheatsheet/van-pham-mau-co-the-mo-ho/).

