---
title: "Kiểm tra bài toán có lời giải trước khi dựng nghiệm"
summary: "Dùng cận tổng, parity và cấu trúc để loại cấu hình bất khả thi, rồi tách rõ điều kiện cần khỏi bước dựng đủ."
grades: [11]
topic: "Kiến tạo cấu hình và điều kiện cần đủ HSG"
keywords: ["lớp 11", "HSG", "kiến tạo", "điều kiện khả thi"]
---

## Mục tiêu
Rút ra các điều kiện bắt buộc của một cấu hình trước khi xây dựng nó và biết vì sao vượt qua kiểm tra chưa chắc đã đủ.

## Quy trình
1. Viết đại lượng đích và giới hạn của nó. 2. Tìm bất biến như chẵn lẻ, tổng hoặc bậc. 3. Kiểm tra các điều kiện cần. 4. Nếu còn khả thi, mới áp dụng phép dựng và chứng minh phép dựng thành công.
Ví dụ, muốn ghép tất cả n vật thành cặp rời thì n phải chẵn. Muốn lập đồ thị đơn n đỉnh với m cạnh thì 0<=m<=n(n-1)/2. Đây là hai điều kiện cần; bài toán đồ thị còn có thể có ràng buộc liên thông, bậc hoặc màu. Muốn kết luận có nghiệm, phải chứng minh điều kiện mình kiểm tra là đủ cho đúng lớp đối tượng đang xét.

## Ví dụ có lời giải
Với 4 đỉnh, số cạnh đơn tối đa là C(4,2)=6. Yêu cầu 7 cạnh bị loại ngay. Yêu cầu 5 cạnh qua được cận cơ bản, nhưng nếu đề đòi đồ thị là một cây thì 5 cạnh lại quá nhiều vì cây 4 đỉnh chỉ có 3 cạnh. Cùng một kiểm tra cận có thể bỏ sót điều kiện do cấu trúc bổ sung.

## Bài tập và lời giải
1. Có thể ghép 15 học sinh thành các cặp rời hết không? Lời giải: không; tổng số người lẻ nên sau khi ghép từng cặp sẽ còn một người.
2. Có 6 đỉnh, yêu cầu đồ thị đơn 16 cạnh. Khả thi không? Lời giải: không; tối đa C(6,2)=15 cạnh. Ngược lại 10 cạnh qua cận nhưng chưa tự động chứng minh mọi thuộc tính phụ của đề.

Xem [cheatsheet](/cheatsheet/hsg11-kiem-tra-tinh-kha-thi-truoc-khi-dung/).
