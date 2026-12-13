---
title: "Đọc sai số của mô hình hồi quy"
summary: "Tính MAE và MSE từ dự đoán, so sánh mô hình và xem ảnh hưởng của ngoại lệ."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu và học máy"
keywords: ["lớp 12", "hồi quy", "MAE", "MSE", "sai số", "đánh giá mô hình"]
---

## Sau bài này

- Tính sai số giữa giá trị thật và dự đoán.
- Phân biệt MAE với MSE.
- Giải thích vì sao so sánh cần dùng cùng đơn vị và cùng tập dữ liệu.

## Từ dự đoán tới sai số

Cho giá trị thật [10, 12, 20] và dự đoán [12, 11, 17]. Sai số có dấu (dự đoán trừ thật) là [2, -1, -3]. Dấu cho biết dự đoán cao hay thấp; để đo độ lớn, ta lấy trị tuyệt đối hoặc bình phương.

- **MAE** (sai số tuyệt đối trung bình): trung bình các trị tuyệt đối; dễ diễn giải theo đơn vị gốc.
- **MSE** (sai số bình phương trung bình): trung bình bình phương sai số; phạt sai lệch lớn mạnh hơn và có đơn vị bình phương.

    def mae(thuc, du_doan):
        if len(thuc) == 0 or len(thuc) != len(du_doan):
            raise ValueError("Hai danh sách cần cùng độ dài và không rỗng")
        return sum(abs(a - b) for a, b in zip(thuc, du_doan)) / len(thuc)

    def mse(thuc, du_doan):
        if len(thuc) == 0 or len(thuc) != len(du_doan):
            raise ValueError("Hai danh sách cần cùng độ dài và không rỗng")
        return sum((a - b) ** 2 for a, b in zip(thuc, du_doan)) / len(thuc)

    assert mae([10, 12, 20], [12, 11, 17]) == 2
    assert mse([10, 12, 20], [12, 11, 17]) == 14 / 3

Với sai số [2, -1, -3], MAE bằng 2; MSE bằng 14/3.

## Không chỉ nhìn một con số

MAE dễ hiểu hơn vì cùng đơn vị với mục tiêu. MSE làm sai lệch lớn có ảnh hưởng mạnh nên hữu ích khi lỗi lớn đặc biệt đáng ngại. Một ngoại lệ có thể làm MSE tăng rõ. Khi so sánh hai mô hình, dùng cùng tập kiểm tra, cùng đơn vị và cùng cách chuẩn bị dữ liệu.

1. Với sai số [2, -1, -3], MAE bằng bao nhiêu?
2. Chỉ số nào nhấn mạnh sai lệch lớn hơn do bình phương?
3. Có thể so MAE tính bằng mét với MAE tính bằng centimet như cùng một đại lượng không?

### Đáp án gợi ý

1. `2`.
2. MSE.
3. Không trực tiếp; cần đổi về cùng đơn vị và cùng tập đánh giá.
