# Kiểm tra kéo thả trong phòng mô phỏng

Chạy từ thư mục gốc với Chrome đã cài và Node.js dùng cho dự án.

```sh
npm run build
npm install --prefix scripts/drag-qa --no-save --package-lock=false playwright-core@1.66.0
node scripts/drag-qa/run.cjs
```

Bộ này kiểm tra 156 mô phỏng còn lại sau đợt thử 12 trình chỉnh sửa đại diện và 7 mô phỏng sắp xếp. Danh sách loại trừ nằm trong `run.cjs`. Cần cập nhật số lượng dự kiến khi thêm mô phỏng.

Mỗi trang dùng dữ liệu ban đầu, một cử chỉ kéo hợp lệ và một lần hoàn tác. Chrome chạy không giao diện, dùng chuột ở 1440 × 960 và sự kiện chạm qua CDP ở 360 × 800 và 820 × 1100. Máy chủ tạm chỉ nghe trên localhost và phục vụ bản dựng trong `dist`.

Kết quả ở `.astro/drag-qa.json` gồm mã bài, chiều rộng, tọa độ bắt đầu và kết thúc, cờ `preview` nếu đo được thẻ nổi và thông báo lỗi nếu có. Đường nối đồ thị, thanh trượt và một số vùng vẽ trực tiếp không có thẻ nổi. Khi thả, đầu vào phải thay đổi và thẻ nổi phải biến mất. Sau hoàn tác, đầu vào phải khớp chính xác với dữ liệu ban đầu.

Bộ thử không xác nhận đáp án thuật toán, mọi tổ hợp dữ liệu, tốc độ khung hình hay hành vi trên thiết bị vật lý.

## Đo nhịp khung hình

Dùng cùng bản dựng, Chrome và Playwright như trên. Chạy từng lệnh riêng, tránh chạy tác vụ nặng song song với phép đo.

```sh
node scripts/drag-qa/fps.cjs sample fpsbase
node scripts/drag-qa/fps.cjs all fpsall
node scripts/drag-qa/fps.cjs repeat fpsrepeat bfs 0-1-bfs 0-1-bfs 0-1-bfs
```

Lệnh đầu đo 12 mẫu trên bản dựng trước khi tối ưu. Để so sánh hai phiên bản, dựng lại bản mới trước lệnh thứ hai. Lệnh cuối cho phép lặp lại một số bài theo thứ tự đã chỉ định. Các tệp JSON trong `.astro` được ghi đè theo tên ở đối số thứ hai.

Chrome headless chạy từng bài nối tiếp ở 360 × 800. Sau khi trang sẵn sàng, CDP làm chậm CPU 4 lần. Mỗi bài nhận một lần chạm, 16 lần di chuyển và nhấc tay. Đo đến 90 ms sau khi thả, kiểm tra đầu vào đã thay đổi, cuộn đến thanh chạy rồi đo 780 ms đầu khi chạy ở tốc độ 4×. Giá trị steps cho biết số bước đã chạy.

FPS là số khoảng giữa các callback requestAnimationFrame chia cho thời gian đo tính bằng giây. Hai pha được đo riêng. Trường slow đếm khoảng dài hơn 33,5 ms, max là khoảng dài nhất tính bằng ms. Phép đo gồm cả thời gian chờ giữa các bước. Nó không đo số khung hình GPU thực sự xuất ra màn hình, tải trang hay tốc độ trên điện thoại vật lý. Lượt đầu có thể chịu thêm chi phí khởi động. Các cột before trong docs/simulation-fps.csv chỉ có số liệu ở 12 bài mẫu.

## Đấu trường thuật toán

Sau khi dựng web và cài Playwright như hướng dẫn ở đầu tệp, chạy từ thư mục gốc. Nên chạy lần lượt để tránh tranh tài nguyên trình duyệt.

```sh
node scripts/drag-qa/tray.cjs
node scripts/drag-qa/cable.cjs
node scripts/drag-qa/arena-paths.cjs
node scripts/drag-qa/arena-report.cjs
```

Bộ kiểm tra dùng Chrome headless, chuột ở 1440 × 960 và sự kiện chạm qua CDP ở 360 × 800 và 820 × 1100. Mỗi trường hợp dùng dữ liệu ban đầu của màn.

- `tray` kiểm tra 201 màn có khay. Kéo lựa chọn tới khay trên điện thoại và desktop, kéo từ khay tới lựa chọn trên tablet. Kiểm tra đúng một lượt, nhãn kéo biến mất, trang không tràn ngang và hoàn tác được.
- `cable` kiểm tra 132 màn nối dây. Thử các điểm đích đến khi được chấp nhận, đo vị trí đầu dây và đối chiếu bảng trước khi kéo, sau khi thả và sau hoàn tác.
- `path` kiểm tra 10 màn Vườn sao và Cửa sổ trượt, gồm hủy, vuốt nhanh, hoàn tác và nộp lời giải. Năm màn Vườn sao cũng được kiểm tra ở nhóm khay.

Báo cáo đọc ba tệp JSON được tạo trong `.astro`. Chỉ xuất `docs/arena-drag.csv` khi đủ 338 màn của 83 máy, mỗi màn đều đạt trên ba kích thước. Các thử nghiệm khay và dây xác nhận một nước đi hợp lệ theo giao diện, không kiểm chứng tất cả đáp án hay mọi đường đi. Các phép thử không thay thế kiểm tra trên phần cứng di động.

## Đo hiệu năng Đấu trường

Dùng Chrome và Playwright như hướng dẫn ở đầu tệp. Chạy tuần tự, tránh dựng web hay chạy thử nghiệm khác trong lúc đo. Có thể đặt biến môi trường GAME_QA_DIST để chọn thư mục bản dựng.

```sh
node scripts/drag-qa/arena-fps.cjs sample arena-base
node scripts/drag-qa/arena-fps.cjs all arena-final
node scripts/drag-qa/arena-fps-report.cjs export
```

Đo mẫu trên bản cũ, rồi dựng bản mới trước lệnh thứ hai. Lệnh cuối đối chiếu 22 màn mẫu và xuất docs/arena-fps.csv. Có thể đo lại riêng một màn bằng `node scripts/drag-qa/arena-fps.cjs repeat arena-repeat balo-1`. Mỗi lệnh bỏ một lượt làm nóng.

Tệp arena-scenes.json liệt kê 338 cặp mã máy và màn. Với trò kéo dây, bốn số tiếp theo là tọa độ tham chiếu của nguồn và đích lấy từ kiểm thử cảm ứng. Khi đo, tìm phần tử hợp lệ gần nhất. Những trò còn lại dùng ô trên bảng, khung trượt hoặc lựa chọn khả dụng đầu tiên và khay.

Sau khi tải trang, Chrome headless ở 360 × 800 giảm tốc độ CPU 4 lần qua CDP. Gửi chạm và 12 lần di chuyển, đo thêm 245 ms sau khi nhấc tay, rồi 260 ms sau khi nhấn Kiểm tra. Mỗi pha lấy mốc tại callback requestAnimationFrame tiếp theo. Kiểm tra nước đi đã bật hoàn tác và có thông báo chấm bài. Bài thử chỉ dùng một nước đi nên chủ yếu đo phản hồi chưa hoàn tất, không đại diện cho mọi hiệu ứng thắng màn.

Báo cáo lưu FPS theo pha, số khoảng giữa các callback, số khoảng trên 33,5 ms và khoảng dài nhất. Các cột before chỉ có ở mẫu đối chiếu. Đây là nhịp callback bao gồm cả khoảng chờ, không đo tốc độ xuất hình của GPU hay độ trễ chạm trên thiết bị thật. Chênh lệch nhỏ giữa hai lượt có thể do dao động của máy đo.
Lượt chính bắt đầu ngay trước khi gửi sự kiện chạm. Để kiểm tra riêng độ trễ trước khi trình duyệt nhận pointerdown, dùng node scripts/drag-qa/arena-fps.cjs touch touch-check suffix-array-1 gop-da-1. Chế độ này tách các khoảng đã hoàn tất trước pointerdown vào preTouch. Trong docs/arena-fps-retest.csv, ba cột cuối lấy từ lượt đo tách riêng, các cột trước đó dùng cùng quy trình với lượt chính.
