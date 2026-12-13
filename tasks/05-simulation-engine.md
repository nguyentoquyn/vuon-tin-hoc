# 05 · Engine mô phỏng

**Phụ trách** · Sol Max. **Phụ thuộc** · [02](02-content-contract.md). **Trạng thái** · Hoàn tất, 10/12/2026.

## Đầu vào và vùng sửa

Dùng hợp đồng mô phỏng và mục tiêu học tập của 02. Sửa `src/lib/activity.ts`, phần phát mô phỏng trong `src/components/Activity.tsx` và các ca mô phỏng trong `tests/activity.test.ts`. Chốt cách gắn slug mô phỏng với trình phát trong route chi tiết trước khi tích hợp. Phối hợp với 06 về phần dùng chung.

## Đầu ra

- Engine biểu diễn đầu vào, bước hiện tại, trạng thái trung gian và kết quả. Cùng đầu vào và thao tác cho cùng chuỗi trạng thái.
- Mô phỏng có hướng dẫn, nút điều khiển gắn với trạng thái và thao tác đặt lại về bước đầu của cấu hình đang chọn. Khi chạy tự động, người dùng có thể dừng và tiếp tục. Bộ đếm thời gian được dọn khi rời trang.
- Mô phỏng thí điểm Tìm kiếm trên dãy ở `/mo-phong/tim-kiem/` liên kết với bài ở 07. Trace tìm kiếm tuần tự và nhị phân cho biết ô đang kiểm tra, khoảng xét và kết quả. Chuyển trace đã kiểm tra cho 06 và ghi cách thêm mô phỏng mới để 10 dùng lại.

## Nghiệm thu

Chạy kiểm tra lõi với mục tiêu có mặt, vắng mặt, nằm ở đầu và cuối dãy. Thử dãy rỗng và dãy chưa sắp xếp theo hợp đồng. Trên trình duyệt, đối chiếu chuỗi ô đã xét với kết quả tính tay, đặt lại giữa chừng rồi lặp lại. Thử tạm dừng và rời trang khi đang chạy tự động. Kiểm tra nút thao tác bằng bàn phím và dùng cả nhãn để nhận biết kết quả.

## Hợp đồng trace tìm kiếm

Gọi `createSearchTrace(values, target, method)` trong `src/lib/activity.ts`. Dùng `"linear"` cho tuần tự và `"binary"` cho nhị phân. Đầu vào là dãy số hữu hạn và một số nguyên an toàn cần tìm. Trace dùng bản sao của dãy nên mỗi bước giữ nguyên giá trị nếu dãy đầu vào thay đổi sau đó.

| Thuộc tính | Ý nghĩa |
| --- | --- |
| `frames[0]` | Trạng thái sẵn sàng, hoặc trạng thái `blocked` nếu thiếu số muốn tìm hay dãy không hợp lệ với thuật toán. |
| `frame.search.phase` | Trạng thái `ready`, `bounds`, `inspect`, `compare`, `narrow`, `found`, `not-found` hoặc `blocked`. |
| `frame.search.current` | Chỉ số ô đang xét, bắt đầu từ 0. Ở bước `inspect`, lấy trường này để đọc ô vừa chọn. |
| `frame.search.low`, `high` | Hai đầu của khoảng xét, tính cả hai đầu. Khoảng rỗng khi `low > high`. |
| `frame.search.checked` | Các chỉ số đã so sánh theo thứ tự, mỗi ô ghi một lần. |
| `frame.search.found`, `frame.output` | `found` là chỉ số tìm thấy hoặc `null`. Bước kết thúc trả chỉ số hoặc `-1` nếu vắng mặt, kể cả dãy rỗng. |

### Dùng chung với 06 và 07

Dùng `SEARCH_DATASETS.sorted` và số cần tìm `25`. Với dãy `[3, 7, 12, 19, 25, 34, 46, 58]`, tuần tự xét `0, 1, 2, 3, 4`, nhị phân xét `3, 5, 4`. Cả hai trả chỉ số `4`.

Để đặt câu hỏi cho game 06, lấy một bước `narrow` làm trạng thái đề bài. Đáp án là `search.current` của bước `inspect` kế tiếp, nếu có. Chẳng hạn sau khi so sánh `ds[3] = 19` với `25`, khoảng còn từ `4` đến `7`. Ô kế tiếp là `5`, có giá trị `34`. Dùng cùng dãy và cách gọi chỉ số khi soạn bài và phiếu ở task 07.

### Thêm mô phỏng ở 10

- Đăng ký slug, tên, mô tả và bài liên quan trong `src/lib/resources.ts`. `src/pages/[kind]/[slug].astro` đưa slug tới `Activity` khi loại là `mo-phong`. Trang mô phỏng hiện nút về bài gốc.
- Thêm slug vào `SIMULATION_SLUGS` và viết hàm tạo `Trace` trong `src/lib/activity.ts`. `code` là các dòng mã hiển thị. Mỗi `frame` có dòng đang xét, diễn giải, bản sao giá trị biến và `output` tại bước có kết quả.
- Nối phần cấu hình trong `Simulation` với `SimulationRunner`. Đặt `runKey` theo slug và các đầu vào ảnh hưởng đến trace để khi đổi cấu hình, trình phát quay lại bước đầu và dọn hẹn giờ của lượt cũ.

## Kết quả nghiệm thu

- `npm test` qua 19 ca, gồm 8 ca mới cho trace. `npm run check` có 0 lỗi. Astro tạo 29 trang tĩnh. Kiểm kê của `npm run build` vẫn chờ đủ sáu cheatsheet.
- Chrome ở 375 px và 1280 px xác nhận thứ tự ô đã xét, khoảng xét, kết quả, nút bàn phím và đặt lại. Đã thử thiếu số muốn tìm, dãy rỗng, dãy xáo trộn, tìm thấy và không tìm thấy. Mở phần mã Python để đối chiếu dòng trả về với kết quả.
- Chạy tự động tiếp tục đúng bước sau tạm dừng. Sự kiện rời trang dọn hẹn giờ và quay lại mô phỏng không tự chạy tiếp. Bài Tìm kiếm và mô phỏng mở qua liên kết hai chiều. Ba mô phỏng dùng chung trình phát vẫn trả kết quả như trước.
