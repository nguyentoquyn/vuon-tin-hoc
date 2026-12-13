---
title: "Chọn ít lần tiếp nhiên liệu nhất bằng heap"
summary: "Trì hoãn chọn trạm cho đến khi thiếu nhiên liệu và lấy trạm đã qua nhiều nhất."
grades: [12]
topic: "Chọn ít lần tiếp nhiên liệu nhất bằng heap"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","refueling","greedy exchange"]
---

## Sau bài này

Trì hoãn chọn trạm cho đến khi thiếu nhiên liệu và lấy trạm đã qua nhiều nhất.

## Ý tưởng và điều kiện áp dụng

Xe chạy theo đường thẳng, bình không giới hạn, một đơn vị nhiên liệu đi một đơn vị khoảng cách. Xét các trạm theo vị trí, dùng max-heap lưu lượng nhiên liệu ở trạm đã tới mà chưa tính dừng. Nếu tầm đi chưa tới mốc tiếp theo, lấy lượng lớn nhất trong heap và cộng vào tầm đi. Vì mọi trạm trong heap đều đã tới được, chọn lượng lớn nhất cho ít nhất cùng lợi ích của bất kỳ lần dừng khác. Hết heap mà vẫn thiếu nghĩa là bất khả thi.

## Ví dụ có lời giải

Nhiên liệu đầu 5, các trạm ở 3 cho 3 và 5 cho 5, đích 10. Tới được cả hai trạm. Khi thiếu để đến 10, lấy 5 tại trạm thứ hai, cần một lần dừng.

## Luyện tập

1. Nếu đích đổi thành 13 thì cần bao nhiêu lần dừng?
2. Nếu bình chỉ chứa tối đa 5, còn dùng nguyên thuật toán được không?

## Đáp án

1. Hai. Lấy lần lượt 5 và 3 cho tầm đi 13.
2. Không. Lượng có thể lấy phụ thuộc mức nhiên liệu đang có ở vị trí trạm.

Xem [phiếu tra nhanh](/cheatsheet/icpc-dung-it-tram-xang-max-heap/).
