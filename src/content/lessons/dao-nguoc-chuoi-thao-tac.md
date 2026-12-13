---
title: "Hoàn nguyên bằng cách đảo thứ tự thao tác"
summary: "Dựng dãy thao tác ngược để đưa một hình trở về đúng vị trí ban đầu."
grades: [6]
topic: "Thao tác ngược và thứ tự thuật toán"
keywords: ["lớp 6","thứ tự","thao tác ngược","hoàn nguyên"]
---

## Sau bài này

- Ghép một thao tác dịch hoặc quay với thao tác ngược của nó.
- Đảo thứ tự một chuỗi thao tác rồi kiểm tra từng bước hoàn nguyên.

## Gỡ thao tác sau cùng trước

Nếu một vật đi sang phải 3 ô trên lưới, đi sang trái 3 ô sẽ đưa vật về chỗ cũ. Tương tự, quay theo chiều kim đồng hồ một phần tư vòng quanh tâm của hình có thao tác ngược là quay ngược chiều kim đồng hồ một phần tư vòng quanh chính tâm đó.

Với nhiều thao tác, gỡ bước cuối trước để trở về tình trạng ngay trước bước cuối. Sau đó mới gỡ bước trước nữa. Điều này hữu ích khi các thao tác tác động vào cùng một vị trí hoặc làm đổi hướng của vật.

## Ví dụ

Một mũi tên đang chỉ lên. Lệnh đầu là `tiến 2 ô theo hướng đang chỉ`, lệnh sau là `rẽ phải 90°`. Sau hai lệnh, mũi tên ở phía trên vị trí cũ và chỉ sang phải. Hoàn nguyên bằng `rẽ trái 90°`, sau đó `lùi 2 ô theo hướng đang chỉ`.

## Tự luyện

1. Hoàn nguyên chuỗi `rẽ trái 90° → tiến 4 ô → rẽ phải 90°`.
2. Vì sao gỡ bằng `lùi 2 ô → rẽ trái 90°` cho ví dụ trên lại sai vị trí?

### Đáp án gợi ý

1. Thực hiện `rẽ trái 90° → lùi 4 ô → rẽ phải 90°`.
2. Mũi tên còn chỉ phải lúc lùi, nên đi sang trái 2 ô. Chuỗi đúng cần quay về hướng lên trước khi lùi.
