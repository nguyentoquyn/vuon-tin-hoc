---
title: "Định luật Amdahl ước lượng giới hạn tăng tốc"
summary: "Tính trần hiệu năng khi chỉ một phần công việc có thể chạy song song."
grades: [12]
topic: "Ước lượng hiệu quả song song hóa"
keywords: ["lớp 12", "Amdahl", "speedup", "song song", "hiệu năng"]
---

## Mục tiêu

- Tách phần tuần tự và phần có thể song song của một chương trình.
- Tính mức tăng tốc với một số bộ xử lý hữu hạn.
- Giải thích vì sao thêm bộ xử lý mãi không làm tốc độ tăng vô hạn.

## Phần tuần tự đặt ra giới hạn

Gọi p là phần thời gian có thể song song, từ 0 đến 1; phần còn lại 1−p phải chạy tuần tự. Nếu phần song song được chia đều cho s bộ xử lý, mô hình đơn giản cho speedup là 1 / ((1−p) + p/s). Mô hình giả định không tính chi phí giao tiếp hay đồng bộ, nên tốc độ thực tế thường thấp hơn.

Khi s tăng rất lớn, p/s tiến gần 0 nhưng phần 1−p vẫn còn. Vì vậy trần speedup là 1/(1−p). Định luật này giúp quyết định có nên tối ưu phần tuần tự trước khi tăng số lõi.

## Ví dụ

Nếu 80% thời gian có thể song song (p=0,8) và dùng 4 bộ xử lý, thời gian tương đối là 0,2 + 0,8/4 = 0,4, nên speedup là 1/0,4 = 2,5 lần. Dù có vô hạn bộ xử lý, trần lý tưởng chỉ là 1/0,2 = 5 lần vì 20% vẫn tuần tự.

## Luyện tập

1. Một chương trình có 25% phần việc tuần tự. Trần speedup lý tưởng khi số bộ xử lý rất lớn là bao nhiêu?
2. Với p=0,6 và s=3, thời gian tương đối và speedup theo mô hình là bao nhiêu?

## Đáp án gợi ý

1. 1/0,25 = 4 lần.
2. Thời gian là 0,4 + 0,6/3 = 0,6; speedup là 1/0,6 ≈ 1,67 lần.

Xem [cheatsheet của bài](/cheatsheet/dinh-luat-amdahl-gioi-han-tang-toc/).
