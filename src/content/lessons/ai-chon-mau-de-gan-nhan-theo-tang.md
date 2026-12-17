---
title: "Phân bổ chi phí gắn nhãn cho từng nhóm dữ liệu"
summary: "Lấy một số mẫu từ mỗi tầng để bộ ảnh được gắn nhãn bao phủ những điều kiện cần học."
grades: [10]
topic: "Lập kế hoạch dữ liệu huấn luyện"
keywords: ["lớp 10", "lấy mẫu phân tầng", "gắn nhãn", "độ bao phủ", "AI"]
---

## Mục tiêu

- Chọn thuộc tính đã biết để chia tập dữ liệu chưa gắn nhãn thành các tầng.
- Phân bổ số mẫu theo ngân sách, có tính tới nhóm ít gặp.
- Giải thích vì sao thành phần của tập mẫu có thể khác thành phần của kho dữ liệu.

## Giải thích

Khi chưa thể gắn nhãn toàn bộ, có thể chia kho dữ liệu thành các tầng theo thông tin đã biết, như loại ánh sáng hoặc thiết bị chụp. Đặt số mẫu dự kiến cho mỗi tầng rồi chọn đại diện trong từng tầng. Cách này giúp nhóm hiếm có cơ hội được quan sát trong ngân sách giới hạn.

Cần ghi số mẫu gốc và số mẫu được chọn ở từng tầng. Nếu chủ động lấy nhóm hiếm nhiều hơn tỉ trọng của nó, tập đã gắn nhãn có thành phần khác kho dữ liệu. Khi ước lượng tỉ lệ của toàn kho phải tính đến cách chọn đó.

## Ví dụ

Kho ảnh kiểm kê cây có `160` ảnh chụp ngoài trời và `40` ảnh chụp trong nhà. Nhóm chỉ gắn được `30` ảnh nhưng muốn xem đủ điều kiện trong nhà, nên chọn `18` ngoài trời và `12` trong nhà. Ảnh trong nhà chiếm `40/200 = 20%` trong kho và `12/30 = 40%` trong tập gắn nhãn. Sự chênh lệch là kết quả của phương án lấy mẫu.

## Luyện tập

1. Nếu muốn lấy đúng theo tỉ trọng 20% với ngân sách 30, chọn bao nhiêu ảnh trong nhà?
2. Nêu một cách chọn 12 ảnh trong nhà để giảm xu hướng chỉ lấy ảnh ở đầu danh sách.

## Đáp án gợi ý

1. Chọn `30 × 0,20 = 6` ảnh trong nhà và 24 ảnh ngoài trời.
2. Đánh số các ảnh thuộc tầng trong nhà rồi rút ngẫu nhiên 12 mã khác nhau.

Xem [cheatsheet của bài](/cheatsheet/ai-chon-mau-de-gan-nhan-theo-tang/).
