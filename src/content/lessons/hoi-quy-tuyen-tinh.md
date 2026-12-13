---
title: "Dự đoán giá trị liên tục bằng hồi quy tuyến tính"
summary: "Tìm hiểu mô hình đường thẳng dự đoán một đại lượng số và đọc giới hạn của nó."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu và học máy"
keywords: ["lớp 12", "học máy", "hồi quy", "dự đoán số", "dữ liệu"]
---

## Sau bài này

- Phân biệt bài toán hồi quy với phân loại.
- Tính dự đoán từ mô hình tuyến tính y = ax + b.
- Nhận ra dự đoán ngoài phạm vi dữ liệu có thể kém tin cậy.

## Dự đoán một con số

Phân loại chọn một nhãn như rác hoặc không rác. **Hồi quy** dự đoán giá trị số liên tục, chẳng hạn thời gian hoàn thành quãng đường hoặc lượng nước tiêu thụ. Với một đặc trưng đầu vào x, mô hình tuyến tính có dạng:

    y_du_doan = a * x + b

a là hệ số góc, b là hệ số chặn. Giả sử một bộ dữ liệu giả lập về số phút đọc và số trang đã đọc cho mô hình trang = 1.5 * phút + 2. Với 10 phút, dự đoán là 17 trang.

    def du_doan_trang(phut, he_so_goc, he_so_chan):
        return he_so_goc * phut + he_so_chan

    assert du_doan_trang(10, 1.5, 2) == 17

Trong học máy, hệ số thường được điều chỉnh để giảm sai lệch trên dữ liệu huấn luyện. Hãy dành dữ liệu riêng để đánh giá, tránh chỉ nhìn lại chính các ví dụ dùng để tìm hệ số.

## Đọc kết quả có trách nhiệm

Mô hình tuyến tính phù hợp khi xu hướng gần đường thẳng trên vùng dữ liệu đang xem xét. Nó có thể bỏ lỡ đường cong, mùa vụ hoặc nhóm khác nhau. Đừng ngoại suy xa: mô hình phù hợp với thời gian đọc 5–20 phút không nhất thiết dự đoán đúng ở 200 phút.

1. Dự đoán nhãn đạt/không đạt là hồi quy hay phân loại?
2. Với y = 2x + 3, dự đoán khi x = 4 là bao nhiêu?
3. Vì sao không nên tin chắc một dự đoán xa khỏi miền dữ liệu huấn luyện?

### Đáp án gợi ý

1. Phân loại vì kết quả là một trong các nhãn.
2. `11`.
3. Mô hình có thể chỉ khớp tốt trong vùng đã quan sát; xu hướng có thể đổi bên ngoài vùng đó.
