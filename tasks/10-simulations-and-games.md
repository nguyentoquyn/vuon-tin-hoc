# 10 · Hoàn thiện mô phỏng và trò chơi

**Phụ trách** · Sol High. **Phụ thuộc** · [08](08-pilot-integration.md).

## Kết quả phần mô phỏng · 12/12/2026

Bốn mô phỏng dùng trình phát hiện tại và xuất hiện qua bộ lọc **Mô phỏng** của Thư viện và từng mạch trong Theo lớp.

| Mô phỏng | Bài học | Cheatsheet |
| --- | --- | --- |
| `thu-tu-lenh` · Đổi thứ tự cộng và nhân, xem điểm sau mỗi bước | `thu-tu-lenh` | `cac-buoc-va-thu-tu` |
| `re-nhanh` · So sánh điểm 4 và 5 để thấy nhánh được chọn | `re-nhanh` | `cau-truc-dieu-khien` |
| `vong-lap` · Theo dấu các số đã cộng và tổng tạm, kể cả 0 lượt | `vong-lap` | `cau-truc-dieu-khien` |
| `tim-kiem` · So sánh số ô đã xét và giá trị trả về | `tim-kiem` | `tim-kiem` |

Danh sách mô phỏng trong `src/lib/resources.ts` khai báo bài và phiếu. Mỗi bộ được đối chiếu với cùng một mạch chương trình khi dựng web. Trang bài, mô phỏng và phiếu tạo các nút điều hướng từ cấu hình này. Phiếu Cấu trúc điều khiển mở được cả hai mô phỏng lớp 5.

Kiểm thử đạt 45/45, Astro không báo lỗi, cảnh báo hay gợi ý. Bản dựng riêng tạo 3.255 trang và qua hậu kiểm liên kết, tài nguyên. Trên trình duyệt đã chạy hết bốn mô phỏng, đổi dữ liệu, đặt lại, thử chạy tự động và tạm dừng. Đã kiểm tra đường đi từ thư viện và chương trình, đường về bài và phiếu, thao tác bàn phím và trang Tìm kiếm ở khung 375 px. Nghiệm thu Game thuộc phiên làm việc song song.

## Đầu vào và vùng sửa

Dùng engine và hoạt động mẫu của 05, 06, 08 cùng danh sách ở 01. Sửa dữ liệu hoạt động trong `src/lib/resources.ts`, thuật toán trong `src/lib/activity.ts`, vòng chơi trong `src/lib/activityGames.ts` và bộ kiểm tra tương ứng. Với Đúng màn hình, dùng `src/components/MonitorGame.tsx`, `src/components/monitor.css` và `src/lib/monitor.ts`. Báo cho 09 các slug hoặc quan hệ thay đổi.

## Đầu ra

- Tổng cộng 4 mô phỏng và 4 trò chơi trong đợt đầu, gồm mục thí điểm. Mỗi mục ghi khối lớp, mục tiêu học tập, hướng dẫn thao tác và cách đọc kết quả.
- [14 · Đúng màn hình](14-dung-man-hinh.md) cho học sinh sắp các thẻ `print` của Python để tái tạo hình mẫu trên màn hình đơn sắc, với đồng hồ đo thời gian làm bài. Tích hợp route `/tro-choi/dung-man-hinh/` cùng kết quả nghiệm thu của 14.
- Trạng thái mô phỏng, đáp án trò chơi và phản hồi có thể đối chiếu với quy tắc trong bài học liên kết. Đặt lại hoặc chơi lại hoạt động bằng bàn phím và chạm.
- Các hoạt động xuất hiện trong thư viện, trang chương trình và nhóm học liệu liên quan tương ứng.

## Nghiệm thu

Chạy `npm test` và `npm run build`. Với mỗi mô phỏng, làm từ đầu đến cuối, thử thiết lập biên và đặt lại giữa chừng. Với mỗi trò chơi, hoàn thành một vòng gồm cả đúng lẫn sai, đối chiếu phản hồi, chơi lại và kiểm tra điểm được làm mới. Với Đúng màn hình, thử xếp lại thẻ bằng kéo thả và chạm, so sánh từng dòng kết quả với hình mẫu, kiểm tra đồng hồ bắt đầu ở lần xếp đầu và dừng khi nộp đúng. Mở cả tám URL chi tiết và kiểm tra liên kết về bài hoặc thư viện.
