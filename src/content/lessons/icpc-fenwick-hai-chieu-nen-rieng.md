---
title: "Dựng Fenwick hai chiều bằng nén y theo từng nút"
summary: "Tiết kiệm bộ nhớ khi tọa độ rất lớn nhưng biết trước vị trí cập nhật."
grades: [12]
topic: "Dựng Fenwick hai chiều bằng nén y theo từng nút"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","sparse 2D Fenwick","dominance query"]
---

## Sau bài này

Tiết kiệm bộ nhớ khi tọa độ rất lớn nhưng biết trước vị trí cập nhật.

## Ý tưởng và điều kiện áp dụng

Nén mọi x cập nhật. Mỗi điểm (x,y) được chèn vào các nút Fenwick ngoài mà x sẽ cập nhật. Chuẩn bị danh sách y đã sắp và bỏ trùng riêng cho mỗi nút, rồi tạo Fenwick nhỏ bên trong. Hỏi tổng x≤X,y≤Y bằng truy vấn tiền tố x, trong mỗi nút dùng upper_bound trên y để lấy tiền tố y. Dùng O(N log N) bộ nhớ điểm và O(log²N) cho cập nhật/hỏi.

## Ví dụ có lời giải

Tập vị trí có (1,5),(2,3),(2,7). Sau ba lần chèn trọng số 1, hỏi x≤2,y≤5 trả 2, gồm (1,5) và (2,3). Giá trị 5 của Y có thể không nằm trong mọi danh sách y.

## Luyện tập

1. Truy vấn x≤1,y≤4 trả bao nhiêu?
2. Có thể cập nhật điểm y hoàn toàn mới sau khi đã dựng cấu trúc không?

## Đáp án

1. 0. Điểm duy nhất có x≤1 lại có y=5.
2. Không theo phiên bản nén tĩnh. Phải biết vị trí cập nhật từ đầu hoặc dùng cấu trúc động khác.

Xem [phiếu tra nhanh](/cheatsheet/icpc-fenwick-hai-chieu-nen-rieng/).
