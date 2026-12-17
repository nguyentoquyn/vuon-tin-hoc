---
title: "Tìm chu kỳ lặp ngắn nhất của chuỗi bằng hàm tiền tố"
summary: "Kiểm tra điều kiện chia hết khi dùng biên dài nhất của một chuỗi."
grades: [12]
topic: "Tìm chu kỳ lặp ngắn nhất của chuỗi bằng hàm tiền tố"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","primitive root","border"]
---

## Sau bài này

Kiểm tra điều kiện chia hết khi dùng biên dài nhất của một chuỗi.

## Ý tưởng và điều kiện áp dụng

Đặt p=n−π[n−1] với chuỗi không rỗng. Biên dài nhất cho biết S[i]=S[i−p] với i≥p. Điều này tạo một mẫu chu kỳ, có thể còn khúc dở ở cuối. Nếu n chia hết cho p thì tiền tố dài p là khối ngắn nhất lặp nguyên. Nếu không, không có cách lặp nguyên của một khối ngắn hơn n. Căn cứ thêm định lý chu kỳ: một chu kỳ nguyên q≤n/2 và p≤q khiến gcd(p,q) cũng là chu kỳ, nên tính tối tiểu của p buộc p chia hết q.

## Ví dụ có lời giải

ababab có n=6 và π cuối là 4, nên p=2. n chia hết 2 và khối ab lặp ba lần. abababa có p=2 nhưng n=7 nên cần cả chuỗi nếu phải ghép số bản nguyên.

## Luyện tập

1. aaaaa có khối lặp ngắn nhất dài mấy?
2. π cuối bằng 0 nói gì?

## Đáp án

1. 1, lặp chữ a năm lần.
2. p=n. Không có biên thực sự, nên không thể lặp nguyên từ khối ngắn hơn.

Xem [phiếu tra nhanh](/cheatsheet/icpc-tim-chu-ky-tu-bien-chuoi/).
