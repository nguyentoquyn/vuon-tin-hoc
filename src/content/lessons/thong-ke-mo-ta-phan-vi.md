---
title: "Tóm tắt dữ liệu bằng trung vị và khoảng tứ phân vị"
summary: "Dùng các thước đo ít nhạy với giá trị cực lớn để mô tả vị trí và độ phân tán."
grades: [12]
topic: "Thống kê và phân tích dữ liệu"
keywords: ["lớp 12", "trung vị", "tứ phân vị", "IQR"]
---

## Sau bài này

- Tính trung vị, tứ phân vị và khoảng tứ phân vị cho một dãy nhỏ.
- So sánh trung vị với trung bình khi có giá trị lệch lớn.
- Nêu được vì sao cần mô tả cách tính tứ phân vị.

## Mô tả phần giữa dữ liệu

Sau khi sắp xếp, trung vị nằm giữa dãy. `Q1` là trung vị nửa dưới, `Q3` là trung vị nửa trên; khoảng tứ phân vị là `IQR = Q3 − Q1`. Quy ước tính tứ phân vị có thể khác giữa sách và phần mềm, nên hãy nêu quy ước.

Với `[2, 3, 4, 5, 9, 10, 11, 12]`, trung vị là `(5 + 9)/2 = 7`. Nửa dưới `[2, 3, 4, 5]` có `Q1 = 3.5`; nửa trên `[9, 10, 11, 12]` có `Q3 = 10.5`; vậy `IQR = 7`.

```python
def trung_vi(day_da_sap_xep):
    n = len(day_da_sap_xep)
    giua = n // 2
    if n % 2:
        return day_da_sap_xep[giua]
    return (day_da_sap_xep[giua - 1] + day_da_sap_xep[giua]) / 2


day = sorted([2, 3, 4, 5, 9, 10, 11, 12])
q1 = trung_vi(day[:len(day) // 2])
q3 = trung_vi(day[(len(day) + 1) // 2:])
assert (q1, q3, q3 - q1) == (3.5, 10.5, 7)
```

Một giá trị cực lớn có thể kéo trung bình lên nhiều hơn trung vị. Tuy nhiên, không có một số tóm tắt nào thay thế được việc xem dữ liệu và bối cảnh thu thập.

## Tự luyện

Nếu dãy có một giá trị rất lớn so với các giá trị còn lại, trung bình hay trung vị thường ít bị kéo lệch hơn?

### Đáp án gợi ý

Trung vị thường ít bị ảnh hưởng hơn vì phụ thuộc thứ tự, không phụ thuộc độ lớn chính xác của giá trị cực lớn.
