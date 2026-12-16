# 04 · Tìm kiếm, bộ lọc và đánh dấu

**Phụ trách** · Sol High. **Phụ thuộc** · [02](02-content-contract.md), [03](03-site-shell.md). **Trạng thái** · Hoàn tất, 10/12/2026.

## Đầu vào và vùng sửa

Dùng bộ học liệu rút từ hợp đồng ở 02 và route `/thu-vien/` của 03. Sửa `src/components/Catalog.tsx`, `src/components/catalog.css` và phần truyền dữ liệu từ `src/pages/thu-vien/index.astro`.

## Đầu ra

- Nhập từ khóa để tìm theo tiêu đề, mô tả, chủ đề và từ khóa. Tìm có hoặc không dấu, có xử lý `đ` và `d`.
- Kết hợp bộ lọc khối lớp, chủ đề và loại học liệu. Đọc và đồng bộ `q`, `grade`, `topic`, `kind` trên URL để có thể tải lại hoặc chia sẻ kết quả. Có số kết quả và thao tác xóa bộ lọc.
- Nút đánh dấu có trạng thái và tên truy cập được. Danh sách URL đánh dấu lưu ở khóa `tin-hoc-bookmarks` trong `localStorage`. Nếu trình duyệt chặn lưu trữ, thao tác đánh dấu vẫn hoạt động trong phiên trang.

## Nghiệm thu

Thử từ có dấu và không dấu như `điều kiện` và `dieu kien` trên dữ liệu có từ đó. Mở URL chứa cả bốn tham số, đối chiếu lựa chọn và kết quả, tải lại rồi xóa bộ lọc. Thử truy vấn không có kết quả. Đánh dấu bằng bàn phím, tải lại, bật bộ lọc đã đánh dấu, bỏ đánh dấu và thử lại với kho lưu trữ bị chặn hoặc dữ liệu lưu bị hỏng.

## Bàn giao

- `src/lib/catalogFilters.ts` chuẩn hóa từ khóa tiếng Việt, áp dụng bộ lọc đồng thời và đọc, ghi bốn tham số trên URL. `topic` và `kind` nhận cả nhãn tiếng Việt lẫn slug không dấu. Xóa bộ lọc giữ các tham số khác của URL và đưa bàn phím về ô tìm kiếm.
- `src/lib/bookmarks.ts` dùng chung ở thư viện và trang chi tiết. Mỗi dấu lưu theo URL tại khóa `tin-hoc-bookmarks`. Trạng thái cập nhật giữa các tab khi lưu trữ hoạt động. Nếu trình duyệt chặn đọc hoặc ghi, nút đánh dấu và bộ lọc vẫn dùng được trong phiên trang.
- Bộ lọc, thông báo kết quả và sao đánh dấu dùng chung hệ màu và các nút nổi của Vườn Tin Học. Khi bỏ dấu một thẻ đang hiện trong chế độ chỉ xem mục đã đánh dấu, bàn phím chuyển về ô bật chế độ đó.

## Kết quả nghiệm thu

- Chrome ở 375 px và 1280 px trả về cùng kết quả cho `điều kiện` và `dieu kien`. URL `/thu-vien/?q=dieu+kien&grade=5&topic=cau-truc-re-nhanh&kind=bai-hoc` mở đúng bài Rẽ nhánh. Đổi loại sang Mô phỏng, tải lại, xóa bộ lọc và thử từ khóa không có kết quả đều đạt.
- Đã dùng Space và Enter để đánh dấu, tải lại, lọc mục đã đánh dấu và bỏ dấu từ trang chi tiết. Hai tab cập nhật cùng trạng thái. JSON lỗi được khôi phục sau lần đánh dấu tiếp theo. Thao tác trong trang đạt cả khi chặn đọc và khi chặn ghi `localStorage`.
- `npm test` qua 11 ca và `npm run check` có 0 lỗi. Astro tạo 29 trang tĩnh. Bước kiểm kê của `npm run build` vẫn chờ đủ sáu cheatsheet.
