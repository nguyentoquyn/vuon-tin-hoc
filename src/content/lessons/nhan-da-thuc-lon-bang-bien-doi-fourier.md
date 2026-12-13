---
title: "Nhân đa thức lớn bằng biến đổi Fourier"
summary: "Đổi hệ số sang giá trị tại các điểm, nhân theo từng điểm rồi đổi lại."
grades: [9]
topic: "Nhân đa thức bằng biến đổi miền tần số"
keywords: ["lớp 9","FFT","đa thức","biến đổi Fourier","thuật toán"]
---

## Sau bài này
- Mô tả cách nhân đa thức sau khi đổi miền biểu diễn.
- Tính độ dài tối thiểu cần đệm trước biến đổi.
- Nhận ra kết quả FFT dùng số gần đúng cần kiểm tra sai số.

## Nhân theo từng điểm thay vì nhân mọi cặp hệ số

Đa thức có thể được biểu diễn bằng hệ số hoặc bằng giá trị tại các điểm. Biến đổi Fourier rời rạc đổi danh sách hệ số thành các giá trị ở những điểm đặc biệt. Khi đó tích hai đa thức được tính bằng cách nhân từng cặp giá trị cùng vị trí, rồi dùng biến đổi ngược để lấy hệ số.

Nếu hai đa thức có lần lượt n và m hệ số, kết quả có tối đa n+m-1 hệ số. Cần chọn độ dài biến đổi ít nhất bằng số đó; thuật toán FFT thường chọn lũy thừa của 2 kế tiếp. Bản FFT dùng số thực có sai số làm tròn, nên bài cần độ chính xác nghiêm ngặt có thể dùng NTT hoặc kiểm tra kết quả.

## Ví dụ

Hai đa thức bậc 2 có ba hệ số mỗi đa thức. Tích có bậc tối đa 4 nên cần ít nhất 5 hệ số đầu ra. Độ dài biến đổi thuận tiện là 8, không phải 4, để tránh chồng phần đuôi theo chu kỳ.

## Luyện tập
1. Hai đa thức có 4 và 6 hệ số. Cần tối thiểu bao nhiêu vị trí để chứa kết quả?
2. Vì sao chọn độ dài biến đổi nhỏ hơn số hệ số đầu ra có thể làm sai kết quả?

### Đáp án gợi ý
1. 4+6-1=9 vị trí.
2. Các hệ số vượt độ dài có thể chồng vòng vào những vị trí đầu trong biến đổi rời rạc.

Xem [cheatsheet của bài](/cheatsheet/nhan-da-thuc-lon-bang-bien-doi-fourier/).
