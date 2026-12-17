---
title: "Misère Nim – Người lấy viên cuối cùng thua"
summary: "Đổi quy tắc thắng thua tại đoạn cuối chỉ còn đống một viên."
grades: [12]
topic: "Misère Nim – Người lấy viên cuối cùng thua"
keywords: ["lớp 12","HSG Tin học","ICPC","Tổ hợp và trò chơi","misère Nim","parity"]
---

## Sau bài này

Đổi quy tắc thắng thua tại đoạn cuối chỉ còn đống một viên.

## Ý tưởng và điều kiện áp dụng

Với Nim chuẩn, một lượt lấy số viên dương từ đúng một đống. Luật misère cho người lấy viên cuối thua. Nếu mọi đống khác rỗng đều có đúng một viên, vị thế có số đống lẻ là thua, vì cưỡng bức người đang đi lấy viên cuối. Nếu có đống lớn hơn một, điều kiện thắng thua dùng XOR như Nim thông thường. Khi chỉ còn một đống lớn, chọn lấy hết hoặc để một viên sao cho đối thủ thấy số đống một viên lẻ.

## Ví dụ có lời giải

Trạng thái (1,1,3) có hai đống một viên. Lấy hai viên từ đống 3 để thành (1,1,1). Đối thủ gặp số đống lẻ, gặp thế thua.

## Luyện tập

1. Trạng thái (1,1) là thế thắng hay thua?
2. Trạng thái (2) nên lấy mấy viên?

## Đáp án

1. Thắng. Lấy một đống và buộc đối thủ lấy đống cuối.
2. Lấy 1 để đối thủ phải lấy viên cuối. Nếu lấy cả 2 thì thua ngay.

Xem [phiếu tra nhanh](/cheatsheet/icpc-nim-misere-truong-hop-cuoi/).
