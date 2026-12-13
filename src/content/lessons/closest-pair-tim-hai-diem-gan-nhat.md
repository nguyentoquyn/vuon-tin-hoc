---
title: "Closest pair: tìm hai điểm gần nhau nhất"
summary: "Tìm cặp điểm phẳng có khoảng cách Euclid nhỏ nhất bằng chia để trị."
grades: [10]
topic: "Chia để trị trong hình học"
keywords: ["lớp 10","closest pair","hình học tính toán","chia để trị"]
---

## Sau bài này
- So sánh vét cạn với thuật toán chia để trị.
- Chỉ ra ba khả năng của cặp gần nhất sau khi chia điểm.
- Giải thích vai trò của dải điểm quanh đường chia.

## Chia đôi, rồi kiểm tra dải hẹp

Vét cạn tính khoảng cách của mọi cặp, mất O(n²). Chia để trị sắp xếp điểm theo hoành độ x, chia làm hai nửa, rồi tìm cặp gần nhất trong từng nửa. Gọi d là khoảng cách nhỏ hơn trong hai kết quả.

Cặp tốt nhất toàn cục nằm trong nửa trái, nửa phải hoặc bắc qua đường chia. Với trường hợp bắc qua, hai điểm phải nằm cách đường chia không quá d. Lấy các điểm trong dải đó theo thứ tự tung độ y. Do mỗi nửa đã có khoảng cách tối thiểu d, một điểm chỉ cần so với một số cố định các điểm kế tiếp trong dải; không cần so mọi cặp trong dải. Có thể dùng bình phương khoảng cách để so sánh mà chưa cần tính căn.

Ví dụ bốn điểm (0,0), (3,4), (5,4), (6,7). Hai điểm (3,4) và (5,4) cách nhau 2. Nếu đường chia theo x nằm giữa 3 và 5, cặp này bắc qua đường chia và được xét trong dải. Nó gần hơn cặp (0,0)–(3,4), cách 5.

Để giữ O(n log n), duy trì thứ tự y khi ghép kết quả; sắp xếp lại dải ở mọi lời gọi đệ quy có thể làm tăng thời gian. Với điểm trùng nhau, có thể phát hiện khoảng cách 0 trước hoặc xử lý như một cặp đáp án ngay.

## Luyện tập
1. Cặp nào gần hơn: (1,1)–(3,1) hay (3,1)–(3,4)?
2. Vì sao không cần so một điểm trong dải với mọi điểm phía sau?

### Đáp án gợi ý
1. Cặp thứ nhất, khoảng cách 2 thay vì 3.
2. Khoảng cách tối thiểu d trong từng nửa giới hạn mật độ điểm; trong dải sắp theo y chỉ cần kiểm tra một số cố định điểm kế tiếp.

Tham khảo: [Tìm cặp điểm gần nhất trên CP-Algorithms](https://cp-algorithms.com/geometry/nearest_points.html).

Xem [cheatsheet của bài](/cheatsheet/closest-pair-tim-hai-diem-gan-nhat/).
---