---
title: "Tính dự toán theo điều kiện bằng hàm IF"
summary: "Dùng điều kiện đúng/sai để tính một khoản chi có quy tắc rõ ràng và kiểm tra các trường hợp biên."
grades: [10]
topic: "Chuyên đề Tin học ứng dụng · Bảng tính"
keywords: ["lớp 10", "Chuyên đề ICT", "IF", "dự toán", "bảng tính"]
---

## Sau bài này

- Mô tả điều kiện bằng một phép so sánh kiểm tra được.
- Viết công thức IF với giá trị cho trường hợp đúng và trường hợp sai.
- Thử dữ liệu ở hai phía của ngưỡng để tìm sai sót.

## IF chọn một trong hai kết quả

Hàm IF có dạng `=IF(điều_kiện; kết_quả_nếu_đúng; kết_quả_nếu_sai)` trong thiết lập dùng dấu chấm phẩy. Ví dụ, nếu ô `B2` là số người và `C2` là phụ phí mỗi người khi cần hỗ trợ, công thức `=IF(B2>=20;B2*C2;0)` tính phụ phí khi nhóm có từ 20 người; nhóm nhỏ hơn không tính khoản đó. Quy tắc ở ví dụ là giả định để luyện công thức, không phải chính sách thật.

Tạo thêm cột kiểm tra **nếu có xe hỗ trợ** hay không bằng hộp kiểm. Giá trị TRUE/FALSE có thể dùng trong điều kiện khác, nhưng mỗi khoản chi nên có công thức dễ đọc và được đặt nhãn.

## Kiểm tra công thức

1. Viết bằng lời quy tắc trước khi nhập hàm.
2. Chọn ô chứa đầu vào và đặt ngưỡng cụ thể.
3. Nhập IF với đủ ba phần: điều kiện, kết quả đúng, kết quả sai.
4. Thử giá trị thấp hơn ngưỡng, bằng ngưỡng và cao hơn ngưỡng.
5. Đối chiếu kết quả với phép tính bằng tay.

Tên hàm và dấu phân tách tham số có thể phụ thuộc ngôn ngữ cài đặt. Nếu ví dụ không chạy, kiểm tra thiết lập vùng của phần mềm rồi chuyển tên hàm/dấu cho phù hợp.

**Bài tập:** miễn phí khi số khách dưới 12; từ 12 khách trở lên tính 15 000 đồng mỗi khách. Viết quy tắc. **Đáp án:** `=IF(A2>=12;A2*15000;0)`; thử A2 = 11, 12, 13 để nhận lần lượt 0, 180 000, 195 000.
