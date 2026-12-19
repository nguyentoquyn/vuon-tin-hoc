# Ngôn ngữ giao diện Vườn Tin Học

Tham khảo [How to de-slopify your designs](https://uxdesign.cc/how-to-de-slopify-your-designs-4c40c57c1dc9). Khi thêm giao diện, bắt đầu bằng việc học sinh cần làm và đọc lại màn hình với dữ liệu thật. Giữ hình ảnh, câu chữ và hình thức tương tác riêng của Vườn Tin Học.

## Quyết định thiết kế

- **Đầu trang** · Dấu mầm cây mọc từ ký hiệu mã. Dành màu nhấn cho vị trí hiện tại. Tìm nhanh là công cụ thường trực. Các lựa chọn phụ nằm trong Khám phá.
- **Trang chủ** · Học sinh mới thử so sánh hai số. Mầm cây cao theo giá trị, khung cảnh ruộng bậc thang nằm sau các cột. Khi thiết kế thêm hình, thử cả giá trị thấp nhất và cao nhất. Không đặt thông tin bắt buộc bên trong hình trang trí. Đường vào lớp và SGK phải còn trong tầm nhìn ở chiều cao 844 px.
- **Thư viện** · Một hàng tab lọc, một vùng kết quả. Phân tách học liệu bằng khoảng cách và đường kẻ. Nếu thêm một loại học liệu, kiểm tra cả chế độ danh sách, tên dài và đánh dấu bằng bàn phím.
- **Theo lớp** · Cấp học dùng ký hiệu pixel và màu riêng. Chủ đề là mục lục có thể mở. Không biến từng dòng thành một bảng quảng bá.
- **Bài học và phiếu ôn** · Đặt phần tóm tắt và hành động học trong luồng đọc. Dụng cụ của người dạy và lưu offline ở bên phải trên desktop, nối tiếp nội dung trên màn hình hẹp. Kiểm tra khi mở bộ đếm giờ, in và trình chiếu.
- **Mô phỏng và Xưởng Bíp** · Hình xem trước phải mô tả thao tác hoặc dữ liệu thật. Chỉ dùng hiệu ứng nổi cho vật có thể thao tác. Giữ đường dùng thay thế bằng phím và giảm chuyển động.

## Trước khi bàn giao

Từ thư mục gốc, chạy npm run build rồi node scripts/drag-qa/garden-edition.cjs. Xem ảnh trong .astro/garden-edition. Đối chiếu hai nền, dấu tiếng Việt, khoảng cách các dòng và độ tương phản sau khi gỡ nền. Chạy lại accessibility.cjs --both, home05.cjs, business-intro.cjs, keyboard.cjs và classroom.cjs trong scripts/drag-qa.

Biến dùng chung nằm tại src/styles/system.css. Bố cục học tập nằm ở garden-edition.css, trang chủ ở home.css, Xưởng Bíp ở workshop-edition.css. Khi tinh chỉnh một nhóm, giữ nguyên mã học liệu, dữ liệu đã lưu và đường dẫn đã chia sẻ.

## Đợt 2 · Studio, thi và máy chơi

| Nơi thực hành | Ưu tiên khi mở | Điểm cần giữ khi sửa |
|---|---|---|
| Python | Mã và đầu ra nằm cùng bàn làm việc | Ctrl hoặc ⌘ + Enter chỉ chạy trong ô mã của Sân chơi. Giữ tự thụt dòng và phím lưu dự án. |
| Web | Tệp đang sửa và bản xem trước | Kiểm tra số dòng sau khi cuộn và đổi thẻ HTML, CSS, JavaScript. |
| SQL | Lược đồ bảng và kết quả truy vấn | Chọn bảng để lấy câu truy vấn 10 dòng mẫu. Phải xác nhận trước khi thay mã đã chỉnh. |
| Logic | Trạng thái đầu vào, biểu thức và tín hiệu ra | Đảo từng bit, kiểm tra cả nhãn đọc lên. |
| Data | Bảng số liệu và biểu đồ | Thử đường trung bình với cả giá trị âm và dương. |
| HSG, ICPC | Thời lượng, số bài, độ khó và cách tính điểm | Thử bộ lọc trên điện thoại, nộp bài, hết giờ, tải lại và xem báo cáo. |
| Tốt nghiệp | Đề đang chọn, hướng ICT hoặc CS, phiếu làm bài | Kiểm tra chuyển giữa các nhóm đề, đánh dấu câu, thông báo thời gian và giải thích sau khi nộp. |
| Arcade | Bản đồ robot, dãy tìm kiếm, dòng lỗi, cặp màn hình và thanh ghi bit | Giữ thao tác chạm thay kéo, hoàn tác, phản hồi và hướng dẫn của Bíp. |
| Đấu trường | Hình máy, nhiệm vụ và vùng thao tác | Bản đồ biểu tượng trong MachineMark.tsx phải phủ đủ mã máy. Nền bàn chơi tối được giữ ở cả hai giao diện. |

### Chạy lại trên dist

Chạy các tệp dưới đây bằng Node từ thư mục gốc. Bộ kiểm tra bố cục không thay thế kiểm tra lời giải và thao tác của người chơi.

```sh
node scripts/drag-qa/garden-edition.cjs --workspaces
node scripts/drag-qa/layout-sweep.cjs
node scripts/drag-qa/python-studio.cjs
node scripts/drag-qa/web-studio.cjs
node scripts/drag-qa/sql-studio.cjs
node scripts/drag-qa/logic-data.cjs
node scripts/drag-qa/vt10.cjs
node scripts/drag-qa/vt14.cjs
node scripts/drag-qa/graduation.cjs
node scripts/drag-qa/accessibility.cjs --both
node scripts/drag-qa/perf08.cjs
```

## Đợt 3 · Quan sát một thuật toán đang chạy

Mỗi mô phỏng đặt một câu hỏi ngay cạnh mã giả. Câu hỏi gắn với slug, còn số liệu lấy từ khung hiện tại và khung liền trước trong cùng lần chạy. Tua ngược hay thay bộ dữ liệu đều phải cho cùng kết quả như đi từng bước.

- NetworkLens theo dõi đỉnh, cạnh, hàng đợi, ngăn xếp và ô của cấu trúc dữ liệu.
- PatternLens cho thấy quan hệ giữa các ô, phép tính hoặc đoạn dữ liệu quanh vị trí đang xét.
- SequenceLens đánh dấu phạm vi, vị trí so sánh và trạng thái của dãy, chuỗi hoặc lịch công việc.

Các chấm dưới mỗi dòng mã giả nằm trên cùng một trục thời gian. Chọn dòng để đến lần thực hiện tiếp theo, sau lần cuối sẽ quay về lần đầu. Chế độ giấu kết quả tắt các dấu mốc, nhảy dòng và tên bước trên thanh tua. Khi khung có đáp án, cả câu hỏi lẫn hình minh họa phụ đều được ẩn.

Khi thêm thuật toán, bổ sung câu hỏi trong nhóm tương ứng và kiểm tra các dữ liệu mẫu. Sau khi build, chạy các lệnh sau để kiểm tra câu hỏi trùng hoặc thiếu, nhảy dòng, tua về hai đầu, bố cục, bàn phím và offline.

```sh
node scripts/drag-qa/layout-sweep.cjs --labs
node scripts/drag-qa/vt07.cjs
node scripts/drag-qa/keyboard.cjs
```

## Đợt 4 · Tra cứu, đọc và thực hành

- Thư viện ghép các học liệu theo liên kết bài học trong danh mục. Khi lọc theo loại, dùng dòng “Cùng bài” để chuyển sang phiếu hoặc mô phỏng liên quan. Giữ chỉ mục của nhóm đồng bộ với thứ tự dữ liệu đóng gói.
- Trang đọc dùng các tiêu đề sẵn có để đánh số và báo vị trí. Giữ nguyên văn bản gốc trong bài để không làm lệch mốc tô màu và ghi chú. Trên điện thoại, mở “Dạy học và chia sẻ” để dùng bộ đếm, QR hoặc thêm vào tiết học.
- Phiếu tra cứu dùng số mục ở lề. Với phiếu thực hành, SheetTools nhận diện dòng trống ở cuối câu hỏi và các ô trống trong bảng có cột “Lần thử”. Câu trả lời chỉ nằm trên trang hiện tại. Khi in, nội dung văn bản thay ô nhập để giữ cả các dòng nằm ngoài vùng cuộn. Không lưu câu trả lời vào bản offline hoặc máy chủ.
- SGK đánh dấu bài hiện tại trên dải chương. Tiến độ chỉ tính các bài có học liệu. Liên kết tiếp tục từ trang Theo lớp dùng vị trí đã lưu trên thiết bị.

Kiểm tra bản build bằng các lệnh sau. Khi thử in trên máy thật, kiểm tra xuống trang với câu trả lời dài và kiểm tra bản trống khi chưa điền.

```sh
node scripts/drag-qa/folio.cjs
node scripts/drag-qa/vt05.cjs
node scripts/drag-qa/vt06.cjs
node scripts/drag-qa/sgk.cjs
node scripts/drag-qa/classroom.cjs
node scripts/drag-qa/garden-edition.cjs
node scripts/drag-qa/accessibility.cjs --both
```

## Đợt 5 · Góc học tập, sổ ôn, vườn cây và huy hiệu

- Góc học tập ưu tiên bài thi đang mở, phiên ôn trong ngày rồi đến lộ trình. Số huy hiệu được tính bằng cùng quy tắc với bộ sưu tập. Trạng thái tưới cây dựa trên ngày địa phương. Không cần bật thống kê dùng thử.
- Khi sổ trống, giới thiệu cách tạo thẻ từ bài học. Khi có thẻ, thay phần giới thiệu bằng sổ ôn. Giữ riêng phần trích ghi chú cho lúc học sinh bắt đầu ôn. Trên màn hình hẹp, kiểm tra sách và nhân vật Bíp không che lời gợi ý.
- Vườn cây ghép từng ngày trong bảy ngày qua với một bông hoa. Nhật ký có cả nhãn ngày và trạng thái để đọc khi không nhìn được hình.
- Sáu hạt trên huy hiệu tương ứng sáu bài của chuyên đề. Liên kết học tiếp ưu tiên chuyên đề đã bắt đầu và gần lên hạng nhất. Không thay đổi mốc Đồng, Bạc, Vàng.

Sau khi build, dùng các lệnh sau để kiểm tra hai trạng thái của sổ, lịch ôn, liên kết bài tiếp theo, tưới cây ở nhiều thẻ trình duyệt và khôi phục dữ liệu.

```sh
node scripts/drag-qa/study-edition.cjs
node scripts/drag-qa/study.cjs
node scripts/drag-qa/vt13.cjs
node scripts/drag-qa/daily-recall.cjs
node scripts/drag-qa/weekly-plan.cjs
node scripts/drag-qa/weekly-report.cjs
node scripts/drag-qa/pin-cards.cjs
node scripts/drag-qa/bip02.cjs
```

## Đợt 6 · Chuẩn bị bài, đứng lớp và chữa bài

- Góc giáo viên minh họa từng tiết bằng dãy tìm kiếm, vòng lặp hoặc cổng logic. “Chiếu từng câu” lấy đề và câu hỏi trực tiếp từ phiếu học sinh. Đáp án dành cho giáo viên nằm ngoài hộp trình chiếu. Dùng phím trái, phải và Escape khi đứng lớp.
- Bàn soạn tính lại các mốc phút khi thêm, đổi chỗ hoặc chỉnh thời lượng. Khi chiếu, chọn trực tiếp hoạt động hoặc câu hỏi. Việc đổi trang tạm dừng đồng hồ của hoạt động cũ và che lời giải.
- Khi chiếu bài đọc, dùng danh sách chuyển mục và vòng đếm giờ. Trong hộp chia sẻ, phóng to QR để lớp quét. Máy học sinh cần truy cập được địa chỉ đó hoặc đã tải tài nguyên phù hợp.
- Phiếu cuối tiết hiển thị lựa chọn theo số câu. Nhận bài bằng tệp hoặc mã, xem phân bố điểm rồi mở câu cần chữa. Mã học sinh là mã tự khai. Chỉ mở danh sách chi tiết khi phù hợp. CSV theo câu dùng cho báo cáo tổng hợp, CSV lớp có mã học sinh.
- Các thay đổi dùng dữ liệu trên thiết bị và giữ nguyên định dạng tệp trao đổi. Không có đồng bộ hay nhận bài trực tuyến tự động.

Kiểm tra sau khi build bằng các lệnh sau.

```sh
node scripts/drag-qa/teacher-demos.cjs
node scripts/drag-qa/teacher08.cjs
node scripts/drag-qa/classroom.cjs
node scripts/drag-qa/assignments.cjs
node scripts/drag-qa/print-pilot.cjs
node scripts/drag-qa/accessibility.cjs --both
```

## Đợt 7 · Chuẩn bị học ngoại tuyến

- Kho ngoại tuyến ưu tiên mở lại bản lưu, sau đó là bảng gói học, trang lẻ và lối tắt thực hành. Số trang đã giữ tách khỏi số trang gần đây. Dùng “Giữ lại” cho bài học và cheatsheet trong danh sách gần đây. Chỉ báo thành công khi service worker xác nhận đã lưu trang và tài nguyên đọc.
- Dung lượng đầy đủ của gói học có thể lớn hơn lượng cần tải nhờ các tệp dùng chung. Mỗi đảo Game có bản riêng của phần ứng dụng dùng để chạy Game. Kích thước hiển thị tính từ danh mục phát hành, có thể khác dung lượng truyền qua mạng.
- Hướng dẫn cài đặt ưu tiên thiết bị đang dùng. Cài PWA và tải học liệu là hai thao tác riêng. Kiểm tra cài từ trình duyệt, mở lại bằng biểu tượng rồi ngắt mạng trên máy thật trước khi phát hành.
- Tệp sao lưu ở Góc học tập bao gồm dữ liệu học tập và tiến độ Game. Tệp xuất trong Xưởng Bíp dành riêng cho Game. Dùng phần xem trước để đối chiếu dữ liệu sẽ thêm, thay và xóa. Các gói học ngoại tuyến cần tải lại trên máy mới.

Chạy sau khi build bằng các lệnh sau. Kiểm tra PWA trong hosting08 sử dụng máy chủ cục bộ. Sự kiện cài đặt trong shelf-edition được mô phỏng.

```sh
node scripts/drag-qa/shelf-edition.cjs
node scripts/drag-qa/study.cjs
node scripts/drag-qa/vt16.cjs
node scripts/drag-qa/journey07.cjs offline
node scripts/drag-qa/vt08.cjs
node scripts/drag-qa/hosting08.cjs
node scripts/drag-qa/accessibility.cjs --both
```
