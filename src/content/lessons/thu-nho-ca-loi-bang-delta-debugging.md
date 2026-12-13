---
title: "Thu nhỏ đầu vào gây lỗi bằng cách bỏ từng phần"
summary: "Tìm một ví dụ nhỏ hơn nhưng vẫn tái hiện lỗi để việc gỡ lỗi dễ tập trung."
grades: [11]
topic: "Tối giản ca kiểm thử gây lỗi"
keywords: ["lớp 11", "gỡ lỗi", "delta debugging", "ca kiểm thử", "tối giản đầu vào"]
---

## Mục tiêu

1. Giữ nguyên điều kiện nhận biết lỗi trong suốt quá trình thu nhỏ.
2. Loại từng nhóm thành phần và chỉ giữ thay đổi vẫn tái hiện lỗi.
3. Phân biệt một ca nhỏ cục bộ với ca nhỏ nhất tuyệt đối.

## Kiến thức

Một lỗi chỉ xuất hiện trên đầu vào dài thường khó hiểu. Delta debugging chia đầu vào thành nhiều phần, thử từng phần hoặc phần bù bằng cách loại nó khỏi đầu vào, rồi chỉ giữ phép giảm vẫn tái hiện lỗi. Nếu không phần lớn nào có thể bỏ riêng, thuật toán tăng số phần chia để thử các đoạn nhỏ hơn. Điều này quan trọng khi lỗi cần hai phần ở xa nhau: bỏ nửa trái hoặc nửa phải đều có thể làm mất lỗi, dù nhiều đoạn khác vẫn bỏ được. Kết quả thường là 1-minimal theo các phép bỏ đã thử, không bảo đảm nhỏ nhất toàn cục.

## Ví dụ

Một đầu vào gồm 64 dòng gây lỗi vì hai dòng ở xa nhau cùng tạo trạng thái bất hợp lệ. Bỏ riêng nửa trái hoặc nửa phải đều làm lỗi biến mất, nên không thể chỉ giữ một nửa. Chia thành bốn phần rồi thử loại từng phần; các đoạn không chứa hai dòng quan trọng có thể được bỏ mà lỗi vẫn còn. Tiếp tục chia nhỏ và thử bỏ từng dòng để thu đầu vào giải thích được.

## Luyện tập

1. Lỗi chỉ xuất hiện khi đầu vào có hai dòng nằm ở hai nửa khác nhau. Nếu bỏ từng nửa đều mất lỗi, nên thử gì tiếp?
2. Vì sao phải chạy lại phép thử sau mỗi lần thay đổi đầu vào?

### Đáp án gợi ý

1. Chia thành nhiều phần nhỏ hơn và thử loại từng đoạn hoặc phần bù; giữ cả hai dòng cần thiết trong khi bỏ các dòng không ảnh hưởng.
2. Để biết việc thu nhỏ có làm mất điều kiện gây lỗi hay không.

Xem [cheatsheet của bài](/cheatsheet/thu-nho-ca-loi-bang-delta-debugging/).

