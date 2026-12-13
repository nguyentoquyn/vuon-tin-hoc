---
title: "Biểu diễn nhiều nhãn cho cùng một mẫu"
summary: "Dùng một cột chỉ báo cho mỗi nhãn để một tài liệu có thể thuộc nhiều nhóm cùng lúc."
grades: [10]
topic: "Chuẩn bị dữ liệu phân loại đa nhãn"
keywords: ["lớp 10", "đa nhãn", "chỉ báo nhị phân", "gắn nhãn", "AI"]
---

## Mục tiêu

- Phân biệt bài toán nhiều nhãn đồng thời với bài toán chọn một nhãn.
- Chuyển danh sách nhãn của một mẫu thành dãy 0 và 1 theo thứ tự đã quy định.
- Nhận biết nhãn chưa kiểm tra cần được ghi riêng khi dữ liệu chưa hoàn tất.

## Giải thích

Một mẫu có thể mang nhiều nhãn, chẳng hạn bài đọc nói về cả cây và khí hậu. Để biểu diễn nhất quán, cố định danh sách nhãn rồi tạo một chỉ báo cho từng nhãn. `1` cho biết nhãn hiện diện, `0` cho biết nhãn đã được xét và không hiện diện trong mẫu.

Nếu chưa có người kiểm tra một nhãn, có thể lưu trạng thái chưa biết riêng. Ép trạng thái đó thành `0` sẽ biến thiếu thông tin thành một ví dụ âm.

## Ví dụ

Thư viện trường gắn thẻ bài đọc theo thứ tự `[cây, nước, khí hậu]`. Bài “Vì sao cây cần tưới nhiều vào mùa nóng?” được gắn cả ba nhãn nên có dãy `[1, 1, 1]`. Bài về dạng thân cây được kiểm tra và chỉ có nhãn cây, nên có dãy `[1, 0, 0]`.

## Luyện tập

1. Biểu diễn bài có nhãn `nước` và `khí hậu` theo thứ tự của ví dụ.
2. Một cột `khí hậu` chưa được người gắn nhãn kiểm tra. Vì sao để trạng thái chưa biết là phù hợp?

## Đáp án gợi ý

1. `[0, 1, 1]` sau khi đã kiểm tra rằng nhãn `cây` không hiện diện.
2. Chưa có kết luận rằng nhãn vắng mặt. Trạng thái chưa biết giúp truy lại mẫu để hoàn tất việc kiểm tra.

Xem [cheatsheet của bài](/cheatsheet/ai-gan-nhan-nhieu-thuoc-tinh-cho-mot-mau/).
