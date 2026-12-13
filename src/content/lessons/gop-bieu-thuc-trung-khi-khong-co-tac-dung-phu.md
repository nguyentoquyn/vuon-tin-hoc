---
title: "Gộp biểu thức tính lặp khi kết quả không đổi"
summary: "Nhận diện phép tính lặp để dùng lại kết quả chỉ khi đầu vào ổn định và không có tác dụng phụ."
grades: [12]
topic: "Tối ưu biểu thức trong trình biên dịch"
keywords: ["lớp 12", "common subexpression elimination", "CSE", "tác dụng phụ", "compiler"]
---

## Mục tiêu

- Tìm hai biểu thức giống nhau trong một đoạn lệnh.
- Xác định điều kiện để tính một lần rồi dùng lại giá trị.
- Phát hiện trường hợp biến đầu vào đổi khiến kết quả cũ không còn hợp lệ.

## Dùng lại phép tính có cùng đầu vào

Trình biên dịch có thể gộp biểu thức con chung (common subexpression elimination) để tránh tính lại. Điều này chỉ an toàn nếu các đầu vào không đổi giữa hai lần và biểu thức không có tác dụng phụ quan sát được. Ví dụ phép nhân số nguyên a*b có thể dùng lại nếu cả a lẫn b vẫn giữ nguyên.

Không được gộp một lời gọi có thể đọc đồng hồ, sinh số ngẫu nhiên hoặc sửa dữ liệu chỉ vì văn bản lời gọi trông giống nhau. Với kiểu số có làm tròn hoặc ngoại lệ đặc biệt, phép biến đổi còn phải tuân theo ngữ nghĩa số học của ngôn ngữ.

## Ví dụ

| Lệnh | Tác vụ |
| --- | --- |
| 1 | t = a * b |
| 2 | u = a * b + 3 |

Nếu a và b không bị sửa giữa hai lệnh và phép nhân chỉ đọc giá trị, trình biên dịch có thể dùng lại t ở lệnh 2: u = t + 3. Nếu lệnh 1 là đọc nhiệt độ cảm biến, lần đọc sau có thể trả kết quả mới nên không thể tự ý dùng lại.

## Luyện tập

1. a*b được tính ở hai dòng, giữa chúng chỉ có lệnh in một thông báo. Nếu a,b không đổi, có thể dùng lại kết quả không?
2. Hai lời gọi doc_cam_bien() giống nhau xuất hiện cạnh nhau. Vì sao không chắc thay lời gọi thứ hai bằng kết quả đầu?

## Đáp án gợi ý

1. Có, nếu phép nhân là phép tính thuần trên các giá trị không đổi.
2. Cảm biến có thể thay đổi; lời gọi cũng có thể có tác dụng phụ hoặc trả dữ liệu mới.

Xem [cheatsheet của bài](/cheatsheet/gop-bieu-thuc-trung-khi-khong-co-tac-dung-phu/).
