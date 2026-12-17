---
title: "DSU – Đếm thành phần liên thông sau mỗi lần xóa cạnh"
summary: "Đổi thao tác xóa cạnh thành phép thêm cạnh để dùng DSU thường."
grades: [12]
topic: "DSU – Đếm thành phần liên thông sau mỗi lần xóa cạnh"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","offline connectivity","reverse time"]
---

## Sau bài này

Đổi thao tác xóa cạnh thành phép thêm cạnh để dùng DSU thường.

## Ý tưởng và điều kiện áp dụng

Nếu toàn chuỗi chỉ xóa cạnh và hỏi, đánh dấu các cạnh cuối cùng còn sống. Dựng DSU của đồ thị cuối. Duyệt thao tác từ cuối về đầu. Khi gặp câu hỏi, đọc trạng thái hiện tại. Khi gặp xóa hợp lệ, thêm lại cạnh. Mỗi lần hợp hai gốc khác nhau làm giảm số thành phần một đơn vị. Với nén đường và hợp theo kích thước, số phép DSU gần tuyến tính.

## Ví dụ có lời giải

Có cạnh 1–2,2–3. Sau khi xóa 2–3, số thành phần là 2. DSU cuối dựng bằng 1–2. Khi đảo thao tác xóa, hợp 2 với 3, trở lại 1 thành phần.

## Luyện tập

1. Nếu cạnh thêm lại đã nối hai đỉnh cùng thành phần thì số thành phần thay đổi không?
2. Khi có cả thêm và xóa xen kẽ, chạy ngược có bỏ hết phép xóa không?

## Đáp án

1. Không. Hợp thất bại, vì không có nhóm mới bị nhập.
2. Không. Cạnh thêm ở chiều thuận biến thành xóa ở chiều ngược.

Xem [phiếu tra nhanh](/cheatsheet/icpc-xoa-canh-chay-nguoc-thoi-gian/).
