---
title: "Tìm tập phủ đỉnh nhỏ nhất bằng định lý König"
summary: "Dùng đường xen kẽ từ các đỉnh trái chưa ghép để lấy phủ đỉnh theo König."
grades: [12]
topic: "Tìm tập phủ đỉnh nhỏ nhất bằng định lý König"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","định lý König","đường xen kẽ"]
---

## Sau bài này

Dùng đường xen kẽ từ các đỉnh trái chưa ghép để lấy phủ đỉnh theo König.

## Ý tưởng và điều kiện áp dụng

Tìm ghép cực đại trước. Từ mọi đỉnh trái chưa ghép, đi theo cạnh không ghép từ trái sang phải và cạnh đang ghép từ phải sang trái. Gọi tập đã thăm là Z. Phủ cần tìm gồm đỉnh trái ngoài Z và đỉnh phải trong Z. Mỗi cạnh được phủ vì nếu trái đã thăm và phải chưa thăm thì cạnh đó phải cản một lượt đi xen kẽ hợp lệ. Với ghép cực đại, mỗi cạnh ghép góp đúng một đỉnh vào phủ, nên kích thước phủ bằng kích thước ghép. Dựng phủ sau ghép mất O(V+E).

## Ví dụ có lời giải

Trái có a,b, phải có x, cạnh a–x và b–x. Ghép a–x. Từ b đi cạnh chưa ghép tới x, rồi theo ghép tới a. Cả ba thuộc Z, vậy phủ là {x}.

## Luyện tập

1. Đồ thị chỉ có a–x và b–y, cả hai cạnh đã ghép. Công thức lấy phủ nào?
2. Có thể dùng công thức này để phủ tối ưu tam giác không?

## Đáp án

1. Không có trái chưa ghép nên Z rỗng. Phủ lấy {a,b}.
2. Không. Tam giác không phải đồ thị hai phía.

Xem [phiếu tra nhanh](/cheatsheet/icpc-phu-dinh-hai-phia-konig/).
