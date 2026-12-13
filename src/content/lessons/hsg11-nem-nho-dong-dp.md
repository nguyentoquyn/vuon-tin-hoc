---
title: "Giảm bộ nhớ DP bằng cách giữ các lớp còn dùng"
summary: "Xác định lớp trạng thái nào còn cần cho chuyển tiếp để nén bảng quy hoạch động mà vẫn giữ đúng kết quả."
grades: [11]
topic: "Tối ưu bộ nhớ quy hoạch động HSG"
keywords: ["lớp 11", "HSG", "quy hoạch động", "bộ nhớ"]
---

## Mục tiêu
Nén bộ nhớ từ toàn bộ bảng DP xuống một hoặc vài lớp khi truy hồi chỉ phụ thuộc trạng thái gần, và xác định khi nào không thể nén an toàn.

## Điều kiện nén
Nếu dp[i] chỉ cần dp[i-1], sau khi tính hàng mới có thể bỏ hàng cũ hơn. Với Fibonacci, giữ hai số trước đủ. Với bài balo 0/1, mỗi món được xử lý một lượt; dùng bảng một chiều nhưng duyệt sức chứa giảm dần để không dùng cùng món nhiều lần. Nếu duyệt tăng dần, trạng thái vừa cập nhật có thể bị dùng lại, biến bài thành balo vô hạn.
Nén bộ nhớ thường làm mất thông tin truy vết. Có thể giữ bảng quyết định riêng, dùng chia đôi Hirschberg trong vài bài, hoặc chấp nhận lưu lại bảng nếu cần xuất lời giải.

## Ví dụ có lời giải
Balo 0/1 có sức chứa 5 và hai món (w,v)=(2,3),(3,4). Sau món đầu, duyệt c giảm dần cho dp[2]=3; dp[4] vẫn chưa đạt vì món nặng 2 chỉ được dùng một lần. Sau món thứ hai, dp[3]=4 và dp[5]=dp[2]+4=7, nên chọn cả hai món là tối ưu. Nếu cập nhật tăng dần ở lượt món nặng 2, dp[2] vừa tạo có thể bị dùng tiếp để ghi dp[4]=6, tức dùng lặp một món.

## Bài tập và lời giải
1. Truy hồi dp[i]=dp[i-1]+dp[i-2] cần giữ bao nhiêu số khi chỉ tính giá trị cuối? Lời giải: hai số liên tiếp trước, vì công thức không tham chiếu ô xa hơn.
2. Vì sao nén bảng LCS xuống hai hàng làm khôi phục một dãy con khó hơn? Lời giải: các tiền nhiệm từng xác định đường truy vết không còn được lưu; cần lưu lựa chọn hoặc dùng một thuật toán khôi phục khác.

Xem [cheatsheet](/cheatsheet/hsg11-nem-nho-dong-dp/).
