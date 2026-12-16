# 13 · Mở rộng chương trình Tin học 3–12

**Phụ trách** · Luna Max lên lô và soạn học liệu. Sol High cập nhật bản đồ và tích hợp. **Phụ thuộc** · [12](12-release.md).

## Ưu tiên THPT hiện hành

Với lớp 10–12, lấy bộ sách **Kết nối tri thức với cuộc sống** làm trục triển khai từ năm học 2026–2027 theo Quyết định 3588/QĐ-BGDĐT. Dùng bản đồ và nguồn sách đã rà soát tại [Trục SGK Tin học THPT](../docs/thpt-sgk-spine.md). Đi theo thứ tự: sách chung lớp 10 và hai chuyên đề; phần chung lớp 11 rồi tách nhánh ICT/CS; phần chung lớp 12 rồi tách nhánh ICT/CS. Chuyên đề học tập của từng nhánh là mạch riêng.

Trước khi viết bài mới, lập bảng đối chiếu bài SGK → mục tiêu → học liệu hiện có. Đánh dấu `đã phủ`, `phủ một phần`, `cần soạn` hoặc `cần rà soát`; không dùng số lượng học liệu theo khối để thay cho kiểm tra độ phủ. Giữ học liệu HSG/ICPC và nội dung mở rộng thành nhánh riêng, không gắn chúng làm yêu cầu cốt lõi chỉ vì trùng từ khóa.

## Tiến độ lập chỉ mục THPT

- Đã đưa **209 mã bài ổn định** vào `src/data/thptTextbookIndex.ts`: lớp 10 có 34 bài sách chung và 29 bài chuyên đề; lớp 11 có 16 bài chung, 15 bài nhánh ICT, 15 bài nhánh CS và 31 bài chuyên đề; lớp 12 có 21 bài chung, 9 bài nhánh CS, 7 bài nhánh ICT và 32 bài chuyên đề. Phần chung lớp 11/12 chỉ tính một lần.
- Có route tra cứu [`/chuong-trinh/thpt/`](../src/pages/chuong-trinh/thpt.astro), lọc theo khối, nhánh, trạng thái và tìm mã/tên bài. Liên kết đã thêm từ `/chuong-trinh/` và `/thu-vien/`.
- Chỉ mục có **209 mã bài ổn định và 209/209 trang bắt đầu**: 63/63 lớp 10, 77/77 lớp 11 và 69/69 lớp 12. Phần chung lớp 12 theo trang ICT; trang bản CS lệch +1 được ghi riêng. Hiện **209 mục `phủ một phần`, 0 mục `cần rà soát`**; không mục nào `đã phủ` vì chưa kiểm chứng đủ sản phẩm/thực hành tại lớp.
- Có **35 mục tiêu được đối chiếu trực tiếp** (6 bài SHS Tin học 10, 15 bài chuyên đề ICT 10, 14 bài chuyên đề CS 10). 77 mục tiêu lớp 11 và 69 mục tiêu lớp 12 đã có nguồn mục lục/trang nhưng vẫn là bản diễn giải từ tên bài, cần đối chiếu yêu cầu cần đạt trong SGK/SGV.
- Các lô A1–A6 bổ sung **226 cặp bài–phiếu mới**: A1 6, A2 15, A3 7, A4 34, A5 41, A6 123; A3 và A5 còn thêm mỗi lô một phiếu đi cùng bài đã có. Sau A6, kho có **1.858 bài học và 1.841 cheatsheet**. A5 nối tài nguyên cho đủ 69 hàng lớp 12; A6 thêm 41 cặp cho mỗi khối, liên kết tới các mã SGK đã có.
- Mã chương trình giữ 209 ID duy nhất; các mã chuyên đề gồm mã sách/chương để tránh va chạm do đánh lại số bài. Gợi ý từ khóa không được tính là độ phủ. Bài/phiếu thực hành vẫn `phủ một phần` cho tới khi có bằng chứng chạy trên phần mềm, thiết bị hoặc sản phẩm thật của lớp.

## Lô học liệu A1 · Tin học 10, Bài 12–15 và Bài 33–34

Đã đối chiếu mục tiêu và trang in với [SGK Tin học 10, bản PDF tham khảo để tra nội dung](https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sgk-tin-hoc-10-kntt-17627059014921103889657.pdf) (Bài 12–15, trang in 63–82; Bài 33–34, trang in 156–163). Tên bài/trang trong chỉ mục còn đối chiếu với mục lục đã ghi nguồn. Học liệu dưới đây viết ví dụ và dữ liệu mới, không chép câu hỏi/hình trong SGK.

| Mã SGK | Trọng tâm đối chiếu | Bài học + phiếu mới | Trạng thái và phần kiểm chứng còn lại |
| --- | --- | --- | --- |
| G10 B12 · tr. 63 | Vector/điểm ảnh, chọn phần mềm, thao tác cơ bản Inkscape | [Bài](../src/content/lessons/inkscape-nen-tang-do-hoa-vector.md) · [Phiếu](../src/content/sheets/inkscape-nen-tang-do-hoa-vector.md) | Phủ một phần; kiểm tra sản phẩm vẽ thực tế |
| G10 B13 · tr. 69 | Hình khối, màu tô/viền, lớp và phép ghép | [Bài](../src/content/lessons/inkscape-doi-tuong-mau-va-phep-ghep.md) · [Phiếu](../src/content/sheets/inkscape-doi-tuong-mau-va-phep-ghep.md) | Phủ một phần; kiểm tra thao tác trên phiên bản Inkscape đang dùng |
| G10 B14 · tr. 75 | Đường tự do, điểm neo, đường cong và văn bản | [Bài](../src/content/lessons/inkscape-duong-cong-va-van-ban.md) · [Phiếu](../src/content/sheets/inkscape-duong-cong-va-van-ban.md) | Phủ một phần; kiểm tra tệp thực hành |
| G10 B15 · tr. 82 | Sản phẩm số hoàn chỉnh | [Bài](../src/content/lessons/du-an-poster-do-hoa-hoan-chinh.md) · [Phiếu](../src/content/sheets/du-an-poster-do-hoa-hoan-chinh.md) | Phủ một phần; cần xem poster/SVG do học sinh tạo |
| G10 B33 · tr. 156 | Nghề, kĩ năng, hướng học và tra cứu/chia sẻ thông tin | [Bài](../src/content/lessons/tim-hieu-nghe-thiet-ke-do-hoa.md) · [Phiếu](../src/content/sheets/tim-hieu-nghe-thiet-ke-do-hoa.md) | Phủ một phần; cần cập nhật bằng chứng địa phương theo thời điểm |
| G10 B34 · tr. 160 | Quy trình, vai trò, kiến thức/kĩ năng, hướng học và cơ hội nghề | [Bài](../src/content/lessons/tim-hieu-nghe-phat-trien-phan-mem.md) · [Phiếu](../src/content/sheets/tim-hieu-nghe-phat-trien-phan-mem.md) | Phủ một phần; cần nguồn địa phương/cập nhật và sản phẩm tra cứu |

Mỗi bài có nhiệm vụ tự tạo, tiêu chí tự rà soát và phiếu tra nhanh. Không nâng lên `đã phủ` chỉ vì đã có cặp bài–phiếu; cần xem bằng chứng thực hành và xác nhận mức độ phù hợp với lớp học. Sáu mục này tăng số tài nguyên nguồn lên 1.638 bài học và 1.618 cheatsheet. Đã mở `/chuong-trinh/thpt/`, tìm mã `g10-kntt-main-b12` và xác nhận có mục tiêu, nguồn/trang, học liệu đã rà; tìm `Inkscape` ở thư viện trả về đủ 4 bài + 4 phiếu lớp 10.

## Lô học liệu A2 · Chuyên đề Tin học ứng dụng 10

Đã đối chiếu trang khởi đầu 15 bài theo [mục lục SGKAI](https://sgkai.app/sach/sgk-chuyen-de-hoc-tap-tin-hoc-10-dinh-huong-tin-hoc-ung-dung-4700511340) và danh mục khóa OLM. Mục tiêu được diễn giải từ [Tài liệu bồi dưỡng GV sử dụng SGK môn Tin học lớp 10](https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf), không chép bài tập/hình trong sách. Tệp nội dung hiện có không có cặp tài liệu tập trung vào các thao tác ứng dụng này; đã bổ sung 15 cặp mới:

| Nhóm SGK | Mã bài | Bài học + phiếu | Còn kiểm tra |
| --- | --- | --- | --- |
| Văn bản | CĐ1 B1 | [Bài](../src/content/lessons/thud10-lap-dan-y-va-style-van-ban.md) · [Phiếu](../src/content/sheets/thud10-lap-dan-y-va-style-van-ban.md) | Kiểm tra dàn ý/kiểu tiêu đề trên ứng dụng hiện có |
| Văn bản | CĐ1 B2 | [Bài](../src/content/lessons/thud10-trinh-bay-anh-trong-van-ban.md) · [Phiếu](../src/content/sheets/thud10-trinh-bay-anh-trong-van-ban.md) | Thử tệp ảnh và bố cục nhiều trang |
| Văn bản | CĐ1 B3 | [Bài](../src/content/lessons/thud10-hinh-khoi-va-hop-van-ban.md) · [Phiếu](../src/content/sheets/thud10-hinh-khoi-va-hop-van-ban.md) | Đánh giá khả năng đọc/sửa sản phẩm |
| Văn bản | CĐ1 B4 | [Bài](../src/content/lessons/thud10-muc-luc-va-xuat-ban-pdf.md) · [Phiếu](../src/content/sheets/thud10-muc-luc-va-xuat-ban-pdf.md) | Xuất PDF nhiều trang và soát mục lục |
| Bảng tính | CĐ2 B1 | [Bài](../src/content/lessons/thud10-bang-du-lieu-co-cau-truc.md) · [Phiếu](../src/content/sheets/thud10-bang-du-lieu-co-cau-truc.md) | Thử tự mở rộng trên phần mềm sẵn có |
| Bảng tính | CĐ2 B2 | [Bài](../src/content/lessons/thud10-bieu-mau-hop-kiem-bang-tinh.md) · [Phiếu](../src/content/sheets/thud10-bieu-mau-hop-kiem-bang-tinh.md) | Thử Form Controls/ô liên kết |
| Bảng tính | CĐ2 B3 | [Bài](../src/content/lessons/thud10-du-toan-voi-ham-if.md) · [Phiếu](../src/content/sheets/thud10-du-toan-voi-ham-if.md) | Rà công thức và thiết lập vùng |
| Bảng tính | CĐ2 B4 | [Bài](../src/content/lessons/thud10-tra-cuu-bang-vlookup.md) · [Phiếu](../src/content/sheets/thud10-tra-cuu-bang-vlookup.md) | Thử tra cứu và mã không tồn tại |
| Bảng tính | CĐ2 B5 | [Bài](../src/content/lessons/thud10-thong-ke-va-chon-phuong-an.md) · [Phiếu](../src/content/sheets/thud10-thong-ke-va-chon-phuong-an.md) | Rà tính toán trên dữ liệu học sinh tạo |
| Bảng tính | CĐ2 B6 | [Bài](../src/content/lessons/thud10-ham-thoi-gian-va-xuat-bao-gia.md) · [Phiếu](../src/content/sheets/thud10-ham-thoi-gian-va-xuat-bao-gia.md) | Kiểm tra hàm thời gian và bản PDF |
| Bảng tính | CĐ2 B7 | [Bài](../src/content/lessons/thud10-kiem-thu-va-dong-goi-bang-tinh.md) · [Phiếu](../src/content/sheets/thud10-kiem-thu-va-dong-goi-bang-tinh.md) | Rà soát chéo tệp dự án hoàn chỉnh |
| Trình chiếu | CĐ3 B1 | [Bài](../src/content/lessons/thud10-y-tuong-va-slide-master.md) · [Phiếu](../src/content/sheets/thud10-y-tuong-va-slide-master.md) | Thử Slide Master trên ứng dụng lớp |
| Trình chiếu | CĐ3 B2 | [Bài](../src/content/lessons/thud10-chen-video-vao-trinh-chieu.md) · [Phiếu](../src/content/sheets/thud10-chen-video-vao-trinh-chieu.md) | Thử video/media trên thiết bị đích |
| Trình chiếu | CĐ3 B3 | [Bài](../src/content/lessons/thud10-trigger-tro-choi-trinh-chieu.md) · [Phiếu](../src/content/sheets/thud10-trigger-tro-choi-trinh-chieu.md) | Chạy thử nút/trigger thực tế |
| Trình chiếu | CĐ3 B4 | [Bài](../src/content/lessons/thud10-thu-am-va-xuat-video.md) · [Phiếu](../src/content/sheets/thud10-thu-am-va-xuat-video.md) | Nghe/xem video xuất thực tế |

15 hàng được đánh dấu `phủ một phần`, không phải đã nghiệm thu kỹ năng; tổng sau A2 là 1.653 bài học và 1.633 cheatsheet. Index có 111/209 trang bắt đầu và 21 mục tiêu gắn nguồn (6 đối chiếu SHS; 15 đối chiếu tài liệu bồi dưỡng GV). `npm test` đạt 382/382; build tạo 3.483 trang và `check-dist` xác nhận liên kết nội bộ/tài nguyên. Trên preview, mã CĐ2 B4 mở đúng trang 41 và nguồn mục tiêu; lọc `VLOOKUP` + lớp 10 trả một bài học và một cheatsheet.

## Lô học liệu A3 · Chuyên đề Tin học 10 định hướng Khoa học máy tính

Đã đối chiếu trang mở đầu của cả 14 bài theo mục lục [SGK Chuyên đề Tin học 10 định hướng Khoa học máy tính](https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sach-giao-khoa-tin-hoc-10-chuyen-de-hoc-tap-khoa-hoc-may-tinh-ket-noi-tri-thuc-1-1762705901670735842441.pdf) và danh mục OLM. Mục tiêu của cả 14 bài được diễn giải từ [tài liệu bồi dưỡng GV Tin học 10](https://hoclieuxanh.com/download-file/cb40b1ee-3232-43b1-8ab0-de6b44d6d4fd/T%C3%A0i%20li%E1%BB%87u%20b%E1%BB%93i%20d%C6%B0%E1%BB%A1ng%20GV%20m%C3%B4n%20Tin%20h%E1%BB%8Dc%2010.pdf). Bài robot tổng quan hiện có được giữ cho B1, B3, B10, B11; bài “Lắp ráp và kết nối robot giáo dục” được dùng cho B4, B7, B8 và bổ sung checklist kiểm tra trạng thái. Không chép nội dung/hình trong sách; câu lệnh là mã giả, còn thao tác phải theo đúng bộ kit và phần mềm của trường.

| Mã SGK | Bài học + phiếu đã nối vào chỉ mục | Còn kiểm tra |
| --- | --- | --- |
| CĐ1 B2 · tr. 9 | [Bài](../src/content/lessons/robot-bang-mach-va-co-cau-chap-hanh.md) · [Phiếu](../src/content/sheets/robot-bang-mach-va-co-cau-chap-hanh.md) | Đọc sơ đồ bảng mạch và cổng của bộ kit đang dùng |
| CĐ1 B4 · tr. 19 | [Bài lắp ráp hiện có](../src/content/lessons/lap-rap-va-ket-noi-robot.md) · [Checklist mới](../src/content/sheets/lap-rap-va-ket-noi-robot.md) | Lắp mô hình xe và kiểm tra sẵn sàng với thiết bị thực tế |
| CĐ2 B5 · tr. 25 | [Bài](../src/content/lessons/robot-phan-mem-ket-noi.md) · [Phiếu](../src/content/sheets/robot-phan-mem-ket-noi.md) | Xác minh quy trình USB/Bluetooth/Wi-Fi trên phần mềm trường cấp |
| CĐ2 B6 · tr. 28 | [Bài](../src/content/lessons/robot-chuong-trinh-dieu-khien.md) · [Phiếu](../src/content/sheets/robot-chuong-trinh-dieu-khien.md) | Đối chiếu cấu trúc và lệnh trên phiên bản phần mềm thực tế |
| CĐ2 B7 · tr. 32 | [Bài lắp ráp/kết nối hiện có](../src/content/lessons/lap-rap-va-ket-noi-robot.md) · [Checklist mới](../src/content/sheets/lap-rap-va-ket-noi-robot.md) | Kiểm tra trên máy được cấp quyền và robot của trường |
| CĐ2 B8 · tr. 35 | [Bài lắp ráp/kết nối hiện có](../src/content/lessons/lap-rap-va-ket-noi-robot.md) · [Checklist mới](../src/content/sheets/lap-rap-va-ket-noi-robot.md) | Ghi bằng chứng chẩn đoán cảm biến/phụ kiện trên phần mềm |
| CĐ3 B9 · tr. 38 | [Bài](../src/content/lessons/robot-dieu-khien-chuyen-dong.md) · [Phiếu](../src/content/sheets/robot-dieu-khien-chuyen-dong.md) | Thử lệnh DC/servo theo mô hình robot của lớp |
| CĐ3 B12 · tr. 54 | [Bài](../src/content/lessons/robot-dieu-khien-tren-sa-ban.md) · [Phiếu](../src/content/sheets/robot-dieu-khien-tren-sa-ban.md) | Hiệu chỉnh riêng cảm biến dò đường và siêu âm |
| CĐ3 B13 · tr. 59 | [Bài](../src/content/lessons/robot-dieu-khien-phu-kien.md) · [Phiếu](../src/content/sheets/robot-dieu-khien-phu-kien.md) | Thử còi/đèn tương thích với kit và cấu hình đầu ra |
| CĐ3 B14 · tr. 64 | [Bài](../src/content/lessons/du-an-robot-tren-sa-ban.md) · [Phiếu](../src/content/sheets/du-an-robot-tren-sa-ban.md) | Nghiệm thu dự án nhóm trên sa bàn thực tế |

Lô A3 thêm 7 cặp bài–phiếu mới và 1 phiếu checklist dùng cùng bài lắp ráp/kết nối hiện có (15 tệp mới); các tài nguyên robot còn lại được tái sử dụng thay vì tạo bản sao. Tất cả 14 hàng CS giữ trạng thái `phủ một phần`. Chỉ mục nay có 125/209 trang bắt đầu và 35 mục tiêu gắn nguồn (6 SHS, 15 ICT, 14 CS); tổng kho 1.660 bài học và 1.641 cheatsheet. `npm test` đạt 382/382; build tạo 3.498 trang, `check-dist` kiểm tra liên kết/tài nguyên. Trên preview, mã `g10-kntt-special-cs-b02` mở trang 9 và nguồn mục tiêu; thư viện tìm thấy bài học và phiếu mới theo từ khóa `Bảng mạch` ở lớp 10.

## Lô học liệu A4 · Tin học 11, phần chung và hai định hướng

Tên bài/trang được đối chiếu với mục lục [Tin học 11 định hướng ICT](https://sgkai.app/sach/sgk-tin-hoc-11-dinh-huong-tin-hoc-ung-dung-4701297754), [Tin học 11 định hướng CS](https://sgkai.app/sach/sgk-tin-hoc-11-dinh-huong-khoa-hoc-may-tinh-4780074654), [Chuyên đề ICT 11](https://sgkai.app/sach/sgk-chuyen-de-hoc-tap-tin-hoc-11-dinh-huong-tin-hoc-ung-dung-4783430698) và đối chiếu danh mục khóa [OLM Tin học 11](https://partner.olm.vn/bg/tin-hoc-11?v=v2). Phần chung ICT/CS dùng một hàng mục tiêu; số trang bản CS được ghi ở cột trang thay thế do lệch một trang so với ICT. Mục tiêu của 77 hàng lớp 11 mới là bản nháp suy từ tên bài, chưa được coi là yêu cầu cần đạt đã kiểm chứng. Không sao chép câu hỏi/hình trong sách.

Đã bổ sung **34 cặp bài–phiếu mới (68 tệp)**, chia theo mạch dưới đây. Bảng ghi tên bài và slug chung; phiếu cùng slug nằm trong `src/content/sheets/`.

| Mạch / bài SGK | Bài học mới · phiếu cùng slug |
| --- | --- |
| Phần chung và dữ liệu quản lí (17 cặp) | [Hệ điều hành](../src/content/lessons/thpt11-he-dieu-hanh.md) · [Thực hành hệ điều hành](../src/content/lessons/thpt11-thuc-hanh-he-dieu-hanh.md) · [Nguồn mở và dịch vụ web](../src/content/lessons/thpt11-phan-mem-nguon-mo-dich-vu-web.md) · [Linh kiện và hiệu năng](../src/content/lessons/thpt11-linh-kien-va-hieu-nang-may-tinh.md) · [Kết nối thiết bị số](../src/content/lessons/thpt11-ket-noi-thiet-bi-so.md) · [Lưu trữ đám mây](../src/content/lessons/thpt11-luu-tru-chia-se-dam-may.md) · [Tìm kiếm và thẩm định nguồn](../src/content/lessons/thpt11-tim-kiem-tham-dinh-nguon.md) · [Email và mạng xã hội](../src/content/lessons/thpt11-thuc-hanh-email-mang-xa-hoi.md) · [An toàn mạng](../src/content/lessons/thpt11-giao-tiep-an-toan-mang.md) · [Mô hình dữ liệu quản lí](../src/content/lessons/thpt11-du-lieu-cho-bai-toan-quan-ly.md) · [Thiết kế bảng và khóa](../src/content/lessons/thpt11-thiet-ke-bang-va-khoa.md) · [Tạo CSDL](../src/content/lessons/thpt11-tao-bang-co-so-du-lieu.md) · [Khóa ngoài và toàn vẹn](../src/content/lessons/thpt11-khoa-ngoai-va-toan-ven.md) · [Cập nhật và truy vấn](../src/content/lessons/thpt11-cap-nhat-truy-van-du-lieu.md) · [Kết nối bảng bằng SQL](../src/content/lessons/thpt11-ket-noi-bang-sql.md) · [Sao lưu và khôi phục](../src/content/lessons/thpt11-sao-luu-khoi-phuc-csdl.md) · [Nghề quản trị CSDL](../src/content/lessons/thpt11-nghe-quan-tri-csdl.md) |
| ICT · ảnh, hoạt hình, video (5 cặp) | [Chọn phần mềm sửa ảnh](../src/content/lessons/thpt11-chon-phan-mem-chinh-sua-anh.md) · [Vùng chọn và màu](../src/content/lessons/thpt11-chon-vung-va-tinh-chinh-mau.md) · [Vẽ và retouch](../src/content/lessons/thpt11-ve-va-retouch-anh-so.md) · [Ảnh động theo khung hình](../src/content/lessons/thpt11-tao-anh-dong-theo-khung-hinh.md) · [Biên tập video theo timeline](../src/content/lessons/thpt11-bien-tap-video-tren-dong-thoi-gian.md) |
| CS · thuật toán và thiết kế chương trình (7 cặp) | [Mảng một/hai chiều](../src/content/lessons/thpt11-mang-mot-va-hai-chieu.md) · [Tìm kiếm tuần tự/nhị phân](../src/content/lessons/thpt11-tim-kiem-tuan-tu-va-nhi-phan.md) · [Mô phỏng sắp xếp](../src/content/lessons/thpt11-mo-phong-thuat-toan-sap-xep.md) · [Kiểm thử chương trình](../src/content/lessons/thpt11-kiem-thu-chuong-trinh.md) · [Độ phức tạp](../src/content/lessons/thpt11-uoc-luong-do-phuc-tap.md) · [Làm mịn dần](../src/content/lessons/thpt11-lam-min-dan-chuong-trinh.md) · [Mô đun và thư viện](../src/content/lessons/thpt11-mo-dun-va-thu-vien.md) |
| Chuyên đề CS · đệ quy/quay lui (2 cặp) | [Tháp Hà Nội](../src/content/lessons/thpt11-thap-ha-noi-de-quy.md) · [Bài toán xếp Hậu](../src/content/lessons/thpt11-bai-toan-xep-hau-quay-lui.md) |
| Chuyên đề ICT · đồ họa/làm phim (3 cặp) | [Vẽ trang trí vector](../src/content/lessons/thpt11-ve-trang-tri-vector.md) · [Nhân vật và storyboard](../src/content/lessons/thpt11-thiet-ke-nhan-vat-va-storyboard.md) · [Lớp ảnh và chuyển động](../src/content/lessons/thpt11-lop-anh-va-hieu-ung-chuyen-dong.md) |

Mỗi cặp có mục tiêu, ví dụ/dữ liệu tự tạo, bài luyện có hướng dẫn và đáp án; phiếu cùng slug tóm tắt quy trình và tiêu chí tự kiểm tra. Nội dung thao tác phần mềm giữ trung tính phiên bản để dùng được với công cụ nhà trường cấp. Các nhóm bài–phiếu được nối vào cả 77 mục Tin học 11, tái sử dụng có ghi chú khi nhiều bài SGK chung một nền tảng. Kiểm kê mới ghi nhận **1.694 bài học và 1.676 phiếu**; `npm run audit:content` qua với 0 lỗi, 0 cảnh báo. Lớp 11 có 77 trang bắt đầu; 77 mục đang ở `phủ một phần` cho tới khi kiểm tra sản phẩm thực tế.

Nghiệm thu tích hợp: `npm test` đạt **424/424**; `npm run build` tạo **3.567 trang**, `check-dist` xác nhận liên kết nội bộ và tài nguyên tải trang; `npm run audit:links` qua với 0 lỗi sau khi mở rộng kiểm tra để tính các bài/phiếu được gắn trong chỉ mục THPT. Trên bản preview, lọc lớp 11 trả 77 mục; tìm `g11-kntt-special-ict-b11` trả đúng một hàng; mở hàng đó dẫn tới bài học và phiếu “Lớp ảnh và chuyển động”.

## Lô học liệu A5 · Tin học 12, phần chung, nhánh và chuyên đề

Tên bài/trang được đối chiếu với mục lục [Tin học 12 CS](https://sgkai.app/sach/sgk-tin-hoc-12-dinh-huong-khoa-hoc-may-tinh-4776981352), [Tin học 12 ICT](https://sgkai.app/sach/sgk-tin-hoc-12-dinh-huong-tin-hoc-ung-dung-4719365396), [Chuyên đề ICT 12](https://sgkai.app/sach/sgk-chuyen-de-hoc-tap-tin-hoc-12-dinh-huong-tin-hoc-ung-dung-4778867916), [khóa OLM Tin học 12](https://partner.olm.vn/bg/tin-hoc-12?v=v2) và [mục chuyên đề CS về duyệt đồ thị](https://partner.olm.vn/chu-de/chuyen-de-3-tim-hieu-ki-thuat-duyet-do-thi-va-ung-dung-4502231211). Trang phần chung dùng bản ICT làm mốc; bản CS lệch +1 trang. Tên/trang chuyên đề CS được đối chiếu qua danh mục OLM; điểm trang và mục tiêu vẫn cần so trực tiếp bản sách/SGV khi có quyền truy cập.

Đã thêm **41 cặp bài–phiếu (82 tệp)** và **1 phiếu bổ sung** cho bài ngăn xếp/hàng đợi có sẵn. Ví dụ, bảng dữ liệu và nhiệm vụ đều do kho tự biên soạn; không chép câu hỏi/hình trong SGK.

| Mạch | Cặp mới | Nội dung chính |
| --- | ---: | --- |
| Phần chung | 9 | Hệ thống AI, thiết bị/giao thức/chia sẻ mạng, ứng xử số và hướng nghiệp |
| HTML/CSS và dự án web | 10 | Văn bản, danh sách/bảng, liên kết/media, bộ chọn, kiểu chữ/màu/khung/cascade và dự án tích hợp |
| Nhánh CS | 3 | Thiết kế mạng nhỏ, dữ liệu huấn luyện/đánh giá học máy, trích rút thông tin |
| Nhánh ICT | 3 | Kết nối thiết bị, chuẩn bị website, thanh điều hướng |
| Chuyên đề CS | 1 | Trace chèn/tìm/duyệt cây tìm kiếm nhị phân |
| Chuyên đề ICT | 15 | Quản lí dự án (5), cài đặt và bảo vệ dữ liệu (4), xác suất/thống kê/PivotTable/biểu đồ/tương quan/kiểm định (6) |

Lô tạo cặp bài–phiếu song song cho đủ 69 mã lớp 12. Ghi chú chỉ mục nêu phần còn cần kiểm chứng: thao tác trong ứng dụng, sản phẩm trang web, thiết bị mạng, cài đặt/khôi phục an toàn, phần mềm bảng tính và mục tiêu theo SGK. Các bài về kiểm định và AI dùng ví dụ tổng hợp; không dùng để đưa ra quyết định về cá nhân.

Kiểm tra dữ liệu: `npm run audit:content` báo **1.735 bài, 1.718 cheatsheet, 0 lỗi và 0 mục cần xem xét**; `npm run audit:links` qua với **0 issue**; `npm test` đạt **424/424**; `npm run build` tạo **3.653 trang** và `check-dist` kiểm tra đủ liên kết/tài nguyên. Chỉ mục có 209/209 trang và 209/209 mục ở `phủ một phần`; 35 mục tiêu lớp 10 có nguồn đối chiếu trực tiếp, còn mục tiêu lớp 11/12 là bản diễn giải. Trên HTML build, lọc dữ liệu lớp 12 có đủ 69 hàng; bài chuyên đề ICT B14 và liên kết bài–phiếu AI được render. Danh sách đầy đủ các slug mới có trong [manifest tạo lô A5](../scripts/generate-thpt12-a5.mjs).

## Lô học liệu A6 · 123 cặp, ba khối

Lô A6 có đúng **123 cặp bài–phiếu (246 tệp)**, gấp ba số cặp của A5, chia 41 cặp mỗi khối. Tên bài/mạch được đối chiếu với mục lục [Tin học 10](https://sgkai.app/sach/sgk-tin-hoc-10-4700509569), [Chuyên đề CS 10](https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/9/sach-giao-khoa-tin-hoc-10-chuyen-de-hoc-tap-khoa-hoc-may-tinh-ket-noi-tri-thuc-1-1762705901670735842441.pdf), [Tin học 11 ICT](https://sgkai.app/sach/sgk-tin-hoc-11-dinh-huong-tin-hoc-ung-dung-4701297754), [Tin học 11 CS](https://sgkai.app/sach/sgk-tin-hoc-11-dinh-huong-khoa-hoc-may-tinh-4780074654), [Chuyên đề ICT 11](https://sgkai.app/sach/sgk-chuyen-de-hoc-tap-tin-hoc-11-dinh-huong-tin-hoc-ung-dung-4783430698), [OLM Tin học 11](https://partner.olm.vn/bg/tin-hoc-11?v=v2), [Tin học 12 CS](https://sgkai.app/sach/sgk-tin-hoc-12-dinh-huong-khoa-hoc-may-tinh-4776981352), [Tin học 12 ICT](https://sgkai.app/sach/sgk-tin-hoc-12-dinh-huong-tin-hoc-ung-dung-4719365396), [Chuyên đề ICT 12](https://sgkai.app/sach/sgk-chuyen-de-hoc-tap-tin-hoc-12-dinh-huong-tin-hoc-ung-dung-4778867916) và [OLM Tin học 12](https://partner.olm.vn/bg/tin-hoc-12?v=v2). Các ví dụ/dữ liệu được tự biên soạn; bài có nhiệm vụ và gợi ý đáp án, phiếu có bước làm, chỗ ghi nhật kí và tiêu chí tự kiểm.

| Khối | Cặp | Phân bố theo mã SGK |
| ---: | ---: | --- |
| 10 | 41 | 34 bài chung; 4 chuyên đề CS; 3 chuyên đề ICT |
| 11 | 41 | 16 phần chung; 10 ICT; 9 CS; 3 chuyên đề CS; 3 chuyên đề ICT |
| 12 | 41 | 21 phần chung; 9 CS; 7 ICT; 2 chuyên đề CS; 2 chuyên đề ICT |

Các cặp được nối vào crosswalk theo đúng 123 mã; ghi chú vẫn là `phủ một phần` vì chưa kiểm tra sản phẩm/thao tác trên thiết bị và phiên bản phần mềm của lớp. Mã và slug nằm trong [manifest A6](../src/data/thptA6Crosswalk.ts); lệnh tái tạo nằm ở [generate-thpt-a6.mjs](../scripts/generate-thpt-a6.mjs).

Nghiệm thu lô A6: `npm run audit:content` báo **1.858 bài, 1.841 cheatsheet, 0 lỗi và 0 mục cần xem xét**; `npm run audit:links` báo **0 issue**; `npm test` đạt **424/424**; `npm run check` có **0 lỗi, 0 cảnh báo, 0 gợi ý**; `npm run build` tạo **3.899 trang**, `check-dist` xác nhận liên kết nội bộ và tài nguyên tải trang. Chỉ mục build hiển thị đủ 63/77/69 hàng cho khối 10/11/12; các cặp mẫu A6 của ba khối có route bài và phiếu.

### Lô kế tiếp

1. Đối chiếu 146 mục tiêu lớp 11/12 với yêu cầu cần đạt trong SGK/SGV và ghi nguồn trực tiếp, giữ tách biệt với bản diễn giải từ tên bài.
2. Rà 35 mục tiêu lớp 10 đã có nguồn cùng các thao tác/phần mềm chưa có sản phẩm minh chứng.
3. Bổ sung ba tầng luyện tập cho 209 mục sau khi rà ma trận; tiếp tục giữ bài thi, HSG/ICPC và nội dung mở rộng thành nhánh riêng.

## Đầu vào và vùng sửa

Dùng bản đồ, kết quả sử dụng hoặc phản hồi đã có, và danh sách học liệu đợt đầu. Chọn khoảng trống theo khối, chủ đề và kiến thức tiền đề. Sửa dữ liệu chương trình và học liệu của lô. Điều phối viên xét thay đổi schema khi một loại nội dung mới có yêu cầu khác.

## Đầu ra

- Danh sách lô theo thứ tự ưu tiên, gồm mục tiêu học, đầu việc, slug, phụ thuộc học tập và tiêu chí nghiệm thu cho mỗi mục.
- Với lớp 10–12, gắn từng bài/chuyên đề với đúng sách, định hướng, số bài/trang và mã bài ổn định; trước tiên tận dụng học liệu phù hợp đã có, chỉ soạn mới lỗ hổng đã xác nhận.
- Mỗi lô bổ sung bài học, mô phỏng, trò chơi hoặc cheatsheet tương ứng với mục tiêu cần luyện. Cập nhật tiến độ ở `/chuong-trinh/` và liên kết trong `/thu-vien/`.
- Giữ URL học liệu đang dùng. Nếu tái tổ chức slug, ghi quan hệ cũ–mới và kiểm tra đường dẫn cũ cùng mục đã đánh dấu.

## Nghiệm thu

Đối chiếu lô với khoảng trống đã chọn và soát trình tự kiến thức. Chạy `npm test` và `npm run build`, mở các route mới, tìm chúng theo từ khóa và khối lớp, rồi thử một luồng học kết hợp mục cũ và mới. Lặp lại cổng nghiệm thu ở 11 và thao tác bàn giao ở 12 cho từng đợt.
