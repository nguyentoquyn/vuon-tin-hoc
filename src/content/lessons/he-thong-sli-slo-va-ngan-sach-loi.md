---
title: "Tính ngân sách lỗi từ mục tiêu độ tin cậy của dịch vụ"
summary: "Định nghĩa phép đo SLI, đặt mục tiêu SLO và theo dõi phần yêu cầu lỗi trong một cửa sổ."
grades: [12]
topic: "Độ tin cậy của dịch vụ phần mềm"
keywords: ["lớp 12", "SLI", "SLO", "ngân sách lỗi", "độ tin cậy"]
---

## Mục tiêu

- Viết phép đo có tử số, mẫu số và cửa sổ xác định.
- Tính số yêu cầu xấu cho phép từ mục tiêu độ tin cậy.
- Đọc phần ngân sách đã dùng và so với tổng ngân sách.

## Giải thích

SLI là một chỉ số được đo, chẳng hạn tỉ lệ yêu cầu hợp lệ trả kết quả thành công trong 7 ngày. SLO là mục tiêu đặt cho chỉ số đó. Nếu mục tiêu tỉ lệ tốt là `s`, tỉ lệ xấu được phép là `1 − s`, tức ngân sách lỗi theo tỉ lệ. Với một cửa sổ đã đo `n` yêu cầu, dùng `n × (1 − s)` để tính ngân sách tương ứng. Nếu số lượt có phần lẻ, làm tròn xuống để tìm số lượt lỗi nguyên tối đa vẫn giữ mục tiêu.

Chỉ so các số liệu tính cùng một tập yêu cầu và cửa sổ thời gian. Một dịch vụ có thể theo dõi thêm mục tiêu độ trễ nếu yêu cầu thành công vẫn có thể quá chậm. [Chính sách ngân sách lỗi trong Google SRE Workbook](https://sre.google/workbook/error-budget-policy/).

## Ví dụ

Trong 7 ngày, dịch vụ tra lịch xưởng nhận `24 000` lượt hợp lệ, có `84` lượt lỗi. Mục tiêu là `99,5%` lượt tốt. Ngân sách là `24 000 × 0,005 = 120` lỗi. Dịch vụ còn `36` lượt trong ngân sách của cửa sổ này và đã dùng `84/120 = 70%` ngân sách.

## Luyện tập

1. Nếu cùng cửa sổ có 129 lỗi trên 24 000 lượt, ngân sách bị vượt bao nhiêu?
2. Với mục tiêu `99,9%` và cửa sổ 50 000 lượt hợp lệ, số lỗi tối đa là bao nhiêu?

## Đáp án gợi ý

1. Vượt `129 − 120 = 9` lượt.
2. `50 000 × 0,001 = 50` lượt.

Xem [cheatsheet của bài](/cheatsheet/he-thong-sli-slo-va-ngan-sach-loi/).
