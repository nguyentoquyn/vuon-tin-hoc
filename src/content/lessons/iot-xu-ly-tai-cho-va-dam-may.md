---
title: "Xử lí dữ liệu IoT tại chỗ và trên đám mây"
summary: "Theo dấu một phép đo qua thiết bị và dịch vụ từ xa để biết chức năng nào cần Internet."
grades: [10]
topic: "Internet hôm nay và ngày mai"
keywords: ["lớp 10", "Internet vạn vật", "IoT", "điện toán đám mây", "cảm biến", "xử lí tại chỗ"]
---

## Sau bài này

- Nêu vai trò của thiết bị, kết nối mạng và dịch vụ đám mây trong một hệ thống IoT.
- Chọn việc nên xử lí tại thiết bị và việc nên đưa lên dịch vụ từ xa.
- Giải thích cách nhận ra dữ liệu hiển thị từ xa đã cũ.

## Một phép đo có thể được xử lí ở hai nơi

**Internet vạn vật** (IoT) kết nối các đồ vật có khả năng thu nhận hoặc trao đổi dữ liệu, như đồng hồ điện, cảm biến trong vườn hoặc đèn điều khiển từ xa. Dữ liệu có thể được xử lí ngay trên thiết bị, hoặc được gửi qua mạng tới một dịch vụ từ xa. Dịch vụ **điện toán đám mây** có thể lưu nhiều bản ghi qua thời gian, lập biểu đồ và cho người được cấp quyền xem từ máy khác.

Việc cần xảy ra ngay tại hiện trường có thể được thiết kế để chạy ở thiết bị. Việc tổng hợp số liệu của nhiều thiết bị hoặc truy cập từ xa phù hợp với một dịch vụ chung. Cách phân công này xác định điều gì vẫn dùng được nếu đường truyền Internet gián đoạn.

## Ví dụ theo dõi độ ẩm bồn cây

Nhóm trồng cây gắn một cảm biến có thang đo từ 0 đến 100. Bộ điều khiển đọc giá trị, hiện trên màn hình cạnh bồn và bật đèn khi chỉ số dưới 30. Hệ thống gửi một lần đo có kèm thời gian lên dịch vụ đám mây vào mỗi mốc 10 phút. Trang của câu lạc bộ đọc lịch sử từ dịch vụ để vẽ biểu đồ trong ngày.

Lúc 9 giờ, trang nhận giá trị 35. Internet tại vườn gián đoạn từ 9 giờ 05. Lúc 9 giờ 12, cảm biến đo được 25. Nếu thiết bị vẫn có điện, đèn cạnh bồn sáng ngay và màn hình tại chỗ hiện 25. Trang từ xa chỉ biết bản ghi 35 lúc 9 giờ. Hiển thị “Cập nhật lần cuối lúc 9 giờ” giúp người xem quyết định có cần kiểm tra trực tiếp không.

## Luyện tập

Một nhóm khác theo dõi ánh sáng trong hai khu vực học tập. Thiết bị cần bật một đèn báo tại phòng khi ánh sáng đo được thấp hơn ngưỡng. Giáo viên xem biểu đồ của hai phòng sau buổi học.

1. Việc nào phù hợp để xử lí tại thiết bị, việc nào phù hợp với dịch vụ chung?
2. Internet gián đoạn 20 phút, thiết bị vẫn có điện và ngưỡng đã lưu tại chỗ. Chức năng nào vẫn chạy? Trang từ xa thấy dữ liệu đến thời điểm nào?
3. Em sẽ hiển thị thông tin gì bên cạnh giá trị trên trang để người xem biết dữ liệu mới đến đâu?

### Đáp án gợi ý

1. Đo và bật đèn báo tại thiết bị. Lưu và tổng hợp bản ghi của hai phòng trên dịch vụ chung.
2. Thiết bị vẫn đo và bật đèn theo ngưỡng. Trong lúc gián đoạn, trang chỉ hiện dữ liệu đã nhận trước khi mất kết nối.
3. Hiện thời điểm đo của bản ghi mới nhất mà trang đã nhận. Có thể thêm trạng thái “Dữ liệu cũ” khi bản ghi vượt quá tuổi cho phép, chẳng hạn 20 phút.
