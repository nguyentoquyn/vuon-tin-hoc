---
title: "Trả lời kết nối khi cạnh vừa thêm vừa xóa"
summary: "Gắn khoảng tồn tại của cạnh vào cây đoạn thời gian rồi dùng DSU hoàn tác."
grades: [12]
topic: "Trả lời kết nối khi cạnh vừa thêm vừa xóa"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","dynamic connectivity","rollback"]
---

## Sau bài này

Gắn khoảng tồn tại của cạnh vào cây đoạn thời gian rồi dùng DSU hoàn tác.

## Ý tưởng và điều kiện áp dụng

Đánh số các thời điểm và biểu diễn mỗi cạnh đang tồn tại trên [l,r). Gắn cạnh vào O(log Q) nút cây đoạn phủ trọn khoảng. Khi DFS, lấy mốc lịch sử, hợp các cạnh tại nút và trả truy vấn ở lá. Rời nút thì quay về mốc. Dùng hợp theo kích thước và không nén đường để find O(log V), còn hoàn tác mỗi lần hợp O(1). Với nhiều cạnh trùng, theo dõi mã cạnh hoặc số bản sao đang sống.

## Ví dụ có lời giải

Thêm 1–2 ở t=0, hỏi ở t=1, xóa ở t=2, hỏi ở t=3. Cạnh có khoảng [0,2). Lá 1 thấy hai đỉnh chung nhóm, lá 3 không thấy cạnh.

## Luyện tập

1. Nếu cạnh không bị xóa đến hết Q thao tác thì r là gì?
2. Vì sao không nén đường trong find rollback?

## Đáp án

1. r=Q theo quy ước chỉ số 0..Q−1.
2. Nén đường thay đổi nhiều con trỏ ngoài lịch sử hợp chuẩn, khiến hoàn tác thiếu hoặc mất cận đơn giản.

Xem [phiếu tra nhanh](/cheatsheet/icpc-ket-noi-dong-moc-thoi-gian/).
