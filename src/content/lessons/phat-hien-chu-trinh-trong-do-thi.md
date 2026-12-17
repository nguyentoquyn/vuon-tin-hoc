---
title: "Dùng DFS ba màu để phát hiện chu trình có hướng"
summary: "Nhận ra một chuỗi cạnh tạo vòng và phân biệt vòng với đường đi không lặp điểm đầu."
grades: [5]
topic: "Chu trình trong đồ thị"
keywords: ["lớp 5","Chu trình trong đồ thị","phat hien chu trinh trong do thi"]
---

## Mục tiêu
- Theo dõi thứ tự các nút trong hành trình.
- Nhận ra khi đường quay lại nút bắt đầu.
- Nêu ví dụ chu trình có ích hoặc cần tránh.

## Giải thích
Trong đồ thị vô hướng đơn, chu trình đơn đi qua ít nhất ba nút phân biệt rồi quay về nút đầu. Chỉ nút đầu lặp lại ở cuối và mỗi cạnh chỉ được dùng một lần. P–Q–P không phải chu trình vì chỉ quay lại trên cùng một cạnh. Ghi các nút theo thứ tự để kiểm tra điều kiện này.

## Ví dụ cụ thể
Các cạnh A–B, B–C, C–A tạo chu trình A–B–C–A: có ba nút phân biệt và ba cạnh khác nhau.

## Bài luyện tập
Đồ thị vô hướng có cạnh P–Q, Q–R, R–S, S–P. Nêu một chu trình đơn có ít nhất ba nút phân biệt. Vì sao P–Q–P không phải chu trình?

### Đáp án
P–Q–R–S–P là chu trình đơn: bốn nút phân biệt trước khi quay lại P và mỗi cạnh dùng một lần. P–Q–P chỉ lặp lại cùng cạnh nên không đạt điều kiện.

