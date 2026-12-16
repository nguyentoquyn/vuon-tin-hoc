# Xây lại khu Game Vườn Tin Học

Đề xuất của đợt 17. Phạm vi gồm toàn bộ trải nghiệm từ lúc mở Xưởng Bíp đến khi quay lại ôn một lỗi cũ. Đợt này chỉ lập kế hoạch. Các màn, đường dẫn và bản lưu đang chạy vẫn giữ nguyên.

## Mục tiêu sử dụng

- Học sinh mới có thể bắt đầu một lượt từ Xưởng bằng một lần chạm sau khi chọn cấp học. Học sinh quay lại thấy đúng màn đang dở trước các gợi ý khác.
- Giáo viên có thể sao chép địa chỉ một thử thách, mở trên máy chiếu và cho cả lớp dự đoán trước khi chạy. Liên kết chỉ mang định danh bài, không mang đáp án hay hồ sơ.
- Mỗi lượt làm rõ ba điều. Đích cần đạt là gì? Bước nào tạo ra kết quả vừa thấy? Có thể thử cách nào tiếp theo?
- Học sinh vẫn luyện tập khi hết lượt thưởng. Không yêu cầu đăng nhập, không dùng bảng xếp hạng công khai.

## Bản đồ màn hình

| Địa chỉ hiện có | Bố cục đề xuất | Hành động chính |
| --- | --- | --- |
| `/game/` | Xưởng Bíp có thẻ nhiệm vụ lớn, ba nút cấp học và hình xem trước đúng loại bài. Bên dưới là ôn đến hạn, hành trình và Arcade. Thu gọn thành tích, thử Python và sao lưu. | Vào màn hoặc Chơi tiếp |
| `/game/quan-dao/` | Bản đồ ba đảo dùng chung dữ liệu với danh sách màn. Mỗi đảo có kỹ năng, tiến độ, điều kiện mở khóa và trạng thái gói tải. Trên điện thoại mở sẵn đảo đang học. | Đến màn chưa qua đầu tiên |
| `/game/arcade/?may=…` | Dải năm máy có tên và biểu tượng. Chọn máy thay đổi đề mẫu, thời lượng dự kiến nếu có dữ liệu và cấp học tương thích. Đưa phần ôn vào khối có thể mở bằng liên kết riêng. | Chơi thử hoặc xem Bíp làm mẫu |
| `/game/arcade/#lich-on` | Mở lịch và đưa tiêu điểm tới danh sách. Nhóm đến hạn trước, nhóm sắp tới sau. Giải thích vì sao kỹ năng xuất hiện và dẫn tới bài liên quan. | Ôn ngay |
| `/game/choi/?dao=…&che-do=…&man=…` | Thanh quay lại, đề ngắn, sân chơi, vùng thao tác và phản hồi. Toàn bộ lượt từ lúc dự đoán đến kết quả dùng cùng địa chỉ. | Chạy thử, sửa hoặc sang lượt tiếp |

Giữ cài đặt trong hộp thoại. Khi đóng, trả tiêu điểm cho nút đã mở. Cho phép sao lưu, so sánh trước khi nhập, đổi âm thanh và đi thẳng tới gói từng đảo. Trên điện thoại, đặt thao tác chính ngoài vùng bị bàn phím che.

## Ba hành trình phải dựng mẫu trước

1. **Lần đầu**. Chọn Tiểu học → Xếp đường đi → chạm hai thẻ → Chạy thử → thấy Bíp dừng sai ô → đổi thứ tự → chạy lại → nhận giải thích. Trở về đảo phải thấy trạng thái đã cập nhật. Giữ bản nháp sau khi sai, cho phép hoàn tác và dùng nút lên xuống thay kéo thả.
2. **Ôn tập THPT**. Mở máy Tìm lỗi → chọn lệnh → chạy từng bước → đối chiếu dòng sai → xem giải thích → mở bài học hoặc cheatsheet → quay lại đúng lượt. Kiểm tra lịch ôn theo ngày địa phương với các mốc 1, 3, 7, 14 ngày. Mở lại cùng một URL ôn không được cấp hai lần thưởng.
3. **Trên lớp khi mất mạng**. Tải gói THCS → mở lại ứng dụng ngoại tuyến → chọn Dò bước → dự đoán kết quả trước khi chạy → tạm dừng giữa lượt → tải lại → tiếp tục. Nếu thiếu gói, nêu rõ gói còn thiếu và cho mở đảo đã tải. Không hứa chạy được Python khi thiếu bộ thực thi.

## Hình ảnh và tương tác

Giữ nền tối của Xưởng, chữ Bricolage Grotesque và Source Sans 3. Dùng xanh bạc hà cho thao tác chính, vàng cho gợi ý, xanh lam cho dữ liệu và tím cho ôn tập. Biểu tượng và văn bản luôn đi cùng màu. Bíp chỉ phản ứng khi có thay đổi đáng kể. Lời thoại ngắn, vui, không chê học sinh.

| Máy | Minh họa và phản hồi đặc trưng |
| --- | --- |
| Xếp lệnh | Bíp đi trên lưới có cờ, thẻ đang chạy sáng đồng thời với ô tương ứng. Khi sai, chỉ ra lần rẽ đầu tiên lệch hướng nếu xác định được. |
| Dò bước | Tạm dừng dãy số hoặc bản đồ ngay trước bước cần đoán. Sau khi chọn, cho thấy phạm vi vừa loại và lý do. |
| Tìm lỗi | Đánh số dòng, so sánh giá trị trước và sau lệnh. Cho học sinh đổi lệnh tại chỗ và chạy lại. |
| In mẫu | Màn hình trắng viền đen bo tròn theo yêu cầu chủ dự án. Đặt đầu ra mẫu cạnh kết quả trên desktop, xếp dọc trên điện thoại. Đánh dấu ký tự khác đầu tiên, có nút hiện khoảng trắng. Bíp đeo kính khi sai và mỉm cười khi đúng. |
| Cộng bit | Đèn bit có nhãn 0 hoặc 1, cho thấy số nhớ chuyển từng cột và cờ tràn. |

Đồng hồ đếm thời gian làm bài chỉ là thông tin, có thể ẩn. Tạm dừng khi ẩn trang hoặc mở trợ giúp. Nếu sau này có chế độ tính giờ thi đấu, tách thành lựa chọn riêng. Không thay điều kiện đạt của lượt luyện.

Trên màn hình 360 × 740, ưu tiên đề và vật thể cần thao tác. Thanh lệnh dưới không được che ô cuối. Ở chế độ ngang thấp, đặt bảng lệnh bên cạnh nếu đủ chỗ và bỏ thanh dính khi cần. Mục tiêu chạm tối thiểu 44 px. Mọi máy phải chơi được bằng bàn phím, có thông báo kết quả bằng chữ. Với `data-lite` hoặc giảm chuyển động, hiển thị trạng thái từng bước, bỏ hiệu ứng trang trí lặp.

## Giữ tương thích khi thay giao diện

- **Điều hướng**. Dùng `src/lib/game/model.ts` làm nguồn cho `GAME_PATHS`, `playUrl` và `readPlayRequest`. Giữ cả năm chế độ `hanh-trinh`, `arcade`, `luyen`, `thuong`, `on-loi`. Kiểm tra cả `bai=moi`, `#lich-on`, các mốc cấp học và `#goi-…`. Bốn liên kết cũ `/tro-choi/{xep-lenh,doan-buoc,tim-loi,dung-man-hinh}/` tiếp tục dùng `LEGACY_GAME_BAND`. Xác minh màn thực sự thuộc cấp học sau khi phân tích URL. Đường dẫn sai đưa về lựa chọn hợp lệ, không tự tạo lượt.
- **Kết xuất**. Giữ các trang Astro trong `src/pages/game/` và các điểm vào tách theo màn của `GamePage.astro`. Hợp nhất cách đọc URL khi mở trực tiếp, chuyển nội bộ và dùng Back/Forward. Đảm bảo quay lại khôi phục máy, vị trí cuộn và focus sau khi tải mô-đun. Tải bảng chơi khi cần, không đưa dữ liệu cả ba đảo vào trang đầu.
- **Luật chơi**. Giữ `progress.ts` và `rules.ts` làm nguồn quyết định. Tách phần hiển thị khỏi việc chấm, cộng thưởng và ghi hồ sơ. Chặn gửi hai lần khi bấm nhanh hoặc khi đang phát lại. Dùng mã kỹ năng, mã màn và nguồn học liệu hiện có. Chỉ hiển thị liên kết đối chiếu đã kiểm chứng.
- **Hồ sơ**. Giữ `vuon-tin-game-v1`, `profileStore.ts`, `storage.ts` và định dạng xuất JSON. Đợi xác thực trước khi cho ghi. Không ghi đè khi dữ liệu lỗi, thiếu bộ xác thực hoặc bộ nhớ bị chặn. Nếu phải đổi định dạng, ghi thử sang khóa mới, đọc lại để xác minh và giữ nguyên v1 cho đến khi hoàn tất thử nghiệm quay lui. Kiểm tra đồng thời hai tab và trường hợp khôi phục từ bộ nhớ lịch sử trình duyệt.
- **Ngoại tuyến**. Giữ phạm vi `/game/`, `public/game/sw.js`, manifest, `/game/goi/{band}.json` và danh mục do `scripts/game-offline.mjs` tạo. Nếu thêm URL mới, cập nhật cùng lúc trang tĩnh, danh sách `PAGES`, danh mục gói và `scripts/check-dist.mjs`. Kiểm tra mô-đun tải trễ, hình và phông trong gói. Cập nhật bị ngắt phải giữ gói cũ dùng được. Không xóa bộ nhớ đệm của thư viện chung.

## Thứ tự triển khai và nghiệm thu

| Việc | Phụ thuộc | Kết quả kiểm chứng được |
| --- | --- | --- |
| G01 · Chốt đường chuẩn | — | Chụp bốn màn, đo dung lượng tải lạnh và thời gian tới thao tác đầu. Tạo hồ sơ mẫu gồm người mới, đang chơi, sai, đã qua và lỗi dữ liệu. |
| G02 · Khung và điều hướng | G01 | Thanh điều hướng, hộp thoại, nút dùng chung, trạng thái chờ và lỗi. URL cũ, tải lại và Back/Forward qua kiểm thử. |
| G03 · Xưởng và Quần đảo | G02 | Luồng chọn cấp học, tiếp tục và mở khóa chạy với hồ sơ mẫu. Bản đồ và danh sách cho cùng kết quả. |
| G04 · Arcade và lịch ôn | G02 | Chuyển năm máy bằng chạm và phím, mở lịch bằng liên kết trực tiếp, kiểm tra ngày đến hạn và trạng thái rỗng. |
| G05 · Sân chơi mẫu | G02 | Hoàn thiện Xếp lệnh và In mẫu trước. Chạy trọn lượt sai, sửa, đúng, phát lại và thoát giữa chừng trên màn hình hẹp. |
| G06 · Ba máy còn lại | G05 | Dò bước, Tìm lỗi và Cộng bit dùng chung thanh thao tác. Kết quả chấm khớp bộ kiểm thử cũ. |
| G07 · Ghép luồng | G03–G06 | Hoàn thiện liên kết học liệu, sao lưu, cài đặt và các gói ngoại tuyến. Chạy cả ba hành trình trên bản build. |
| G08 · Phát hành | G07 | So sánh với G01, kiểm tra nâng cấp từ bản cũ và quay lui. Chỉ thay mặc định sau khi vượt các điều kiện bên dưới. |

G03, G04 và G05 có thể làm song song sau khi chốt giao diện dùng chung. Chỉ một nhóm sửa cơ chế lưu và cấu hình service worker ở G07.

### Điều kiện phát hành

- `npm test`, `npm run check` và `npm run build` đều đạt. Mở rộng `tests/game.test.ts` và `tests/game-profile.test.ts` cho các trường hợp chuyển trạng thái và khôi phục. Đối chiếu đủ 5 máy với từng cấp học được hỗ trợ.
- Kiểm tra tại 320, 360, 768, 1024 và 1440 px, màn hình ngang thấp, zoom 200%, thao tác chạm và bàn phím. Chạy Chrome, Firefox, WebKit. Ghi riêng kết quả kiểm tra Android và Safari thật khi có thiết bị.
- Đo ba lần với cùng bản build tĩnh, bộ nhớ đệm trống, CPU chậm 6 lần và màn hình 360 px. So trung vị với G01. Mục tiêu đề xuất là dung lượng mở Xưởng không tăng quá 5%, không có hoạt ảnh vô hạn khi để yên trên máy yếu và không tràn ngang toàn trang.
- Không mất lượt, không thưởng trùng, không ghi đè bản sao lỗi. Mở từng gói khi mất mạng sau khi khởi động lại. Nếu có lỗi dữ liệu hoặc ngoại tuyến, quay lại bản triển khai trước và giữ nguyên hồ sơ.
