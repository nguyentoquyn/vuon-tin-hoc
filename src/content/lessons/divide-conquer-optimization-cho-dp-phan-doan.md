---
title: "Tối ưu chia để trị cho DP phân đoạn"
summary: "Giảm số phép chuyển khi vị trí tách tốt nhất tăng đơn điệu theo đầu mút."
grades: [10]
topic: "Tối ưu quy hoạch động phân đoạn"
keywords: ["lớp 10","divide and conquer DP","Monge","phân đoạn"]
---

## Sau bài này
- Viết công thức DP phân một dãy thành đúng g nhóm.
- Xác định vai trò của vị trí tách k.
- Nêu điều kiện đơn điệu cần có trước khi dùng tối ưu chia để trị.

## Chỉ quét khoảng vị trí tách còn có thể tối ưu

Một dạng bài chia dãy thành g đoạn có công thức
(dp_g[i]=\min_{k<i}(dp_{g-1}[k]+cost(k+1,i))).
Vị trí k là điểm kết thúc của g−1 nhóm đầu. Cách trực tiếp thử mọi k cho mỗi i có thể tốn O(g n²).

Nếu với g cố định, vị trí tách tối ưu không giảm khi i tăng, ta có thể tính các trạng thái bằng chia để trị. Tính trạng thái giữa trước, tìm vị trí tốt nhất trong khoảng ứng viên hiện tại; sau đó nửa trạng thái bên trái chỉ cần tìm k không lớn hơn vị trí vừa tìm, còn nửa bên phải chỉ cần tìm k không nhỏ hơn. Điều kiện đơn điệu phải được chứng minh từ cost của bài; không phải công thức DP nào cũng có tính chất này. Một điều kiện thường gặp là cost tạo thành ma trận Monge.

Ví dụ cost của một đoạn là bình phương độ dài. Chia [1,4] thành đúng hai đoạn: tách sau vị trí 2 cho chi phí (2^2+2^2=8), tốt hơn tách sau 1 hoặc 3 với chi phí 10. Khi i tăng từ 3 lên 4, tách cân bằng không lùi về trái; đây là trực giác cho tính đơn điệu trong ví dụ này. Trong bài thật, cần chứng minh hoặc được bảo đảm tính chất trước khi cắt miền tìm kiếm.

Mỗi lớp g có thể tính khoảng O(n log n) lần kiểm tra chuyển thay vì O(n²), tùy cách cài đặt và miền ứng viên. Tối ưu này không làm thay đổi giá trị DP; nó chỉ loại các vị trí tách đã biết không thể tối ưu.

## Luyện tập
1. Với cost bằng bình phương độ dài, chia [1,4] thành hai đoạn. Điểm tách nào cho chi phí nhỏ nhất?
2. Nếu không chứng minh được vị trí tối ưu đơn điệu, có nên tự thu hẹp miền tìm k không?

### Đáp án gợi ý
1. Tách sau vị trí 2: chi phí 4+4=8.
2. Không. Bỏ các vị trí ứng viên có thể làm mất đáp án tối ưu.

Tham khảo: [Divide and Conquer DP trên CP-Algorithms](https://cp-algorithms.com/dynamic_programming/divide-and-conquer-dp.html).

Xem [cheatsheet của bài](/cheatsheet/divide-conquer-optimization-cho-dp-phan-doan/).
---