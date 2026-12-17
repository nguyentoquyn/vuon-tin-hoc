---
title: "Parallel Binary Search – Xử lý nhiều truy vấn tìm kiếm nhị phân"
summary: "Gom các truy vấn đơn điệu theo mốc giữa để kiểm tra theo từng lượt."
grades: [10]
topic: "Tìm kiếm nhị phân ngoại tuyến"
keywords: ["lớp 10","parallel binary search","truy vấn ngoại tuyến","DSU"]
---

## Sau bài này
- Nhận ra câu hỏi tìm thời điểm đầu tiên một điều kiện trở thành đúng.
- Dùng tính đơn điệu để tìm đáp án bằng nhị phân.
- Gom nhiều truy vấn theo mốc giữa để xử lý chung từng lượt.

## Chia đôi đáp án, xử lý chung các truy vấn

Giả sử có các sự kiện được thêm theo thời gian và câu hỏi “đến thời điểm nào thì điều kiện lần đầu đúng?”. Nếu điều kiện đúng ở thời điểm t thì cũng đúng ở mọi thời điểm sau, ta có tính đơn điệu. Có thể nhị phân từng câu, nhưng nếu mỗi lần kiểm tra phải dựng lại trạng thái từ đầu, nhiều truy vấn sẽ lặp công việc.

Parallel binary search giữ khoảng [lo,hi] cho mỗi câu. Mỗi lượt, đưa câu hỏi vào nhóm theo mid=(lo+hi)//2. Duyệt các sự kiện tăng dần, dựng trạng thái tới từng mid rồi kiểm tra các câu trong nhóm. Nếu điều kiện đúng, thu hẹp hi; nếu sai, tăng lo. Lặp khoảng log T lượt. Với các cạnh chỉ được thêm, DSU có thể kiểm tra hai đỉnh đã nối chưa.

Ví dụ thêm cạnh theo thứ tự: lúc 1 thêm 1–2, lúc 2 thêm 2–3, lúc 3 thêm 3–4. Hỏi thời điểm đầu tiên 1 nối được với 3 là 2; thời điểm đầu tiên 1 nối với 4 là 3. Ở lượt đầu kiểm tra mốc 2 cho cả hai câu: câu đầu đúng, câu sau sai. Lượt tiếp theo chia riêng khoảng còn lại để tìm đúng mốc đầu tiên.

Điều kiện cần là phép kiểm tra đơn điệu theo thời gian. Kỹ thuật này phù hợp với truy vấn ngoại tuyến; mỗi lượt thường phải dựng lại trạng thái, và DSU thông thường chỉ xử lý thêm cạnh, không xử lý xóa cạnh.

## Luyện tập
1. Theo chuỗi cạnh trong ví dụ, khi nào 1 lần đầu nối được với 4?
2. Có thể dùng tìm kiếm nhị phân nếu một điều kiện có lúc đúng rồi lại sai theo thời gian không?

### Đáp án gợi ý
1. Thời điểm 3, khi cạnh 3–4 được thêm.
2. Không; cần tính đơn điệu để khi kiểm tra giữa có thể loại bỏ hẳn một nửa khoảng.

Xem [cheatsheet của bài](/cheatsheet/parallel-binary-search-tra-loi-nhieu-nguong/).
---