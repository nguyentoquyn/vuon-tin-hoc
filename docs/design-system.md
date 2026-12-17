# Giao diện và chuyển động Vườn Tin Học

Cả Base và GameLayout đều dùng `workbench.css`. Tệp này nạp `src/styles/system.css` trước các thành phần. Không cần tải thêm thư viện hay phông chữ từ mạng.

## Quy ước

- Văn bản dùng `--vt-body`, tiêu đề dùng `--display`. Chế độ nhẹ dùng chung một họ chữ tiếng Việt cho cả hai để giảm dung lượng tải trang.
- Màu nền và chữ lấy từ bảng màu hiện tại của bố cục. Màu chuyên mục dùng `--vt-lesson`, `--vt-sheet`, `--vt-simulation`, `--vt-game`. Không dùng màu làm dấu hiệu duy nhất cho kết quả.
- Khoảng cách `--vt-space-1` đến `--vt-space-6` lần lượt là 4, 8, 12, 16, 24 và 32 px ở cỡ chữ gốc 16 px. Vùng bấm chuẩn dùng `--vt-hit`.
- Bo góc `--vt-radius-sm`, `--vt-radius-md`, `--vt-radius-lg` lần lượt cho điều khiển nhỏ, nút, khối nội dung.
- `--vt-rim` là một lớp bóng trong. Kết hợp với một trong ba mức `--vt-shadow-card`, `--vt-shadow-lift`, `--vt-shadow-dialog`. Nền sau hộp thoại dùng `--vt-scrim`.

## Tái sử dụng

```html
<section class="vt-surface vt-enter">
  <h2>Ôn tập</h2>
  <a class="vt-key vt-lift" href="/goc-hoc-tap/">Mở sổ</a>
</section>
```

`vt-enter` dành cho nội dung vừa mở. `vt-lift` chỉ nâng lên khi dùng con trỏ chính xác. Không thêm các lớp dịch chuyển vào vùng kéo, thanh tua, trình sửa mã hoặc đối tượng có tọa độ do thuật toán quản lý. Không đặt nội dung cần đọc phía sau một bộ đếm thời gian hoạt ảnh.

| Tác vụ | Biến | Mặc định |
| --- | --- | --- |
| Nhấn | `--vt-press` | 90 ms |
| Màu, viền, đóng | `--vt-fast` | 140 ms |
| Mở, chuyển trạng thái | `--vt-normal` | 220 ms |
| Phản hồi nổi bật | `--vt-slow` | 340 ms |

Dùng `--vt-ease` khi xuất hiện, `--vt-exit` khi rời, `--vt-spring` để trả nút về vị trí ban đầu. Hiệu ứng trang trí chỉ chạy trong `@media (prefers-reduced-motion:no-preference)` với `html:not([data-lite])`. Chế độ nhẹ vẫn cho phép phản hồi ngắn. Tùy chọn trong Khám phá lưu cục bộ bằng `vt-lite`. Khi bỏ chọn, máy sẽ tự quyết định theo RAM, CPU và mạng. Cài đặt giảm chuyển động của hệ điều hành luôn được ưu tiên.

## Kiểm tra

Sau khi chạy `npm run build`, dùng `node scripts/drag-qa/design01.cjs` để thử hai bố cục, đổi nền, chế độ nhẹ, giảm chuyển động và tải offline. Dùng thêm `node scripts/drag-qa/home05.cjs` cho bàn phím, trang chủ và `node scripts/drag-qa/perf08.cjs` cho ngân sách tải trang.
