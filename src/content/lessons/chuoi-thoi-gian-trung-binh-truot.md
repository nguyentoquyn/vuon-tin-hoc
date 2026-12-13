---
title: "Làm mượt chuỗi thời gian bằng trung bình trượt"
summary: "Tính trung bình trên một cửa sổ liên tiếp để quan sát xu hướng ít nhiễu hơn."
grades: [12]
topic: "Phân tích chuỗi thời gian"
keywords: ["lớp 12", "chuỗi thời gian", "trung bình trượt", "Python"]
---

## Sau bài này

- Xác định cửa sổ liên tiếp trong chuỗi có thứ tự thời gian.
- Tính trung bình trượt đơn giản với cửa sổ cố định.
- Nhận biết làm mượt dữ liệu có thể che biến động ngắn hạn.

## Một cửa sổ dịch qua dãy

Chuỗi thời gian là các phép đo có thứ tự, chẳng hạn lượng điện dùng từng giờ. Trung bình trượt lấy trung bình của `k` điểm liên tiếp, rồi dịch cửa sổ một vị trí.

Với `[10, 13, 16, 19]` và cửa sổ 3, các trung bình là `(10+13+16)/3 = 13` và `(13+16+19)/3 = 16`.

```python
def trung_binh_truot(day, k):
    if not 1 <= k <= len(day):
        raise ValueError("k phải từ 1 đến độ dài dãy")
    tong = sum(day[:k])
    ket_qua = [tong / k]
    for i in range(k, len(day)):
        tong += day[i] - day[i - k]
        ket_qua.append(tong / k)
    return ket_qua


assert trung_binh_truot([10, 13, 16, 19], 3) == [13.0, 16.0]
```

Cập nhật tổng bằng cách bỏ giá trị rời cửa sổ và thêm giá trị mới, nên tính trong `O(n)` thay vì cộng lại từng cửa sổ `O(nk)`. Trung bình trượt làm mượt dao động nhưng có độ trễ; nó không tự chứng minh nguyên nhân hay đảm bảo dự báo tương lai.

## Tự luyện

Với `[2, 4, 6, 8, 10]` và cửa sổ 2, các kết quả là gì?

### Đáp án gợi ý

`[3, 5, 7, 9]`, lần lượt là trung bình của từng cặp liền nhau.
