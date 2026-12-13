# Học qua chơi ngay trong bài

## Quyết định thiết kế

Mỗi hoạt động phải trả lời được câu hỏi “chi tiết nào của bài đang được luyện?”. Không suy đoán liên kết chỉ vì trùng một từ khóa. Học sinh đọc nguyên lý, quan sát ví dụ, thử quyết định trong trò chơi, xem lại lỗi và quay về phần giải thích. Giáo viên có thể mở riêng bàn chơi để trình chiếu.

## Thứ tự triển khai

1. Lập bản đồ ở lúc build. Ghép đúng mã bài trong cấu hình mô phỏng, đề Bíp khai báo trong bài và trường lesson của máy thi. Kiểm tra mọi mã bài, URL, cấp học, số màn. Giữ các ví dụ riêng của bài ngay cả khi có nhiều đề. Phiếu tra nhanh dẫn ngược về bài gốc.
2. Ưu tiên trò chơi. Sau phần giải thích hoặc ví dụ, ngay trước câu hỏi luyện tập, chèn trạm có tên nhiệm vụ, nút chơi và các lựa chọn cùng chủ đề. Đặt máy thi hoặc Bíp trước mô phỏng. Mở trong bài theo yêu cầu, dùng chính bàn chơi, luật chấm, hồ sơ và bản lưu đang có. Không nhân đôi logic chấm điểm. Khép lại để đọc tiếp, giữ lượt khi thu gọn. Cho mở bản đầy đủ nếu cần.
3. Bổ sung trò chơi ôn bằng câu hỏi của chính bài. Chỉ ghép từng cặp khi danh sách câu hỏi và lời giải tương ứng. Nếu chỉ có một câu tự luận, học sinh tự đối chiếu với lời giải. Cho làm lại riêng câu sai. Không tạo đáp án giả hoặc ghép chéo giữa các bài. Giữ nguyên văn bản gốc để in, sao chép và học khi thiếu JavaScript.
4. Mô phỏng dùng cùng trạm với trò chơi. Chỉ khởi động khi chọn, có đầu vào và điều khiển từng bước. Không tự tải nhiều studio khi mở bài. Không để liên kết trong khung biến thành các trang lồng nhau. Có đường mở riêng, xử lý mất mạng, không hứa trò chơi khả dụng nếu chưa tải gói.
5. Bố cục và trình tự. Ưu tiên tài nguyên cùng bộ, sau đó là kiến thức nền, bài kế trong cùng yêu cầu cần đạt và chuyên đề nối tiếp theo quan hệ prerequisites. Gắn nhãn lý do, bỏ đề xuất dựa trên từ khóa chung. Nếu thiếu quan hệ rõ ràng thì không ép đủ số thẻ.
6. Kiểm chứng trước khi bàn giao. Thử với bài Tiểu học, tìm kiếm THCS, Kruskal, ba lô và bài không có máy. Kiểm tra màn hẹp, bàn phím, lưu điểm sau tải lại, mục lục, chế độ sáng tối, bản in và trang tra nhanh. Đếm theo URL bài riêng biệt. Đo tài nguyên trước và sau khi mở trạm. Chạy test, kiểm tra kiểu, build và kiểm tra liên kết.

## Tiêu chí mở rộng

Bổ sung máy đi kèm bài nguồn và gợi ý sư phạm. Khi bài có nhiều hoạt động, hiển thị một bàn mỗi lần. Dùng kết quả kiểm kê để soạn tiếp trò chơi riêng cho các khoảng trống. Thống kê tách biệt máy thực hành, mô phỏng và trò ôn câu hỏi.
 
## Kết quả kiểm kê

- 1.632 bài có hoạt động ôn. Trong đó 1.326 bài ghép lời giải và 306 bài lật thẻ tự đối chiếu. Số liệu đo trên HTML đã dựng, dùng cùng hàm nhận diện với trang đọc. Chưa có rà soát sư phạm thủ công từng cặp câu hỏi.
- 13 bài có bàn chơi chuyên biệt, gồm 4 bài dùng đề Bíp và 9 bài có máy thi. Có 179 mô phỏng trong 178 bài. Những nhóm này có giao nhau.
- Mỗi lần chỉ mở một bàn. Thu gọn giữ bàn hiện tại, đổi hoạt động hoặc đổi nhiệm vụ sẽ khởi tạo bàn khác. Điểm sao dùng cơ chế của Game. Lượt ghép và lật thẻ chỉ tồn tại trong trang hiện tại.
- Thử Chrome ở các chiều rộng 320, 375, 768 và 1.440 px. Đã thử chọn cạnh, lưu sao và tải lại Kruskal, đổi nhiệm vụ tìm kiếm, chuyển sang mô phỏng, quay về đề mục kế, ôn riêng câu sai và kiểm tra bản in. Kiểm tra tự động đường dẫn khi build nằm trong scripts/check-dist.mjs.
 
## Đợt mở rộng máy chơi chuyên đề

Đấu trường tăng từ 9 máy lên 41 máy, từ 42 lên 170 màn. Thêm 32 bài có máy riêng, nâng tổng số bài có bàn chơi chuyên biệt lên 45 khi tính cả 4 bài dùng đề Bíp. Mỗi máy mới có 4 màn và gắn với một bộ bài, phiếu tra và mô phỏng.

| Nhóm | Nội dung |
| --- | --- |
| Đồ thị và cây | Euler, Hamilton, topo, tô màu, cầu, tập độc lập, ghép cạnh, đổi gốc |
| Xử lý xâu | KMP, chu kỳ, mảng Z, Manacher, Booth, mảng hậu tố, LCP, Trie |
| Tối ưu trạng thái | Đổi tiền, lấy hai đầu, phân công, gộp đá, vòng không kề, chuỗi ma trận, domino, SOS DP |
| Toán thuật toán | Phân tích thừa số, φ Euler, Bézout, số dư Trung Hoa, Gray, Nim, Catalan, bao lồi |

Kiểm tra tự động trong tests/contest.test.ts đối chiếu từng máy mới với advancedLabs và chấm đáp án mẫu của toàn bộ màn. Đã mở màn đầu và xem lời giải mẫu từ 32 bài mới ở chiều rộng 320 px trên Chromium. Đã thử giải Gray theo đường khác đáp án mẫu và kiểm tra sao sau khi tải lại.

## Đợt mở rộng 42 máy tiếp theo

Thêm 168 màn, nâng tổng trong Đấu trường lên 83 máy và 338 màn. Có 87 bài với máy chơi chuyên biệt khi tính thêm bốn bài dùng đề Bíp. Mỗi máy mới có bốn màn, dùng chung cơ chế lưu sao, gợi ý, hoàn tác và lời giải mẫu.

| Nhóm | Máy mới | Nội dung luyện |
| --- | ---: | --- |
| Sắp xếp và tham lam | 10 | Trộn, phân hoạch, radix, hai con trỏ, nghịch thế, chia đôi tập, lập lịch và ba lô phân số |
| Mạng và đường đi | 10 | BFS, đỉnh khớp, SCC, Dijkstra có phiếu, đường kính cây, LCA, Prüfer, König, Dinic và minimax |
| Quy hoạch động nâng cao | 10 | LCS, khoảng cách chỉnh sửa, tách chuỗi, phân đoạn, lịch trọng số, chuyển trạng thái, hình chữ nhật, ba lô theo giá trị và tránh mẫu cấm |
| Cấu trúc dữ liệu | 12 | Stack, deque, heap, Fenwick, DSU, rollback, sparse table, trie XOR, ngăn xếp nhiều phiên bản và hàng đợi hai ngăn |

Kiểm tra liên kết từng máy với bài, mô phỏng và phiếu. Kiểm tra lời giải mẫu và trường hợp rỗng, ngoài phạm vi. Đã mở từ 42 bài trong Chrome ở chiều rộng 320 px, chuyển từ màn đầu sang màn cuối và xem lời giải mẫu. Đã thử giải heap với kích thước desktop và xác nhận điểm còn sau khi tải lại.
