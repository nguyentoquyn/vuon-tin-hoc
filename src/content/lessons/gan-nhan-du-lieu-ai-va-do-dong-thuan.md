---
title: "Đo mức đồng thuận khi gắn nhãn dữ liệu cho AI"
summary: "Viết quy tắc gắn nhãn và dùng các trường hợp bất đồng để cải thiện hướng dẫn."
grades: [9]
topic: "Chuẩn bị dữ liệu cho học máy"
keywords: ["lớp 9","gắn nhãn","dữ liệu huấn luyện","độ đồng thuận","nhãn mơ hồ"]
---

## Mục tiêu

- Viết một quy tắc nhãn có ví dụ ở ranh giới.
- Tính tỷ lệ đồng thuận giữa hai người gắn nhãn.
- Dùng các bất đồng để sửa hướng dẫn và thử lại.

## Nhãn phụ thuộc định nghĩa

Một mô hình học từ các ví dụ có nhãn. Nếu hai người hiểu nhãn khác nhau, cùng loại dữ liệu có thể bị xử lý thiếu nhất quán. Trước khi gắn nhãn hàng loạt, hai người có thể làm độc lập trên một tập nhỏ và đối chiếu từng mục.

Tỷ lệ đồng thuận bằng số mục có cùng nhãn chia tổng số mục hai người cùng xét. Tỷ lệ cao cho thấy họ thường đưa ra cùng lựa chọn theo quy tắc đã dùng. Cả hai vẫn có thể cùng hiểu sai, nên cần kiểm tra ý nghĩa của nhãn và các trường hợp khó.

## Ví dụ phân loại góp ý về thư viện

Nhóm chọn nhãn “Báo sự cố” hoặc “Góp ý khác”. Hai người thống nhất ở 7 trong 10 phiếu, tức 70%. Với phiếu “Máy tra cứu chậm lúc đông người”, một người xem đó là sự cố. Nhóm sửa hướng dẫn để nêu rõ khi nào tình trạng chậm làm cản trở sử dụng. Họ thêm ví dụ “Chờ 4 phút rồi màn hình vẫn không hiện danh mục” và thử hướng dẫn mới trên một nhóm phiếu khác.

## Thực hành

1. Hai người gắn nhãn độc lập cho 12 câu và bất đồng 3 câu. Tính tỷ lệ đồng thuận.
2. Câu “Mong thư viện mở sớm hơn” thuộc nhãn gì nếu “Báo sự cố” chỉ dùng cho thiết bị hoặc chức năng đang trục trặc?
3. Vì sao nên xem các câu bất đồng trước khi gắn thêm nhiều dữ liệu?

### Đáp án gợi ý

1. Đồng thuận `(12 - 3) / 12 = 75%`.
2. “Góp ý khác”, vì câu đề xuất cải thiện giờ mở cửa.
3. Các câu này cho thấy quy tắc nào dễ hiểu theo nhiều cách. Làm rõ quy tắc sớm giúp giảm số nhãn cần sửa sau này.

Xem [cheatsheet của bài](/cheatsheet/gan-nhan-du-lieu-ai-va-do-dong-thuan/).
