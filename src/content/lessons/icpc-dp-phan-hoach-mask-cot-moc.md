---
title: "Quy hoạch động trên tập con – Chọn phần tử mốc để tránh đếm trùng"
summary: "Buộc nhóm đầu chứa một phần tử cố định để tránh xét lại thứ tự nhóm."
grades: [12]
topic: "Quy hoạch động trên tập con – Chọn phần tử mốc để tránh đếm trùng"
keywords: ["lớp 12","HSG Tin học","ICPC","Tối ưu quy hoạch động","subset DP","partition"]
---

## Sau bài này

Buộc nhóm đầu chứa một phần tử cố định để tránh xét lại thứ tự nhóm.

## Ý tưởng và điều kiện áp dụng

Với tập còn lại S, chọn bit thấp nhất làm mốc. Liệt kê các nhóm con G⊆S chứa mốc rồi chuyển sang S\G. Mỗi phân hoạch không thứ tự có đúng một nhóm chứa mốc, nên lựa chọn này bỏ trùng thứ tự. Với điểm từng nhóm, dp[S] lấy max qua score[G]+dp[S\G]. Mỗi phần tử ở một trong ba trạng thái ngoài S, trong G, hoặc S\G, cho cận O(3^n).

## Ví dụ có lời giải

Tập {a,b,c} có nhóm đầu chỉ cần xét {a},{a,b},{a,c},{a,b,c}. Phân hoạch {a,c},{b} được xét một lần khi chọn nhóm chứa a trước.

## Luyện tập

1. dp[∅] bằng gì nếu điểm là tổng các nhóm?
2. Nếu đề xem thứ tự nhóm là quan trọng thì có buộc mốc được không?

## Đáp án

1. 0, vì không còn nhóm nào.
2. Không trực tiếp, vì quy tắc bỏ các hoán vị nhóm có thể là đáp án khác nhau.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dp-phan-hoach-mask-cot-moc/).
