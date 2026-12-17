---
title: "Tìm hai độ dài đường đi ngắn nhất khác nhau"
summary: "Giữ hai nhãn khác nhau cho mỗi đỉnh khi cho phép lặp đỉnh."
grades: [12]
topic: "Tìm hai độ dài đường đi ngắn nhất khác nhau"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","Dijkstra","nhãn thứ hai"]
---

## Sau bài này

Giữ hai nhãn khác nhau cho mỗi đỉnh khi cho phép lặp đỉnh.

## Ý tưởng và điều kiện áp dụng

Với cạnh trọng số dương, mỗi đỉnh lưu hai giá trị nhỏ nhất phân biệt. Dùng heap nới lỏng từ từng nhãn được chấp nhận. Khi có ứng viên tốt hơn nhãn thứ nhất, đẩy nhãn cũ xuống vị trí hai. Bỏ giá trị trùng nhãn thứ nhất khi cần độ dài phân biệt. Vì nối thêm cùng một hậu tố giữ thứ tự độ dài, một nhãn thứ ba ở cùng đỉnh không cần cho hai đáp án. Việc lặp đỉnh được phép.

## Ví dụ có lời giải

s→a=1, a→t=2, s→t=5 và a→a=1. Đường qua a dài 3; đi qua vòng ở a một lần cho độ dài 4. Hai độ dài nhỏ nhất đến t là 3 và 4.

## Luyện tập

1. Nếu bỏ vòng ở a thì hai độ dài là gì?
2. Hai đường khác nhau cùng dài 3 tạo nhãn thứ hai bằng 3 không?

## Đáp án

1. 3 và 5, vì chỉ còn hai lựa chọn s→a→t và s→t.
2. Không theo bài này, vì nhãn thứ hai phải khác giá trị thứ nhất.

Xem [phiếu tra nhanh](/cheatsheet/icpc-khoang-cach-thu-hai/).
