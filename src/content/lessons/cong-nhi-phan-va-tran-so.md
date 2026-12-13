---
title: "Cộng nhị phân và nhận biết tràn số"
summary: "Cộng từng cột bit, theo dõi số nhớ và nhận ra khi kết quả vượt số bit lưu trữ."
grades: [10]
topic: "Biểu diễn thông tin: phép cộng nhị phân"
keywords: ["lớp 10", "nhị phân", "cộng nhị phân", "số nhớ", "tràn số", "số không dấu"]
gameExamples:
  - id: "bit-dat-so-nho"
    kind: "bits"
    title: "Đặt số nhớ"
    skill: "cong-nhi-phan"
    prompt: "Cộng 0101 với 0011 trên bảng bốn cột. Đặt cả bit kết quả và số nhớ ra."
    hint: "Bắt đầu từ phải. Tổng ở cột đầu tiên là 2, viết 0 và nhớ 1."
    explanation: "Hai số cộng thành 1000. Cột ngoài cùng bên trái không chuyển tiếp số nhớ."
    left: "0101"
    right: "0011"
    expected: "1000"
  - id: "bit-kiem-tra-vua"
    kind: "bits"
    title: "Kiểm tra bộ đếm"
    skill: "cong-nhi-phan"
    prompt: "Cộng 0110 với 0101. Kiểm tra xem kết quả có vừa bốn bit."
    hint: "Số nhớ đi sang cột bên trái. Kiểm tra nó trước khi tính cột tiếp theo."
    explanation: "Tổng 1011 vẫn vừa bốn bit, với số nhớ ngoài cùng bằng 0."
    left: "0110"
    right: "0101"
    expected: "1011"
  - id: "bit-bo-dem-tran"
    kind: "bits"
    title: "Bộ đếm trở về 0"
    skill: "tran-so"
    prompt: "Bộ đếm đang ở 1111. Thêm 1 rồi điền màn hình và số nhớ."
    hint: "Mỗi cột đều nhận tổng 2 sau khi tính cả số nhớ hoặc bit cộng thêm."
    explanation: "Tổng đầy đủ là 10000. Bộ đếm bốn bit chỉ giữ 0000, còn số nhớ 1 báo tràn."
    left: "1111"
    right: "0001"
    expected: "10000"
  - id: "bit-giu-bon-bit"
    kind: "bits"
    title: "Bộ đếm giữ gì?"
    skill: "tran-so"
    prompt: "Cộng 1101 với 0101 rồi kiểm tra bốn bit còn lại."
    hint: "Tách số nhớ bên trái ra khỏi bốn bit kết quả."
    explanation: "Tổng đầy đủ 10010 vượt 4 bit. Bộ đếm chỉ giữ 0010."
    left: "1101"
    right: "0101"
    expected: "10010"
  - id: "bit-cuu-bo-dem"
    kind: "bits"
    title: "Thử tải mới"
    skill: "tran-so"
    prompt: "Bộ đếm nhận phép cộng 1110 và 0011. Hãy dự đoán cả phần lưu và số nhớ."
    hint: "Bắt đầu với 0 + 1 ở cột phải. Số nhớ chỉ xuất hiện từ cột tiếp theo."
    explanation: "Kết quả đầy đủ 10001. Máy lưu 0001 và báo số nhớ 1."
    left: "1110"
    right: "0011"
    expected: "10001"
  - id: "bit-chon-do-rong"
    kind: "width"
    title: "Nâng cấp bộ đếm"
    skill: "do-rong-bit"
    prompt: "Chọn số bit nhỏ nhất để bộ đếm ghi được số 16."
    hint: "Một bộ đếm không dấu có n bit lưu đến 2^n − 1."
    explanation: "Bốn bit chỉ đến 15. Năm bit lưu 16 dưới dạng 10000."
    value: 16
    choices: [4,5,6]
    answer: 5
  - id: "bit-bo-dem-31"
    kind: "width"
    title: "Lưu đủ 31"
    skill: "do-rong-bit"
    prompt: "Chọn số bit nhỏ nhất để bộ đếm lưu được số 31."
    hint: "Hãy so sánh 31 với 2^4 − 1 và 2^5 − 1."
    explanation: "Năm bit biểu diễn từ 0 đến 31, nên 31 vừa đúng chiều rộng này."
    value: 31
    choices: [4,5,6]
    answer: 5
---

## Sau bài này

- Cộng hai số nhị phân bằng cách tính từ cột phải sang cột trái.
- Tìm giá trị lớn nhất mà một số nguyên không dấu có thể lưu với số bit đã cho.
- Tách kết quả đầy đủ khỏi các bit còn lại khi bộ lưu trữ có độ rộng cố định.

## Cộng từng cột và chuyển số nhớ

Mỗi cột nhận hai bit cần cộng và một bit nhớ từ cột bên phải. Cột đầu tiên ở bên phải có số nhớ vào bằng 0. Cộng ba giá trị như số thường rồi dùng bảng sau để biết bit kết quả và số nhớ chuyển tiếp.

| Tổng ở cột | Bit viết ở cột | Số nhớ sang trái |
| ---: | ---: | ---: |
| 0 | 0 | 0 |
| 1 | 1 | 0 |
| 2 | 0 | 1 |
| 3 | 1 | 1 |

Ví dụ, `0101` là 5 và `0011` là 3. Cột phải cho `1 + 1 = 2`, viết 0 và nhớ 1. Cột kế tiếp cho `0 + 1 + 1 = 2`, tiếp tục viết 0 và nhớ 1. Hai cột còn lại cho 0 và 1 theo thứ tự đang tính từ phải sang trái, nên tổng đọc từ trái sang phải là `1000`, tức 8.

## Ví dụ bộ đếm dùng 4 bit

Một bộ đếm thử nghiệm chỉ lưu số nguyên không dấu. Bốn bit biểu diễn được 16 giá trị từ `0000` (0) đến `1111` (15). Giá trị lớn nhất với `n` bit là `2^n - 1`.

Khi bộ đếm đang ở 15 rồi tăng 1, tổng đầy đủ là `10000` (16). Số nhớ sang bên trái cột cao nhất báo **tràn** trong phép cộng không dấu 4 bit. Nếu thiết kế chỉ ghi bốn bit bên phải, bộ đếm lưu `0000` và bắt đầu lại từ 0. Một bộ đếm cần ghi chính xác tới 16 có thể dùng thêm một bit và lưu `10000`.

## Luyện tập

1. Tính `0110 + 0101`. Kết quả có vừa 4 bit không?
2. Tính `1101 + 0101`. Viết tổng đầy đủ, bốn bit bên phải và cho biết có tràn hay không.
3. Một bộ đếm không dấu cần lưu được 31. Tối thiểu cần bao nhiêu bit?

### Đáp án gợi ý

1. `0110 + 0101 = 1011`, tức `6 + 5 = 11`. Kết quả vừa 4 bit.
2. `1101 + 0101 = 10010`, tức `13 + 5 = 18`. Phép cộng 4 bit bị tràn. Nếu chỉ lưu bốn bit bên phải, giá trị còn lại là `0010`.
3. Cần 5 bit vì `2^5 - 1 = 31`. Bốn bit chỉ lưu đến 15.
