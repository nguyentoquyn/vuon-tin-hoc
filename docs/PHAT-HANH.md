# Tổng duyệt và khôi phục Vườn Tin Học

## Chuẩn bị bản phát hành

1. Chạy Node 26, npm ci, Python 3.10+ và Chrome. Trên bản production, đặt SITE_URL là gốc HTTPS đã mua. Bỏ biến này cho bản thử. Kiểm tra robots.txt có đúng Sitemap và không dùng bản noindex để ra mắt.
2. Chạy `npm run release:preflight` trên máy ít tải. Khi cần đo riêng dùng `npm run qa:perf`. Xem .astro/perf08.json. Chrome tải mới ở 360×800, CPU chậm 4 lần, 4 luồng giả lập, gzip cục bộ và không dùng service worker. Sáu trang phải có LCP tối đa 4 giây, CLS tối đa 0,1 và không vượt ngân sách KiB từng trang. Đo thêm trên thiết bị thật vì bài thử chưa mô phỏng mạng di động, nhiệt độ hoặc áp lực RAM.
3. Chạy `npm run release:save` cho bản đã kiểm tra. Ghi mã 24 ký tự vào nhật ký cùng SITE_URL, thời điểm và mã deployment của hosting. Giữ thư mục .releases/<mã>/ gồm dist và sha256.json trên kho lưu trữ riêng có phiên bản. Không đưa thư mục cha vào website. Giữ ít nhất hai bản đã xác minh. SHA-256 giúp phát hiện thay đổi, cần giữ mã tin cậy ngoài máy dựng.
4. Nếu có bản trước, chạy `npm run qa:hosting -- <mã-trước>` để kiểm tra chuyển bản cũ → mới → cũ trên cùng nguồn cục bộ. Lệnh kiểm tra tiêu đề HTTP, MIME, lỗi 404, mất CSS và khả năng cập nhật service worker của thư viện. Dùng hai bản có sw.js khác nhau. Bước này không thay đổi dist.

## Cấu hình hosting tĩnh

- Thư mục gốc dự án, lệnh dựng `npm run build`, xuất bản riêng dist ở đường dẫn /. Ưu tiên triển khai nguyên thư mục đã kiểm định trong một lần chuyển phiên bản. Nếu hosting tự build lại, so sánh mã bản lưu và kiểm tra lại bản đầu ra. Không đưa SITE_URL production vào nhánh preview.
- Chuyển hướng HTTP sang HTTPS và tên miền phụ về tên miền chính. Phục vụ index.html cho thư mục, giữ query string và trả 404.html kèm HTTP 404 cho địa chỉ không tồn tại. Không cấu hình SPA fallback.
- Áp dụng dist/_headers hoặc chuyển các quy tắc tương đương ở hosting. HTML cần xác thực lại trước khi dùng bản cũ. Chỉ cache lâu tài nguyên có tên chứa hash trong /_astro/. Cho phép lưu cache tệp công khai của PWA. Hai service worker và chỉ mục gói phải được kiểm tra lại. Không tự ghép, rút gọn hoặc chèn mã vào HTML. Bật gzip hoặc Brotli cho HTML, CSS, JS, JSON, SVG và WASM.
- Kiểm tra phản hồi thực sau deploy. .mjs cần text/javascript, .wasm cần application/wasm, manifest cần application/manifest+json. Đối chiếu nguyên CSP với _headers, đặc biệt phần frame-ancestors ở cuối. Thử tải Python, lưu bài rồi vào lại ở chế độ máy bay, kiểm tra Game và tải lại tab đang mở từ phiên bản cũ.

## Khi xảy ra sự cố

Tạm ngừng phát hành nếu sai miền, mất CSS, trang trắng, CSP chặn script, không mở được bài, Python lỗi hoặc gói offline hỏng. Ghi lại URL đã bỏ tham số cá nhân, trình duyệt và phiên bản. Không sao chép mã học sinh hay dữ liệu cục bộ vào nhật ký.

1. Chọn deployment ổn định gần nhất trên cùng tên miền. Chạy `npm run release:verify -- <mã>`. Nếu báo lỗi hoặc là bản xem thử, dừng và chọn bản khác.
2. Dùng chức năng khôi phục deployment của hosting hoặc xuất bản nguyên thư mục .releases/<mã>/dist đã xác minh. Khôi phục đồng thời _headers, HTML, hai service worker, chỉ mục gói và tài nguyên. Không trộn tệp giữa hai bản.
3. Làm mới cache CDN cho HTML, service worker và chỉ mục gói. Yêu cầu người dùng sao chép nội dung chưa lưu, đóng các thẻ Vườn Tin Học và mở lại khi có mạng để worker chờ có thể tiếp quản. Không xóa dữ liệu trình duyệt. Bản lưu website không chứa tiến độ hay gói ngoại tuyến của người học.
4. Kiểm tra lại cả trình duyệt mới và PWA đã dùng trước đó. Xác nhận tìm bài, mở mô phỏng, chạy Python và kiểm tra tiến độ trước khi thông báo phục hồi. Nếu bản cũ không đọc được dữ liệu mới, ưu tiên bản vá tương thích dữ liệu.
