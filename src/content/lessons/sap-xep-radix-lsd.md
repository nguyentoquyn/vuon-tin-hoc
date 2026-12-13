---
title: "Sắp xếp số nguyên theo chữ số từ thấp lên cao"
summary: "Dùng các ngăn giữ thứ tự để kết hợp kết quả sắp xếp từ nhiều lượt chữ số."
grades: [12]
topic: "Cài đặt thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 12","radix sort","LSD","chữ số","sắp xếp ổn định","ngăn"]
---

## Mục tiêu

- Theo dõi một lượt chia ngăn theo chữ số.
- Giải thích vai trò của thứ tự ổn định qua nhiều lượt.
- Tính chi phí theo số phần tử, số chữ số và số ngăn.

## Từng lượt giữ thứ tự đã có

Với các số nguyên không âm, xem các vị trí thiếu bên trái là chữ số 0. Bắt đầu ở hàng đơn vị. Duyệt danh sách từ trái sang phải và thêm mỗi số vào cuối ngăn chữ số hiện tại. Sau đó lấy các ngăn từ 0 đến 9 để tạo dãy mới. Làm tương tự với hàng chục rồi các vị trí cao hơn.

Khi hai số rơi vào cùng một ngăn ở lượt mới, thứ tự trước đó được giữ. Nhờ vậy, sau lượt hàng chục, những số cùng hàng chục vẫn được sắp theo hàng đơn vị.

## Ví dụ sắp bốn số

Với `[31, 12, 21, 13]`, lượt đơn vị cho ngăn 1 chứa 31 rồi 21, ngăn 2 chứa 12 và ngăn 3 chứa 13. Dãy mới là `[31, 21, 12, 13]`. Lượt hàng chục gom 12 và 13 vào ngăn 1 theo đúng thứ tự hiện tại, rồi 21 ở ngăn 2 và 31 ở ngăn 3. Kết quả `[12, 13, 21, 31]`.

Với `n` số, `d` vị trí chữ số và `b` ngăn, mỗi lượt xử lý `n` số và duyệt `b` ngăn. Thời gian là `O(d(n + b))`, bộ nhớ thêm là `O(n + b)`.

## Thực hành

1. Viết dãy sau lượt đơn vị và hàng chục của `[42, 7, 21, 12]`.
2. Nếu đổi thứ tự các số cùng ngăn ở lượt hàng chục, điều gì có thể xảy ra với hai số 11 và 12?
3. Dãy lớn nhất có 4 chữ số thập phân. Cần mấy lượt và mấy ngăn mỗi lượt?

### Đáp án gợi ý

1. Sau đơn vị là `[21, 42, 12, 7]`. Sau hàng chục là `[7, 12, 21, 42]`, vì 7 có chữ số hàng chục bằng 0.
2. Hai số cùng ngăn 1 ở lượt hàng chục. Đảo thứ tự sẽ đưa 12 trước 11 và làm sai kết quả.
3. Bốn lượt, mỗi lượt mười ngăn.

Xem [cheatsheet của bài](/cheatsheet/sap-xep-radix-lsd/).
