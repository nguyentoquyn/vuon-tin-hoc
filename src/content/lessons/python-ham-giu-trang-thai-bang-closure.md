---
title: "Python – Tạo hàm giữ trạng thái riêng bằng closure"
summary: "Cho hàm bên trong dùng lại biến của lần gọi hàm tạo và cập nhật biến qua nonlocal."
grades: [10]
topic: "Phạm vi biến và hàm trong Python"
keywords: ["lớp 10", "closure", "nonlocal", "hàm lồng nhau", "trạng thái"]
---

## Mục tiêu

- Chỉ ra biến mà hàm bên trong giữ quyền truy cập sau khi hàm ngoài trả về.
- Dùng `nonlocal` để gán lại biến ở phạm vi hàm ngoài.
- Dự đoán kết quả khi tạo hai hàm đếm riêng.

## Giải thích

Trong Python, một hàm bên trong có thể sử dụng biến của hàm bao quanh. Nếu trả hàm bên trong làm kết quả, nó vẫn truy cập được biến đã được giữ từ lần gọi cụ thể đó. Hàm cùng các biến nó tham chiếu theo cách này tạo thành một **closure**.

Khi thân hàm bên trong gán lại một biến của phạm vi ngoài, khai báo `nonlocal` chỉ rõ cần cập nhật biến ở hàm bao quanh. Hai lần gọi hàm tạo thường có các biến cục bộ riêng, nên hai hàm trả về có thể giữ hai trạng thái độc lập.

## Ví dụ

Hai bàn trực cần số thứ tự riêng cho người đến.

```python
def tao_bo_dem(moc_dau):
    so = moc_dau

    def lay_so_tiep():
        nonlocal so
        so += 1
        return so

    return lay_so_tiep

ban_trai = tao_bo_dem(20)
ban_phai = tao_bo_dem(90)
print(ban_trai(), ban_phai(), ban_trai())  # → 21 91 22
```

`ban_trai` và `ban_phai` đều dùng tên `so` trong thân hàm, nhưng mỗi hàm giữ biến của một lần gọi `tao_bo_dem` khác nhau.

## Luyện tập

1. Sau đoạn mã ví dụ, `ban_phai()` trả giá trị nào?
2. Điều gì xảy ra tại `so += 1` nếu bỏ `nonlocal so` trong ví dụ?

## Đáp án gợi ý

1. Trả 92 vì lần gọi trước đó của `ban_phai` đã đưa bộ đếm lên 91.
2. Python coi `so` là biến cục bộ của `lay_so_tiep` do có phép gán. Câu lệnh phải đọc biến đó trước khi gán lần đầu, nên phát sinh `UnboundLocalError`.

Xem [cheatsheet của bài](/cheatsheet/python-ham-giu-trang-thai-bang-closure/).
