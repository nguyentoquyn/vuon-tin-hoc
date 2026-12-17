---
title: "Tra nhanh – Phương pháp chứng minh phản chứng"
summary: "Tra nhanh: Dùng mâu thuẫn để chứng minh chu trình lẻ không thể tô hai màu hợp lệ."
grades: [11]
topic: "Lập luận chứng minh HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
lesson: "hsg11-chung-minh-phan-chung"
---

## Tra nhanh
- Mô hình: Tô hai màu một đồ thị nghĩa là hai đầu mỗi cạnh phải khác màu. Trên chu trình, màu bắt buộc luân phiên sau mỗi cạnh. Nếu chu trình có số cạnh lẻ, quay về đỉnh đầu sau số lần đổi màu lẻ sẽ đòi màu của đỉnh bằng màu đối diện chính nó.
- Quy tắc: Giả sử có cách tô hợp lệ một chu trình độ dài lẻ. Chọn màu đỉnh đầu, rồi đi dọc chu trình; mỗi cạnh buộc đổi màu. Sau số cạnh lẻ, màu ở đỉnh cuối phải đối lập màu ban đầu, nhưng đỉnh cuối chính là đỉnh đầu. Đây là mâu thuẫn.
- Trace: Với tam giác A-B-C-A, đặt A đỏ thì B xanh, C đỏ, nhưng cạnh C-A nối hai đỉnh đỏ. Giả sử tồn tại cách tô hợp lệ dẫn đến yêu cầu A vừa đỏ vừa xanh.
- Lập luận: Mâu thuẫn bắt đầu từ giả định tồn tại đối tượng trái kết luận và kết thúc bằng điều bất khả thi. Lập luận chứng minh mọi chu trình lẻ cản trở tô hai màu; nó không nói rằng không có chu trình lẻ là tự động đủ nếu chưa chứng minh phần ngược.
- Chi phí: Kiểm tra một chu trình đơn có k đỉnh mất O(k) thời gian. Kiểm tra toàn đồ thị hai phía dùng BFS/DFS O(V+E), tô màu luân phiên và phát hiện cạnh cùng màu.
- Biên cần kiểm: Chỉ xét cạnh của chu trình; nếu đồ thị có cạnh/đỉnh khác, mâu thuẫn vẫn đúng. Chu trình chẵn có thể tô luân phiên, nhưng đó chỉ là nhận xét về riêng chu trình.

Ôn [bài học](/bai-hoc/hsg11-chung-minh-phan-chung/).
