---
title: "Tính sai số khi lượng tử hóa theo mức rời rạc"
summary: "Gán số đo về mức gần nhất và phân biệt sai số làm tròn với sai số do vượt miền."
grades: [10]
topic: "Lượng tử hóa dữ liệu số"
keywords: ["lớp 10", "lượng tử hóa", "bước lượng tử", "làm tròn", "bão hòa"]
---

## Mục tiêu

- Đọc các mức cách đều và xác định quy tắc xử lý điểm chính giữa.
- Tính sai lệch giữa số đo gốc với mức biểu diễn.
- Nhận ra điều kiện áp dụng giới hạn nửa bước lượng tử.

## Giải thích

Thiết bị có thể lưu số đo theo một số hữu hạn mức. Với các mức cách nhau `Δ` và quy tắc chọn mức gần nhất, số đo ở trong miền của hai đầu dãy cách mức được chọn tối đa `Δ/2`. Nếu số đo nằm đúng giữa hai mức, cần quy tắc chọn nhất quán.

Khi giá trị vượt ngoài hai đầu, ta có thể gán về mức đầu gần nhất. Cách đặt trần hoặc sàn này gọi là bão hòa trong mô hình. Độ lệch do bão hòa có thể lớn hơn nửa bước.

## Ví dụ

Trạm đo của lớp chỉ lưu các mức `0`, `5`, `10`, `15`, `20`, và chọn mức cao hơn khi hòa. Giá trị `12` được lưu là `10`, sai lệch tuyệt đối `2`. Giá trị `17,5` lưu là `20` theo quy tắc hòa. Giá trị `27` vượt miền nên lưu `20`, sai lệch `7`.

## Luyện tập

1. Các giá trị `2,4` và `2,5` được lưu thành mức nào theo quy tắc trong bài?
2. Với bước 5, mức sai lệch lớn nhất đối với giá trị nằm trong đoạn từ 0 đến 20 là bao nhiêu?

## Đáp án gợi ý

1. `2,4` gần 0 hơn nên lưu 0. `2,5` ở chính giữa và lưu 5 theo quy tắc chọn mức cao.
2. `5/2 = 2,5`. Sai lệch đạt nửa bước ở các điểm giữa.

Xem [cheatsheet của bài](/cheatsheet/luong-tu-hoa-gia-tri-theo-muc-roi-rac/).
