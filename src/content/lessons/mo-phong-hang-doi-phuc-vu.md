---
title: "Mô phỏng hàng đợi phục vụ"
summary: "Tính thời gian chờ và kết thúc phục vụ từ giờ đến của khách và thời lượng xử lý."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: mô phỏng"
keywords: ["lớp 12", "mô phỏng", "hàng đợi", "thời gian chờ", "Python"]
---

## Sau bài này

- Xác định trạng thái của một quầy phục vụ theo thời gian.
- Mô phỏng khách tới theo thứ tự và thời lượng phục vụ.
- Tính thời gian chờ và so sánh các kịch bản.

## Từng khách thay đổi trạng thái hệ thống

Mô hình hóa một quầy có một nhân viên. Mỗi khách có giờ đến và thời lượng phục vụ. Nếu khách đến khi quầy bận, họ xếp hàng; nếu quầy rảnh, phục vụ bắt đầu ngay. Biến `quay_ranh_luc` lưu thời điểm người trước hoàn thành.

```python
def mo_phong_hang_doi(gio_den, thoi_luong):
    if len(gio_den) != len(thoi_luong):
        raise ValueError("mỗi khách cần một thời lượng phục vụ")
    if any(t < 0 for t in gio_den):
        raise ValueError("giờ đến tính từ mốc 0 nên không âm")
    if any(gio_den[i] > gio_den[i + 1] for i in range(len(gio_den) - 1)):
        raise ValueError("giờ đến cần theo thứ tự không giảm")
    if any(t < 0 for t in thoi_luong):
        raise ValueError("thời lượng không âm")

    quay_ranh_luc = 0
    ket_qua = []
    for den, phut_phuc_vu in zip(gio_den, thoi_luong):
        bat_dau = max(den, quay_ranh_luc)
        ket_thuc = bat_dau + phut_phuc_vu
        ket_qua.append((bat_dau - den, bat_dau, ket_thuc))
        quay_ranh_luc = ket_thuc
    return ket_qua


assert mo_phong_hang_doi([0, 2, 4], [3, 1, 2]) == [
    (0, 0, 3), (1, 3, 4), (0, 4, 6)
]
```

Mỗi kết quả là `(thời_gian_chờ, bắt_đầu, kết_thúc)`. Ví dụ dùng mốc thời gian 0; giờ đến và thời lượng phục vụ đều không âm. Đây là mô phỏng tất định với một quầy; nếu muốn nhiều quầy, cần theo dõi thời điểm rảnh của từng quầy và quy tắc chọn quầy.

## Đặt câu hỏi “nếu thì sao?”

Thử tăng thời lượng phục vụ của khách đầu, hoặc dồn giờ đến gần nhau hơn. Quan sát thời gian chờ thay đổi thế nào. Mô phỏng cho ta thử các kịch bản; kết quả chỉ đúng theo các giả định của mô hình, chẳng hạn không có khách bỏ hàng và thời lượng đã biết trước.

## Tự kiểm tra

1. Nếu khách đến sau khi quầy rảnh, thời gian chờ là bao nhiêu?
2. Vì sao cần sắp giờ đến theo thứ tự?
3. Nêu một giả định chưa được mô hình hóa.

### Đáp án gợi ý

1. `0`.
2. Mô hình xử lý danh sách theo thứ tự khách đến.
3. Ví dụ: khách bỏ hàng, nhiều nhân viên hoặc thời lượng phục vụ ngẫu nhiên.
