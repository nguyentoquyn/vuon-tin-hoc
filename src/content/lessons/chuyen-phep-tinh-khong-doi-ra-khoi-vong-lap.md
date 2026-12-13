---
title: "Đưa phép tính không đổi ra ngoài vòng lặp"
summary: "Tách phép tính phụ thuộc dữ liệu ổn định khỏi vòng lặp khi không đổi kết quả."
grades: [12]
topic: "Tối ưu vòng lặp có điều kiện an toàn"
keywords: ["lớp 12", "loop invariant code motion", "vòng lặp", "compiler", "tác dụng phụ"]
---

## Mục tiêu

- Phân biệt phép tính phụ thuộc biến đổi trong vòng lặp với phép tính bất biến.
- Đưa phép tính bất biến ra trước vòng lặp để tránh lặp lại.
- Nêu điều kiện cần khi dịch chuyển phép tính qua lệnh trong vòng.

## Không tính lại giá trị không đổi

Nếu một biểu thức luôn có cùng đầu vào qua mọi lượt, có thể tính trước một lần rồi dùng kết quả trong vòng lặp. Trình biên dịch gọi dạng biến đổi này là di chuyển mã bất biến khỏi vòng lặp. Phải kiểm tra rằng biến liên quan không bị sửa trong vòng và phép tính được chuyển không thay đổi thứ tự tác dụng phụ hoặc ngoại lệ quan sát được.

Không thể đưa một biểu thức phụ thuộc chỉ số i ra ngoài nếu i đổi mỗi lượt. Một hàm có thể đọc tệp, cập nhật bộ đếm hoặc ném ngoại lệ cũng cần được giữ đúng vị trí nếu chuyển nó sẽ làm đổi hành vi.

## Ví dụ

~~~text
for i = 0 .. n-1:
    canh = rong / 2
    toa_do[i] = i * canh
~~~

Nếu rong cố định trong cả vòng, có thể đặt canh = rong / 2 trước vòng rồi dùng lại. Giá trị i vẫn đổi nên phép nhân i * canh phải nằm trong vòng.

## Luyện tập

1. Trong vòng lặp, so sánh x[i] với gioi_han/2. Nếu gioi_han không đổi, phép chia nào có thể đưa ra ngoài?
2. Hàm doc_nhiet_do() nằm trong vòng lặp. Có thể đưa lời gọi ra ngoài nếu nhiệt độ thay đổi theo thời gian không?

## Đáp án gợi ý

1. Tính gioi_han/2 một lần trước vòng; phần so sánh với x[i] vẫn ở trong.
2. Không, vì mỗi lần đọc có thể cho nhiệt độ khác; chuyển ra ngoài sẽ chỉ dùng một mẫu.

Xem [cheatsheet của bài](/cheatsheet/chuyen-phep-tinh-khong-doi-ra-khoi-vong-lap/).
