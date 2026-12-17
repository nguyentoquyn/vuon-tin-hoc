---
title: "Kiểm tra tính hai phía của đồ thị sau mỗi lần thêm cạnh"
summary: "Ghi parity màu tới gốc để phát hiện cạnh buộc hai đỉnh cùng màu phải khác."
grades: [12]
topic: "Kiểm tra tính hai phía của đồ thị sau mỗi lần thêm cạnh"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","parity DSU","bipartiteness"]
---

## Sau bài này

Ghi parity màu tới gốc để phát hiện cạnh buộc hai đỉnh cùng màu phải khác.

## Ý tưởng và điều kiện áp dụng

Gán bit màu cho mỗi đỉnh. Mỗi cạnh u–v yêu cầu color(u) XOR color(v)=1. DSU lưu parity giữa đỉnh và cha. Nếu u,v cùng gốc, XOR hai parity tới gốc mang lại hiệu màu bắt buộc. Nếu khác gốc, nối hai gốc với parity x XOR y XOR 1 để thỏa cạnh mới. Nếu từ đầu đã sai sau một lần thêm, những lần thêm nữa không thể khôi phục tính hai phía.

## Ví dụ có lời giải

Thêm 1–2 và 2–3 làm 1,3 cùng màu. Thêm 1–3 yêu cầu chúng khác màu, tạo mâu thuẫn do tam giác.

## Luyện tập

1. Thêm cạnh tự nối u–u cho kết quả gì?
2. Hai đỉnh ở hai nhóm khác nhau có xung đột ngay vì parity đang bằng nhau không?

## Đáp án

1. Mâu thuẫn vì color(u) XOR color(u)=0 nhưng cạnh yêu cầu 1.
2. Không. Có thể lật màu toàn bộ một nhóm khi nối hai gốc.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dsu-parity-kiem-hai-phia-dong/).
