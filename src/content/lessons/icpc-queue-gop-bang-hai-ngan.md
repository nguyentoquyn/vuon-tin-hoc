---
title: "Dùng hai ngăn xếp để tính kết quả trên cửa sổ trượt"
summary: "Hỏi phép gộp kết hợp trên hàng đợi kể cả khi thứ tự có ý nghĩa."
grades: [12]
topic: "Dùng hai ngăn xếp để tính kết quả trên cửa sổ trượt"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","SWAG","monoid"]
---

## Sau bài này

Hỏi phép gộp kết hợp trên hàng đợi kể cả khi thứ tự có ý nghĩa.

## Ý tưởng và điều kiện áp dụng

Dùng một ngăn nhận ở cuối và một ngăn phát ở đầu. Mỗi ngăn lưu tích lũy theo đúng thứ tự hàng đợi. Khi ngăn phát rỗng, chuyển hết phần tử từ ngăn nhận qua và tính lại tích lũy khi đẩy. Kết quả toàn hàng là gộp(ngăn phát, ngăn nhận). Phép gộp cần kết hợp, có phần tử đơn vị cho hàng rỗng. Mỗi phần tử chuyển tối đa một lần, nên chi phí khấu hao O(1) nếu gộp O(1).

## Ví dụ có lời giải

Với phép ghép chuỗi để minh họa thứ tự, thêm a,b,c cho abc. Bỏ a, thêm d. Ngăn phát đại diện bc, ngăn nhận đại diện d. Ghép theo đúng thứ tự cho bcd.

## Luyện tập

1. Nếu dùng phép min, phần tử đơn vị là gì?
2. Có thể đảo thứ tự gộp hai ngăn khi dùng nhân ma trận không?

## Đáp án

1. +∞, hoặc một giá trị chắc chắn lớn hơn mọi phần tử.
2. Không, nhân ma trận kết hợp nhưng nói chung không giao hoán.

Xem [phiếu tra nhanh](/cheatsheet/icpc-queue-gop-bang-hai-ngan/).
