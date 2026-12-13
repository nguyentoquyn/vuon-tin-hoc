---
title: "Kiểm thử tính chất với Hypothesis"
summary: "Sinh nhiều dữ liệu thử tự động để kiểm tra các quy tắc tổng quát của hàm."
grades: [11]
topic: "Kiểm thử và chất lượng phần mềm"
keywords: ["lớp 11", "Python", "Hypothesis", "kiểm thử tính chất"]
---

## Sau bài này

- Phân biệt kiểm thử một ví dụ cố định với kiểm thử một tính chất tổng quát.
- Mô tả thư viện có thể tự sinh và thu nhỏ dữ liệu làm lỗi.
- Viết kiểm thử tính chất cho hàm sắp xếp.

## Kiểm tra quy tắc thay vì một đáp án

Một ca kiểm thử cố định xem kết quả với một đầu vào. Kiểm thử tính chất hỏi điều gì luôn phải đúng với nhiều đầu vào, chẳng hạn kết quả sắp xếp không giảm và vẫn chứa đúng các phần tử ban đầu. Hypothesis là thư viện bên ngoài; cài trong môi trường học tập được cho phép trước khi dùng.

```python
# Cài một lần trong môi trường ảo: python -m pip install hypothesis
from hypothesis import given, strategies as st


def sap_xep(day):
    ket_qua = day[:]
    for i in range(1, len(ket_qua)):
        gia_tri = ket_qua[i]
        j = i - 1
        while j >= 0 and ket_qua[j] > gia_tri:
            ket_qua[j + 1] = ket_qua[j]
            j -= 1
        ket_qua[j + 1] = gia_tri
    return ket_qua


@given(st.lists(st.integers()))
def test_sap_xep_giu_nguyen_phan_tu(day):
    ket_qua = sap_xep(day)
    assert sorted(ket_qua) == sorted(day)
    assert all(ket_qua[i] <= ket_qua[i + 1]
               for i in range(len(ket_qua) - 1))
```

Nếu tìm thấy lỗi, Hypothesis thường rút dữ liệu về một trường hợp nhỏ hơn để dễ hiểu. Tính chất vẫn do người viết chọn: một bộ kiểm thử tốt cần các quy tắc có ý nghĩa, không chỉ chạy nhiều dữ liệu.

## Tự luyện

Nêu một tính chất có thể kiểm tra cho hàm đảo ngược danh sách.

### Đáp án gợi ý

Đảo ngược danh sách hai lần phải thu lại danh sách ban đầu: `dao(dao(day)) == day`.
