---
title: "Tìm chuỗi con nhanh bằng KMP"
summary: "Dùng tiền tố đã khớp để tìm mẫu trong văn bản mà không phải quay lại các ký tự đã xét."
grades: [11]
topic: "Thuật toán tìm kiếm chuỗi"
keywords: ["lớp 11", "KMP", "chuỗi con", "tiền tố", "độ phức tạp"]
---

## Sau bài này

- Nêu được vì sao tìm chuỗi ngây thơ có thể so sánh lại nhiều ký tự.
- Đọc mảng tiền tố dài nhất của một mẫu.
- Dùng KMP để tìm mọi vị trí xuất hiện của mẫu trong văn bản.

## Không bỏ phí phần đã khớp

Khi so từng vị trí, nếu nhiều ký tự đầu đã khớp rồi mới gặp sai khác, ta thường dịch mẫu một ô và so lại. KMP giữ lại thông tin này. Với mỗi tiền tố của mẫu, ta lưu độ dài tiền tố dài nhất đồng thời là hậu tố thực sự của nó. Khi lệch, mẫu có thể dịch tới vị trí phù hợp trong chính mẫu.

Ví dụ mẫu `abab` có bảng tiền tố `[0, 0, 1, 2]`. Nếu văn bản đã khớp `aba` nhưng ký tự kế tiếp sai, tiền tố `a` vẫn trùng hậu tố của phần vừa khớp, nên KMP giữ lại phần đó thay vì bắt đầu lại từ 0.

```python
def bang_tien_to(mau):
    lps = [0] * len(mau)
    do_dai = 0
    i = 1
    while i < len(mau):
        if mau[i] == mau[do_dai]:
            do_dai += 1
            lps[i] = do_dai
            i += 1
        elif do_dai:
            do_dai = lps[do_dai - 1]
        else:
            i += 1
    return lps


def tim_kmp(van_ban, mau):
    if not mau:
        return []
    lps = bang_tien_to(mau)
    vi_tri, j, ket_qua = 0, 0, []
    while vi_tri < len(van_ban):
        if van_ban[vi_tri] == mau[j]:
            vi_tri += 1
            j += 1
            if j == len(mau):
                ket_qua.append(vi_tri - j)
                j = lps[j - 1]
        elif j:
            j = lps[j - 1]
        else:
            vi_tri += 1
    return ket_qua


assert bang_tien_to("aba") == [0, 0, 1]
assert tim_kmp("ababa", "aba") == [0, 2]
```

`vi_tri` trong văn bản không giảm; khi có sai khác, chỉ `j` lùi theo bảng. Thời gian là `O(n + m)` với `n` là độ dài văn bản, `m` là độ dài mẫu; bảng cần `O(m)` bộ nhớ.

## Tự luyện

1. Tìm `ana` trong `banana` bằng chỉ số bắt đầu từ 0.
2. Vì sao khi khớp xong một lần, KMP đặt `j = lps[j - 1]` thay vì đặt về 0?

### Đáp án gợi ý

1. Các vị trí `1` và `3`.
2. Mẫu có thể chồng lấp; phần hậu tố vừa khớp có thể đồng thời là tiền tố của lần xuất hiện tiếp theo.
