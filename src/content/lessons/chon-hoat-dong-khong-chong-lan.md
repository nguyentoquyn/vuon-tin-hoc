---
title: "Chọn nhiều hoạt động không bị trùng thời gian"
summary: "Dùng thuật toán tham lam theo thời điểm kết thúc để chọn số hoạt động tối đa."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: thuật toán tham lam"
keywords: ["lớp 11", "thuật toán tham lam", "lịch hoạt động", "sắp xếp", "tối ưu"]
---

## Sau bài này

- Mô hình hóa mỗi hoạt động bằng thời điểm bắt đầu và kết thúc.
- Chọn hoạt động kết thúc sớm nhất trong số những hoạt động còn phù hợp.
- Kiểm tra giả định về hai hoạt động chạm nhau ở cùng một thời điểm.

## Chọn xong sớm để còn chỗ cho việc khác

Mỗi hoạt động có khoảng thời gian `[bắt_đầu, kết_thúc)`. Dấu ngoặc này nghĩa là hoạt động kết thúc lúc 10:00 có thể nối với hoạt động khác bắt đầu đúng 10:00.

Quy tắc tham lam: sắp hoạt động theo thời điểm kết thúc tăng dần. Chọn hoạt động đầu tiên; sau đó chỉ chọn hoạt động có thời điểm bắt đầu không sớm hơn lúc hoạt động vừa chọn kết thúc. Chọn hoạt động kết thúc sớm nhất để dành lại nhiều thời gian nhất cho các hoạt động phía sau. Nếu một lịch tối ưu bắt đầu bằng hoạt động kết thúc muộn hơn, thay hoạt động đầu tiên bằng hoạt động kết thúc sớm nhất vẫn để lại ít nhất khoảng thời gian như cũ.

```python
def chon_hoat_dong(cac_khoang):
    da_sap_xep = sorted(cac_khoang, key=lambda x: x[1])
    ket_qua = []
    ket_thuc_cuoi = float("-inf")
    for bat_dau, ket_thuc in da_sap_xep:
        if bat_dau >= ket_thuc_cuoi:
            ket_qua.append((bat_dau, ket_thuc))
            ket_thuc_cuoi = ket_thuc
    return ket_qua


khoang = [(1, 3), (2, 5), (3, 4), (4, 7), (6, 8)]
assert chon_hoat_dong(khoang) == [(1, 3), (3, 4), (4, 7)]
```

Thuật toán chạy trong `O(n log n)` do bước sắp xếp. Kết quả là một lịch tối đa số hoạt động cho bài toán này; nếu mục tiêu thay đổi thành tổng giá trị hoặc lợi nhuận lớn nhất thì quy tắc tham lam này có thể không còn phù hợp.

## Tự kiểm tra

1. Sắp hoạt động theo thời điểm bắt đầu hay kết thúc?
2. Nếu hoạt động trước kết thúc lúc 12 và hoạt động sau bắt đầu lúc 12, có chọn được cả hai không?
3. Có thể dùng quy tắc này để tối đa tổng tiền thưởng nếu mỗi hoạt động có thưởng khác nhau không?

### Đáp án gợi ý

1. Theo thời điểm kết thúc tăng dần.
2. Có, vì khoảng thời gian kết thúc tại 12 không bao gồm thời điểm đó.
3. Không nhất thiết; mục tiêu và điều kiện đã thay đổi.
