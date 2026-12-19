# Vườn Tin Học · Kế hoạch nâng cấp trải nghiệm

Bản 1 · 17/12/2026 · [Bàn giao cho agent](HANDOFF.md) · [Ma trận kiểm thử](QA.md) · [Mẫu báo cáo](REPORT.md)

Mục tiêu của cả chương trình là giúp học sinh tự tìm bài, nhìn thấy cách giải, tự làm, hiểu vì sao sai và biết bước tiếp theo. Website hoạt động không tài khoản. Tiến độ nằm trên thiết bị. Mỗi tính năng chính cần có đường dùng khi mất mạng sau lần chuẩn bị đầu tiên.

## Đường đi từ đầu đến cuối

- **Lần đầu** · Chọn theo lớp, mục tiêu hoặc tìm thẳng. Một học sinh lớp 10 tìm bài bằng số trang, đọc ví dụ và chạy mô phỏng ngay trong bài. Có thể bỏ qua mọi bước cá nhân hóa.
- **Luyện tập** · Dự đoán một bước, thao tác trên dữ liệu thật, nhận gợi ý vừa đủ, sửa rồi giải thích lại. Khi đã hiểu, thay một dữ kiện và tự kiểm chứng.
- **Quay lại** · Tiếp tục đúng bài đang học hoặc mở phiên ôn ngắn. Bíp giải thích vì sao đề xuất. Sau phiên ôn, học sinh tự quyết định dừng hay học tiếp.
- **Chuyên sâu** · Học sinh THPT so sánh thuật toán, sửa lời giải, chạy bộ test và thi thử. Khi thi cần yên tĩnh. Sau thi mới mở phân tích và liên kết đến bài yếu.
- **Lớp học** · Giáo viên chuẩn bị gói ngoại tuyến, chiếu ví dụ, giao bài bằng QR hoặc tệp, tổng hợp tại máy. Học sinh có thể sao lưu rồi chuyển sang thiết bị khác.

## Thứ tự triển khai

01–18 đã có triển khai trong kho. VT-19 đã kiểm định tự động và đang chờ thử lớp. VT-20 chưa phát hành bản này. Nhiều tính năng đã tồn tại, từng phiếu chỉ mô tả phần cần cải thiện. P0 là điều kiện chất lượng bắt buộc cho bản phát hành tương ứng. P1 là hạng mục có thể chia nhỏ. Luôn tuân theo phụ thuộc trước mức ưu tiên.

| Phiếu | Trọng tâm | Sau | Trạng thái |
|---|---|---|---|
| [VT-01](01.md) | Nền thiết kế và chuyển động | — | Đã có |
| [VT-02](02.md) | Bíp 2.0 | 01 | Đã có |
| [VT-03](03.md) | Phản hồi khi học | 02 | [Đã thử cục bộ](reports/VT-03-04.md) |
| [VT-04](04.md) | Trang chủ theo mục đích | 02 | [Đã thử cục bộ](reports/VT-03-04.md) |
| [VT-05](05.md) | Tìm bài theo SGK và từ khóa | 04 | [Đã thử cục bộ](reports/VT-05.md) |
| [VT-06](06.md) | Đọc bài và thực hành tại chỗ | 03,05 | [Đã thử cục bộ](reports/VT-06.md) |
| [VT-07](07.md) | Sân khấu mô phỏng | 03 | [Đã thử cục bộ](reports/VT-07.md) |
| [VT-08](08.md) | Máy chơi và Đấu trường | 03,07 | [Đã thử cục bộ](reports/VT-08.md) |
| [VT-09](09.md) | Đọc, chạy và sửa mã Python | 03 | [Đã thử cục bộ](reports/VT-09.md) |
| [VT-10](10.md) | Studio và dự án | 06,09 | [Đã thử cục bộ](reports/VT-10.md) |
| [VT-11](11.md) | Bản đồ và tiến độ | 04,05 | [Đã thử cục bộ](reports/VT-11.md) |
| [VT-12](12.md) | Sổ ôn và Giảng lại cho Bíp | 03,06,11 | [Đã thử cục bộ](reports/VT-12.md) |
| [VT-13](13.md) | Vườn cây và huy hiệu | 11,12 | [Đã thử cục bộ](reports/VT-13.md) |
| [VT-14](14.md) | Thi tốt nghiệp, HSG và ICPC | 09,12 | [Đã thử cục bộ](reports/VT-14.md) |
| [VT-15](15.md) | Giáo viên và chia sẻ | 06,10,14 | [Đã thử cục bộ](reports/VT-15.md) |
| [VT-16](16.md) | Ngoại tuyến, lưu và phục hồi | 04,12 | [Đã thử cục bộ](reports/VT-16.md) |
| [VT-17](17.md) | Khả năng tiếp cận và thiết bị | 08,10,13,14,15,16 | [Đã thử cục bộ](reports/VT-17.md) |
| [VT-18](18.md) | Hiệu năng và độ ổn định | 17 | [Đã đo cục bộ](reports/VT-18.md) |
| [VT-19](19.md) | Thử lớp học và kiểm định nội dung | 18 | [Chờ thử lớp](reports/VT-19.md) |
| [VT-20](20.md) | Phát hành và theo dõi | 19 | Đề xuất |

## Phân luồng thực hiện

1. **Mẫu xuyên suốt** · Sau 02, chia 03 và 04. Dùng bài tìm kiếm tuần tự để đo đường đi từ trang chủ đến lần sửa đúng đầu tiên. Chốt bản mẫu rồi mới mở rộng.
2. **Tìm và học** · Sau 04 làm 05. Sau 03 tách 07 và 09. Khi 05 đạt, chia 06 và 11. Mỗi luồng độc quyền các tệp đã đăng ký trong báo cáo.
3. **Luyện và quay lại** · Mở 08 khi 07 ổn định. 10 cần 06 và 09. Khi 12 đạt, tách 13, 14 và 16. 15 dùng kết quả của 10 và 14. Đầu mối tích hợp kiểm tra mỗi giao điểm trước khi gộp.
4. **Hoàn thiện** · Kiểm tra khả năng tiếp cận và hiệu năng ở từng phiếu. 17–18 chạy lại toàn tuyến. Chốt 19 trước khi đưa thay đổi mới qua 20. Có thể phát hành một phần độc lập nếu đã làm đủ kiểm tra tương ứng và phần dở chưa được bật.
5. **Sau phát hành** · Trong 24 giờ kiểm tra trang, cache cũ và phản hồi lỗi. Sau 7 ngày tổng hợp vấn đề tự nguyện theo nhóm, xếp lại ưu tiên. Không cài công cụ theo dõi hành vi mặc định.

## Cách đánh giá hiệu quả học tập

Dùng bản hiện hành và bản thử với hai bài tương đương, đảo thứ tự cho các lượt thử. Cho học sinh tự thao tác trước khi hướng dẫn. Chỉ ghi tổng số lượt, không lưu tên, ảnh khuôn mặt, mã học sinh, mã nguồn cá nhân hay bản ghi phiên. Nếu chưa có người thử, ghi chưa xác minh.

| Kịch bản tự nguyện | Mục tiêu thử nghiệm, chưa phải số đo |
|---|---|
| Tìm một bài từ lớp và số trang đã xác minh | Ít nhất 4/5 lượt tự tìm được trong 60 giây |
| Sửa một dự đoán sai và giải thích với ví dụ mới | Ít nhất 4/5 lượt nêu đúng nguyên nhân, không cần mở đáp án |
| Quay lại sau khi đóng trình duyệt | Tối đa hai thao tác từ trang chủ tới bài đang học |
| Hoàn thành bài đã tải khi mất mạng | Mọi ca trong ma trận bắt buộc đều giữ được bài làm |
| Giao bài và nhập kết quả bằng tệp | Giáo viên hoàn thành trên hai máy thử, không lộ dữ liệu riêng |

Nếu thời gian giảm nhưng số lượt hiểu đúng cũng giảm, xem lại gợi ý và nhịp chuyển. Mẫu nhỏ chỉ dùng để phát hiện vướng mắc. Không suy rộng thành kết quả học tập toàn trường.

## Sau mốc 20

Chỉ thử từng ý khi có bằng chứng về nhu cầu. Nếu nhiều học sinh mất dấu khi tua, thử so sánh hai trạng thái cạnh nhau. Nếu dùng chung máy gây nhầm dữ liệu, thử phiên tạm tự dọn khi người dùng xác nhận kết thúc. Nếu giáo viên cần in, thử phiếu giấy có mã bài và bản đáp án riêng. Mỗi thử nghiệm cần tiêu chí dừng và cách gỡ. Không thêm đăng nhập, đồng bộ máy chủ, quảng cáo, xếp hạng công khai hoặc cơ chế gây sợ mất chuỗi.
