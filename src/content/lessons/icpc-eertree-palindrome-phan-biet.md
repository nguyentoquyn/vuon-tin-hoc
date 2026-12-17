---
title: "Eertree – Lưu các chuỗi con đối xứng phân biệt"
summary: "Dùng bảng chuyển và liên kết hậu tố để lưu chuỗi con đối xứng phân biệt."
grades: [12]
topic: "Eertree – Lưu các chuỗi con đối xứng phân biệt"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","palindromic tree","eertree"]
---

## Sau bài này

Dùng bảng chuyển và liên kết hậu tố để lưu chuỗi con đối xứng phân biệt.

## Ý tưởng và điều kiện áp dụng

Mỗi nút thật lưu một palindrome và độ dài. Hai gốc giả có len −1 và 0. Khi thêm ký tự c, từ hậu tố đối xứng dài nhất hiện tại, nhảy liên kết đến palindrome có thể bọc bằng c hai phía. Cạnh c ở nút đó trỏ tới palindrome hậu tố mới dài nhất. Nếu cạnh chưa có thì tạo một nút mới. Mỗi lần thêm sinh nhiều nhất một palindrome phân biệt mới, vì các hậu tố đối xứng ngắn hơn đã xuất hiện ở tiền tố của hậu tố mới dài nhất.

## Ví dụ có lời giải

Thêm lần lượt a,b,a. Hai bước đầu tạo a và b, bước cuối tạo aba. Hậu tố đối xứng a ở bước cuối đã có, nên eertree có ba nút thật.

## Luyện tập

1. Thêm b vào aba sẽ tạo palindrome mới nào?
2. Hai gốc giả có tính vào số palindrome không rỗng không?

## Đáp án

1. bab, phía sau còn hậu tố b đã có.
2. Không. Chỉ đếm nút thật.

Xem [phiếu tra nhanh](/cheatsheet/icpc-eertree-palindrome-phan-biet/).
