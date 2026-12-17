---
title: "Tìm chuỗi con đối xứng dài nhất bằng mở rộng tâm"
summary: "Thử cả tâm một ký tự và tâm giữa hai ký tự để tìm đoạn đối xứng liên tiếp dài nhất."
grades: [11]
topic: "Thuật toán xử lý chuỗi"
keywords: ["lớp 11","chuỗi đối xứng","chuỗi con","mở rộng tâm","Python"]
---

## Mục tiêu

- Phân biệt tâm của đoạn đối xứng độ dài lẻ và chẵn.
- Mở rộng hai chỉ số dưới điều kiện khớp ký tự.
- Cài đặt tìm chuỗi con dài nhất và nêu độ phức tạp.

## Mở rộng từ giữa

Đoạn độ dài lẻ có tâm ở một ký tự. Đoạn độ dài chẵn có tâm giữa hai ký tự liền kề. Với một tâm, so sánh hai đầu hiện tại. Nếu còn trong chuỗi và giống nhau, lùi đầu trái và tiến đầu phải. Lặp đến khi chạm biên hoặc hai ký tự khác nhau. Sau vòng lặp, đoạn khớp nằm từ ngay sau đầu trái đến ngay trước đầu phải.

## Ví dụ trên chuỗi ABBAF

Tâm giữa hai chữ B mở rộng từ `BB` tới `ABBA`. Xét mỗi ký tự làm tâm lẻ và mỗi cặp liền kề làm tâm chẵn sẽ tìm được đoạn này.

```python
def dai_nhat(s):
    dau, cuoi = 0, 0
    for i in range(len(s)):
        for trai, phai in ((i, i), (i, i + 1)):
            while 0 <= trai and phai < len(s) and s[trai] == s[phai]:
                trai -= 1
                phai += 1
            if phai - (trai + 1) > cuoi - dau:
                dau, cuoi = trai + 1, phai
    return s[dau:cuoi]


print(dai_nhat("ABBAF"))  # → ABBA
assert dai_nhat("BANANA") == "ANANA"
assert dai_nhat("ABACDC") == "ABA"  # Hai đáp án dài bằng nhau, giữ đoạn đầu.
```

Có `O(n)` tâm. Với chuỗi nhiều ký tự giống nhau, mỗi lần mở rộng có thể mất `O(n)`, nên thời gian tệ nhất là `O(n²)`.

## Thực hành

1. Tâm lẻ nào trong `ZRADARX` mở rộng thành đoạn đối xứng dài nhất?
2. Vì sao chỉ xét tâm lẻ không tìm được toàn bộ đáp án của `ABBAF`?
3. Hàm trả gì với chuỗi rỗng và với `"XYZ"`?

### Đáp án gợi ý

1. Ký tự D ở chỉ số 3 cho đoạn `RADAR`.
2. `ABBA` có độ dài 4 và tâm nằm giữa hai chữ B.
3. Chuỗi rỗng trả `""`. Với `"XYZ"`, mọi đoạn đối xứng dài nhất đều dài 1, nên hàm giữ `"X"` được gặp đầu tiên.

Xem [cheatsheet của bài](/cheatsheet/tim-chuoi-con-doi-xung-bang-mo-rong-tam/).
