---
title: "Gỡ lỗi từng bước với pdb trong Python"
summary: "Dừng ở một dòng, theo dõi giá trị biến khi chương trình chạy và kiểm tra lại sau khi sửa."
grades: [10]
topic: "Đọc hiểu và gỡ lỗi"
keywords: ["lớp 10", "Python", "pdb", "debugger", "breakpoint", "gỡ lỗi từng bước"]
---

## Sau bài này

- Đặt điểm dừng bằng `breakpoint()` trong một tệp Python.
- Dùng `s`, `n` và `p` để theo dõi dòng thực thi và giá trị biến.
- Tìm được phép tính sai và chạy lại chương trình sau khi sửa.

## Tạm dừng để xem trạng thái chương trình

Với cấu hình Python mặc định, `breakpoint()` mở trình gỡ lỗi `pdb` khi chương trình chạy đến lệnh đó. Tại dấu nhắc `(Pdb)`, dòng có mũi tên cho biết vị trí hiện tại. Có thể xem giá trị của biến đã được gán rồi cho chương trình chạy tiếp từng bước.

| Lệnh tại `(Pdb)` | Tác dụng |
| --- | --- |
| `p ten_bien` | Xem giá trị hiện tại của biến |
| `s` | Chạy một bước và có thể đi vào hàm được gọi |
| `n` | Chạy tới dòng kế tiếp trong hàm hiện tại hoặc tới lúc hàm trả về |
| `c` | Tiếp tục chạy đến điểm dừng tiếp theo hoặc kết thúc |

## Ví dụ tìm mẫu số sai

Hàm sau tính trung bình của danh sách điểm có ít nhất một phần tử. Hãy lưu đoạn mã vào `diem.py` và chạy `python diem.py` trong terminal. Với ba điểm 4, 6 và 8, kết quả mong đợi là 6.0.

```python
def trung_binh(cac_so):
    tong = sum(cac_so)
    so_luong = len(cac_so) + 1
    return tong / so_luong


diem = [4, 6, 8]
breakpoint()
ket_qua = trung_binh(diem)
print(ket_qua)
```

1. Tại `(Pdb)`, gõ `p diem` để xác nhận đầu vào là `[4, 6, 8]`.
2. Nếu mũi tên đang ở `breakpoint()`, gõ `n` một lần để đến dòng `ket_qua = trung_binh(diem)`. Ở dòng gọi hàm, gõ `s` để vào thân hàm.
3. Gõ `n` hai lần để thực hiện các dòng gán `tong` và `so_luong`. Khi mũi tên ở dòng `return`, `p tong` hiện `18` còn `p so_luong` hiện `4`. Danh sách có 3 phần tử, nên phép cộng thêm 1 đã làm mẫu số sai.
4. Gõ `c` để thấy chương trình hiện `4.5`. Sau đó sửa dòng gán thành `so_luong = len(cac_so)`, bỏ điểm dừng và chạy lại. Kết quả cần là `6.0`.

## Luyện tập

1. Từ dòng `ket_qua = trung_binh(diem)`, dùng lệnh nào nếu muốn quan sát từng dòng bên trong hàm? Dùng lệnh nào nếu muốn chạy xong lời gọi rồi xem `ket_qua`?
2. Với danh sách `[9]`, phiên bản có lỗi in giá trị nào? Phiên bản đã sửa in giá trị nào?
3. Khi đang dừng ở dòng `return`, gõ lệnh nào để xem `so_luong` mà chưa chạy dòng đó?

### Đáp án gợi ý

1. Gõ `s` để đi vào hàm. Gõ `n` để chạy xong lời gọi, dừng ở dòng `print(ket_qua)` rồi có thể dùng `p ket_qua`.
2. Bản có lỗi cho `9 / 2 = 4.5`. Bản đã sửa cho `9 / 1 = 9.0`.
3. Gõ `p so_luong`.

Xem thêm [tài liệu Python về trình gỡ lỗi pdb](https://docs.python.org/3/library/pdb.html).
