---
title: "Sắp xếp trộn: chia dãy rồi gộp"
summary: "Chia dãy thành nửa nhỏ hơn, sắp xếp từng nửa rồi trộn hai dãy đã có thứ tự."
grades: [11]
topic: "Cài đặt thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 11", "sắp xếp trộn", "merge sort", "chia để trị", "Python"]
---

## Sau bài này

- Giải thích được bước chia và bước trộn trong sắp xếp trộn.
- Đọc được hàm đệ quy với trường hợp dừng rõ ràng.
- So sánh thời gian và bộ nhớ phụ với sắp xếp chèn.

## Chia cho tới khi dãy đủ nhỏ

Sắp xếp trộn liên tục chia dãy thành hai nửa. Dãy có một phần tử đã được xem là có thứ tự. Khi các nửa đều đã xếp, ta **trộn** chúng: so phần tử đầu của mỗi nửa và lấy số nhỏ hơn trước.

Ví dụ, trộn `[2, 7]` với `[1, 5, 8]`:

1. So `2` với `1`, lấy `1`.
2. So `2` với `5`, lấy `2`.
3. So `7` với `5`, lấy `5`.
4. So `7` với `8`, lấy `7`, rồi thêm `8` còn lại.

Kết quả là `[1, 2, 5, 7, 8]`. Hai nửa đã có thứ tự; nếu không, chỉ nhìn phần tử đầu không đủ để trộn đúng.

## Cài đặt

```python
def sap_xep_tron(ds):
    if len(ds) <= 1:
        return ds.copy()

    giua = len(ds) // 2
    trai = sap_xep_tron(ds[:giua])
    phai = sap_xep_tron(ds[giua:])
    ket_qua = []
    i = j = 0

    while i < len(trai) and j < len(phai):
        if trai[i] <= phai[j]:
            ket_qua.append(trai[i])
            i += 1
        else:
            ket_qua.append(phai[j])
            j += 1

    ket_qua.extend(trai[i:])
    ket_qua.extend(phai[j:])
    return ket_qua


assert sap_xep_tron([7, 2, 5, 2]) == [2, 2, 5, 7]
assert sap_xep_tron([]) == []
```

Trường hợp dừng là dãy dài 0 hoặc 1. Mỗi lần gọi giảm kích thước nên cuối cùng sẽ tới trường hợp dừng. Thuật toán cần khoảng `n log₂(n)` phép so sánh và thêm bộ nhớ phụ để tạo các dãy kết quả; sắp xếp chèn thường đơn giản hơn cho dãy rất ngắn.

## Thực hành và tự kiểm tra

Vẽ các nhánh chia dãy `[6, 3, 8, 1]` cho tới từng số. Sau đó mô phỏng trộn từng cặp và viết lại kết quả cuối.

1. Vì sao dãy một phần tử là trường hợp dừng?
2. Khi trộn, vì sao chỉ cần so phần tử đầu mỗi nửa?
3. Sắp xếp trộn có sửa dãy đầu vào trong đoạn mã trên không?

### Đáp án gợi ý

1. Một phần tử luôn đã có thứ tự.
2. Vì mỗi nửa đã được sắp xếp, phần tử đầu là phần tử nhỏ nhất còn lại của nửa đó.
3. Không; các lát cắt và kết quả mới được tạo ra.
