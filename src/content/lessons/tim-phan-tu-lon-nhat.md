---
title: "Tìm phần tử lớn nhất bằng một lượt duyệt"
summary: "Giữ kỷ lục tạm thời khi đi qua dãy và xác định rõ trường hợp dãy rỗng."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "tìm giá trị lớn nhất", "duyệt dãy", "thuật toán", "điều kiện biên"]
---

## Sau bài này

- Thiết kế được thuật toán tìm giá trị lớn nhất mà không cần sắp xếp dãy.
- Theo dõi được giá trị lớn nhất tạm thời sau mỗi phần tử.
- Xử lý riêng trường hợp không có phần tử nào.

## Giữ kỷ lục hiện tại

Giả sử cần tìm số lớn nhất trong `[4, 9, 2, 7]`. Nếu bắt đầu với `lớn_nhất = 0`, thuật toán sai khi mọi số đều âm. Cách chắc chắn hơn là lấy phần tử đầu tiên làm kỷ lục ban đầu, rồi so sánh từng phần tử còn lại.

```text
nếu dãy rỗng:
    báo "không có giá trị lớn nhất"
ngược lại:
    lớn_nhất ← phần tử đầu tiên
    với mỗi số còn lại:
        nếu số > lớn_nhất thì lớn_nhất ← số
    trả về lớn_nhất
```

Lần theo ví dụ:

| Số vừa xét | `lớn_nhất` trước | `lớn_nhất` sau |
| ---: | ---: | ---: |
| Bắt đầu với 4 | — | 4 |
| 9 | 4 | 9 |
| 2 | 9 | 9 |
| 7 | 9 | 9 |

Sau khi xét một đoạn đầu của dãy, biến `lớn_nhất` luôn lưu giá trị lớn nhất trong đoạn đó. Đây là điều kiện bất biến giúp kiểm tra thuật toán: mỗi lượt hoặc cập nhật kỷ lục, hoặc giữ nguyên kỷ lục cũ.

## Vì sao không cần sắp xếp?

Sắp xếp toàn bộ dãy tốn nhiều bước hơn khi ta chỉ cần biết số lớn nhất. Một lượt duyệt kiểm tra từng phần tử một lần, nên số lần so sánh tăng cùng số phần tử. Nếu muốn tìm cả số nhỏ nhất và lớn nhất, có thể giữ hai kỷ lục trong cùng lượt.

## Thực hành và tự kiểm tra

Mô phỏng `[−3, −8, −2]`, rồi `[5, 5, 1]`. Viết rõ giá trị khởi đầu và kỷ lục sau mỗi lần xét.

1. Vì sao không khởi tạo `lớn_nhất` bằng 0?
2. Dãy rỗng cần được xử lý thế nào?
3. Sau khi xét `[4, 9, 2]`, kỷ lục là bao nhiêu?

### Đáp án gợi ý

1. Vì dãy có thể toàn số âm.
2. Báo không có giá trị hoặc trả một dấu hiệu “không có kết quả” đã quy ước.
3. `9`.
