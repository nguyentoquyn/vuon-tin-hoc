---
title: "Tính tổng hàng và cột của ma trận Python"
summary: "Biểu diễn bảng số bằng danh sách lồng nhau, kiểm tra hình chữ nhật và cộng theo hàng hoặc cột."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "ma trận", "danh sách lồng nhau", "hàng", "cột", "Python"]
---

## Sau bài này

- Biểu diễn bảng số bằng list các list trong Python.
- Tính tổng từng hàng và từng cột theo chỉ số.
- Kiểm tra các hàng có cùng số cột trước khi xử lý.

## Bảng là danh sách các hàng

Ta biểu diễn ma trận 2 hàng, 3 cột như sau:

~~~python
bang = [
    [3, 1, 4],
    [2, 0, 5],
]
~~~

Phần tử ở hàng r, cột c được lấy bằng bang[r][c], với chỉ số bắt đầu từ 0. Hàng đầu tiên là bang[0]; cột thứ ba của hàng đó là bang[0][2].

Bài này tập trung vào dữ liệu list-of-lists và tổng hàng/cột. Cách viết vòng lặp lồng nhau đã học ở bài riêng; ở đây ta dùng nó để tính một kết quả cho từng chiều.

## Tính tổng hàng và cột

~~~python
def kiem_tra_hinh_chu_nhat(bang):
    if not bang:
        return 0
    so_cot = len(bang[0])
    if any(len(hang) != so_cot for hang in bang):
        raise ValueError("các hàng phải có cùng số cột")
    return so_cot


def tong_hang(bang):
    so_cot = kiem_tra_hinh_chu_nhat(bang)
    ket_qua = []
    for hang in bang:
        tong = 0
        for cot in range(so_cot):
            tong += hang[cot]
        ket_qua.append(tong)
    return ket_qua


def tong_cot(bang):
    so_cot = kiem_tra_hinh_chu_nhat(bang)
    ket_qua = []
    for cot in range(so_cot):
        tong = 0
        for hang in range(len(bang)):
            tong += bang[hang][cot]
        ket_qua.append(tong)
    return ket_qua


bang = [[3, 1, 4], [2, 0, 5]]
assert tong_hang(bang) == [8, 7]
assert tong_cot(bang) == [5, 1, 9]
~~~

Nếu một hàng có độ dài khác hàng đầu tiên, chỉ số cột có thể vượt giới hạn hoặc dữ liệu không còn là hình chữ nhật. Vì vậy, hàm kiểm tra cấu trúc trước khi cộng. Với r hàng và c cột, mỗi phép tính tổng xét r × c ô, tức O(r × c).

## Thực hành và tự kiểm tra

Cho bảng [[1, 2], [6, 3], [4, 5]]. Hãy tính tổng từng hàng và từng cột.

1. Giá trị ở hàng thứ ba, cột thứ nhất là gì theo chỉ số Python?
2. Tổng cột thứ hai bằng bao nhiêu?
3. Điều gì có thể xảy ra nếu một hàng chỉ có một phần tử nhưng ta truy cập cột thứ hai?

### Đáp án gợi ý

1. bang[2][0] bằng 4.
2. 2 + 3 + 5 = 10.
3. Có thể phát sinh IndexError; cần bảo đảm số cột phù hợp trước khi truy cập.
