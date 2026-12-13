---
title: "Tách dữ liệu huấn luyện và kiểm tra đúng cách"
summary: "Đánh giá mô hình trên dữ liệu chưa dùng khi học để tránh rò rỉ dữ liệu."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu và học máy"
keywords: ["lớp 12", "huấn luyện", "kiểm tra", "rò rỉ dữ liệu", "mô hình"]
---

## Sau bài này

- Phân biệt tập huấn luyện và tập kiểm tra.
- Nêu vì sao không dùng dữ liệu kiểm tra để chọn hệ số hoặc ngưỡng.
- Nhận ra một số cách rò rỉ dữ liệu thường gặp.

## Mô hình cần dữ liệu chưa thấy

Tập **huấn luyện** dùng để điều chỉnh mô hình. Tập **kiểm tra** dùng để ước lượng cách mô hình xử lý ví dụ mới. Nếu cùng ví dụ được dùng để học và kiểm tra, kết quả có thể quá lạc quan.

```python
def tach_du_lieu(ds, so_mau_kiem_tra):
    if not 0 < so_mau_kiem_tra < len(ds):
        raise ValueError("số mẫu kiểm tra phải nằm giữa 0 và độ dài dữ liệu")
    return ds[:-so_mau_kiem_tra], ds[-so_mau_kiem_tra:]


du_lieu = ["mau1", "mau2", "mau3", "mau4", "mau5"]
huan_luyen, kiem_tra = tach_du_lieu(du_lieu, 2)
assert huan_luyen == ["mau1", "mau2", "mau3"]
assert kiem_tra == ["mau4", "mau5"]
```

Đây là cách tách minh họa theo thứ tự, thích hợp khi trật tự mang ý nghĩa. Với dữ liệu độc lập, có thể xáo trộn bằng bộ sinh ngẫu nhiên có hạt giống cố định trước khi tách. Với chuỗi thời gian, thường giữ thứ tự thời gian để không dùng thông tin tương lai dự đoán quá khứ.

## Tránh rò rỉ dữ liệu

- Không tính trung bình/độ lệch chuẩn từ cả dữ liệu rồi mới tách; chỉ **fit** bước chuẩn hóa trên tập huấn luyện.
- Không chọn mô hình nhiều lần dựa trên điểm tập kiểm tra; dành tập xác thực riêng nếu cần so sánh lựa chọn.
- Không để bản sao gần như giống nhau của cùng một đối tượng rơi vào cả hai tập.
- Giữ nhãn và đặc trưng đúng thời điểm; không dùng thông tin chỉ biết sau khi kết quả xảy ra.

## Tự kiểm tra

1. Tập nào được dùng để cập nhật hệ số mô hình?
2. Vì sao chuẩn hóa bằng thông tin của cả tập kiểm tra gây rò rỉ?
3. Với dữ liệu thời tiết theo ngày, vì sao nên tách theo thời gian?

### Đáp án gợi ý

1. Tập huấn luyện.
2. Vì thông tin từ dữ liệu đánh giá đã ảnh hưởng bước tiền xử lý trước khi đánh giá.
3. Để mô phỏng dự đoán tương lai từ dữ liệu quá khứ.
