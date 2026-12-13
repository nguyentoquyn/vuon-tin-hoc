---
title: "Xác định đỉnh gặp nhau trong đồ thị hàm"
summary: "Tách đuôi và vòng của đồ thị mỗi đỉnh có đúng một cạnh đi ra."
grades: [12]
topic: "Xác định đỉnh gặp nhau trong đồ thị hàm"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","functional graph","Floyd rho"]
---

## Sau bài này

Tách đuôi và vòng của đồ thị mỗi đỉnh có đúng một cạnh đi ra.

## Ý tưởng và điều kiện áp dụng

Mỗi quỹ đạo lặp lại vì có hữu hạn đỉnh. Gọi μ là số bước đến đỉnh đầu vòng, λ là chu kỳ. Trong Floyd, một con trỏ đi một bước và con kia đi hai bước cho đến lúc gặp. Đưa một con trỏ về điểm xuất phát. So sánh hai con trỏ ngay sau khi đặt lại. Khi chúng còn khác nhau, tiến cả hai mỗi lượt một bước. Vị trí trùng là đầu vòng. Nếu điểm xuất phát đã nằm trên vòng thì có thể trùng ngay sau khi đặt lại, không cần tiến. Đếm số bước quanh vòng được λ. Phép tìm này cần O(μ+λ) thời gian và O(1) biến bổ sung nếu đã có hàm bước kế tiếp.

## Ví dụ có lời giải

0→1→2→3→1. Đuôi dài 1 và vòng dài 3. Hai con trỏ gặp ở 3 sau ba lượt. Đưa một con về 0, một bước sau chúng cùng tới 1.

## Luyện tập

1. Quỹ đạo 4→4 có μ và λ là gì?
2. Nếu muốn đích sau k≥μ bước, có thể rút k thế nào?

## Đáp án

1. μ=0, λ=1.
2. Sau μ bước đến đầu vòng, chỉ cần đi tiếp (k−μ) mod λ bước.

Xem [phiếu tra nhanh](/cheatsheet/icpc-duong-kinh-thanh-phan-mot-cung/).
