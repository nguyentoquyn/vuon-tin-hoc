# 14 · Đúng màn hình

**Phụ trách** · Sol High triển khai. Luna Max kiểm tra lời hướng dẫn, độ khó và phản hồi cho học sinh trong [11](11-release-review.md). **Phụ thuộc** · [08](08-pilot-integration.md).

## Đầu vào và phạm vi chỉnh sửa

Dùng hợp đồng trò chơi, layout trang chi tiết và cơ chế đăng ký hoạt động từ 02, 03, 06. Dùng bài Python cơ bản để xác định kiến thức tiền đề về `print`, thứ tự câu lệnh và đầu ra từng dòng. Mỗi vòng khai báo các dòng đích và danh sách thẻ có định danh riêng.

Đích tích hợp là `/tro-choi/dung-man-hinh/`. Phần triển khai dự kiến gồm thành phần React, CSS và mô-đun luật riêng của trò chơi, mục đăng ký trong `src/lib/resources.ts`, điểm nhúng trong route chi tiết và bài kiểm tra luật. Sắp vùng sửa với [10](10-simulations-and-games.md) trước khi thay đổi danh mục hoặc route chung.

## Luồng chơi

Giữ cùng hệ chữ, khoảng cách và nút điều khiển với trang trò chơi của Vườn Tin Học. Riêng màn hình kết quả là một khung viền đen bo tròn, nền trắng, đầu ra dùng chữ đơn cách. Đặt nét mặt của máy ở mép dưới để học sinh phân biệt lời phản hồi với kết quả do lệnh `print` tạo ra. Khi sai, máy có thể hiện `(•_•)` cùng lời nhắc “Máy rất nghe lời… xem lại dòng 2 nhé”; thay số dòng bằng vị trí sai thực tế. Khi đúng, hiện `(•‿•)` cùng lời “Khớp rồi!” và thời gian hoàn thành.

1. Học sinh đọc mục tiêu và xem hình mẫu trên màn hình máy tính đơn sắc. Đồng hồ hiển thị thời gian ở 0 trước thao tác đầu tiên.
2. Mỗi thẻ hiển thị một câu lệnh Python `print("…")`. Học sinh kéo thẻ hoặc chạm để đưa thẻ vào chuỗi lệnh, rồi đổi thứ tự hoặc đưa ra lại. Cung cấp nút tương đương để thêm, đưa lên, đưa xuống và gỡ bằng bàn phím. Đồng hồ bắt đầu khi thẻ đầu tiên được đặt vào chuỗi.
3. Màn hình xem trước hiển thị từng dòng theo thứ tự thẻ hiện tại. Dùng kiểu chữ đơn cách, giữ khoảng trắng cần thiết của hình và để hai màn hình mẫu, xem trước có tên riêng. Quy tắc ghép đầu ra dùng dữ liệu thẻ và ngữ nghĩa xuống dòng của `print`.
4. Khi học sinh chọn **Kiểm tra**, đối chiếu đầu ra với mẫu từng dòng. Đúng thì dừng đồng hồ, giữ thời gian đạt được, cập nhật điểm một lần và cho đi tiếp. Sai thì nêu dòng chưa khớp hoặc còn thiếu, đồng hồ tiếp tục chạy và học sinh có thể sửa.
5. **Thử lại** trả vòng hiện tại về trạng thái ban đầu và đồng hồ về 0. Sau vòng cuối, hiện số mẫu khớp và nút **Chơi lại** để đưa đồng hồ, điểm, phản hồi, vòng và các thẻ về đầu lượt mới.

## Dữ liệu, thời gian và phản hồi

- Có vòng ngắn để làm quen và các vòng sau tăng số dòng hoặc thêm thẻ gây nhiễu. Dùng tối thiểu một hình có khoảng trắng đầu hoặc giữa dòng, một hình có dòng giống nhau, và một vòng có thẻ thừa. Hai chuỗi thẻ cho cùng đầu ra đều được chấp nhận.
- Hiển thị thời gian đã dùng theo phút và giây. Tính từ mốc đặt thẻ đầu tiên để thời gian vẫn đúng khi đổi tab hoặc trình duyệt cập nhật giao diện chậm. Dọn bộ đếm khi trả vòng về đầu, hoàn tất vòng hoặc rời trang.
- Phản hồi cho biết đúng, sai hoặc còn thiếu dòng bằng văn bản. Điểm, thời gian và điều khiển có nhãn rõ. Thông báo trạng thái đọc được mà không phải dựa vào màu hay hiệu ứng.
- Ví dụ kiểm tra có ba thẻ `print("╭───╮")`, `print("│ ✦ │")` và `print("╰───╯")`. Đầu ra phải tạo ba dòng theo đúng thứ tự, giữ khoảng cách trong dòng giữa. Đổi hai dòng phải cho phản hồi sai và cho học sinh sửa.

## Nghiệm thu

| Ca | Kết quả cần quan sát |
| --- | --- |
| Kéo thả, chạm và bàn phím | Cả ba cách đều thêm, bỏ và sắp lại thẻ được. Trạng thái chuỗi và màn hình xem trước phản ánh cùng thứ tự. |
| Đầu ra đúng | Xếp đúng, kiểm tra thành công, đồng hồ dừng và điểm chỉ tăng một lần dù nhấn lặp. |
| Đầu ra sai hoặc thiếu | Thông báo chỉ ra sai khác, điểm giữ nguyên, đồng hồ tiếp tục và học sinh sửa được chuỗi. Thứ tự thẻ có cùng đầu ra, gồm trường hợp dòng lặp, được chấp nhận. |
| Đồng hồ | Mở vòng và quan sát vẫn ở 0 trước khi xếp. Đặt thẻ đầu tiên rồi đổi tab và quay lại. Thời gian tiếp tục theo mốc đã bắt đầu. |
| Thử lại và chơi lại | Thử lại giữa vòng đưa thẻ, phản hồi và đồng hồ về đầu vòng. Chơi lại sau lượt cuối đưa điểm và số vòng về đầu lượt. Đồng hồ chạy lại từ lần đặt thẻ đầu tiên của lượt mới. |
| Màn hình hẹp và rộng | Ở 375 px và 1280 px, hai vùng mẫu và xem trước đọc được, điều khiển tiếp cận được và dòng hình giữ khoảng trắng. |

Chạy `npm test` và `npm run build`, mở URL trực tiếp trong preview và ghi kết quả từng ca. Kiểm tra trò chơi xuất hiện trong thư viện và liên kết về bài Python cơ bản. Chuyển bằng chứng nghiệm thu cho [10](10-simulations-and-games.md) và [11](11-release-review.md).
