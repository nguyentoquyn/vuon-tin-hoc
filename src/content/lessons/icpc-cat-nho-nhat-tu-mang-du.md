---
title: "Khôi phục lát cắt nhỏ nhất từ mạng dư"
summary: "Đọc tập đỉnh còn tới được sau khi tối đa hóa luồng để tìm chứng chỉ tối ưu."
grades: [12]
topic: "Khôi phục lát cắt nhỏ nhất từ mạng dư"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","min cut","mạng dư"]
---

## Sau bài này

Đọc tập đỉnh còn tới được sau khi tối đa hóa luồng để tìm chứng chỉ tối ưu.

## Ý tưởng và điều kiện áp dụng

Sau khi tìm luồng cực đại, duyệt các cạnh dư dương từ nguồn s. Tập tới được S chứa s và không chứa t. Mọi cạnh gốc đi từ S ra ngoài đã bão hòa, còn cạnh gốc đi từ ngoài vào S có luồng 0 vì chiều dư ngược phải bằng 0. Tổng dung lượng cạnh gốc đi từ S sang phần bù do đó bằng giá trị luồng cực đại. Lượt duyệt và việc liệt kê cạnh mất O(V+E).

## Ví dụ có lời giải

s→a có dung lượng 4, a→t có dung lượng 2. Luồng tối đa là 2. Sau khi gửi, s còn đến được a qua dung lượng dư 2. Cạnh a→t rời S và có dung lượng 2, đúng bằng luồng.

## Luyện tập

1. Nếu đổi dung lượng thành s→a=1 và a→t=5, S là gì?
2. Có cần cộng dung lượng của cạnh trong phần bù vào giá trị cắt không?

## Đáp án

1. S chỉ gồm s. Cạnh s→a đã bão hòa và cắt có dung lượng 1.
2. Không. Chỉ cộng cạnh gốc có đầu trong S và cuối ngoài S.

Xem [phiếu tra nhanh](/cheatsheet/icpc-cat-nho-nhat-tu-mang-du/).
