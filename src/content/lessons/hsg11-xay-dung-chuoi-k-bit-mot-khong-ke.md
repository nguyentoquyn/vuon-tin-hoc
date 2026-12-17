---
title: "Dựng chuỗi nhị phân nhỏ nhất có k bit 1 không kề nhau"
summary: "Kiểm tra k≤ceil(n/2), rồi tham lam đặt bit một về bên phải để thu được chuỗi từ điển nhỏ nhất với 0<1."
grades: [11]
topic: "Kiến tạo chuỗi nhị phân HSG"
keywords: ["lớp 11", "HSG", "kiến tạo", "chuỗi nhị phân"]
---

## Mục tiêu
Kiểm tra tính khả thi và dựng chuỗi từ điển nhỏ nhất có độ dài n, đúng k bit 1, không có hai bit 1 liền nhau, theo thứ tự 0<1.

## Điều kiện và thuật toán
Tối đa ceil(n/2) bit 1 có thể đặt, bằng cách chiếm các vị trí xen kẽ; do đó tồn tại khi và chỉ khi 0<=k<=ceil(n/2). Để nhỏ nhất từ điển, ưu tiên ghi 0. Khi đứng ở vị trí i, nếu còn r vị trí sau và k bit 1 cần đặt, chọn 0 khi số bit còn cần không vượt sức chứa ceil(r/2) của đoạn còn lại (nếu ký tự trước là 1 thì vị trí hiện tại bị buộc 0). Nếu không thể chọn 0 mà vẫn đặt đủ k bit, phải ghi 1; khi đó vị trí kế tiếp buộc là 0 và giảm k đi 1. Quy tắc đúng vì 0 nhỏ hơn 1 và kiểm tra sức chứa bảo đảm phần đuôi hoàn tất được.

## Ví dụ có lời giải
n=7,k=3. Ở hai vị trí đầu có thể ghi 0 mà vẫn còn đủ chỗ cho ba số 1 ở cuối, nên tiếp tục ghi 0. Khi chỉ còn bốn ô và cần ba số 1, không thể dùng tối đa ceil(4/2)=2; phải đặt 1. Lặp lại ta được 0010101, có ba bit 1 và không kề nhau. Kết quả bắt đầu bằng nhiều số 0 nhất có thể nên từ điển nhỏ nhất.

## Bài tập và lời giải
1. n=6,k=2, dựng chuỗi nhỏ nhất. Lời giải: giữ 0 ở đầu cho đến khi chỉ còn hai vị trí lẻ phù hợp; kết quả 000101. Hai bit 1 ở vị trí 4 và 6 không liền nhau.
2. n=5,k=4 có nghiệm không? Lời giải: không; cận trên ceil(5/2)=3.

Xem [cheatsheet](/cheatsheet/hsg11-xay-dung-chuoi-k-bit-mot-khong-ke/).
