---
title: "Thêm chiều trạng thái để phân biệt đúng k và nhiều nhất k"
summary: "Phân biệt chọn chính xác k phần tử với tối đa k bằng chiều số lượng trong DP."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'thiết kế trạng thái']
---

## Mục tiêu
Phân biệt chọn chính xác k phần tử với tối đa k bằng chiều số lượng trong DP.

## Bài toán và giả định
Với dãy số, dp[j] là tổng lớn nhất khi chọn đúng j phần tử. Trạng thái chưa thể đạt phải mang giá trị âm vô cực; kết quả đúng k là dp[k], còn nhiều nhất k là max trên các j từ 0 đến k.

## Thiết kế lập luận
Khởi tạo dp[0]=0, j>0 là chưa đạt. Với mỗi giá trị x, cập nhật j giảm dần: dp[j]=max(dp[j],dp[j−1]+x). Duyệt giảm để mỗi vị trí chỉ được chọn một lần.

## Ví dụ từng bước
Với [8,−3], k=2: ban đầu [0,−∞,−∞]; sau 8 là [0,8,−∞]; sau −3 là [0,8,5]. Chọn đúng 2 cho tổng 5; tối đa 2 cho max(0,8,5)=8.

## Vì sao đúng
Mỗi phần tử hoặc bị bỏ, giữ dp[j], hoặc được lấy và chuyển từ j−1 phần tử. Hai khả năng phủ mọi tập con; cập nhật giảm dùng trạng thái trước khi xét phần tử hiện tại.

## Độ phức tạp và biên
Với n phần tử và giới hạn k, thời gian O(nk), bộ nhớ O(k). Tránh cộng vào sentinel âm vô cực để không tràn. Nếu bắt buộc chọn ít nhất một phần tử thì không lấy dp[0] làm kết quả. Không khởi tạo mọi dp[j]=0 vì như vậy cho phép số phần tử chưa chọn được coi là đã chọn.

## Bài tập
1. Với [8,−3], tổng lớn nhất khi chọn chính xác 2 và tối đa 2 là bao nhiêu?
2. Với [4,−1,3], k=2, tổng lớn nhất khi chọn đúng 2 là bao nhiêu?

## Lời giải có giải thích
1. Chính xác 2: 5. Tối đa 2: chọn riêng 8 được 8, lớn hơn cả 5 và 0.
2. Chọn 4 và 3 được 7; hai cặp còn lại có tổng 3 và 2 nên đáp án là 7.

Xem [cheatsheet](/cheatsheet/hsg11-dp-chinh-xac-k-so-voi-toi-da-k/).
