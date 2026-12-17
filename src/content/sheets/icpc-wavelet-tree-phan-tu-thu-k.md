---
title: "Tra nhanh – Wavelet Tree – Đếm phần tử trong đoạn theo giá trị"
summary: "Chiếu đoạn vị trí qua cây phân vùng giá trị để trả lời tần suất và truy vấn khoảng giá trị."
grades: [12]
topic: "Wavelet Tree – Đếm phần tử trong đoạn theo giá trị"
keywords: ["lớp 12","HSG Tin học","ICPC","Cấu trúc dữ liệu thi đấu","wavelet tree","range frequency","range count"]
lesson: "icpc-wavelet-tree-phan-tu-thu-k"
---

## Tra nhanh

- Dùng đoạn vị trí và khoảng giá trị nửa mở.
- Phân hoạch ổn định tại mỗi nút.
- Nhánh trái lấy hai chỉ số L[l] và L[r].
- Nhánh phải trừ L ở từng đầu.
- Miền được phủ trọn trả r−l ngay.
- Hỏi một giá trị thì trả 0 nếu nó vắng khỏi bảng nén, hoặc chiếu đến lá tương ứng.

Ôn [bài học](/bai-hoc/icpc-wavelet-tree-phan-tu-thu-k/).
