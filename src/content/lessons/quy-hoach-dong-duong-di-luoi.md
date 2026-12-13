---
title: "Đếm đường đi trên lưới bằng quy hoạch động"
summary: "Dùng kết quả các ô phía trên và bên trái để đếm số đường đi khi chỉ được đi sang phải hoặc xuống."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "quy hoạch động", "đường đi", "lưới", "trạng thái"]
---

## Sau bài này

- Định nghĩa trạng thái đếm số đường tới một ô.
- Viết quan hệ chuyển từ ô trên và ô bên trái.
- Xử lý ô bị chặn và lựa chọn lưu bảng hoặc một hàng.

## Từ những ô trước

Trên lưới, giả sử chỉ được đi **sang phải** hoặc **xuống**. Mọi đường đi tới ô `(r, c)` phải đi vào từ `(r - 1, c)` hoặc `(r, c - 1)`. Gọi `dp[r][c]` là số đường tới ô đó:

```text
dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
```

Nếu ô bị chặn thì số đường tới nó bằng `0`; điểm bắt đầu có một cách đứng tại chỗ nếu ô đó mở.

```python
def dem_duong(luoi):
    if not luoi or not luoi[0]:
        return 0
    so_cot = len(luoi[0])
    dp = [0] * so_cot

    for r, hang in enumerate(luoi):
        for c, o in enumerate(hang):
            if o == "#":
                dp[c] = 0
            elif r == 0 and c == 0:
                dp[c] = 1
            else:
                tu_tren = dp[c]
                tu_trai = dp[c - 1] if c > 0 else 0
                dp[c] = tu_tren + tu_trai
    return dp[-1]


assert dem_duong(["...", ".#.", "..."]) == 2
assert dem_duong(["..", ".."] ) == 2
```

Trong ví dụ đầu, vật cản chặn một trong hai tuyến quanh tâm, còn lại hai đường. Ta duyệt từng ô một lần, nên thời gian `O(h × w)`; mảng `dp` chỉ có `w` ô nên bộ nhớ phụ `O(w)`.

## Tự kiểm tra

1. Nếu ô đích bị chặn, kết quả là bao nhiêu?
2. Vì sao ô `(r, c)` chỉ cần nhận kết quả từ trên và trái?
3. Điều gì thay đổi nếu được phép đi chéo?

### Đáp án gợi ý

1. `0`.
2. Vì quy tắc chỉ cho đi xuống hoặc sang phải.
3. Quan hệ chuyển phải tính thêm đường từ ô chéo trên-trái.
