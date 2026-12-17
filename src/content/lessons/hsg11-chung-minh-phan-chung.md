---
title: "Phương pháp chứng minh phản chứng"
summary: "Dùng mâu thuẫn để chứng minh chu trình lẻ không thể tô hai màu hợp lệ."
grades: [11]
topic: "Lập luận chứng minh HSG"
keywords: ['lớp 11', 'HSG', 'lập luận', 'toán rời rạc']
---

## Mục tiêu
Dùng mâu thuẫn để chứng minh chu trình lẻ không thể tô hai màu hợp lệ.

## Bài toán và giả định
Tô hai màu một đồ thị nghĩa là hai đầu mỗi cạnh phải khác màu. Trên chu trình, màu bắt buộc luân phiên sau mỗi cạnh. Nếu chu trình có số cạnh lẻ, quay về đỉnh đầu sau số lần đổi màu lẻ sẽ đòi màu của đỉnh bằng màu đối diện chính nó.

## Thiết kế lập luận
Giả sử có cách tô hợp lệ một chu trình độ dài lẻ. Chọn màu đỉnh đầu, rồi đi dọc chu trình; mỗi cạnh buộc đổi màu. Sau số cạnh lẻ, màu ở đỉnh cuối phải đối lập màu ban đầu, nhưng đỉnh cuối chính là đỉnh đầu. Đây là mâu thuẫn.

## Ví dụ từng bước
Với tam giác A-B-C-A, đặt A đỏ thì B xanh, C đỏ, nhưng cạnh C-A nối hai đỉnh đỏ. Giả sử tồn tại cách tô hợp lệ dẫn đến yêu cầu A vừa đỏ vừa xanh.

## Vì sao đúng
Mâu thuẫn bắt đầu từ giả định tồn tại đối tượng trái kết luận và kết thúc bằng điều bất khả thi. Lập luận chứng minh mọi chu trình lẻ cản trở tô hai màu; nó không nói rằng không có chu trình lẻ là tự động đủ nếu chưa chứng minh phần ngược.

## Độ phức tạp và biên
Kiểm tra một chu trình đơn có k đỉnh mất O(k) thời gian. Kiểm tra toàn đồ thị hai phía dùng BFS/DFS O(V+E), tô màu luân phiên và phát hiện cạnh cùng màu. Chỉ xét cạnh của chu trình; nếu đồ thị có cạnh/đỉnh khác, mâu thuẫn vẫn đúng. Chu trình chẵn có thể tô luân phiên, nhưng đó chỉ là nhận xét về riêng chu trình.

## Bài tập
1. Vì sao chu trình dài 5 không thể tô hai màu sao cho hai đầu mọi cạnh khác màu?
2. Nếu một đồ thị có chu trình tam giác, thuật toán tô BFS hai màu sẽ gặp loại mâu thuẫn nào?

## Lời giải có giải thích
1. Đi từ đỉnh đầu qua 5 cạnh làm màu phải đổi 5 lần, nên trở về màu đối lập. Nhưng đỉnh cuối trùng đỉnh đầu, mâu thuẫn; vì vậy không thể tô hợp lệ.
2. Trên cạnh cuối của tam giác, hai đầu đã được gán cùng màu do màu buộc luân phiên theo hai cạnh trước. Một cạnh yêu cầu hai màu khác nhau nhưng không thể đổi màu đã gán; đó là chứng cứ đồ thị không hai phía.

Xem [cheatsheet](/cheatsheet/hsg11-chung-minh-phan-chung/).
