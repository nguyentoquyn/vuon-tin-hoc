---
title: "Xử lý truy vấn đoạn có cập nhật với Mo ba chiều"
summary: "Di chuyển cả hai đầu đoạn lẫn mốc thời gian giữa các truy vấn."
grades: [12]
topic: "Xử lý truy vấn đoạn có cập nhật với Mo ba chiều"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","Mo with updates","đếm giá trị"]
---

## Sau bài này

Di chuyển cả hai đầu đoạn lẫn mốc thời gian giữa các truy vấn.

## Ý tưởng và điều kiện áp dụng

Mỗi câu hỏi ghi [L,R] và t là số cập nhật đứng trước. Sắp theo các khối của L, R rồi t để hạn chế dịch chuyển. Khi đổi vị trí cập nhật nằm trong đoạn hiện hành, bỏ giá trị cũ khỏi cấu trúc đếm và thêm giá trị mới. Lùi thời gian dùng giá trị đã lưu trước cập nhật. Với n thao tác cùng bậc, khối khoảng n^(2/3) cho cận điển hình O(n^(5/3)) nếu các bước thêm, bỏ và đổi giá trị O(1).

## Ví dụ có lời giải

Dãy [1,2,1]. Hỏi [0,2] ở t=0 có 2 giá trị khác nhau. Đổi vị trí 1 thành 1, hỏi lại ở t=1 được 1 giá trị. Khi lùi t, bỏ một số 1 ở vị trí 1 rồi thêm lại 2.

## Luyện tập

1. Cập nhật ngoài [L,R] có thay bộ đếm đoạn không?
2. Khi ghi một cập nhật, cần lưu gì để có thể lùi?

## Đáp án

1. Không. Chỉ đổi mảng hiện hành để lần dịch L hoặc R sau nhìn thấy giá trị đúng.
2. Vị trí, giá trị trước và giá trị sau cập nhật.

Xem [phiếu tra nhanh](/cheatsheet/icpc-mo-co-cap-nhat-thoi-gian/).
