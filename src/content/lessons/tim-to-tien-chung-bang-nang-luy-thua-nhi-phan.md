---
title: "Tìm tổ tiên chung gần nhất bằng nâng tổ tiên nhị phân"
summary: "Lưu tổ tiên cách nhau theo lũy thừa hai để trả lời truy vấn LCA nhanh."
grades: [11]
topic: "Truy vấn trên cây"
keywords: ["lớp 11", "LCA", "tổ tiên chung", "binary lifting", "cây"]
---

## Sau bài này

- Xác định tổ tiên chung gần nhất của hai nút trên cây gốc.
- Dựng bảng tổ tiên cách 1, 2, 4, 8, … cạnh.
- Trả lời truy vấn trong O(log N) sau tiền xử lý.

## Nhảy xa theo lũy thừa hai

Gốc cây có độ sâu 0. Đặt up[k][v] là tổ tiên của v cách v đúng 2^k cạnh; up[0][v] là cha trực tiếp. Từ bảng mức k-1, tính up[k][v] = up[k-1][up[k-1][v]]. Cho nút gốc tự làm cha để mọi lần tra đều hợp lệ.

Để tìm tổ tiên chung gần nhất của u và v, trước hết đưa nút sâu hơn lên cho hai độ sâu bằng nhau. Sau đó thử k từ lớn xuống nhỏ: nếu up[k][u] và up[k][v] khác nhau, nhảy cả hai lên. Khi không thể nhảy khác nhau thêm, cha trực tiếp của u là đáp án.

Ví dụ cây có các cạnh 0–1, 0–2, 1–3, 1–4, 2–5. Tổ tiên chung gần nhất của 3 và 4 là 1; của 4 và 5 là 0. Tiền xử lý tốn O(N log N), mỗi truy vấn O(log N).

## Tự kiểm tra

1. Với cây ví dụ, tổ tiên chung gần nhất của 3 và 5 là nút nào?
2. Nếu hai nút có độ sâu khác nhau, vì sao phải cân bằng độ sâu trước khi nhảy đồng thời?

### Đáp án gợi ý

1. Nút 0.
2. Nếu giữ nguyên độ sâu khác nhau, hai lần nhảy không so sánh được cùng mức trên cây; cân bằng giúp bước nhảy đồng thời giữ hai nút ở cùng độ sâu.

## Giới hạn

Phương pháp giả định các cạnh tạo thành một cây đã chọn gốc. Đồ thị có chu trình hoặc rừng nhiều gốc cần được xử lý riêng.

