---
title: "Convolution quét bộ lọc nhỏ trên ảnh"
summary: "Tính tích chập bằng cách nhân từng ô lân cận với kernel rồi cộng kết quả."
grades: [12]
topic: "Phép toán không gian trong xử lý ảnh"
keywords: ["lớp 12", "convolution", "kernel", "ảnh số", "pixel"]
---

## Mục tiêu

- Trượt một kernel qua lưới ảnh theo bước xác định.
- Tính một giá trị đầu ra từ các tích của vùng ảnh và kernel.
- Giải thích stride và padding ảnh hưởng kích thước đầu ra ra sao.

## Từ lân cận pixel tới một giá trị

Convolution trong xử lý ảnh áp dụng một ma trận nhỏ gọi là kernel lên từng vùng lân cận. Tại mỗi vị trí, nhân từng pixel với trọng số tương ứng rồi cộng các tích. Kernel cạnh có thể làm nổi ranh giới; kernel làm mờ lấy trung bình lân cận. Với ảnh màu, phép tính có thể áp dụng cho từng kênh.

Stride là số bước kernel trượt mỗi lần. Padding thêm giá trị quanh biên để kernel vẫn đặt được ở mép ảnh. Ví dụ dưới đây dùng stride 1, không padding và ảnh xám; kết quả có thể âm nếu kernel có trọng số âm.

## Ví dụ

Ảnh 3×3 là [1,2,0; 0,1,3; 2,1,1], kernel 2×2 là [1,0; 0,-1]. Ở góc trên trái, tổng là 1×1 + 2×0 + 0×0 + 1×(-1) = 0. Tính tương tự tại bốn vị trí cho đầu ra 2×2: [0,-1; -1,0].

## Luyện tập

1. Kernel 1×1 có trọng số 2 đặt trên pixel có giá trị 5 cho đầu ra bao nhiêu?
2. Khi stride tăng từ 1 lên 2, kernel đặt ở ít vị trí hơn hay nhiều hơn?

## Đáp án gợi ý

1. `10`.
2. Ít vị trí hơn; mỗi lần dịch xa hơn.

Xem [cheatsheet của bài](/cheatsheet/convolution-quet-bo-loc-tren-anh/).
