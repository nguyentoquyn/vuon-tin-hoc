---
title: "Tìm phần tử có XOR lớn nhất với một giá trị"
summary: "Chọn nhánh ngược bit từ cao xuống thấp trong trie nhị phân."
grades: [12]
topic: "Tìm phần tử có XOR lớn nhất với một giá trị"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","XOR trie","bitwise"]
---

## Sau bài này

Chọn nhánh ngược bit từ cao xuống thấp trong trie nhị phân.

## Ý tưởng và điều kiện áp dụng

Lưu mỗi số không âm với đúng B bit, kể cả số 0 đầu. Để tối đa x XOR y, đi từ bit cao xuống và ưu tiên nhánh của bit đối lập x nếu có phần tử. Một bit cao hơn 0 có giá trị lớn hơn tổng tất cả bit thấp, nên lựa chọn tham lam an toàn. Nếu hỗ trợ xóa, kiểm số phần tử sống trong mỗi nhánh. Mỗi thao tác O(B).

## Ví dụ có lời giải

Tập có 2=010, 5=101 và x=1=001. Bit cao của x bằng 0, chọn nhánh 1 nên lấy y=5. Kết quả 100 là 4, lớn hơn 011 là 3 từ y=2.

## Luyện tập

1. Nếu truy vấn x=4 với cùng tập, nên chọn y nào?
2. Trie không còn phần tử sống phải trả gì?

## Đáp án

1. Chọn 2, vì 4 XOR 2=6 và 4 XOR 5=1.
2. Trả trạng thái không có đáp án theo hợp đồng bài toán.

Xem [phiếu tra nhanh](/cheatsheet/icpc-trie-bit-xor-tham-lam/).
