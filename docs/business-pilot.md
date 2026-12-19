# VT-B06–07 · Thử ba tiết học cùng giáo viên

**Trạng thái** · Đã chuẩn bị tài liệu và phiếu. Chưa có số liệu từ lớp học. Phiếu dùng khi đã dạy, không cần tài khoản.

## Một vòng trong 14 ngày

1. **Ngày 1–2** · Người phụ trách mời riêng 10–20 giáo viên tự nguyện. Cố gắng có ít nhất ba thầy cô cho mỗi tiết, cả lớp có phòng máy và lớp dùng chung thiết bị. Chọn tiết phù hợp với lịch dạy. Ghi số lời mời và số đồng ý theo từng tiết, không đưa thông tin liên hệ vào kho mã.
2. **Ngày 3–5** · Giáo viên mở `/giao-vien/`, chọn một tiết và thử chuẩn bị mà chưa xem hướng dẫn của người điều phối. Ghi lại khâu đầu tiên cần trợ giúp. Đặt đồng hồ để ước lượng chênh lệch thời gian soạn so với một tiết tương tự gần đây. Mở trước các tài nguyên cần dùng, tải gói ngoại tuyến phù hợp, thử ngắt mạng và tải lại trên chính thiết bị dạy. Nếu dùng Python, kiểm tra cả việc chạy mã. Chuẩn bị phương án giấy trong từng mẫu.
3. **Ngày 6–12** · Mỗi người thử một tiết 45 phút. Quan sát học sinh có tự thử nhiệm vụ hay cần giáo viên làm thay. Không thu tên, điểm cá nhân, ảnh, mã nguồn, tệp bài làm hay ảnh màn hình lớp. Mỗi giáo viên góp một phiếu cho lần dạy đầu tiên của một mẫu. Nếu dạy lại, chỉ ghi nhận riêng tổng số lượt dạy lại.
4. **Ngày 13–14** · Tổng hợp các phiếu được chia sẻ tự nguyện. Hỏi ngắn về một thao tác khó và điều gì khiến thầy cô muốn dùng lại. Báo cáo số lượng, mẫu số và phản hồi trái chiều. Tách kết quả tự khai khỏi quan sát thực tế.

### Lời mời gợi ý

> Mời thầy cô thử một tiết Tin học miễn phí trong lớp mình. Thầy cô chọn tiết phù hợp, thử trong 45 phút rồi góp ý nếu thuận tiện. Phiếu không hỏi tên, không yêu cầu đăng nhập, có thể làm khi mất mạng và chỉ được gửi khi thầy cô tự chia sẻ. Thầy cô có thể bỏ qua câu hỏi giá hoặc dừng bất cứ lúc nào.

Gửi kèm địa chỉ công khai của trang giáo viên và kênh nhận phản hồi đã thỏa thuận. Có thể dùng nút chia sẻ QR tại `/dong-hanh/`. QR dẫn tới ba tiết mẫu, không chứa câu trả lời. Không dùng địa chỉ localhost để mời người khác.

## Quan sát trong lớp

| Tiết dạy | Dấu hiệu học sinh hiểu bài | Ca thử biên |
|---|---|---|
| 7 · Tìm thẻ bí mật | Chỉ ra phần dãy có thể bỏ đi và giải thích vì sao | Còn một thẻ chưa lật |
| 10 · Vòng lặp của Bíp | Dự đoán giá trị của biến trước khi chạy | Khoảng lặp rỗng |
| 11 · Công tắc thông minh | Giải thích khác biệt giữa XOR và OR | Cả hai đầu vào cùng bật |

## Thu phiếu trên thiết bị

- Theo liên kết phản hồi từ từng mẫu hoặc vào `/dong-hanh/#phan-hoi` rồi chọn tiết. Điền năm câu về cách triển khai, thời gian, mức tham gia, trở ngại và nhu cầu dùng lại. Câu về bộ 5 tiết mới giá 79.000đ mặc định bỏ qua. Đây là thăm dò ý định, không phát sinh giao dịch.
- Chọn **Xem phiếu** và kiểm tra lại. Đổi lựa chọn sẽ đóng bản xem cũ. Bấm **Tải phiếu JSON** để tự chuyển tệp cho người điều phối. Nếu không thể tải, dùng **Sao chép phiếu** và dán vào kênh nhận đã thống nhất. Không gửi cả hai bản. Nội dung dạng văn bản cần tổng hợp thủ công.
- Phiếu không chứa tên, thời gian, khóa thiết bị hay lịch sử học. Kênh chuyển tệp có thể hiển thị người gửi. Chỉ lưu nội dung phiếu cần thiết, tránh giữ tên gốc của tệp và không đưa phiếu vào Git. Trên máy dùng chung, chọn **Làm lại** và xóa bản tải sau khi chuyển xong. Số đếm thao tác cục bộ nếu được bật nằm riêng ở `/goc-hoc-tap/#thong-ke`, không đính kèm phiếu.
- Phiếu JSON phiên bản 1 chỉ nhận mã tiết và lựa chọn có sẵn theo [bảng mã](../src/lib/pilotFeedback.ts). Không tự loại hai phiếu trùng nội dung vì hai lớp có thể trả lời giống nhau. Sau khi đối chiếu kết quả, xóa bản phản hồi gốc và chỉ giữ bảng tổng hợp.

## Quyết định sau vòng thử

Đặt mỗi phiếu JSON đã nhận vào một thư mục riêng cho đợt thử, bên ngoài kho mã. Đổi tên lần lượt thành `01.json`, `02.json` để tránh ghi đè các phiếu cùng tiết. Từ thư mục gốc dự án, chạy lệnh dưới đây với đường dẫn thực tế đến thư mục phiếu.

```sh
node scripts/pilot-report.mjs "../phieu-day-thu"
```

Đối chiếu số phiếu hợp lệ với số đã nhận. Nếu chỉ nhận bản sao chép văn bản, cộng riêng vào bảng dưới. Trang không cung cấp địa chỉ nhận công khai, không tự chuyển phiếu đến nhóm dự án.

| Chỉ số | Mẫu số | Ghi nhận |
|---|---|---|
| Dạy được ít nhất một tiết | Số người đồng ý | … / … |
| Phiếu hợp lệ | Số người đã dạy | … / … |
| Bớt từ 15 phút chuẩn bị | Số phiếu hợp lệ | … / … |
| Đa số học sinh chủ động tham gia | Số phiếu quan sát được, ghi riêng số chưa rõ | … / … |
| Muốn dùng lại nguyên mẫu | Số phiếu hợp lệ | … / … |
| Đã thực sự dạy lại | Số người có thêm dịp dạy | … / … |
| Muốn mua bộ 5 tiết | Số trả lời câu giá, ghi riêng số bỏ qua và cần xem mẫu | … / … |

Ngưỡng nội bộ gợi ý cho lần đầu, không phải kết quả khảo sát hay ước tính thị trường.

- Nếu dưới 10 phiếu hoặc một mẫu có dưới 3 phản hồi, bổ sung vòng thử trước khi so sánh các tiết.
- Sửa ngay đáp án sai, rủi ro dữ liệu hoặc lỗi chặn giờ dạy. Nếu từ hai giáo viên cùng gặp một trở ngại, ưu tiên tái hiện trên đúng cấu hình trước khi mở rộng.
- Nếu ít nhất 2/3 muốn dùng lại và ít nhất một nửa tiết kiệm từ 15 phút, thử biên soạn thêm một mẫu. Nếu chưa đạt, sửa khâu chuẩn bị hoặc hoạt động bị vướng rồi thử lại.
- Nếu có ít nhất ba người chọn muốn mua, mời xem một mẫu hoàn chỉnh khi được phép. Chỉ tính giao dịch đã xác nhận là doanh thu. Không quy đổi lượt tải phiếu, ý định hoặc lượt mở trang thành đơn hàng.
