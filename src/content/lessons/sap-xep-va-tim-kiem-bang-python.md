---
title: "Cài đặt sắp xếp và tìm kiếm bằng Python"
summary: "Viết tìm kiếm tuần tự và sắp xếp chèn, kiểm tra kết quả bằng ví dụ có phần tử lặp."
grades: [11]
topic: "Cài đặt thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 11", "Python", "tìm kiếm tuần tự", "sắp xếp chèn", "kiểm thử", "danh sách"]
---

## Sau bài này

- Chuyển mô tả thuật toán tìm kiếm tuần tự thành hàm Python.
- Cài đặt sắp xếp chèn và giải thích vai trò của phần đã có thứ tự.
- Kiểm tra thuật toán trên dữ liệu rỗng, đã sắp xếp và có giá trị lặp.

## Tìm kiếm tuần tự

Tìm kiếm tuần tự xét các phần tử từ trái sang phải. Hàm sau trả về chỉ số xuất hiện đầu tiên của giá trị cần tìm; nếu không có, hàm trả `-1`.

```python
def tim_tuan_tu(ds, can_tim):
    for vi_tri, gia_tri in enumerate(ds):
        if gia_tri == can_tim:
            return vi_tri
    return -1


assert tim_tuan_tu([8, 3, 8], 8) == 0
assert tim_tuan_tu([8, 3, 8], 5) == -1
assert tim_tuan_tu([], 5) == -1
```

`enumerate` tạo cặp chỉ số và giá trị. Khi gặp phần tử bằng `can_tim`, hàm trả về ngay nên phần tử lặp đầu tiên được chọn. Trong trường hợp xấu nhất, thuật toán phải xét hết `n` phần tử.

## Sắp xếp chèn

Sắp xếp chèn giữ một đoạn đầu đã có thứ tự. Mỗi bước lấy phần tử kế tiếp, dịch các giá trị lớn hơn sang phải rồi đặt phần tử vào chỗ trống. Ta trả về danh sách mới để không sửa danh sách đầu vào.

```python
def sap_xep_chen(ds):
    ket_qua = ds.copy()
    for i in range(1, len(ket_qua)):
        dang_chen = ket_qua[i]
        j = i - 1
        while j >= 0 and ket_qua[j] > dang_chen:
            ket_qua[j + 1] = ket_qua[j]
            j -= 1
        ket_qua[j + 1] = dang_chen
    return ket_qua


assert sap_xep_chen([7, 3, 5, 3]) == [3, 3, 5, 7]
assert sap_xep_chen([]) == []
```

Với `[7, 3, 5]`, chèn `3` trước `7` được `[3, 7, 5]`; chèn `5` vào giữa được `[3, 5, 7]`. Điều kiện `>` giữ thứ tự tương đối của hai phần tử bằng nhau. Sắp xếp chèn dễ theo dõi trên dãy ngắn; khi dãy dài, thời gian trong trường hợp xấu nhất tăng xấp xỉ theo bình phương số phần tử.

## Kiểm thử và chọn cách tìm

Hãy kiểm tra danh sách rỗng, phần tử đầu/cuối, giá trị không có và danh sách có số trùng. Tìm kiếm nhị phân chỉ dùng sau khi dãy đã được sắp xếp; nếu cần chỉ số trong dãy ban đầu, phải giữ lại liên hệ với dữ liệu gốc.

## Thực hành

Thêm kiểm thử để xác nhận `sap_xep_chen` không làm thay đổi danh sách truyền vào. Sau đó sắp xếp `[12, 4, 9, 4, 1]`, tìm số `9` trong kết quả và giải thích chỉ số trả về. Thử xóa một phép dịch khỏi vòng `while` để thấy kiểm thử phát hiện lỗi nào.

## Tự kiểm tra

1. `tim_tuan_tu([6, 2, 6], 6)` trả về chỉ số nào?
2. Vì sao `sap_xep_chen` bắt đầu vòng lặp ở chỉ số 1?
3. Có thể dùng tìm kiếm nhị phân trực tiếp trên `[7, 2, 5]` không?

### Đáp án gợi ý

1. `0`, vì hàm trả về lần xuất hiện đầu tiên.
2. Đoạn chỉ có một phần tử ở đầu đã được xem là có thứ tự; bắt đầu chèn từ phần tử kế tiếp.
3. Không, cần sắp xếp dãy trước và lưu ý chỉ số khi đó thuộc dãy đã sắp xếp.
