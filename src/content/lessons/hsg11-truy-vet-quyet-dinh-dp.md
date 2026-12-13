---
title: "Khôi phục một lời giải bằng lần ngược trạng thái DP"
summary: "Lưu quyết định tiền nhiệm khi điền bảng để dựng lại một đường chọn hợp lệ từ trạng thái tối ưu."
grades: [11]
topic: "Thiết kế truy vết quy hoạch động HSG"
keywords: ["lớp 11", "HSG", "quy hoạch động", "truy vết"]
---

## Mục tiêu
Khôi phục một tập lựa chọn từ bảng DP bằng cách lần ngược các quyết định, thay vì chỉ in giá trị tối ưu.

## Phương pháp
Xét ba lô 0/1 với i món đầu và sức chứa c. Lưu dp[i][c] là giá trị lớn nhất có thể đạt. Khi tính ô, so sánh bỏ món i với lấy món i (nếu vừa). Lưu take[i][c]=1 khi lựa chọn lấy đạt giá trị ghi vào ô; nếu bỏ thì lưu 0. Bắt đầu ở (n,W), nếu take=1 thì ghi món i và giảm c theo trọng lượng, sau đó giảm i. Nếu chỉ cần một đáp án và có hòa, chọn quy tắc cố định; nếu muốn mọi đáp án cần theo cả hai nhánh hòa.

## Ví dụ có lời giải
Món có (trọng lượng,giá trị) lần lượt (2,3),(3,4),(4,5), sức chứa 5. Giá trị tối ưu 7 từ hai món đầu. Truy vết từ (3,5): món 3 bị bỏ; ở (2,5), lấy món 2, chuyển về (1,2); lấy món 1, chuyển về (0,0). Đảo danh sách chỉ số đã ghi ta nhận món 1 và 2.

## Bài tập và lời giải
1. Một trạng thái có parent là (i-1,c-w_i) và take=1. Quyết định gì được chọn? Lời giải: lấy món i, rồi tiếp tục lần ở sức chứa c-w_i.
2. Nếu chỉ lưu giá trị dp mà không lưu take, có phải luôn không thể khôi phục? Lời giải: không hẳn; có thể kiểm tra lại các tiền nhiệm từ bảng đầy đủ. Nhưng nếu bảng đã nén bộ nhớ hoặc có nhiều hòa, lưu quyết định riêng làm truy vết an toàn và trực tiếp hơn.

Xem [cheatsheet](/cheatsheet/hsg11-truy-vet-quyet-dinh-dp/).
