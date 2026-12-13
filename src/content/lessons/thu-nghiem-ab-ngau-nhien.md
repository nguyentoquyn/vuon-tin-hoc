---
title: "So sánh hai thiết kế bằng thử nghiệm A/B"
summary: "Phân nhóm ngẫu nhiên, chọn chỉ số trước và tính chênh lệch tỷ lệ hoàn thành."
grades: [10]
topic: "Phân tích dữ liệu từ thử nghiệm"
keywords: ["lớp 10","A/B","ngẫu nhiên","chỉ số","điểm phần trăm","nhóm so sánh"]
---

## Mục tiêu

- Xác định một thay đổi và một chỉ số cho thử nghiệm.
- Chia người dùng ngẫu nhiên và giữ phiên bản nhất quán với từng người.
- Tính tỷ lệ hoàn thành và chênh lệch theo điểm phần trăm.

## Lập kế hoạch trước khi đo

Chọn câu hỏi cụ thể. Chẳng hạn, nhãn nút nào giúp người dùng tìm được nội quy? Chia ngẫu nhiên người thử vào A hoặc B để giảm khác biệt có hệ thống giữa hai nhóm. Một người dùng cùng phiên bản trong suốt đợt thử. Nếu chỉ đánh giá nhãn nút, giữ bố cục và nhiệm vụ giống nhau.

Định trước cách tính. Tỷ lệ hoàn thành bằng số người hoàn thành chia số người được phân vào nhóm. Chênh lệch có thể do biến động của mẫu, nên cần ghi cả tử số, mẫu số và cách phân nhóm để đọc kết quả.

## Ví dụ tìm nội quy thư viện

Nhóm A thấy nhãn “Xem thêm”, có 40 trong 100 người tìm được nội quy. Nhóm B thấy nhãn “Nội quy thư viện”, có 55 trong 110 người tìm được. Tỷ lệ tương ứng là 40% và 50%. Chênh lệch quan sát được là `50% - 40% = 10` điểm phần trăm.

## Thực hành

1. Thử nghiệm khác có A là 24 trên 80 và B là 35 trên 100. Tính tỷ lệ và chênh lệch B trừ A.
2. Vì sao để toàn bộ học sinh lớp buổi sáng thử A và lớp buổi chiều thử B làm kết quả khó diễn giải?
3. Nếu B thay cả nhãn nút và vị trí nút, điều gì khó xác định?

### Đáp án gợi ý

1. A đạt 30%, B đạt 35%. Chênh lệch B trừ A là 5 điểm phần trăm.
2. Lịch học, trình độ quen thuộc hoặc điều kiện phòng học có thể đi cùng phiên bản và tạo chênh lệch.
3. Khó biết phần chênh lệch do nhãn, vị trí hay tác động của cả hai.

Xem [cheatsheet của bài](/cheatsheet/thu-nghiem-ab-ngau-nhien/).
