---
title: "Lọc danh sách an toàn khi duyệt trong Python"
summary: "Dự đoán mục bị bỏ qua khi xóa trong vòng for và tạo danh sách giữ lại bằng một lượt đọc."
grades: [10]
topic: "Lọc danh sách có thứ tự mà tránh sửa nguồn giữa lượt"
keywords: ["lớp 10","Python","vòng lặp for","lọc danh sách","thay đổi độ dài"]
---

## Mục tiêu

- Truy vết vì sao hai mục kế tiếp có thể bị bỏ sót khi sửa độ dài danh sách.
- Tạo danh sách kết quả sau khi duyệt danh sách gốc.

## Giải thích

Khi duyệt từ đầu một danh sách rồi xóa mục hiện tại, mục sau dịch sang vị trí vừa trống. Vòng lặp vẫn tiến tới vị trí kế nên có thể bỏ qua mục vừa dịch. Các mục liền kề cần xóa thường làm lỗi dễ thấy hơn.

Một cách rõ là tạo `ket_qua = []`, đọc lần lượt danh sách nguồn và thêm những mục cần giữ vào kết quả. Trình tự các mục được giữ vẫn giống đầu vào.

## Ví dụ

~~~python
hang = ['chờ', 'chờ', 'xong']
ket_qua = []
for trang_thai in hang:
    if trang_thai == 'xong':
        ket_qua.append(trang_thai)
print(ket_qua)  # → ['xong']
~~~

Nếu xóa `chờ` ngay ở vị trí đầu trong lúc duyệt `hang`, giá trị `chờ` thứ hai sẽ dịch lên vị trí 0 đã được đi qua.

## Luyện tập

1. Tại sao thử `['chờ', 'chờ', 'xong']` dễ phát hiện lỗi xóa trong lúc duyệt?
2. Giữ các số dương của `[-2, 3, 0, 4]` theo thứ tự ban đầu cho kết quả gì?

### Đáp án gợi ý

1. Hai mục `chờ` kề nhau. Khi xóa mục đầu, mục thứ hai dịch tới vị trí đã qua và có thể bị bỏ sót.
2. `[3, 4]`.

Xem [cheatsheet của bài](/cheatsheet/python-loc-danh-sach-khi-vong-lap-dang-duyet/).
