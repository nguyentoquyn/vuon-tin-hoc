---
title: "Đệ quy và chia để trị"
summary: "Nhận diện bài toán có thể chia thành các phần nhỏ tương tự, xác định trường hợp dừng và kết hợp kết quả."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và chia để trị"
keywords: ["lớp 11", "đệ quy", "chia để trị", "thuật toán"]
---

## Sau bài này

- Nhận biết được trường hợp dừng và bước làm bài toán nhỏ hơn trong đệ quy.
- Mô phỏng được cách lời gọi hàm quay về để ghép kết quả.
- Giải thích được ý tưởng chia để trị qua tìm kiếm nhị phân.

## Hàm tự gọi mình

**Đệ quy** xảy ra khi một hàm gọi lại chính nó với bài toán nhỏ hơn. Mỗi lời giải cần hai phần:

- **Trường hợp dừng** trả lời ngay, không gọi tiếp.
- **Bước đệ quy** làm cho đầu vào tiến gần đến trường hợp dừng.

Nếu thiếu trường hợp dừng hoặc đầu vào không tiến triển, lời gọi có thể chạy quá sâu và gây lỗi.

## Ví dụ: tính tổng từ 1 đến n

Với điều kiện đầu vào `n` là số nguyên không âm:

```python
def tong_tu_1_den(n):
    if n < 0:
        raise ValueError("n phải không âm")
    if n == 0:
        return 0
    return n + tong_tu_1_den(n - 1)
```

Khi gọi `tong_tu_1_den(4)`, các lời gọi đi xuống:

`4 + tong(3) → 4 + 3 + tong(2) → 4 + 3 + 2 + tong(1) → 4 + 3 + 2 + 1 + tong(0)`.

`tong(0)` trả `0`. Kết quả được ghép khi các lời gọi quay về: `1`, rồi `3`, rồi `6`, cuối cùng `10`. Trường hợp dừng là `n == 0`; mỗi bước giảm `n` đi 1 nên chắc chắn tới đó khi đầu vào không âm.

## Chia để trị và tìm kiếm nhị phân

Chia để trị chia bài toán thành phần nhỏ hơn, giải phần cần thiết rồi kết hợp hoặc trả lại kết quả. Tìm kiếm nhị phân dùng dãy tăng đã sắp xếp; sau mỗi so sánh, nó loại một nửa khoảng nên chỉ tiếp tục với phần có thể chứa đáp án.

Với dãy `[3, 7, 12, 19, 25, 34, 46, 58]`, tìm `25`: ô giữa chỉ số 3 có giá trị 19 nên giữ nửa phải; ô giữa chỉ số 5 có giá trị 34 nên giữ nửa trái; cuối cùng xét chỉ số 4 và tìm thấy. Mỗi lần so sánh dựa vào thứ tự dãy. Trên dãy xáo trộn, phép loại nửa này không còn đúng.

Đệ quy và chia để trị liên quan nhưng không đồng nghĩa: một hàm có thể đệ quy chỉ để giảm một giá trị, như phép tính tổng trên; một thuật toán chia để trị cũng có thể được cài bằng vòng lặp, như mô phỏng tìm kiếm ở bài Tìm kiếm.

## Thực hành và tự kiểm tra

Viết hàm đệ quy đếm ngược từ `n` tới 1. Đánh dấu trường hợp dừng trước, rồi kiểm tra bằng `n = 3`. Với tổng ở trên:

1. `tong_tu_1_den(3)` bằng bao nhiêu?
2. Nếu bỏ trường hợp `n == 0`, điều gì có thể xảy ra?
3. Tìm kiếm nhị phân có dùng trực tiếp được trên dãy chưa sắp xếp không?

### Đáp án gợi ý

1. `3 + 2 + 1 = 6`.
2. Hàm tiếp tục gọi chính nó cho tới khi vượt giới hạn lời gọi hoặc gặp lỗi.
3. Không; thứ tự tăng dần là điều kiện để biết nửa nào có thể loại.
