---
title: "Kiểm tra mô hình ảnh có dựa vào nền ảnh hay không"
summary: "Đổi riêng phông nền trong các cặp ảnh kiểm tra để tìm dấu hiệu mô hình đang dựa nhầm."
grades: [9]
topic: "Thiết kế dữ liệu kiểm tra cho AI"
keywords: ["lớp 9", "phân loại ảnh", "phông nền", "yếu tố gây nhiễu", "ảnh đối chứng"]
---

## Mục tiêu

- Tách đặc điểm cần nhận diện khỏi dấu hiệu lặp lại tình cờ trong ảnh.
- Tạo hai ảnh thử chỉ khác nhau về một yếu tố để so sánh.
- Đề xuất cách làm cân bằng phông nền cho từng lớp ảnh.

## Giải thích

Khi mọi ảnh của một loại đồ vật có chung phông, mô hình có thể học màu nền như một dấu hiệu giúp đoán nhãn. Dấu hiệu này có ích trong bộ ảnh đó nhưng dễ gây sai khi môi trường đổi.

Để kiểm tra, chụp cùng đồ vật trong hai điều kiện gần như nhau rồi đổi riêng màu nền. Giữ nguyên đồ vật, góc chụp và ánh sáng trong khả năng có thể. Nếu dự đoán đổi theo nền ở nhiều cặp, có lý do để xem lại cách xây bộ ảnh. Ảnh kiểm tra nên được giữ riêng khỏi dữ liệu dùng để học.

## Ví dụ

Một nhóm phân loại nắp chai và vòng đệm. Trong bộ ảnh huấn luyện, toàn bộ nắp chai nằm trên tấm xanh, còn vòng đệm nằm trên tấm cam. Cùng một nắp chai được đoán đúng trên nền xanh và bị đoán là vòng đệm trên nền cam. Nhóm thử tiếp với các cặp vòng đệm và bổ sung ảnh của cả hai loại trên cả hai nền.

## Luyện tập

1. Cùng một vật có ảnh thứ hai đổi cả nền và ánh sáng. Vì sao cặp ảnh đó khó dùng để quy nguyên nhân?
2. Bộ chụp lại gồm ba nền. Phân bổ mỗi loại vật trên ba nền ra sao để kiểm tra dấu hiệu nền?

## Đáp án gợi ý

1. Cả hai yếu tố có thể làm dự đoán đổi. Cần một cặp ảnh giữ ánh sáng ổn định và chỉ đổi nền.
2. Chụp mỗi loại vật trên cả ba nền với số ảnh tương đương, rồi giữ một số cặp mới để kiểm tra sau khi huấn luyện.

Xem [cheatsheet của bài](/cheatsheet/ai-kiem-tra-dau-hieu-nen-khi-phan-loai-anh/).
