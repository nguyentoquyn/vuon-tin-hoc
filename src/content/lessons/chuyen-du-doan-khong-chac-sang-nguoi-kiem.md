---
title: "Đặt quy tắc kiểm lại nhãn tự động chưa chắc"
summary: "Dùng điểm của mô hình để chọn nhãn cần người xem lại và tính số trường hợp được chuyển kiểm."
grades: [8]
topic: "Ngưỡng kiểm lại dự đoán tự động"
keywords: ["lớp 8","dự đoán","ngưỡng điểm","kiểm tra thủ công"]
---

## Sau bài này

- Áp dụng ngưỡng điểm nhất quán cho một dãy dự đoán.
- Giải thích đánh đổi giữa số nhãn tự động và số mục cần kiểm.

## Thiết kế một đường xử lý dành cho trường hợp chưa chắc

Một ứng dụng phân loại có thể đưa ra nhãn đề xuất và điểm đi kèm. Điểm cao biểu thị mô hình chấm nhãn đó cao theo cách tính của nó. Muốn giảm việc gắn nhãn sai có thể đặt ngưỡng, chẳng hạn chỉ tự dùng nhãn khi điểm từ 0,8 trở lên. Mục dưới ngưỡng được người xem lại.

Ngưỡng cao hơn thường chuyển nhiều mục sang kiểm. Hãy thử trên một bộ ảnh đã có nhãn do người xác nhận để xem mục nào vẫn bị gắn sai và cần bao nhiêu thời gian rà.

## Ví dụ

Có bốn ảnh với điểm lần lượt là `0,92`, `0,80`, `0,79` và `0,61`. Với quy tắc “từ 0,8”, hai ảnh đầu nhận nhãn tự động và hai ảnh sau được chuyển kiểm.

## Luyện tập

1. Nếu ngưỡng tăng tới 0,9, có bao nhiêu ảnh trong ví dụ cần kiểm?
2. Điểm 0,95 vẫn cho nhãn sai ở một ảnh. Em nên làm gì với trường hợp này?

### Đáp án gợi ý

1. Có ba ảnh cần kiểm vì chỉ 0,92 đạt ngưỡng.
2. Sửa nhãn theo kiểm tra của người, ghi lại ảnh và xem có còn lỗi tương tự trong bộ kiểm hay không.

Xem [cheatsheet Ngưỡng kiểm lại dự đoán tự động](/cheatsheet/chuyen-du-doan-khong-chac-sang-nguoi-kiem/).
