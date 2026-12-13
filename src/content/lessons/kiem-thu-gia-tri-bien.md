---
title: "Chọn ca kiểm thử ở biên dữ liệu"
summary: "Tách miền đầu vào thành các nhóm và thử các giá trị ngay tại ranh giới hợp lệ."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: kiểm thử và hiệu quả chương trình"
keywords: ["lớp 11", "kiểm thử", "giá trị biên", "phân lớp tương đương", "ca kiểm thử"]
---

## Sau bài này

- Chia đầu vào thành các nhóm được xử lý theo cùng quy tắc.
- Chọn ca ngay dưới, tại và ngay trên ranh giới.
- Ghi kết quả mong đợi trước khi chạy chương trình.

## Từ yêu cầu đến nhóm dữ liệu

Giả sử hàm nhận điểm nguyên từ 0 đến 10 và trả về "đạt" khi điểm ít nhất là 5. Ta chia miền thành hai lớp hợp lệ: điểm dưới 5 và điểm từ 5 trở lên. Ngoài miền hợp lệ còn có nhóm điểm âm, lớn hơn 10, sai kiểu hoặc giá trị thiếu.

Biên là nơi quy tắc đổi. Với điều kiện diem >= 5, các giá trị cần chú ý là 4, 5 và 6: ngay dưới, đúng tại và ngay trên ngưỡng. Chỉ thử 2 và 8 có thể bỏ sót lỗi dùng > thay cho >=.

    def xep_loai(diem):
        if not isinstance(diem, int) or not 0 <= diem <= 10:
            raise ValueError("Điểm phải là số nguyên từ 0 đến 10")
        return "đạt" if diem >= 5 else "cần cố gắng"

    assert xep_loai(4) == "cần cố gắng"
    assert xep_loai(5) == "đạt"
    assert xep_loai(6) == "đạt"

## Bảng ca thử nhỏ

| Đầu vào | Nhóm | Kết quả mong đợi |
| ---: | --- | --- |
| -1 | Ngoài biên dưới | Báo lỗi |
| 0 | Biên hợp lệ dưới | cần cố gắng |
| 4 | Ngay dưới ngưỡng | cần cố gắng |
| 5 | Đúng ngưỡng | đạt |
| 10 | Biên hợp lệ trên | đạt |
| 11 | Ngoài biên trên | Báo lỗi |

Một ca thử ghi rõ đầu vào, kết quả mong đợi và kết quả thực tế. Chọn nhóm theo yêu cầu giúp bộ kiểm thử gọn nhưng có mục đích.

## Tự kiểm tra

1. Với điều kiện so_luong > 0, giá trị biên nào dễ làm lộ lỗi đổi thành >=?
2. Vì sao nên thử 0 và 10 nếu điểm hợp lệ từ 0 đến 10?
3. Ca thử cần ghi gì để người khác hiểu lỗi?

### Đáp án gợi ý

1. 0, vì kết quả đúng phải không thỏa > 0.
2. Đây là hai đầu mút hợp lệ; lỗi kiểm tra < và <= thường xuất hiện ở biên.
3. Đầu vào, kết quả mong đợi, kết quả thực tế và nếu cần thì bước để tái hiện.
