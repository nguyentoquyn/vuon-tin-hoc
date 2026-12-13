---
title: "Thoát khỏi lưới trước các nguồn lan truyền"
summary: "Kết hợp BFS đa nguồn và BFS người chơi với ràng buộc đến trước."
grades: [12]
topic: "Thoát khỏi lưới trước các nguồn lan truyền"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","multi-source BFS","temporal obstacle"]
---

## Sau bài này

Kết hợp BFS đa nguồn và BFS người chơi với ràng buộc đến trước.

## Ý tưởng và điều kiện áp dụng

Chạy BFS từ mọi ô phát nguy hiểm để có thời điểm hazard[r,c] sớm nhất, đi qua ô hợp lệ. Chạy BFS của người, chỉ vào ô vào thời điểm t nếu t<hazard[r,c] theo luật đến đồng thời là thua. Với nguy hiểm ở lại vĩnh viễn, đến một ô sớm an toàn ít nhất bằng đến muộn, nên chỉ cần đánh dấu lần đầu. Lưu cha để dựng đường thoát tới biên.

## Ví dụ có lời giải

Trên lưới 3×3 trống, người ở (1,1), nguồn nguy hiểm ở (0,0), chỉ số từ 0. Ô (1,2) có hazard=3 và người đến lúc 1, thoát được. Ô (0,1) có hazard=1, đến cùng lúc nên cấm.

## Luyện tập

1. Nếu người bắt đầu ngay ô biên an toàn, mất bao nhiêu bước?
2. Nếu nguy hiểm rút đi sau khi qua ô, điều kiện t<hazard còn đủ mô tả không?

## Đáp án

1. 0 nếu đề tính chạm biên là thoát. Nếu đề yêu cầu bước ra ngoài, cần một bước nữa.
2. Không. Cần biết những khoảng thời gian ô bị cấm thay vì chỉ thời điểm đầu tiên.

Xem [phiếu tra nhanh](/cheatsheet/icpc-bo-tham-do-da-nguon-luoi/).
