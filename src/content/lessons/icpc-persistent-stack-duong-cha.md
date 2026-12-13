---
title: "Lưu mọi phiên bản ngăn xếp bằng chuỗi nút bất biến"
summary: "Rẽ nhánh lịch sử thao tác mà không sao chép cả ngăn xếp."
grades: [12]
topic: "Lưu mọi phiên bản ngăn xếp bằng chuỗi nút bất biến"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","persistence","chia sẻ cấu trúc"]
---

## Sau bài này

Rẽ nhánh lịch sử thao tác mà không sao chép cả ngăn xếp.

## Ý tưởng và điều kiện áp dụng

Con trỏ đầu là phiên bản của ngăn xếp. Push tạo một nút bất biến chứa giá trị và cha là đầu phiên bản cũ. Pop từ ngăn xếp không rỗng trả về cha, không xóa nút cũ. Mỗi phiên bản tốn O(1) con trỏ và mỗi push tốn O(1) nút. Có thể thêm bộ đếm hoặc min tại nút, vì cha bất biến.

## Ví dụ có lời giải

v0 rỗng, v1=push(v0,5), v2=push(v1,7), v3=push(v1,3). Hai nhánh v2 và v3 cùng trỏ đến nút giá trị 5. Pop(v2) về v1, v3 vẫn có đỉnh 3.

## Luyện tập

1. Pop(v3) cho phiên bản nào?
2. Có thể sửa giá trị 5 ngay trong nút dùng chung để cập nhật riêng v3 không?

## Đáp án

1. v1, vì nút 3 lưu cha là đầu của v1.
2. Không. Sửa làm đổi cả các phiên bản cùng tham chiếu nút đó.

Xem [phiếu tra nhanh](/cheatsheet/icpc-persistent-stack-duong-cha/).
