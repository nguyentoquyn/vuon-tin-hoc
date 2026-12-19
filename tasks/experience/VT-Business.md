# VT-Business · Kiểm chứng giá trị

**Câu hỏi của vòng đầu** · Khi được dùng miễn phí một tiết tương tác trọn vẹn, giáo viên có tiết kiệm thời gian, học sinh có chủ động tham gia và giáo viên có muốn dạy lại không?

| Phiếu | Kết quả trong bản dựng cục bộ |
|---|---|
| VT-B01 | Vườn Tin Học · Học Tin học bằng cách tự tay làm. Dùng tên miền thử nghiệm hiện hữu khi phát hành. Theo quyết định của chủ dự án, để trống SITE_URL và giữ noindex. Không công bố email, liên kết thanh toán hay tên miền chưa sở hữu. |
| VT-B02 | Góc học tập → Thống kê dùng thử. Mặc định tắt. Bật riêng trên từng trình duyệt, xóa khi tắt hoặc khi dọn lịch sử. |
| VT-B03 | Trang chủ → Xếp mầm cùng Bíp. Sáu lần so sánh, gợi ý khi chọn sai, chuyển sang mô phỏng sắp xếp. Tự thu gọn khi quay lại. |
| VT-B04 | Trang chủ → Dạy học → Tiết mẫu. Có trong menu Khám phá, tìm nhanh và chân trang. |
| VT-B05 | /giao-vien/ · Ba tiết 45 phút, hướng dẫn khi không có máy, chế độ in giáo án và phiếu riêng, mở bản mẫu trong bàn soạn. |
| VT-B06 | [Kịch bản 14 ngày](../../docs/business-pilot.md) và công cụ tổng hợp đã sẵn sàng. Chưa tuyển hoặc khảo sát giáo viên. |
| VT-B07 | /dong-hanh/ · Chia sẻ tiết mẫu bằng QR, sao chép liên kết, góp ý sau giờ dạy. Không nhận tiền ở giai đoạn này. |

## Cách đọc số liệu

Trước buổi thử tự nguyện, mở /goc-hoc-tap/#thong-ke và bật bộ đếm nếu muốn. Mở lại trang chủ và bung mục Xếp mầm nếu đã dùng trình duyệt này. Sau buổi thử, xem lịch hoặc tải số tổng hợp. Bộ đếm giữ tối đa 28 ngày lịch theo đồng hồ máy, dọn bản ghi cũ khi có hoạt động mới. Không có mã định danh, URL, đầu vào, đáp án hay nội dung đã nhập trong tệp tổng hợp. Không tự truyền số liệu lên máy chủ, không đưa tùy chọn này vào bản sao học tập.

- Mở trang tính cả tải lại, bỏ qua khung nhúng. Một lần chơi lại có thể là một lượt bắt đầu mới. Đấu trường đếm lần nộp và số lần đúng. Mở mẫu đo nhấn liên kết sang bàn soạn, chiếu nhiệm vụ đo lần mở trình chiếu. Xuất phiếu đếm cả sao chép thành công và yêu cầu tải tệp.
- Không suy ra người dùng duy nhất, tỷ lệ quay lại toàn website hoặc doanh thu từ các số đếm. Thiết bị dùng chung có thể gộp nhiều người. Lượt xuất không chứng minh đã nhận được phiếu.
- Phiếu phản hồi và thống kê là hai tệp khác nhau. Chỉ đưa phiếu sau giờ dạy vào lệnh tổng hợp. Người điều phối đối chiếu mỗi phiếu với một lượt dạy, không đưa dữ liệu thật vào Git. Tệp hỏng hoặc chứa trường lạ bị bỏ qua, mã thoát 2 nếu vẫn có phiếu hợp lệ. Không có phiếu hợp lệ trả mã 1.

## Kiểm tra và bàn giao

Chạy từ thư mục gốc với Node của dự án và Chrome. Sau khi cài đặt PWA, hai trang mới có trong bộ nhớ đệm khởi động. Muốn chạy bài thực hành liên kết khi mất mạng, chuẩn bị gói theo lớp và bộ chạy Python riêng. Máy nhận QR cũng cần chuẩn bị trước.

```sh
npm run check
npm test
npm run build
node scripts/drag-qa/home05.cjs
node scripts/drag-qa/business-intro.cjs
node scripts/drag-qa/teacher-demos.cjs
node scripts/drag-qa/business-pilot.cjs
node scripts/drag-qa/print-pilot.cjs
node scripts/drag-qa/accessibility.cjs --both
node scripts/drag-qa/perf08.cjs --median
```

Lệnh print-pilot tạo hai tệp A4 vào output/pdf từ cùng bố cục in trên web. Chỉ phát phiếu học sinh cho lớp. Bộ kiểm thử dùng phiếu giả lập, không đưa kết quả đó vào báo cáo dạy thử. Trước khi gửi liên kết mời, xác minh phiên bản đã triển khai và thử truy cập từ máy khác. Chưa chuyển sang mở bán.
