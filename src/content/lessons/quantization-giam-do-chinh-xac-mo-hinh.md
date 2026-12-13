---
title: "Quantization làm nhẹ mô hình suy luận"
summary: "Giảm số bit biểu diễn trọng số hoặc kích hoạt và đo ảnh hưởng tới độ chính xác."
grades: [12]
topic: "Tối ưu mô hình cho triển khai"
keywords: ["lớp 12", "quantization", "lượng tử hóa", "mô hình", "suy luận"]
---

## Mục tiêu

- Phân biệt biểu diễn số thực nhiều bit với biểu diễn số nguyên ít bit.
- Mô tả cách scale và zero point ánh xạ giá trị sang mức rời rạc.
- So sánh kích thước, tốc độ suy luận và độ chính xác sau lượng tử hóa.

## Ít bit hơn, sai số có kiểm soát

Mô hình học máy có thể lưu trọng số bằng số thực 32 bit. Quantization ánh xạ giá trị trong một khoảng sang số nguyên có ít mức hơn, chẳng hạn 8 bit. Scale xác định khoảng giá trị tương ứng; zero point cho phép biểu diễn khoảng không đối xứng quanh 0. Mô hình nhẹ hơn và phần cứng phù hợp có thể tính nhanh hơn.

Giá trị bị làm tròn nên dự đoán có thể thay đổi. Có thể hiệu chuẩn bằng một tập dữ liệu đại diện để chọn khoảng giá trị, sau đó so sánh chỉ số trước và sau. Không suy ra mô hình đã giữ chất lượng chỉ từ việc tệp nhỏ hơn; cần đánh giá trên dữ liệu kiểm tra chưa dùng chọn cấu hình.

## Ví dụ

Một mô hình 32-bit có 10 triệu trọng số cần khoảng 40 MB chỉ cho trọng số. Nếu lưu 8-bit, phần này xấp xỉ 10 MB, chưa tính metadata. Sau lượng tử hóa, độ chính xác kiểm tra giảm từ 91% xuống 90,6%; nhóm cần xác định mức giảm này có chấp nhận được cho thiết bị đích không.

## Luyện tập

1. So với biểu diễn 32 bit, 8 bit dùng gần bằng bao nhiêu phần dung lượng cho cùng số trọng số, bỏ qua metadata?
2. Một mô hình nhỏ hơn nhưng chỉ số kiểm tra giảm mạnh. Nhóm nên kết luận gì trước khi triển khai?

## Đáp án gợi ý

1. Gần một phần tư, vì 8/32 = 1/4.
2. Chưa nên triển khai ngay; cần xem nguyên nhân, thử hiệu chuẩn/cấu hình khác và đánh giá chất lượng theo yêu cầu ứng dụng.

Xem [cheatsheet của bài](/cheatsheet/quantization-giam-do-chinh-xac-mo-hinh/).
