---
title: "Python – Ghép hai danh sách theo từng vị trí với zip"
summary: "Kết hợp các phần tử cùng vị trí và kiểm tra độ dài để không bỏ sót dữ liệu."
grades: [8]
topic: "Kết hợp dữ liệu danh sách trong Python"
keywords: ["lớp 8", "Python", "zip", "danh sách", "ghép dữ liệu"]
---

## Sau bài này

- Dùng zip để ghép các phần tử cùng vị trí từ hai danh sách.
- Dự đoán vì sao kết quả mặc định dừng khi danh sách ngắn nhất hết.
- Kiểm tra độ dài trước khi ghép dữ liệu cần đủ cặp.

## Ghép theo vị trí tương ứng

zip nhận nhiều chuỗi dữ liệu và tạo cặp ở vị trí thứ nhất, rồi cặp ở vị trí thứ hai, tiếp tục như vậy. Với hai danh sách tên và nhiệt độ, phần tử thứ nhất ở mỗi danh sách tạo thành một bản ghi. Python không biết các danh sách có cùng ý nghĩa hay đúng thứ tự; người viết chương trình phải bảo đảm điều đó.

Mặc định, zip dừng khi chuỗi ngắn nhất hết. Nếu một danh sách có bốn tên còn danh sách kia chỉ có ba số đo, phần tử thứ tư không được ghép. Hãy kiểm tra độ dài và cách sắp xếp trước khi dùng kết quả; không tự ghép phần còn thiếu với một người hoặc thiết bị khác.

## Ví dụ: ghép mã trạm với số đo

    ma_tram = ["N1", "N2", "N3"]
    nhiet_do = [20, 22, 19]
    for ma, nhiet in zip(ma_tram, nhiet_do):
        print(ma, nhiet)

Kết quả ghép N1–20, N2–22 và N3–19. Mỗi cặp chỉ có ý nghĩa nếu hai danh sách được ghi theo cùng thứ tự.

## Luyện tập

1. zip ghép ["A", "B", "C"] với [5, 7] được mấy cặp?
2. Có bốn mã thiết bị nhưng ba số đo. Nêu điều cần kiểm tra trước khi ghép.
3. Vì sao không nên tự thêm 0 vào danh sách số đo còn thiếu?

### Đáp án gợi ý

1. Hai cặp: A–5 và B–7; phần tử C không được ghép.
2. Kiểm tra bản ghi bị thiếu, thứ tự của hai danh sách và lý do chưa có số đo.
3. 0 có thể là số đo thật; tự thêm 0 sẽ biến dữ liệu thiếu thành một giá trị không có căn cứ.
