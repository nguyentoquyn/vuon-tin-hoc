# 03 · Khung website và điều hướng

**Phụ trách** · Sol High. **Phụ thuộc** · [02](02-content-contract.md). **Trạng thái** · Hoàn tất, 10/12/2026.

## Đầu vào và vùng sửa

Đọc bố cục, đối tượng và lộ trình ở 00 và dùng hợp đồng route của 02. Sửa `src/layouts/Base.astro`, `src/styles/global.css` và phần khung route trong `src/pages/`. Chuyển giao các điểm tích hợp cho nhóm nội dung và hoạt động để họ dùng lại.

## Đầu ra

- Trang chủ dẫn vào `/thu-vien/`, `/chuong-trinh/` và bài hoặc hoạt động mở đầu đã có nội dung.
- Các trang dùng chung điều hướng tiếng Việt, tiêu đề rõ, `lang="vi"`, vùng nội dung chính và kiểu tập trung bàn phím dễ nhận ra.
- Header, nội dung, CTA và footer đọc được ở màn hình hẹp và rộng. Các trang danh sách và chi tiết giữ cùng hệ chữ và khoảng cách.

## Nghiệm thu

Chạy `npm run build`. Mở trang chủ, thư viện và chương trình bằng URL trực tiếp trong bản preview. Kiểm tra điều hướng bằng Tab và Enter, dùng hai chiều rộng 375 px và 1280 px, và kiểm tra liên kết trên trang chủ đi tới trang tồn tại. Ghi lại đường dẫn thông báo lỗi hoặc trang mất bố cục nếu có.

## Điểm tích hợp

- Bọc trang Astro bằng `src/layouts/Base.astro` và truyền `title`, cùng `description` khi cần. Layout cung cấp điều hướng tiếng Việt, chân trang và liên kết bàn phím tới `main#main`. Mỗi trang khai báo một `h1` trong nội dung.
- Dùng `.pagehead` cho trang danh sách và `.resourcehead`, `.actions`, `.prose` cho trang chi tiết. Giao diện dùng Source Sans 3, nền đen mặc định, nút nổi và màu riêng cho bốn loại học liệu. Nút Nền trắng trên header điều khiển chế độ sáng. `src/styles/themes.css` chứa bảng màu của hai chế độ, `src/styles/global.css` chứa nút và bố cục dùng chung, còn `src/styles/home.css` chứa chặng học và linh vật Bíp. Khung máy ở Đúng màn hình giữ viền đen và nội dung đơn sắc theo chế độ.
- Ô tìm kiếm trang chủ gửi `q` đến `/thu-vien/`. Thẻ loại học liệu và nút lớp dùng `kind` và `grade` để mở thư viện theo đúng ngữ cảnh. Nút Chọn lớp mở `/chuong-trinh/`. Chặng mở đầu dùng bài, mô phỏng và trò chơi về thứ tự lệnh. Liên kết thử tìm kiếm nhị phân mở `/mo-phong/tim-kiem/`.
- Route chi tiết dùng danh mục ở task 02 và chọn phần hiển thị hoạt động theo loại và slug. Trang chi tiết dùng chung các nút đánh dấu, trình chiếu và in phiếu khi phù hợp.

## Kết quả nghiệm thu

- `npm test` qua 7 ca và `npm run check` có 0 lỗi. `npm run build` sinh 29 trang tĩnh và qua bước kiểm tra tiêu đề, liên kết. Kiểm kê phát hành vẫn chờ đủ sáu cheatsheet.
- Chrome chạy bản preview tại 375 px và 1280 px. Mở trực tiếp trang chủ, thư viện, chương trình, ba trang của chặng mở đầu và trò chơi Đúng màn hình. Cả bảy trang vừa chiều rộng cửa sổ.
- Dùng Tab và Enter để vào nội dung chính, mở bài đầu tiên, chạy ví dụ Bíp in lời chào và gửi từ khóa. Cả 23 đích liên kết khác nhau trên trang chủ trả về HTTP 200.
- Sau khi chuyển sang nền đen mặc định, đã duyệt lại chín route ở 375 px và 1280 px trong cả hai chế độ. Đã thử chuyển nền khi đang chơi, tải lại, điều hướng, đồng bộ giữa hai tab và xem bản in. Trong 20 cặp màu được đo mỗi chế độ, độ tương phản thấp nhất của chữ là 8,83:1 ở nền đen và 5,64:1 ở nền trắng. Viền và vòng tập trung thấp nhất lần lượt là 3,94:1 và 3,52:1.
