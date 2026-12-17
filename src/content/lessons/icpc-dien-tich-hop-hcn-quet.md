---
title: "Sweep line – Tính diện tích hợp các hình chữ nhật"
summary: "Gộp chiều dài đang phủ theo y rồi nhân độ rộng của mỗi dải x."
grades: [12]
topic: "Sweep line – Tính diện tích hợp các hình chữ nhật"
keywords: ["lớp 12","HSG Tin học","ICPC","Hình học tính toán","sweep line","rectangle union"]
---

## Sau bài này

Gộp chiều dài đang phủ theo y rồi nhân độ rộng của mỗi dải x.

## Ý tưởng và điều kiện áp dụng

Tạo sự kiện thêm đoạn y ở cạnh trái và bỏ ở cạnh phải. Sắp các x và nén đầu mút y. Giữa hai x liên tiếp, độ dài hợp theo y không đổi. Cây đoạn giữ số lần phủ toàn nút và độ dài phủ: nếu count>0, lấy toàn chiều dài tọa độ thực, nếu bằng 0, cộng hai con. Tính diện tích dải trước khi cập nhật lô cùng x. Tổng O(n log n).

## Ví dụ có lời giải

Hình A=[0,2)×[0,2), B=[1,3)×[1,3). Ba dải x có độ phủ y lần lượt 2,3,2 và cùng rộng 1, diện tích 7.

## Luyện tập

1. Hai hình chỉ chạm nhau ở cạnh biên có phần diện tích chung không?
2. Nén y thành chỉ số có thể dùng số ô thay cho độ dài thật không?

## Đáp án

1. Không. Cạnh biên có diện tích 0.
2. Không nếu khoảng cách tọa độ không đều. Nút lấy y[r]−y[l].

Xem [phiếu tra nhanh](/cheatsheet/icpc-dien-tich-hop-hcn-quet/).
