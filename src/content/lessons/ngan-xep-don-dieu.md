---
title: "Ngăn xếp đơn điệu tìm phần tử lớn hơn"
summary: "Dùng một ngăn xếp giữ các ứng viên chưa tìm thấy phần tử lớn hơn ở bên phải."
grades: [11]
topic: "Cấu trúc dữ liệu và thuật toán nâng cao"
keywords: ["lớp 11", "ngăn xếp đơn điệu", "mảng", "độ phức tạp"]
---

## Sau bài này

- Xác định phần tử lớn hơn gần nhất ở bên phải của mỗi vị trí.
- Mô tả vì sao mỗi chỉ số chỉ được đưa vào và lấy khỏi ngăn xếp một lần.
- Cài đặt thuật toán tuyến tính thay cho cách so sánh mọi cặp.

## Giữ lại những ứng viên còn hữu ích

Với mỗi số, ta muốn tìm số đầu tiên lớn hơn nó ở bên phải. Cách thử từng số phía sau tốn `O(n²)` trong trường hợp xấu. Ngăn xếp đơn điệu giữ chỉ số theo thứ tự giá trị giảm dần. Khi gặp số mới, số này là câu trả lời cho các ứng viên nhỏ hơn đang ở đỉnh; ta lấy các ứng viên ấy ra.

```python
def lon_hon_ke_tiep(day):
    ket_qua = [-1] * len(day)
    ngan_xep = []
    for i, gia_tri in enumerate(day):
        while ngan_xep and day[ngan_xep[-1]] < gia_tri:
            j = ngan_xep.pop()
            ket_qua[j] = gia_tri
        ngan_xep.append(i)
    return ket_qua


assert lon_hon_ke_tiep([2, 1, 4, 3]) == [4, 4, -1, -1]
```

Ngăn xếp chứa chỉ số để ta ghi đúng kết quả về vị trí ban đầu. Giá trị bằng nhau chưa phải là “lớn hơn”, nên điều kiện dùng `<`. Mỗi chỉ số được thêm một lần và bỏ nhiều nhất một lần: thời gian `O(n)`, bộ nhớ `O(n)`.

## Tự luyện

Với `[3, 3, 5, 2]`, kết quả là gì nếu cần phần tử lớn hơn gần nhất ở bên phải?

### Đáp án gợi ý

`[5, 5, -1, -1]`. Hai số 3 gặp số 5 đầu tiên; số 5 và số 2 không còn số lớn hơn ở bên phải.
