# 01 · Bản đồ chương trình Tin học 3–12

**Phụ trách** · Luna Max. **Phụ thuộc** · [00](00-index.md). **Trạng thái** · Hoàn tất, 10/12/2026.

## Đầu vào và vùng sửa

Bắt đầu từ phụ lục môn Tin học ban hành kèm Thông tư 32/2018/TT-BGDĐT; kiểm tra phiên bản với [bản hợp nhất do Bộ GD&ĐT công bố](https://moet.gov.vn/content/vanban/Lists/VBPQ/Attachments/1483/vbhn-ttu-322018-202021-132022-ttbgddt.pdf#page=1). Đối chiếu yêu cầu lớp 3–9 theo [bản PDF phụ lục có số trang trực tiếp](https://static3.luatvietnam.vn/genfile/contentmix/2018/12/26/noi-dung-mix-thong-tu-so-32-2018-tt-bgddt-110829.pdf#page=523), và lớp 10–12 theo [chương trình môn Tin học do Bộ GD&ĐT công bố](https://moet.gov.vn/content/vanban/Lists/VBDT/Attachments/1582/10-mon-tin-hoc-ngay-29-3-2022.pdf#page=39). Mỗi hàng trong `curriculum.json` ghi nguồn và vị trí yêu cầu cần đạt để người duyệt tìm lại được.

Dùng phạm vi và số lượng ở 00 cùng phụ lục Chương trình giáo dục phổ thông môn Tin học. Sửa `src/data/curriculum.json` và danh sách phân kỳ tương ứng. Giao lại cho 02 các thuộc tính mà học liệu cần để tra cứu và liên kết. Ghi nguồn, mục và phạm vi đối chiếu trên từng nhóm có liên quan.

## Đầu ra

- Mỗi khối lớp 3–12 hiện rõ các chủ đề, mục tiêu, kiến thức cần có và học liệu phù hợp. Lớp 10–12 có phân biệt nội dung cốt lõi, định hướng Tin học ứng dụng và định hướng Khoa học máy tính. Ghi rõ nội dung mở rộng khi có.
- Các mục có mã hoặc slug ổn định, nhãn chuẩn cho chủ đề và trạng thái thí điểm, đợt đầu hoặc dự kiến.
- Đợt đầu liệt kê ít nhất 12 bài học, 4 mô phỏng, 4 trò chơi và 6 cheatsheet cùng quan hệ giữa bài và hoạt động. Phần dự kiến chỉ rõ khoảng trống hoặc nội dung kế tiếp của từng khối.
- Bản đồ theo lớp hiển thị liên kết mô phỏng, trò chơi và cheatsheet; mục chưa có nội dung chỉ hiện trạng thái dự kiến, không tạo đường dẫn hỏng.

## Nghiệm thu

Đếm mục theo loại và kiểm tra đủ mười khối. Chọn ít nhất một mục mỗi khối để đối chiếu mục tiêu, chủ đề và kiến thức tiền đề. Với lớp 10–12, đối chiếu cả nhãn định hướng. Kiểm tra mã trùng, tiền đề vòng và liên kết trỏ tới học liệu chưa tồn tại. Đánh dấu rõ những mục chưa được xây để `/chuong-trinh/` thể hiện đúng tiến độ.

## Kết quả task 01

Ma trận có 30 mục cho đủ lớp 3–12, gắn 18 bài học vào 21 mục, 4 mô phỏng và 4 trò chơi. Sáu cheatsheet đã có mã ổn định và gắn với mục tiêu theo lớp; cả sáu còn ở trạng thái dự kiến vì thư mục phiếu tra nhanh chưa có nội dung. Các mục chưa có bài học cũng được đánh dấu dự kiến. Trang `/chuong-trinh/` kiểm tra mã trùng, đủ lớp, tiền đề hợp lệ và không có chu trình; đồng thời chỉ tạo liên kết tới học liệu đã có.

`npm run check` hoàn tất với 0 lỗi. Kiểm tra dữ liệu một lần ghi nhận 30 mục, 10 lớp, 18 slug bài học, 4 mô phỏng, 4 trò chơi, 6 cheatsheet dự kiến và không có mã thiếu, liên kết bài hỏng hoặc chu trình tiền đề. `npm run build` hiện dừng ở lỗi có sẵn ngoài phạm vi task này: `src/components/Activity.tsx` import `./activity.css` nhưng tệp CSS chưa tồn tại; lỗi này đã được ghi trong [HANDOFF](HANDOFF.md).

## Cập nhật sau lô bổ sung học liệu

Task 09 đã bổ sung các lô học liệu, đưa tổng kho lên 1.630 bài và 1.610 cheatsheet. Bản đồ có 1.433 mạch cho lớp 3–12; học liệu được gắn vào mạch có nguồn đối chiếu. Nội dung bổ trợ ngoài yêu cầu cụ thể được đánh dấu riêng, không gán nhầm thành chuẩn cốt lõi. Học liệu giữ trạng thái `draft` để chờ nghiệm thu luồng tích hợp. Kết quả kiểm tra và build cho đợt mới được ghi ở phần cập nhật dưới đây.

### Cập nhật sau lô 40 cặp mới

Lô trước bổ sung 40 bài và 40 cheatsheet về sức khỏe và thao tác thiết bị, web/thư điện tử, kỹ năng cộng tác và quyền riêng tư, lịch sử máy tính, chỉnh sửa ảnh/video, hiệu năng mạng, tiến trình và lập lịch CPU, gỡ lỗi Python, tìm kiếm chuỗi, cấu trúc dữ liệu truy vấn đoạn, nén/sửa lỗi dữ liệu, API REST, SQL phân tích, đánh giá học máy và ETL. Cả 40 bài lẫn 40 phiếu đều được gắn đúng một lần vào bản đồ; các mạch mở rộng được ghi nhãn riêng. `npm run check` có 0 lỗi, 0 cảnh báo và 3 gợi ý deprecation ở schema có sẵn; `npm run build` tạo 491 trang tĩnh và bước kiểm tra không phát hiện liên kết hoặc tài nguyên hỏng. Nội dung vẫn ở trạng thái `draft` chờ tích hợp task 08.

### Cập nhật sau lô 80 cặp mới

Ba nhóm và tôi đã bổ sung song song 80 bài và 80 cheatsheet cho lớp 3–12, nâng kho lên 330 bài và 310 phiếu. Lô này mở rộng kỹ năng số cơ bản, storyboard và bản đồ số; mạng, tệp, dữ liệu cảm biến, thiết kế khảo sát, quyền riêng tư, an toàn mạng và kiểm chứng nội dung AI; quản lý bộ nhớ, giao thức, công cụ Python và mô hình dữ liệu; cùng thuật toán đồ thị, profiling, thống kê, trực quan hóa, kiểm định mô hình và bảo mật web. Tạo 77 mạch bổ trợ mới, đưa tổng bản đồ lên 151; mỗi cặp mới được gắn đúng một lần. Sau rà soát chéo, đã chỉnh những bài gần trùng theo cấp độ và làm rõ các đáp án/giả định. `npm run check` có 0 lỗi, cảnh báo và gợi ý; `npm run build` tạo 655 trang, kiểm tra không có liên kết nội bộ hay tài nguyên hỏng.

### Cập nhật sau lô 80 cặp học liệu mới

Bổ sung song song 80 bài và 80 cheatsheet lớp 3–12, đưa tổng kho lên 410 bài và 390 phiếu. Nhóm lớp 3–5 mở rộng thao tác với sản phẩm số, hoạt cảnh, dữ liệu trò chơi và kiểm thử; lớp 6–8 bổ sung dữ liệu, giao tiếp mạng, quản lý tệp và quyền số; lớp 9–10 mở rộng âm thanh/video, mạng, Python và cấu hình dự án; lớp 11–12 có cơ sở dữ liệu, chất lượng phần mềm, API, JavaScript và khoa học dữ liệu. Tách các cặp gần trùng theo mục tiêu và độ khó trước khi tích hợp. Tạo 78 mạch bổ trợ mới; mỗi bài và phiếu đều có quan hệ riêng trong bản đồ. Nội dung giữ trạng thái `draft` và chưa thay thế yêu cầu cốt lõi. `npm run check` đạt 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 815 trang tĩnh; bước kiểm tra xác nhận liên kết nội bộ và tài nguyên tải trang hợp lệ.


### Cập nhật sau lô 120 cặp học liệu mới

Bổ sung 120 bài và 120 cheatsheet cho lớp 3–12, đưa tổng kho lên 530 bài và 510 phiếu. Ba nhóm soạn song song theo các dải lớp 3–5, 6–8, 9–10; nhóm điều phối bổ sung lớp 11–12. Lô mới bao gồm kỹ năng số, dữ liệu và mạng, lập trình Python/Scratch, cơ sở dữ liệu, thuật toán, kỹ thuật phần mềm, an toàn web và học máy. Gắn đủ 120 cặp vào 115 mạch bổ trợ mới cùng 2 mạch lớp 12 có sẵn; tổng bản đồ đạt 344 mạch. Rà soát chéo đã chỉnh ví dụ, đáp án và giải thích kỹ thuật; mọi bài và cheatsheet giữ trạng thái `draft`, có nguồn tham chiếu, không gán nhầm thành yêu cầu cốt lõi. Kiểm tra liên kết xác nhận đủ 120 cặp, không bài/phiếu mới nào bị bỏ sót hoặc gắn sai mạch. `npm run check` đạt 0 lỗi, 0 cảnh báo, 0 gợi ý; `npm run build` tạo 1055 trang tĩnh, kiểm tra liên kết nội bộ và tài nguyên đều đạt.


### Cập nhật sau lô 180 cặp học liệu cực lớn

Bổ sung 180 bài và 180 cheatsheet lớp 3–12, đưa tổng kho lên 710 bài và 690 phiếu. Ba nhóm soạn song song: 20 cặp cho mỗi lớp 3–8 và 15 cặp cho mỗi lớp 9–12. Nội dung mở rộng kỹ năng số, thao tác thiết bị, Scratch/Python, dữ liệu, mạng, cơ sở dữ liệu, thuật toán, phần mềm, AI và khả năng tiếp cận web. Sau rà soát chéo, đã thay các mục có mục tiêu trùng với kho cũ hoặc trùng nhau, chỉnh ví dụ và làm rõ đáp án. Tất cả 180 cặp được gắn vào 169 mạch bổ trợ mới và 5 mạch bổ trợ đã có; bản đồ tăng lên 513 mạch. Bài và cheatsheet mới giữ trạng thái `draft`, có nguồn tham chiếu và được phân biệt với yêu cầu cốt lõi. Kiểm kê xác nhận mỗi cặp khớp lớp/chủ đề, đủ liên kết và không có ID trùng. `npm run check` đạt 0 lỗi, 0 cảnh báo, 0 gợi ý; `npm run build` tạo 1415 trang tĩnh, kiểm tra liên kết nội bộ và tài nguyên đều đạt.

### Cập nhật sau lô 240 cặp học liệu cực lớn

- Ba nhóm đã soạn song song 240 bài và 240 cheatsheet, đúng phân bổ G3=27, G4=27, G5=26; G6=27, G7=27, G8=26; G9–12 mỗi lớp 20. Tổng kho đạt 950 bài và 930 phiếu.
- Rà soát chéo đã thay các mục trùng mục tiêu và cập nhật ví dụ, bài luyện, đáp án, sheet. Lô bao quát thuật toán, dữ liệu, mạng, an toàn số, tệp, âm thanh/hình ảnh/video, nội dung web, lập trình, đồ thị, cơ sở dữ liệu và kỹ năng số.
- Gắn đủ 240 cặp vào 240 mạch bổ trợ mới; bản đồ có 753 mạch. Mỗi lesson và sheet khớp lớp/chủ đề, liên kết sheet→lesson đúng, không có học liệu lẻ. Mỗi sheet có 6 điểm tra nhanh, tổng 1.440. Các mạch giữ `draft` và có nguồn tham chiếu theo lớp.
- `npm run check` đạt 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 1.895 trang tĩnh; kiểm tra liên kết nội bộ và tài nguyên đều đạt. Không chạy bộ test.

### Cập nhật sau lô 320 cặp học liệu cực lớn

Bổ sung 320 bài và 320 cheatsheet, đưa tổng kho lên 1.270 bài và 1.250 phiếu. Phân bổ: G5=2, G6=27, G7=27, G8=26, G9=70, G10=70, G11=49, G12=49; không thêm cặp lớp 3–4 sau khi rà soát danh mục. Gắn đủ 320 cặp vào 320 mạch bổ trợ mới, nâng bản đồ lên 1.073 mạch. Mọi mạch mới giữ trạng thái draft, có nguồn tham chiếu theo lớp và không được coi nhầm là yêu cầu cốt lõi. npm run check đạt 0 lỗi, 0 cảnh báo, 0 gợi ý; npm run build tạo 2.535 trang và kiểm tra tuyến, liên kết nội bộ, tài nguyên đều đạt.

### Cập nhật sau lô 360 cặp chuyên đề THPT/HSG/ICPC

Bổ sung song song 360 bài và 360 cheatsheet cho lớp 10–12, mỗi khối 120 cặp; tổng kho đạt 1.630 bài, 1.610 cheatsheet và 1.433 mạch chương trình. Lớp 10 tập trung nền tảng C++17, STL và kỹ thuật triển khai thi; lớp 11 mở rộng chứng minh, tổ hợp, số học, quy hoạch động và thuật toán HSG; lớp 12 bổ sung thuật toán nâng cao cho ICPC/HSG như đồ thị, luồng, cây, chuỗi, xử lý ngoại tuyến và các chủ đề toán rời rạc. Từng cặp được gắn vào một mạch bổ trợ có nguồn tham chiếu; trạng thái vẫn là `draft`, tách biệt với chuẩn cốt lõi.

Rà soát cấu trúc xác nhận đủ 360 cặp, metadata và liên kết hai chiều khớp, không tiêu đề trùng chính xác; mỗi phiếu có 6 gạch đầu dòng, mỗi bài có ít nhất 2 bài tập kèm đáp án. Rà soát kỹ thuật chuyên sâu đã chỉnh các lỗi biên và giả định thuật toán ở cả ba khối. `npm run check` đạt 0 lỗi, 0 cảnh báo, 0 gợi ý; `npm run build` tạo 3.255 trang tĩnh và bước hậu kiểm xác nhận liên kết nội bộ, tài nguyên tải trang hợp lệ. Không chạy `npm test`; không có trình biên dịch C++ native trong môi trường để biên dịch các snippet.
