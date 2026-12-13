---
title: "Đếm số lần xuất hiện mẫu bằng suffix automaton"
summary: "Lan số vị trí kết thúc qua liên kết hậu tố để trả lời nhiều mẫu."
grades: [12]
topic: "Đếm số lần xuất hiện mẫu bằng suffix automaton"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","suffix automaton","endpos"]
---

## Sau bài này

Lan số vị trí kết thúc qua liên kết hậu tố để trả lời nhiều mẫu.

## Ý tưởng và điều kiện áp dụng

Trạng thái của suffix automaton gom các chuỗi con có cùng tập vị trí kết thúc. Khi xây từ trái sang phải, gán đóng góp 1 cho trạng thái mới tương ứng tiền tố và 0 cho nút clone. Sau đó duyệt trạng thái theo len giảm dần, cộng số đếm của mỗi trạng thái vào suffix link. Để hỏi mẫu khác rỗng, đi theo cạnh ký tự từ gốc. Nếu tới được, số đếm ở đích là số lần mẫu xuất hiện, kể cả chồng nhau.

## Ví dụ có lời giải

Trong banana, mẫu ana kết thúc tại vị trí 3 và 5 theo chỉ số 0. Trạng thái đạt khi đọc ana có số đếm 2. Mẫu nan chỉ kết thúc tại 4, nên đếm 1.

## Luyện tập

1. Trong aaaa, hỏi aa được mấy lần?
2. Tại sao clone khởi tạo đóng góp 0?

## Đáp án

1. 3, bắt đầu tại 0,1,2.
2. Clone chia cấu trúc các lớp endpos, không biểu thị một tiền tố vừa thêm.

Xem [phiếu tra nhanh](/cheatsheet/icpc-suffix-automaton-dem-mau/).
