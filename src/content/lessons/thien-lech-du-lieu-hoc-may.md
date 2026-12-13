---
title: "Phát hiện chênh lệch giữa các nhóm trong mô hình"
summary: "So sánh lỗi theo từng nhóm để nhận ra chỉ số chung có thể che khuất vấn đề."
grades: [12]
topic: "Đánh giá và trách nhiệm với mô hình học máy"
keywords: ["lớp 12", "thiên lệch", "học máy", "tỷ lệ bỏ sót", "đánh giá theo nhóm"]
---

## Sau bài này

- Tính tỷ lệ phát hiện đúng và tỷ lệ bỏ sót trong các trường hợp thực sự thuộc lớp cần tìm.
- Giải thích vì sao điểm chung có thể che sự khác biệt giữa các nhóm.
- Đề xuất cách kiểm tra dữ liệu và kết quả trước khi sử dụng mô hình.

## Đừng chỉ nhìn một con số chung

Một mô hình phân loại có thể có độ chính xác tổng thể khá cao nhưng bỏ sót nhiều trường hợp ở một nhóm. Xét các kết quả trên những ví dụ giả lập, tất cả đều cần được dự đoán là “có”:

| Nhóm | Dự đoán đúng là có | Bị bỏ sót | Tổng trường hợp “có” |
| --- | ---: | ---: | ---: |
| A | 9 | 1 | 10 |
| B | 4 | 6 | 10 |

Tỷ lệ bỏ sót của A là `1/10 = 10%`; của B là `6/10 = 60%`. Nếu chỉ gộp hai nhóm, ta thấy `7/20 = 35%` bị bỏ sót nhưng không biết mức chênh lệch lớn giữa chúng.

Khi kiểm tra mô hình, nhóm có thể:

1. Xác định lỗi nào gây hại trong bối cảnh bài toán.
2. Chia kết quả theo nhóm phù hợp và có quyền sử dụng dữ liệu đó.
3. So sánh đủ số lượng mẫu, cả dương tính giả và âm tính giả.
4. Xem lại độ đại diện, chất lượng nhãn và cách thu thập dữ liệu.
5. Nhờ con người xem xét trường hợp quan trọng; không dùng một chỉ số làm quyết định duy nhất.

Ví dụ chỉ minh họa cách đọc số. Trong thực tế, nhóm phân tích phải bảo vệ dữ liệu cá nhân, tránh kết luận từ nhóm quá nhỏ và chọn tiêu chí công bằng theo mục đích sử dụng.

## Tự luyện

Nhóm C có 2 trường hợp bị bỏ sót trong 8 trường hợp “có”. Tỷ lệ bỏ sót là bao nhiêu? Nếu mô hình có độ chính xác chung cao, điều đó có đủ để kết luận không có vấn đề?

### Đáp án gợi ý

`2/8 = 25%`. Chưa đủ; cần xem lỗi theo nhóm, quy mô mẫu, bối cảnh và loại lỗi gây hại.
