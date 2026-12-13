---
title: "Nhận diện cây có nhãn bằng mã Prüfer"
summary: "Mã hóa cây có n đỉnh thành dãy n-2 nhãn bằng cách lần lượt bỏ lá nhỏ nhất."
grades: [9]
topic: "Mã hóa cây có nhãn bằng dãy Prüfer"
keywords: ["lớp 9","Prüfer","cây","đồ thị","mã hóa"]
---

## Sau bài này
- Tạo dãy Prüfer bằng cách bỏ lá có nhãn nhỏ nhất.
- Biết dãy có n-2 nhãn cho cây có n đỉnh.
- Khôi phục cạnh bằng cách chọn lá chưa xuất hiện trong phần dãy còn lại.

## Mỗi lần bỏ lá, ghi người hàng xóm

Với cây có nhãn từ 1 đến n, tìm lá nhỏ nhất, ghi nhãn đỉnh kề nó rồi xóa chiếc lá đó. Lặp tới khi còn hai đỉnh; dãy ghi được có n-2 số. Mã này biểu diễn cây có nhãn duy nhất.

Để giải mã, đếm số lần mỗi nhãn còn xuất hiện. Chọn lá nhỏ nhất có số đếm 0, nối nó với phần tử đầu dãy, bỏ phần tử đó rồi cập nhật số đếm. Khi dãy hết, nối hai đỉnh còn lại.

## Ví dụ

Cây đường đi 1–2–3–4: bỏ lá 1 ghi 2; sau đó lá nhỏ nhất là 2, ghi 3; còn cạnh 3–4. Mã Prüfer là [2,3].

## Luyện tập
1. Cây có 6 đỉnh có mã Prüfer dài bao nhiêu?
2. Khi giải mã [2,3] trên các nhãn 1–4, lá nhỏ nhất đầu tiên là nhãn nào?

### Đáp án gợi ý
1. 6-2=4 nhãn.
2. Nhãn 1 vì nó không xuất hiện trong dãy đang xét.

Xem [cheatsheet của bài](/cheatsheet/nhan-dien-chuoi-don-vi-bang-ma-prufer/).
