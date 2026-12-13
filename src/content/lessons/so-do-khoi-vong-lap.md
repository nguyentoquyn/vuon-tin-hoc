---
title: "Sơ đồ khối cho vòng lặp đếm"
summary: "Biểu diễn điều kiện lặp, phép cập nhật và đường quay lại bằng sơ đồ khối trước khi viết chương trình."
grades: [6]
topic: "Thuật toán và cách biểu diễn"
keywords: ["lớp 6", "sơ đồ khối", "vòng lặp", "biến đếm", "tổng"]
---

## Sau bài này

- Nhận ra điểm bắt đầu, khối xử lí, điều kiện và điểm kết thúc trong sơ đồ.
- Theo dõi được biến đếm và biến tổng qua nhiều lượt.
- Phát hiện lỗi vòng lặp vô hạn khi quên cập nhật biến.

## Sơ đồ khối cần có đường quay lại

Ta tính tổng `1 + 2 + 3 + 4 + 5` bằng một vòng lặp. Sơ đồ dạng chữ dưới đây dùng ngoặc tròn cho bắt đầu/kết thúc, ngoặc vuông cho thao tác và dấu hỏi cho điều kiện:

```text
(Bắt đầu)
    ↓
[i ← 1; tổng ← 0]
    ↓
<i ≤ 5?> ── Không ──→ [In tổng] → (Kết thúc)
    │ Có
    ↓
[tổng ← tổng + i; i ← i + 1]
    └────────────────────── quay lại <i ≤ 5?>
```

Ở mỗi lượt, chương trình cộng `i` vào tổng rồi tăng `i`. Khi `i` thành 6, điều kiện `i ≤ 5` sai, vòng lặp dừng và in kết quả.

| Lượt | `i` trước khi cộng | `tổng` sau khi cộng | `i` sau khi tăng |
| ---: | ---: | ---: | ---: |
| Bắt đầu | 1 | 0 | — |
| 1 | 1 | 1 | 2 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | 6 | 4 |
| 4 | 4 | 10 | 5 |
| 5 | 5 | 15 | 6 |

## Kiểm tra vòng lặp

Một vòng lặp thường cần ba phần: giá trị ban đầu, điều kiện tiếp tục và thao tác làm thay đổi trạng thái. Nếu bỏ `i ← i + 1`, giá trị `i` luôn là 1; điều kiện `i ≤ 5` luôn đúng và vòng lặp không kết thúc.

Trước khi vẽ mũi tên quay lại, hãy hỏi: sau một lượt, biến nào đổi? Điều kiện nào sẽ khiến chương trình dừng? Câu trả lời giúp phát hiện sớm lỗi lặp vô hạn.

## Thực hành và tự kiểm tra

Đổi điều kiện thành `i ≤ 3`, đặt `i` ban đầu bằng 1. Vẽ lại sơ đồ và tính tổng. Sau đó thử bỏ lệnh tăng `i` và giải thích vì sao chương trình không dừng.

1. Khối nào kiểm tra có tiếp tục lặp không?
2. Tổng sau lượt thứ tư bằng bao nhiêu?
3. Lệnh nào làm vòng lặp tiến gần đến điểm dừng?

### Đáp án gợi ý

1. Khối điều kiện hình thoi `i ≤ 5?`.
2. `10`.
3. Lệnh tăng `i` thêm 1.
