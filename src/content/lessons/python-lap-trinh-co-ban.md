---
title: "Python: dữ liệu vào, biến và điều khiển"
summary: "Viết chương trình Python nhỏ bằng biến, phép tính, điều kiện, vòng lặp và dữ liệu danh sách."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "biến", "kiểu dữ liệu", "vòng lặp", "mảng"]
gameExamples:
  - id: "man-hinh-meo"
    kind: "screen"
    title: "Khởi động màn hình"
    skill: "xep-dau-ra"
    prompt: "In chú mèo bằng hai dòng. Tai nằm trên khuôn mặt."
    hint: "Mỗi thẻ print tạo một dòng. Chọn đúng thẻ tai trước."
    explanation: "Python in từng thẻ theo thứ tự thêm vào chương trình."
    target: ["/\\_/\\","( o.o )"]
    cards: ["( o.o )","( -.- )","/\\_/\\"]
    answer: [2,0]
  - id: "man-hinh-dem-nguoc"
    kind: "screen"
    title: "Đếm ngược kiểm tra"
    skill: "xep-dau-ra"
    prompt: "In đếm ngược 2, 1 rồi mở cổng."
    hint: "Thẻ đầu là print(\"2\"). Chỉ dùng đúng ba thẻ theo mẫu."
    explanation: "Ba lệnh in tạo ba dòng. Thẻ in 3 là thẻ thừa."
    target: ["2","1","ĐI!"]
    cards: ["1","ĐI!","3","2"]
    answer: [3,0,1]
  - id: "man-hinh-gia-ve"
    kind: "screen"
    title: "In hóa đơn"
    skill: "xep-dau-ra"
    prompt: "In hai dòng thông báo cho ví dụ mua 4 vé trong bài."
    hint: "Với 4 vé, chương trình dùng giá thông thường. Tổng là 4 × 25000."
    explanation: "Dòng thông báo được in trong nhánh else, rồi chương trình in tổng tiền."
    target: ["Giá thông thường","Tổng tiền: 100000"]
    cards: ["Tổng tiền: 125000","Tổng tiền: 100000","Có thể hỏi quầy về ưu đãi nhóm","Giá thông thường"]
    answer: [3,1]
  - id: "vong-lap-thieu-luot"
    kind: "debug"
    title: "Thiếu một lượt lặp"
    skill: "vong-lap"
    prompt: "Thay lệnh range để cộng đủ các số từ 1 đến 4."
    hint: "range dừng trước số cuối. Muốn lấy cả 4, hãy đặt điểm dừng là 5."
    explanation: "range(1, 5) tạo 1, 2, 3, 4. Tổng bằng 10."
    current: [1,4]
    expected: 10
    choices: [[0,4],[2,5],[1,5]]
    answer: 2
  - id: "vong-lap-keo-dai"
    kind: "debug"
    title: "Thêm lượt cuối"
    skill: "vong-lap"
    prompt: "Máy cần cộng đủ các số từ 0 đến 4. Sửa giới hạn dừng."
    hint: "Giữ số bắt đầu là 0. Cần lấy cả 4 ở cuối dãy."
    explanation: "range(0, 5) cho 0 + 1 + 2 + 3 + 4 = 10."
    current: [0,4]
    expected: 10
    choices: [[0,5],[1,6],[0,4]]
    answer: 0
  - id: "vong-lap-bo-luot"
    kind: "debug"
    title: "Bỏ lượt thừa"
    skill: "vong-lap"
    prompt: "Máy cần cộng các số từ 1 đến 3. Chỉnh vòng lặp để in 6."
    hint: "3 phải là lượt cuối được thực hiện."
    explanation: "range(1, 4) lấy 1, 2, 3, tổng bằng 6."
    current: [1,5]
    expected: 6
    choices: [[1,3],[1,4],[2,5]]
    answer: 1
---

> Python là lựa chọn để minh hoạ ngôn ngữ lập trình bậc cao; chương trình quốc gia yêu cầu học ngôn ngữ bậc cao, không bắt buộc riêng Python.

## Sau bài này

- Phân biệt được dữ liệu dạng số, chữ và danh sách trong ví dụ Python.
- Nhận dữ liệu, lưu vào biến và chọn kiểu chuyển đổi phù hợp.
- Đọc được khối `if/else` và vòng lặp `for` có thụt lề.

## Giá trị, biến và biểu thức

Python có nhiều kiểu dữ liệu. `int` là số nguyên như `4`; `float` là số có phần thập phân như `2.5`; `str` là chữ như `"An"`; `bool` là `True` hoặc `False`. Một danh sách có thể giữ nhiều giá trị cùng loại:

```python
gia_hang = [12000, 8000, 5000]
```

Tên biến nên cho người đọc biết nó lưu gì. Biểu thức `so_ve * gia_ve` nhân hai giá trị; dấu ngoặc có thể làm rõ thứ tự phép tính.

## Nhận dữ liệu và đổi kiểu

`input()` đọc nội dung người dùng gõ và trả về chữ. Nếu cần dùng nó như số nguyên, đổi bằng `int()`:

```python
so_ve = int(input("Số vé: "))
gia_ve = 25000
tong_tien = so_ve * gia_ve

if so_ve >= 5:
    print("Có thể hỏi quầy về ưu đãi nhóm")
else:
    print("Giá thông thường")

print("Tổng tiền:", tong_tien)
```

Dòng `if` kết thúc bằng dấu `:`; các lệnh thuộc nhánh phải thụt vào cùng mức. Với 4 vé, chương trình in giá thông thường và tổng `100000`. Với 5 vé, tổng là `125000` và thông báo ưu đãi. Chương trình này chưa kiểm tra số vé âm hay dữ liệu gõ không phải số; đó là việc có thể bổ sung sau.

## Duyệt danh sách bằng `for`

Nếu mỗi món hàng có một giá, ta có thể cộng từng giá thay vì viết nhiều biến riêng:

```python
gia_hang = [12000, 8000, 5000]
tong = 0
for gia in gia_hang:
    tong = tong + gia

print("Tổng tiền:", tong)
```

Biến `gia` lần lượt nhận `12000`, `8000`, `5000`. `tong` đổi từ `0` thành `12000`, rồi `20000`, rồi `25000`.

`range(4)` tạo bốn lượt với các số `0, 1, 2, 3`; điểm dừng `4` không được lấy. Điều này hay gây nhầm khi mới học.
 
Có thể cộng các số trong một khoảng bằng vòng lặp:

```python
tong = 0
for so in range(1, 4):
    tong += so
```

Thử đổi mốc dừng thành 5, rồi chạy và lùi để đối chiếu tổng sau mỗi lượt.


## Thực hành và tự kiểm tra

1. Chạy tay chương trình danh sách giá. Sau hai lượt đầu, `tong` bằng bao nhiêu?
2. Vì sao `input()` cần kết hợp với `int()` trong phép tính tiền?
3. `range(1, 4)` tạo ra những giá trị nào?
4. Nếu Python báo lỗi ở dòng ngay sau `if`, em nên kiểm tra điều gì?

### Đáp án gợi ý

1. `20000`.
2. Vì `input()` trả về `str`; đổi sang số nguyên để nhân hoặc cộng số học.
3. `1, 2, 3`; điểm dừng `4` bị loại.
4. Dấu `:` ở dòng `if` và thụt lề của thân nhánh.
