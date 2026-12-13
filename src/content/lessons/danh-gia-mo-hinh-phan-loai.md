---
title: "Đánh giá mô hình phân loại bằng dữ liệu kiểm tra"
summary: "Đọc ma trận nhầm lẫn, tính accuracy, precision và recall, rồi xem các chỉ số có bỏ sót lỗi nào không."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: khoa học dữ liệu và học máy"
keywords: ["lớp 12", "học máy", "accuracy", "precision", "recall", "ma trận nhầm lẫn"]
---

## Sau bài này

- Phân biệt dự đoán đúng/dương tính giả và âm tính giả.
- Tính accuracy, precision và recall từ số đếm.
- Giải thích vì sao một chỉ số cao chưa đủ để kết luận mô hình phù hợp.

## Dùng dữ liệu kiểm tra riêng

Sau khi huấn luyện, đánh giá mô hình trên các ví dụ chưa dùng để điều chỉnh mô hình. Nếu dùng đi dùng lại cùng một tập kiểm tra để chọn tham số, mô hình có thể vô tình được tối ưu cho tập đó; kết quả không còn phản ánh tốt dữ liệu mới.

Giả sử mô hình phát hiện thư rác trên 100 tin nhắn: có 5 thư rác thật và 95 thư bình thường. Kết quả:

|  | Dự đoán thư rác | Dự đoán bình thường |
| --- | ---: | ---: |
| Thư rác thật | 4 đúng dương tính (TP) | 1 bỏ sót (FN) |
| Bình thường thật | 2 báo nhầm (FP) | 93 đúng âm tính (TN) |

## Ba chỉ số trả lời ba câu hỏi

- **Accuracy** — trong tất cả dự đoán, tỉ lệ đúng: `(TP + TN) / tổng số` = `97 / 100` = `97%`.
- **Recall** — trong thư rác thật, tỉ lệ phát hiện được: `TP / (TP + FN)` = `4 / 5` = `80%`.
- **Precision** — trong thư bị gắn nhãn rác, tỉ lệ đúng là rác: `TP / (TP + FP)` = `4 / 6` ≈ `66,7%`.

```python
tp, fn, fp, tn = 4, 1, 2, 93
accuracy = (tp + tn) / (tp + fn + fp + tn)
recall = tp / (tp + fn)
precision = tp / (tp + fp)
assert accuracy == 0.97
assert recall == 0.8
assert round(precision, 3) == 0.667
```

Một mô hình luôn đoán “bình thường” đã đúng 95/100 trường hợp, dù không phát hiện thư rác nào. Vì vậy accuracy cần được đọc cùng recall, precision và hậu quả của từng loại nhầm lẫn.

## Cân nhắc tác động

Nếu bỏ sót thư quan trọng gây hại nhiều hơn báo nhầm một thư bình thường, ta có thể ưu tiên recall. Ở lĩnh vực khác, báo nhầm có thể gây hậu quả lớn và precision trở nên quan trọng hơn. Chỉ số không tự quyết định lựa chọn; mục tiêu và tác động cần được nêu rõ.

## Tự kiểm tra

1. FN nghĩa là gì trong ví dụ?
2. Vì sao mô hình đoán mọi tin nhắn là bình thường vẫn đạt 95% accuracy?
3. Có nên dùng một tập kiểm tra để điều chỉnh mô hình nhiều lần không?

### Đáp án gợi ý

1. Thư rác thật bị mô hình bỏ sót.
2. Vì 95 trong 100 tin nhắn vốn là bình thường.
3. Không; giữ tập kiểm tra cho đánh giá cuối để tránh tối ưu mô hình theo tập đó.
