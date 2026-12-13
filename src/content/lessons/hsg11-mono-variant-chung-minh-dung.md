---
title: "Chứng minh thuật toán dừng bằng đại lượng giảm"
summary: "Chứng minh vòng lặp hoặc quá trình biến đổi kết thúc bằng một biến thể nguyên không âm giảm nghiêm ngặt ở mỗi bước."
grades: [11]
topic: "Lập luận thuật toán và bất biến HSG"
keywords: ["lớp 11", "HSG", "chứng minh", "thuật toán"]
---

## Mục tiêu
Chọn một đại lượng đo tiến độ, chứng minh nó luôn thuộc tập có thứ tự tốt và giảm nghiêm ngặt sau mỗi bước hợp lệ.

## Nguyên lý
Giả sử trạng thái thuật toán có biến thể V thuộc số nguyên không âm. Nếu mỗi bước làm V giảm ít nhất 1, thì không thể có vô hạn bước: sau V0 bước, giá trị đã phải nhỏ hơn 0, mâu thuẫn với miền của V. Cần chứng minh cả ba phần: V được định nghĩa với mọi trạng thái, V>=0, và mọi bước thực hiện đều làm V giảm nghiêm ngặt. Chỉ giảm không tăng chưa đủ vì có thể đứng yên mãi.

## Ví dụ có lời giải
Thuật toán Euclid lặp (a,b) thành (b,a mod b), với a>=b>0. Chọn V=b. Phần dư thỏa 0<=a mod b < b; ở vòng sau, số thứ hai nhỏ hơn số thứ hai hiện tại. Các số nguyên không âm không thể giảm mãi, nên thuật toán dừng khi phần dư bằng 0.

## Bài tập và lời giải
1. Một vòng lặp tăng i từ 0 đến n rồi dừng. Chọn biến thể nào? Lời giải: V=n-i; khi còn lặp i<n, V>=1 và bước tăng i làm V giảm 1.
2. Một đại lượng không âm chỉ được chứng minh là không tăng. Có thể suy ra dừng không? Lời giải: không; nó có thể giữ nguyên mãi. Cần một giảm nghiêm ngặt hoặc một lập luận phụ loại bỏ các bước lặp.

Xem [cheatsheet](/cheatsheet/hsg11-mono-variant-chung-minh-dung/).
