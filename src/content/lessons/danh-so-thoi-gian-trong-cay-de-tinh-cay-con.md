---
title: "Biến cây con thành một đoạn bằng thứ tự DFS"
summary: "Ghi thời điểm vào mỗi nút để biến truy vấn cây con thành truy vấn trên dãy."
grades: [11]
topic: "Tuyến tính hóa cây"
keywords: ["lớp 11", "DFS", "Euler tour", "cây con", "tổng đoạn"]
---

## Sau bài này

- Ghi vị trí vào và rời mỗi nút khi duyệt cây theo thứ tự trước.
- Nhận ra mọi nút trong một cây con nằm liên tiếp trong thứ tự vào.
- Dùng tổng tiền tố trên dãy để tính tổng giá trị cây con.

## Thời điểm vào tạo thành đoạn

Duyệt DFS từ gốc. Khi vừa đến nút v, gán tin[v] bằng bộ đếm hiện tại rồi tăng bộ đếm. Sau khi duyệt xong mọi con của v, gán tout[v] bằng bộ đếm. Theo thứ tự tiền tố, các nút trong cây con v chiếm đoạn nửa mở [tin[v], tout[v]).

Với cây có cạnh 0–1, 0–2, 1–3, 1–4, 2–5, một thứ tự vào là [0,1,3,4,2,5]. Cây con của 1 nằm ở [1,4), gồm 1, 3, 4. Nếu giá trị các nút theo thứ tự này là [10,3,4,6,8,1], tổng cây con 1 là tổng đoạn [1,4), bằng 3+4+6=13.

Đặt tổng tiền tố Q để lấy tổng đoạn trong O(1): Q[tout[v]] - Q[tin[v]]. Mã thời điểm vào độc lập với trọng số nút; có thể thay tổng tiền tố bằng cấu trúc cập nhật nếu giá trị thay đổi.

## Tự kiểm tra

1. Với thứ tự vào [0,1,3,4,2,5], cây con của nút 2 ở đoạn nào?
2. Nếu giá trị tại các vị trí là [10,3,4,6,8,1], tính tổng cây con nút 2.

### Đáp án gợi ý

1. Đoạn [4,6), chứa nút 2 và nút 5.
2. 8 + 1 = 9.

## Giới hạn

Thứ tự vào phải được tạo từ đúng cây gốc và DFS phải kết thúc toàn bộ con của một nút trước khi quay lui. Thứ tự tùy ý không bảo đảm cây con là đoạn liên tiếp.

