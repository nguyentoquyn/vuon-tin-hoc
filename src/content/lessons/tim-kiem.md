---
title: "Tìm kiếm tuần tự và tìm kiếm nhị phân"
summary: "Theo dấu hai thuật toán tìm số trong cùng một dãy, hiểu chỉ số và biết khi nào có thể chia đôi khoảng tìm."
grades: [7]
topic: "Thuật toán tìm kiếm"
keywords: ["lớp 7", "tìm kiếm trên dãy", "tìm kiếm tuần tự", "tìm kiếm nhị phân", "dãy đã sắp xếp", "chỉ số"]
gameExamples:
  - id: "tim-do-so-25"
    kind: "search"
    title: "Tiếp tục dò số 25"
    skill: "tim-tuan-tu"
    prompt: "Bíp đang dò tuần tự để tìm 25. Chọn ô tiếp theo."
    hint: "Dò tuần tự kiểm tra ô kế bên phải của ô vừa xét."
    explanation: "Hai ô đầu chứa 3 và 7. Ô kế bên có chỉ số 2."
    dataset: "day-mau"
    method: "linear"
    target: 25
    inspected: 2
    answer: 2
  - id: "tim-do-so-12"
    kind: "search"
    title: "Dò số 12"
    skill: "tim-tuan-tu"
    prompt: "Chọn ô tiếp theo sau khi Bíp đã kiểm tra số 3."
    hint: "Bắt đầu ở chỉ số 0. Sau mỗi lần chưa gặp đích, tăng chỉ số thêm 1."
    explanation: "Sau ô 0 là ô 1, dù ô này chứa 7 và đích là 12."
    dataset: "day-mau"
    method: "linear"
    target: 12
    inspected: 1
    answer: 1
  - id: "tim-chia-phai"
    kind: "search"
    title: "Giữ nửa phải"
    skill: "tim-nhi-phan"
    prompt: "Tìm 25 bằng tìm kiếm nhị phân sau khi đã xét ô giữa đầu tiên."
    hint: "25 lớn hơn 19. Hãy tìm điểm giữa của khoảng 4–7."
    explanation: "Chỉ số giữa mới là (4 + 7) // 2 = 5."
    dataset: "day-mau"
    method: "binary"
    target: 25
    inspected: 1
    answer: 5
  - id: "tim-chia-trai"
    kind: "search"
    title: "Giữ nửa trái"
    skill: "tim-nhi-phan"
    prompt: "Tìm 12 bằng tìm kiếm nhị phân. Chọn ô sẽ xét tiếp."
    hint: "12 nhỏ hơn 19, nên giữ các ô 0–2."
    explanation: "Điểm giữa của khoảng 0–2 là 1."
    dataset: "day-mau"
    method: "binary"
    target: 12
    inspected: 1
    answer: 1
  - id: "tim-sua-day-trai"
    kind: "search"
    title: "Sửa hướng dò số 12"
    skill: "sua-tim-kiem"
    prompt: "Bíp đề xuất ô 5. Chọn ô đúng để thay bước dò sai."
    hint: "Dãy tăng dần. So sánh đích 12 với 19 ở ô vừa xét."
    explanation: "Bíp cần giữ nửa trái 0–2 rồi xét ô 1."
    dataset: "day-mau"
    method: "binary"
    target: 12
    inspected: 1
    answer: 1
    proposed: 5
  - id: "tim-sua-day-phai"
    kind: "search"
    title: "Sửa hướng dò số 25"
    skill: "sua-tim-kiem"
    prompt: "Bíp đề xuất ô 1. Hãy sửa bước tiếp theo để tìm 25."
    hint: "25 nằm bên phải số 19 trong dãy tăng."
    explanation: "Giữ khoảng 4–7 và xét ô ở giữa, chỉ số 5."
    dataset: "day-mau"
    method: "binary"
    target: 25
    inspected: 1
    answer: 5
    proposed: 1
  - id: "tim-day-moi"
    kind: "search"
    title: "Dò trên dãy linh kiện"
    skill: "tim-tuan-tu"
    prompt: "Tìm linh kiện số 8 bằng cách dò từ trái sang phải."
    hint: "Hai ô đầu đã được xét. Chọn ô ngay sau ô 1."
    explanation: "Chỉ số 2 là lần so sánh thứ ba và chứa 8."
    dataset: "day-linh-kien"
    method: "linear"
    target: 8
    inspected: 2
    answer: 2
  - id: "tim-linh-kien"
    kind: "search"
    title: "Thu hẹp vùng tìm"
    skill: "tim-nhi-phan"
    prompt: "Tìm linh kiện số 20. Chọn điểm giữa của khoảng còn sáng."
    hint: "Sau khi xét ô 3, giữ các ô 4–7."
    explanation: "Bíp xét ô 5 có giá trị 17. Số 20 nằm bên phải ô này."
    dataset: "day-linh-kien"
    method: "binary"
    target: 20
    inspected: 1
    answer: 5
  - id: "tim-ve-tram"
    kind: "search"
    title: "Chốt vị trí linh kiện"
    skill: "tim-nhi-phan"
    prompt: "Bíp vừa xét 17 và giữ các ô 6–7. Tìm lần kiểm tra tiếp theo."
    hint: "Lấy phần nguyên của (6 + 7) / 2."
    explanation: "Ô 6 chứa đúng số 20 để lắp vào trạm."
    dataset: "day-linh-kien"
    method: "binary"
    target: 20
    inspected: 2
    answer: 6
  - id: "tim-o-cuoi"
    kind: "search"
    title: "Ô cuối trong khoảng"
    skill: "tim-nhi-phan"
    prompt: "Tìm 20 trong dãy mẫu. Chọn ô duy nhất còn trong khoảng."
    hint: "Khi hai biên trùng nhau, ô giữa chính là ô đó."
    explanation: "Ô 4 chứa 25. Sau khi xét ô này, khoảng rỗng và trả về -1."
    dataset: "day-mau"
    method: "binary"
    target: 20
    inspected: 2
    answer: 4
---

## Sau bài này

- Mô tả được cách tìm kiếm tuần tự kiểm tra từng ô.
- Mô phỏng được cách tìm kiếm nhị phân bằng cách cập nhật biên trái và biên phải.
- Giải thích được vì sao tìm kiếm nhị phân cần dãy đã sắp xếp.
- Phân biệt được **giá trị cần tìm**, **chỉ số của ô** và **vị trí kết quả**.

## Dãy mẫu và cách đọc chỉ số

Trong bài, mô phỏng và trò chơi, ta dùng chung dãy tăng dần:

<!-- game-dataset: day-mau -->
```python
ds = [3, 7, 12, 19, 25, 34, 46, 58]
```

Python đánh số ô từ `0`, không phải từ `1`. Trong dãy này, `ds[0]` chứa `3`; `ds[1]` chứa `7`; `ds[2]` chứa `12`; `ds[3]` chứa `19`; `ds[4]` chứa `25`; `ds[5]` chứa `34`; `ds[6]` chứa `46`; `ds[7]` chứa `58`.

Vậy `ds[4]` là `25`. Đây là ô thứ **5** nếu đếm theo cách thông thường, nhưng chỉ số của nó là **4**. Ta cần tìm **giá trị** `25`; kết quả trả về là **chỉ số** `4`.

## Tìm kiếm tuần tự: dò từng ô

Bắt đầu ở ô đầu tiên, so sánh từng giá trị với số cần tìm rồi đi sang ô kế bên. Cách này dùng được cả khi dãy chưa sắp xếp.

Tìm `25` trong dãy mẫu:

1. Xét `ds[0] = 3`. Vì `3 != 25`, đi tiếp.
2. Xét `ds[1] = 7`. Vì `7 != 25`, đi tiếp.
3. Xét `ds[2] = 12`. Vì `12 != 25`, đi tiếp.
4. Xét `ds[3] = 19`. Vì `19 != 25`, đi tiếp.
5. Xét `ds[4] = 25`. Vì `25 == 25`, tìm thấy và trả về `4`.

Đoạn Python thực hiện đúng các bước đó:

```python
def tim_tuan_tu(ds, dich):
    for i in range(len(ds)):
        if ds[i] == dich:
            return i
    return -1
```

Nếu đã xét hết dãy mà chưa gặp số cần tìm, hàm trả `-1`. Giá trị này báo **không tìm thấy**, không phải chỉ số của một ô.

## Tìm kiếm nhị phân: chia đôi khoảng

Tìm kiếm nhị phân chỉ loại được một nửa dãy khi dãy đã được sắp xếp theo cùng một chiều. Dãy mẫu đang tăng dần nên:

- Nếu ô giữa nhỏ hơn số cần tìm, bỏ ô giữa và phần bên trái.
- Nếu ô giữa lớn hơn số cần tìm, bỏ ô giữa và phần bên phải.
- Nếu bằng nhau, đã tìm thấy.

Ta gọi hai đầu của phần còn phải tìm là **biên trái** `trai` và **biên phải** `phai`. Cả hai biên đều tính vào khoảng đang xét. Ở mỗi lượt, **ô đang xét** là ô giữa `giua`.

Tìm `25` trong cùng dãy. Ban đầu khoảng là chỉ số `0–7`:

1. Khoảng `0–7`: `giua = 3`, nên xét `ds[3] = 19`. Vì `19 < 25`, bỏ ô giữa và nửa trái; giữ khoảng `4–7`.
2. Khoảng `4–7`: `giua = 5`, nên xét `ds[5] = 34`. Vì `34 > 25`, bỏ ô giữa và nửa phải; giữ khoảng `4–4`.
3. Khoảng `4–4`: `giua = 4`, nên xét `ds[4] = 25`. Tìm thấy và trả về `4`.

Mỗi lần thu hẹp, `trai` và `phai` cùng mô tả khoảng mới. Công thức chọn ô giữa lấy phần nguyên bằng toán tử `//`:

```python
def tim_nhi_phan(ds, dich):
    trai, phai = 0, len(ds) - 1
    while trai <= phai:
        giua = (trai + phai) // 2
        if ds[giua] == dich:
            return giua
        if ds[giua] < dich:
            trai = giua + 1
        else:
            phai = giua - 1
    return -1
```

Điều kiện `trai <= phai` nghĩa là khoảng vẫn còn ít nhất một ô. Khi `trai > phai`, khoảng đã rỗng, nên thuật toán kết luận không tìm thấy và trả `-1`.

## Nếu không có số cần tìm

Thử tìm `20` bằng tìm kiếm nhị phân trong dãy mẫu:

1. Khoảng `0–7`, ô giữa `3` có giá trị `19`. Vì `19 < 20`, giữ lại khoảng `4–7`.
2. Khoảng `4–7`, ô giữa `5` có giá trị `34`. Vì `34 > 20`, giữ lại khoảng `4–4`.
3. Ô `4` có giá trị `25`, lớn hơn `20`. Biên phải chuyển thành `3`, nên khoảng mới `4–3` đã rỗng.

Hàm trả `-1`. Không có ô nào mang giá trị `20`.

## Dừng lại và tự kiểm tra

1. Khi tìm `25` bằng tìm kiếm tuần tự, những chỉ số nào được xét? Cần bao nhiêu lần so sánh?
2. Sau khi tìm `25` bằng tìm kiếm nhị phân và thấy `ds[3] = 19`, khoảng mới là `4–7`. Ô nào được xét tiếp?
3. Khi tìm `12` bằng tìm kiếm nhị phân, thuật toán lần lượt xét những chỉ số nào và trả về chỉ số nào?
4. Có thể dùng tìm kiếm nhị phân trực tiếp trên `[19, 3, 46, 12, 58, 7, 25, 34]` không? Vì sao?

### Đáp án có giải thích

1. Xét `0, 1, 2, 3, 4`, tổng cộng 5 lần. Tuần tự đi từ trái sang phải và dừng khi gặp `25` ở ô `4`.
2. Xét chỉ số `5`, giá trị `34`. Điểm giữa của khoảng `4–7` là `(4 + 7) // 2 = 5`. Đây cũng là bước Bíp hỏi trong trò chơi.
3. Xét `3` có giá trị `19`, giữ nửa trái `0–2`; xét `1` có giá trị `7`, giữ nửa phải `2–2`; xét `2` có giá trị `12`, tìm thấy và trả về `2`.
4. Không. Các giá trị chưa theo thứ tự, nên phép so sánh ở giữa không cho biết chắc số cần tìm nằm ở nửa nào. Có thể dùng tìm kiếm tuần tự, hoặc sắp xếp dãy trước rồi tìm kiếm nhị phân.

## Tiếp tục luyện tập

Thử lại tìm kiếm trên dãy số linh kiện trong trạm Bíp:

<!-- game-dataset: day-linh-kien -->
```python
ds_linh_kien = [2, 5, 8, 11, 14, 17, 20, 23]
```

Sau khi dò tới số 11 bằng tìm kiếm nhị phân, em sẽ giữ và xét những ô nào để tìm được 20?

- [Mở mô phỏng Tìm kiếm trên dãy](/mo-phong/tim-kiem/) để chạy từng lượt và đổi số cần tìm.
- [Chơi Đoán bước tiếp theo](/tro-choi/doan-buoc/) để chọn ô mà thuật toán sẽ xét kế tiếp.
- [Mở cheatsheet Tìm kiếm](/cheatsheet/tim-kiem/) để xem nhanh các bước và điều kiện.
