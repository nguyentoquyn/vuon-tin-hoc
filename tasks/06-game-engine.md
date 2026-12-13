# 06 · Engine trò chơi

**Phụ trách** · Sol High. **Phụ thuộc** · [02](02-content-contract.md), [05](05-simulation-engine.md). **Trạng thái** · Hoàn tất, 10/12/2026.

## Đầu vào và vùng sửa

Dùng mục tiêu học tập và hợp đồng ở 02 cùng trace tìm kiếm ở 05. Sửa `src/lib/activityGames.ts`, phần trò chơi trong `src/components/Activity.tsx` và các ca trò chơi trong `tests/activity.test.ts`. Tách dữ liệu vòng chơi khỏi luật của từng trò để thêm vòng không đổi engine.

## Đầu ra

- Có trạng thái bắt đầu, đang chơi, phản hồi và hoàn tất. Luật điểm hoặc điều kiện hoàn tất thể hiện trong hướng dẫn người chơi.
- Chơi lại đưa điểm, thử thách và phản hồi về trạng thái khởi đầu của vòng mới. Nếu thứ tự xáo trộn, kiểm tra lõi có thể dùng đầu vào xác định.
- Trò chơi thí điểm Đoán bước tiếp theo ở `/tro-choi/doan-buoc/` lấy đáp án từ trace tìm kiếm của 05. Hành động chính có nút hoặc điều khiển dùng được bằng bàn phím và chạm. Trò chơi xếp thẻ Python có yêu cầu bổ sung ở [14](14-dung-man-hinh.md).

## Nghiệm thu

Chạy kiểm tra cho đáp án đúng, sai, nhiều lần nhấn trong cùng lượt, lượt cuối và chơi lại. Trên trình duyệt, hoàn thành ít nhất một vòng bằng bàn phím và một vòng bằng thao tác chạm nếu có thiết bị. Đối chiếu điểm, phản hồi và trạng thái kết thúc với luật đã mô tả.

## Bàn giao Đoán bước tiếp theo

- `/tro-choi/doan-buoc/` đưa học sinh vào trạm dò số của Bíp. Chọn trực tiếp ô trên dãy. Bàn chơi đánh dấu các ô còn trong khoảng xét, ô vừa được Bíp kiểm tra và ô học sinh chọn. Hiệu ứng quét đánh dấu ô thật từ trace, còn chuyển động của Bíp phản hồi đúng hoặc sai. Tùy chọn giảm chuyển động tắt các hiệu ứng động.
- Mỗi câu ghi nhận lần chọn đầu tiên và cộng 1 điểm nếu đúng. Bốn câu dùng cùng dãy mẫu của task 05. Có câu tuần tự, thu hẹp sang phải, thu hẹp sang trái và khoảng rỗng sau lần xét cuối.
- `predictionPrompts` trong `src/lib/activityGames.ts` khai báo thuật toán, mục tiêu và số ô đã xét trước câu hỏi. `makePredictionRound` đọc trạng thái trước, ô `inspect` và trạng thái sau từ `createSearchTrace`. Ví dụ ở câu 2, khoảng `4–7` dẫn tới ô `5`, rồi còn khoảng `4–4`.
- `updatePredictionRun` quản lý các trạng thái bắt đầu, đang chơi, phản hồi và kết thúc. Component `SearchPredictionGame` hiển thị điểm và trạng thái, dùng nút bình thường để chạm hoặc thao tác bằng bàn phím. Nút Xem mô phỏng ở kết quả dẫn về `/mo-phong/tim-kiem/`.

## Kết quả nghiệm thu

- `npm test` qua 22 ca, gồm ca đối chiếu trace, chọn đúng hoặc sai, nhấn lặp, kết thúc và chơi lại. `npm run check` có 0 lỗi. Astro dựng được 29 trang, bước kiểm kê phát hành vẫn chờ đủ sáu cheatsheet.
- Chrome chạy đủ bốn câu bằng bàn phím ở 1280 px và chạm mô phỏng ở 375 px. Cả hai lượt đều đạt 3/4 khi chọn sai một câu, hiển thị đúng khoảng và phản hồi, rồi đặt lại điểm về 0 khi chơi lại. Đã kiểm tra hiệu ứng theo tùy chọn giảm chuyển động.
- Mở trực tiếp được Xếp lệnh, Thám tử tìm lỗi và Đúng màn hình.
