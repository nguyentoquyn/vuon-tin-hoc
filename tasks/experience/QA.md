# Nghiệm thu và phát hành

Áp dụng cùng [phiếu công việc](README.md). Ghi bằng chứng vào [báo cáo](REPORT.md). Dùng Node theo .node-version, npm ci trên bản clone sạch, Python cho kiểm định học liệu và Chrome cho Playwright. Đọc [quy trình hiện có](../../docs/PHAT-HANH.md) trước khi phát hành.

## Ma trận tối thiểu

| Nhóm | Ca thử | Điều kiện đạt |
|---|---|---|
| Màn hình | 320, 390, 768, 1024, 1440 px, cả hai hướng trên cảm ứng | Chữ có dấu không bị cắt, vùng cuộn riêng cho mã và bảng, nút chính còn thấy |
| Trình duyệt | Chrome, Edge, Firefox, Safari iOS/iPadOS, Android phổ thông | Ghi phiên bản thật, tách trường hợp giả lập, có phương án thay thế API thiếu |
| Chuyển động | Hai nền, reduced motion, data-lite, đổi tab, ra ngoài màn hình | Không mất thông tin, không chạy nền lãng phí, không đặt hiệu ứng lên tọa độ kéo |
| Tiếp cận | Tab, Shift+Tab, Enter, Space, Esc, phóng 200%, đọc màn hình | Focus rõ và trở về đúng nơi, giao diện hiểu được khi bỏ màu, có cách thay kéo |
| Dữ liệu | Máy mới, dữ liệu cũ, lỗi JSON, chặn lưu, hết dung lượng, nhập bản sao | Lỗi có hướng xử lý, không tự ghi đè hoặc xóa bài làm |
| Mạng | Mới chưa tải, tải dở, ngoại tuyến sau tải, kết nối lại và cập nhật từ SW cũ | Nêu rõ phần cần tải, bài đã lưu mở được, không làm mất phiên đang chạy |
| An toàn | Tệp hỏng, URL chia sẻ, nội dung do người học nhập | Không thực thi HTML lạ trong trang chính, không gửi dữ liệu riêng ra ngoài |

## Các bước lặp lại

1. Trước khi sửa, chọn ca đúng và ca sai của phiếu. Ghi kết quả trên phiên bản cũ.
2. Chạy kiểm tra theo phiếu sau build. Chạy tuần tự khi ghi chung dist hoặc .astro.
3. Trước khi phát hành toàn bộ, chạy các nhóm dưới đây. Đọc lỗi từng bước, không đánh dấu đạt cho phần chưa chạy.

```sh
npm run release:check
node scripts/drag-qa/design01.cjs
node scripts/drag-qa/bip02.cjs
npm run qa:accessibility
npm run qa:journey
npm run qa:hosting
npm run qa:perf
```

Dùng npm run release:preflight để chạy kiểm toán phụ thuộc và chuỗi chính, tránh lặp các nhóm chung. Kiểm tra bổ sung theo từng phiếu. Đối chiếu số liệu trước và sau trên cùng điều kiện. Ghi rõ cache, giới hạn CPU, mạng, phiên bản và số lượt. Không cam kết 60 FPS nếu chưa có số đo.

## Quyết định đưa lên mạng

- Chặn phát hành khi mất dữ liệu, sai đáp án, lộ thông tin, không vào được bài, lỗi bảo mật nghiêm trọng hoặc chặn thao tác chính. Nếu chỉ có sai lệch trang trí, ghi người phụ trách và hạn sửa.
- Đối chiếu git status, git diff --cached --check, SHA trên origin/main và wrangler deployments list. Lưu ID Worker ổn định. Kiểm tra Cloudflare có đang tự build từ Git hay không trước khi phát hành thủ công. Không đưa token, dist hoặc .env vào Git.
- Dùng cấu hình wrangler.jsonc của Worker vuon-tin. Nếu cần triển khai trực tiếp, dùng npm run deploy:cloudflare hoặc npx wrangler deploy khi đã kiểm tra đúng dist. Không đặt SITE_URL theo tên miền tạm. Chỉ bật lập chỉ mục khi tên miền chính thức đã sẵn sàng.
- Với PowerShell, đặt biến môi trường theo URL vừa phát hành rồi chạy các kiểm tra.

```powershell
$env:STAGING_URL = "https://vuon-tin.nguyentoquyen203.workers.dev"
npm run qa:staging
npm run qa:staging:pwa
npm run qa:staging:journey
```

Xác minh riêng một dấu hiệu của bản mới trong HTML và tải JS, CSS tương ứng. Kiểm tra cả / và /game/ bằng hồ sơ sạch, sau đó thử tiếp từ tab cũ. Nếu có lỗi, xác định lỗi mạng, build, ứng dụng hay cache trước khi kết luận.

## Quay lui

Dừng phát hành tiếp, xác nhận phiên bản tốt ngay trước sự cố và kiểm tra tương thích dữ liệu. Quay về phiên bản đó bằng chức năng rollback của Worker. Nếu tự động triển khai theo Git đang bật, xử lý cả nguồn gây lỗi bằng commit sửa hoặc revert có kiểm tra. Không force push, không xóa dữ liệu trình duyệt của học sinh. Xác minh lại trang, hai service worker, bài đang học và gói offline. Ghi phiên bản, giờ, nguyên nhân, phạm vi ảnh hưởng và ca hồi quy cần thêm.
