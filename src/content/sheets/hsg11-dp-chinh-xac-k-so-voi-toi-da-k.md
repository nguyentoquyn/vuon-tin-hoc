---
title: "Tra nhanh: Thêm chiều trạng thái để phân biệt đúng k và nhiều nhất k"
summary: "Tra nhanh: Phân biệt chọn chính xác k phần tử với tối đa k bằng chiều số lượng trong DP."
grades: [11]
topic: "Thiết kế quy hoạch động HSG"
keywords: ['lớp 11', 'HSG', 'quy hoạch động', 'thiết kế trạng thái']
lesson: "hsg11-dp-chinh-xac-k-so-voi-toi-da-k"
---

## Tra nhanh
- Mô hình: Với dãy số, dp[j] là tổng lớn nhất khi chọn đúng j phần tử. Trạng thái chưa thể đạt phải mang giá trị âm vô cực; kết quả đúng k là dp[k], còn nhiều nhất k là max trên các j từ 0 đến k.
- Quy tắc: Khởi tạo dp[0]=0, j>0 là chưa đạt. Với mỗi giá trị x, cập nhật j giảm dần: dp[j]=max(dp[j],dp[j−1]+x). Duyệt giảm để mỗi vị trí chỉ được chọn một lần.
- Trace: Với [8,−3], k=2: ban đầu [0,−∞,−∞]; sau 8 là [0,8,−∞]; sau −3 là [0,8,5]. Chọn đúng 2 cho tổng 5; tối đa 2 cho max(0,8,5)=8.
- Lập luận: Mỗi phần tử hoặc bị bỏ, giữ dp[j], hoặc được lấy và chuyển từ j−1 phần tử. Hai khả năng phủ mọi tập con; cập nhật giảm dùng trạng thái trước khi xét phần tử hiện tại.
- Chi phí: Với n phần tử và giới hạn k, thời gian O(nk), bộ nhớ O(k). Tránh cộng vào sentinel âm vô cực để không tràn.
- Biên cần kiểm: Nếu bắt buộc chọn ít nhất một phần tử thì không lấy dp[0] làm kết quả. Không khởi tạo mọi dp[j]=0 vì như vậy cho phép số phần tử chưa chọn được coi là đã chọn.

Ôn [bài học](/bai-hoc/hsg11-dp-chinh-xac-k-so-voi-toi-da-k/).
