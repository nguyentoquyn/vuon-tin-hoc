---
title: "Lập bộ trường hợp biên cho lời giải"
summary: "Chọn dữ liệu nhỏ, cực trị, trùng lặp và không tìm thấy để kiểm tra giả định của chương trình."
grades: [10]
topic: "Lập trình thi đấu · Kiểm tra trường hợp biên"
keywords: ["C++17", "trường hợp biên", "kiểm thử", "lập trình thi đấu", "giới hạn"]
---

## Mục tiêu

- Tạo ca kiểm tra từ ràng buộc và nhánh của thuật toán.
- Phân biệt ví dụ thông thường với trường hợp dễ làm sai điều kiện.

## Giải thích

Mỗi nhánh trong thuật toán gợi ý một loại ca kiểm tra. Nếu tìm kiếm, thử phần tử đầu, cuối, lặp, vắng mặt và dãy rỗng nếu được phép. Nếu cộng dãy, thử một phần tử, toàn số âm, số 0 và giá trị gần giới hạn để kiểm tra kiểu.

Kiểm tra đúng các giá trị biên của ràng buộc: n nhỏ nhất/lớn nhất, giá trị nhỏ nhất/lớn nhất, dãy đã có thứ tự và thứ tự ngược. Không phải đề nào cũng cho phép n=0; chỉ dùng trường hợp được ràng buộc chấp nhận. Chạy thêm một ví dụ tự tính bằng tay để xác nhận định dạng và kết quả.

## Ví dụ minh họa

Với tìm kiếm nhị phân, dãy tăng `[2, 5, 8]` có thể kiểm tra mục tiêu 2 (đầu), 8 (cuối), 6 (nằm giữa nhưng vắng) và dãy rỗng nếu n=0 hợp lệ.

~~~cpp
// Checklist cho một hàm tìm kiếm:
// 1) dãy rỗng nếu hợp lệ
// 2) đích ở đầu hoặc cuối
// 3) đích vắng mặt dưới, giữa, trên dãy
// 4) phần tử trùng nếu đề cho phép
~~~

## Luyện tập

1. Nếu bài cho phép n=0, một ca kiểm tra nào có thể phát hiện lỗi đọc `a[0]`?
2. Vì sao cần thử đích lớn hơn mọi phần tử, không chỉ đích nằm giữa dãy?

### Đáp án có giải thích

1. Dùng dãy rỗng và gọi phần xử lý; nếu code đọc `a[0]` trước khi kiểm tra size, lỗi sẽ lộ ra.
2. Đích lớn hơn mọi phần tử có thể làm lower_bound trả end hoặc làm biên tìm kiếm vượt cuối; ca này kiểm tra điều kiện dừng và truy cập biên.

[Mở cheatsheet của bài](/cheatsheet/cp10-edge-case-checklist/)