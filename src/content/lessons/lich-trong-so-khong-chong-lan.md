---
title: "Chọn lịch có tổng giá trị lớn nhất khi giờ không chồng nhau"
summary: "Dùng quy hoạch động để cân nhắc nhận hoặc bỏ từng hoạt động có trọng số."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11","lịch trọng số","quy hoạch động","không chồng lấn","truy vết"]
---

## Mục tiêu

- Sắp hoạt động theo giờ kết thúc và tìm chỉ số tương thích.
- Tính bảng quy hoạch động từ hai lựa chọn nhận hoặc bỏ.
- Truy lại một lịch đạt tổng giá trị tối đa.

## Hai lựa chọn cho hoạt động cuối

Mỗi hoạt động chiếm khoảng `[s, t)`, có giá trị `v`. Hai khoảng có thể chạm đầu mút. Sau khi sắp theo giờ kết thúc, đánh số từ 1. Đặt `p(i)` là chỉ số lớn nhất trước `i` có giờ kết thúc không quá giờ bắt đầu của `i`, hoặc 0 nếu chưa có.

Gọi `F[i]` là giá trị tốt nhất từ `i` hoạt động đầu. Nếu bỏ hoạt động `i`, giữ `F[i-1]`. Nếu nhận, cộng `v[i]` vào `F[p(i)]`. Chọn phương án lớn hơn và dùng `F[0] = 0`.

## Ví dụ chọn lịch cho một phòng

| i | Hoạt động | Khoảng | Giá trị | p(i) | F[i] |
| ---: | --- | --- | ---: | ---: | ---: |
| 1 | A | [1, 3) | 4 | 0 | 4 |
| 2 | C | [3, 5) | 3 | 1 | 7 |
| 3 | B | [2, 6) | 13 | 0 | 13 |
| 4 | D | [5, 7) | 4 | 2 | 13 |

Ở dòng D, nhận D cho `4 + 7 = 11`. Bỏ D giữ 13. Truy ngược từ dòng 4 đến dòng 3 rồi chọn B vì `13 > 7`.

## Thực hành

1. Nếu giá trị của C tăng từ 3 lên 7, tính lại bốn giá trị `F[i]`.
2. Lịch nào đạt tối ưu ở câu 1?
3. Vì sao ở dòng D, nhánh nhận phải dùng `F[2]`?

### Đáp án gợi ý

1. Kết quả `4, 11, 13, 15`.
2. Chọn A, C và D, tổng `4 + 7 + 4 = 15`.
3. D bắt đầu ở 5. Hai hoạt động đầu kết thúc trước hoặc đúng 5, còn B kết thúc ở 6 và chồng với D.

Xem [cheatsheet của bài](/cheatsheet/lich-trong-so-khong-chong-lan/).
