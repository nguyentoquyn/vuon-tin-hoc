# Bàn giao triển khai Vườn Tin Học

**Nâng cấp trải nghiệm VT-01–20** · [Kế hoạch tổng](experience/README.md) · [Bàn giao thiết kế](experience/HANDOFF.md) · [Kiểm thử](experience/QA.md)

**Điều phối và nghiệm thu** · Sol Max. Mỗi tệp ghi rõ người thực hiện, đầu vào, vùng sửa, đầu ra và cách kiểm tra. Số tệp là mã tham chiếu để giao việc và ghi kết quả.

## Mục tiêu

Xây dựng thư viện Tin học bằng tiếng Việt cho học sinh lớp 3–12, gồm máy tính, dữ liệu, mạng/Internet, an toàn số, lập trình và Khoa học máy tính; không đưa Word, Excel vào phạm vi. Học sinh mở học liệu, luyện tập và đánh dấu ngay trong phiên truy cập ẩn danh. Dấu trang được lưu trên thiết bị.

Bản phát hành đầu yêu cầu ít nhất 12 bài học, 4 mô phỏng, 4 trò chơi, 6 cheatsheet và bản đồ chương trình. Luồng thí điểm đã chọn là Tìm kiếm trên dãy (`tim-kiem`).

## Mốc bàn giao

| Mốc | Phạm vi | Trạng thái nghiệm thu |
| --- | --- | --- |
| M0 | Ma trận yêu cầu lập trình lớp 3–12 có nguồn đối chiếu · 01 | Đã hoàn tất · 10/12/2026 |
| M1 | Luồng thí điểm Tìm kiếm trên dãy · 02–08 | Đã tích hợp và kiểm tra trên bản dựng cục bộ · 11/12/2026 |
| M2 | Bộ học liệu đầu, bốn mô phỏng, bốn trò chơi, kiểm tra và bàn giao bản phát hành · 09–12, 14 | Chờ |
| M3 | Phủ các yêu cầu lập trình còn lại, đối chiếu từng bài với ma trận và công bố độ phủ theo lớp · 13 | Chờ |

Tài liệu này dùng để giao triển khai. Đường dẫn tệp nguồn là đích làm việc dự kiến. Bất kỳ mã, dữ liệu hoặc bản dựng nào hiện diện trong thư mục dự án được coi là bản nháp cho tới khi người phụ trách ghi kết quả nghiệm thu của mốc tương ứng.

Xem tình trạng thư mục dự án tại [Ghi chú bàn giao](HANDOFF.md).

## Thứ tự giao việc

| Mã | Việc | Phụ trách | Phụ thuộc |
| --- | --- | --- | --- |
| 01 | [Lập bản đồ chương trình](01-curriculum-map.md) | Luna Max | 00 |
| 02 | [Chốt hợp đồng học liệu](02-content-contract.md) · Hoàn tất | Sol Max | 01 |
| 03 | [Dựng khung website](03-site-shell.md) · Hoàn tất | Sol High | 02 |
| 04 | [Tìm kiếm và đánh dấu](04-search.md) · Hoàn tất | Sol High | 02, 03 |
| 05 | [Xây engine mô phỏng](05-simulation-engine.md) · Hoàn tất | Sol Max | 02 |
| 06 | [Xây engine trò chơi](06-game-engine.md) · Hoàn tất | Sol High | 02, 05 |
| 07 | [Soạn bài học thí điểm](07-pilot-lesson.md) · Hoàn tất | Luna Max | 01, 02 |
| 08 | [Tích hợp thí điểm](08-pilot-integration.md) · Hoàn tất | Sol High | 03, 04, 05, 06, 07 |
| 09 | [Hoàn thiện bài học và cheatsheet](09-lessons-and-cheatsheets.md) · lô đã soạn 1.630 bài và 1.610 cheatsheet; hiện kho có 1.632 và 1.612 | Luna Max | 08 |
| 10 | [Hoàn thiện mô phỏng và trò chơi](10-simulations-and-games.md) | Sol High | 08 |
| 14 | [Làm trò chơi Đúng màn hình](14-dung-man-hinh.md) | Sol High | 08 |
| 11 | [Nghiệm thu bản phát hành](11-release-review.md) | Luna Max | 09, 10, 14 |
| 12 | [Chuẩn bị và phát hành](12-release.md) | Sol High | 11 |
| 13 | [Mở rộng chương trình theo trục SGK hiện hành](13-curriculum-expansion.md) · chỉ mục 209 bài/209 trang, 209 mục phủ một phần; A1–A6 thêm 226 cặp + 2 phiếu bổ sung; A6 có 123 cặp, 41 mỗi khối | Luna Max + Sol High | 12 |
| 15 | [Mở rộng chỉ mục học liệu AI THPT](../docs/thpt-ai-resource-map.md) · 548 bản ghi: 54 bài OLM và 494 nguồn sách, khung BGDĐT, luyện tập, tập huấn đa môn, dự án/OER và tài liệu đối chiếu | Tiếp tục mở rộng nguồn trường/ngành và map SGK/YCCĐ; rà quyền truy cập/license | 13 |

Sau 02, có thể giao 03, 05 và 07 song song. 04 dùng khung điều hướng của 03. 06 dùng trace của 05 để kiểm tra đáp án trò chơi dự đoán bước tiếp theo. Lô gần nhất thêm 360 cặp lớp 10–12, có thể mở qua bộ lọc **Bồi dưỡng HSG/ICPC**. Với đợt mở rộng THPT, dùng [trục SGK hiện hành](../docs/thpt-sgk-spine.md) trước khi chọn lỗ hổng nội dung. Task 08 đã kiểm tra luồng thí điểm trên bản dựng cục bộ. Giao 10 và 14 theo vùng sửa. Nếu cả hai cần thay danh mục hoặc route, Sol High gom phần tích hợp vào một thay đổi.

## Cách bàn giao

- Bắt đầu từ nội dung và route hiện có. Điều phối viên kiểm tra trạng thái từng hạng mục trước khi giao phần còn thiếu.
- Ghi lại tệp đã sửa, đường dẫn có thể mở, lệnh đã chạy, kết quả quan sát và trường hợp còn chờ. Nếu một tiêu chí cần kiểm tra trên trình duyệt, ghi thiết bị hoặc kích thước cửa sổ và thao tác đã thử.
- Với mỗi thay đổi dữ liệu, kiểm tra liên kết giữa bản đồ, học liệu và hoạt động. Dùng chung slug đã chốt để liên kết và lưu dấu vẫn mở đúng đích.
- Chạy `npm test` và `npm run build` khi có thay đổi tích hợp. Điều phối viên xác nhận các kiểm tra cần thiết trước khi giao bước phụ thuộc.
