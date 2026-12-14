# 09 · Hoàn thiện bài học và cheatsheet

**Phụ trách** · Luna Max. **Phụ thuộc** · [01](01-curriculum-map.md), [02](02-content-contract.md) cho soạn nội dung và [08](08-pilot-integration.md) cho nghiệm thu luồng tích hợp. **Tiến độ tại bàn giao lô** · Đã có 1.630 bài và 1.610 cheatsheet; kiểm kê thư mục hiện tại có 1.632 bài và 1.612 cheatsheet. Lô THPT HSG/ICPC được mở qua bộ lọc riêng trên web.

## Đầu vào và vùng sửa

Dùng bản đồ chương trình, schema và bài thí điểm Tìm kiếm trên dãy. Theo yêu cầu chủ dự án, có thể soạn bài học trước khi hoàn thành task 08. Sửa dữ liệu trong `src/content/lessons/` và `src/content/sheets/`; kiểm tra quan hệ với mô phỏng và trò chơi sau khi 08 hoàn tất. Phối hợp với 10 khi cập nhật quan hệ từ bài tới hoạt động.

## Đầu ra

- Ít nhất 12 bài học và 6 cheatsheet trong đợt đầu, gồm mục thí điểm. Mỗi bài làm rõ mục tiêu, khái niệm, ví dụ, luyện tập và lời giải tương ứng. Cheatsheet có nội dung tra nhanh, ví dụ ngắn và liên kết tới bài phù hợp.
- Mỗi mục có slug, tiêu đề, tóm tắt, khối lớp, chủ đề, từ khóa và quan hệ. Đồng bộ trạng thái tài liệu trong bản đồ chương trình.
- Nội dung tiếng Việt dễ đọc cho khối lớp chỉ định. Thuật ngữ, ký hiệu và ví dụ nhất quán giữa bài, cheatsheet và hoạt động.

## Nghiệm thu

Đếm học liệu theo loại trong dữ liệu và trên bản build. Kiểm tra liên kết từ bài tới mục liên quan, mở từng route chi tiết và kiểm thử ít nhất một ví dụ hoặc đáp án trên mỗi bài. Tìm thử một từ khóa đại diện mỗi khối trong thư viện, in thử một cheatsheet hoặc xem bản xem trước khi in nếu giao diện có hỗ trợ in.

## Kết quả lô bài trước task 08

- Đã hoàn thiện 17 bài đang ở dạng nháp; cùng bài Tìm kiếm thí điểm, hiện có 18 bài cho các lớp 3–12. Mỗi bài có mục tiêu, giải thích, ví dụ, phần luyện tập và đáp án. Giữ nguyên slug, metadata và route hiện có.
- `npm run check` qua với 0 lỗi, 0 cảnh báo, 0 gợi ý. Astro tạo đủ 30 trang. Chrome đã mở cả 18 route ở 375 px và 1280 px; tất cả có câu hỏi, đáp án, giao diện mặc định nền đen và không tràn ngang.
- Lô bài học giữ nguyên trạng thái bản đồ `draft` cho tới khi nghiệm thu nội dung và liên kết sau task 08.

## Kết quả lô cheatsheet trước task 08

- Tạo năm phiếu còn thiếu: `cac-buoc-va-thu-tu`, `lap-trinh-truc-quan`, `cau-truc-dieu-khien`, `thuat-toan-va-so-do-khoi`, `python-co-ban`. Cùng `tim-kiem`, đủ 6/6 phiếu; mỗi phiếu có metadata hợp lệ và liên kết về bài phù hợp.
- Sáu route `/cheatsheet/[slug]/` mở được. Chrome ở 375 px và 1280 px xác nhận liên kết bài, không tràn ngang, nền đen mặc định và tùy chọn nền trắng hoạt động/lưu được. Kiểu in ẩn thao tác trang; sáu PDF kiểm tra đều vừa một trang A4.
- `npm run check` qua với 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` qua; Astro tạo 35 trang tĩnh và bước kiểm tra phát hiện không có lỗi liên kết nội bộ hay tài nguyên.
- Task 08 vẫn là bước tích hợp kế tiếp. Sau đó, rà luồng Tìm kiếm từ trang chủ, xác nhận tìm kiếm/đánh dấu và đồng bộ trạng thái bản đồ chương trình.

## Kết quả lô bổ sung bài học trước task 08

- Bổ sung tám bài: `neu-thi-trong-lap-trinh`, `chia-nhiem-vu-voi-may-tinh`, `bien-nho-va-bieu-thuc`, `lap-rap-va-ket-noi-robot`, `sap-xep-va-tim-kiem-bang-python`, `mang-danh-sach-va-lien-ket`, `duyet-va-quay-lui`, `ngan-xep-va-hang-doi`. Tổng kho hiện có 26 bài và 6 cheatsheet.
- Gắn các bài mới vào chín mục trước đó còn `planned` trong `curriculum.json`; bài robot dùng chung cho phần linh kiện/lắp ráp và kết nối. Các mục chuyển sang `draft`, chờ nghiệm thu nội dung và luồng sau task 08.
- Bài có mục tiêu, khái niệm, ví dụ, phần thực hành và đáp án gợi ý. Các khối Python trong lô được thực thi; `npm run check` có 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` qua, tạo 43 trang tĩnh và kiểm tra không có liên kết nội bộ hoặc tài nguyên hỏng.
- Mở cả tám route mới qua Astro Preview; mỗi route trả HTTP 200 và có đúng một tiêu đề chính.
- Việc tích hợp hoạt động vào luồng bài học, đánh dấu học liệu, nghiệm thu liên kết và chuyển trạng thái bản đồ vẫn để sau task 08.

## Kết quả lô bài học và cheatsheet bổ sung

- Bổ sung tám bài và tám phiếu: sắp xếp nổi bọt, gỡ lỗi bằng bảng truy vết, chọn ca kiểm thử, chuỗi/danh sách Python, kiểm tra dữ liệu nhập, thống kê nhóm bằng SQL, duyệt đồ thị BFS/DFS và bố cục CSS co giãn. Tổng kho hiện có 34 bài và 14 cheatsheet.
- Mỗi phiếu khai báo quan hệ với bài tương ứng; cập nhật các mục lớp 7–12 trong `curriculum.json` để hiển thị cả bài và cheatsheet.
- `npm run check` qua với 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` qua với 59 trang tĩnh và không có liên kết nội bộ hoặc tài nguyên hỏng. Các khối Python có trong lô đã chạy; cả 16 route bài/phiếu mới trả HTTP 200, mỗi trang có một tiêu đề chính và phiếu trỏ về bài tương ứng.
- Task 08 vẫn chưa được triển khai; nghiệm thu luồng tích hợp và trạng thái cuối của chương trình vẫn chờ bước đó.

## Kết quả lô bổ sung tiếp theo

- Thêm tám bài và tám phiếu cho lớp 4–12: sự kiện trong lập trình trực quan, sơ đồ khối vòng lặp, sắp xếp chọn, tìm phần tử lớn nhất, vòng lặp lồng nhau, UCLN đệ quy, đường đi ngắn nhất Dijkstra và mô phỏng xác suất. Tổng kho hiện có 42 bài và 22 cheatsheet.
- Gắn mỗi cặp bài–phiếu vào mục chương trình tương ứng; các bài về sắp xếp chọn và sắp xếp nổi bọt cùng bổ sung cho mục lớp 7.
- `npm run check` qua với 0 lỗi, 0 cảnh báo, 0 gợi ý. Ví dụ Python trong lô đã chạy; `npm run build` tạo 75 trang và kiểm tra liên kết/tài nguyên thành công. Cả 16 route mới trả HTTP 200; phiếu liên kết lại bài và các liên kết mới hiện trong `/chuong-trinh/`.
- Task 08 và nghiệm thu luồng học tích hợp vẫn đang chờ.

## Kết quả lô học liệu bổ sung tiếp theo

- Thêm tám bài và tám phiếu: điều kiện logic; từ điển/tập hợp Python; đọc/ghi tệp; đọc CSV; cập nhật dữ liệu SQL; đánh giá mô hình phân loại; biểu mẫu HTML; ma trận kề. Tổng kho hiện có 50 bài và 30 cheatsheet.
- Gắn bài và phiếu vào sáu mục chương trình tương ứng ở lớp 8, 10, 11 và 12.
- `npm run check` qua với 0 lỗi, 0 cảnh báo, 0 gợi ý. Các đoạn Python chạy được; `npm run build` qua với 91 trang tĩnh và không có liên kết nội bộ hoặc tài nguyên hỏng. Cả 16 route mới trả HTTP 200; các phiếu trỏ đúng bài và có mặt trên `/chuong-trinh/`.
- Task 08 chưa triển khai; nghiệm thu cuối theo luồng tích hợp vẫn chờ.

## Kết quả lô 40 cặp học liệu mở rộng

- Soạn song song 40 bài và 40 cheatsheet cho các lớp 3–12, bao phủ: mã và hình ảnh số, lập trình trực quan/Scratch, đếm và xử lý dãy, tìm kiếm/sắp xếp, lỗi và kiểm thử, Python bậc cao, độ phức tạp, quy hoạch động, cây/heap/đồ thị, SQL, HTTP và hồi quy/mô phỏng.
- Các nhóm lớp 3–5, 6–8, 9–10 và hai nhóm lớp 11–12 đều có cặp nội dung riêng. Tất cả cheatsheet khai báo đúng `lesson` và liên kết về bài tương ứng; 40 bài và 40 cheatsheet đều được gắn vào 30 mục trong `curriculum.json`. Tổng kho đạt 90 bài và 70 cheatsheet; không còn tệp học liệu ngoài bản đồ.
- `npm run check` hoàn tất với 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 171 trang tĩnh; kiểm tra build không phát hiện liên kết nội bộ hay tài nguyên hỏng.
- Kiểm tra Astro Preview qua HTTP: cả 40 route bài, 40 route cheatsheet và 40 liên kết bài trên `/chuong-trinh/` trả 200; mỗi route chi tiết có một tiêu đề chính và các cheatsheet trỏ đúng bài.
- Các bài vẫn ở trạng thái `draft`. Task 08 và nghiệm thu luồng học tích hợp vẫn chờ.

## Kết quả lô 40 cặp học liệu tiếp theo

- Soạn song song 40 bài và 40 cheatsheet mới, đưa tổng kho lên 130 bài và 110 cheatsheet. Các lớp 4–5 có hoạt hình, đầu vào chuột, âm thanh, sân khấu và danh sách trong Scratch; lớp 6–8 có đổi hệ nhị phân, tổng đoạn, cửa sổ trượt, hai con trỏ, xoay danh sách, nén chuỗi và dấu ngoặc; lớp 9–10 có UCLN, phân tích thừa số, ma trận, chuỗi, ngoại lệ, JSON lưu tệp, lớp đối tượng và `unittest`; lớp 11–12 có tìm biên, bất biến, chỉ mục, số thực, đồ thị, quy hoạch động, hồi quy, DSU, bảng băm, SQL tham số và các thuật toán tối ưu.
- Tất cả 40 cặp có metadata lớp/chủ đề khớp, cheatsheet khai báo đúng `lesson` và liên kết đúng bài. Gắn đầy đủ 40 bài và 40 phiếu vào bản đồ 30 mục trong `curriculum.json`; không còn học liệu ngoài bản đồ.
- `npm run check` hoàn tất với 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 251 trang tĩnh; kiểm tra build không phát hiện liên kết nội bộ hay tài nguyên hỏng.
- Astro Preview xác nhận 40 route bài, 40 route cheatsheet và 40 liên kết bài trên `/chuong-trinh/` trả HTTP 200; mỗi route chi tiết có một tiêu đề chính và phiếu trỏ đúng bài.
- Nội dung tiếp tục ở trạng thái `draft`. Task 08 và nghiệm thu luồng học tích hợp vẫn chờ.

## Kết quả lô 40 cặp học liệu lần này

- Bổ sung song song 40 bài và 40 cheatsheet mới, đưa tổng kho lên 170 bài và 150 cheatsheet. Lớp 3–5 có thiết bị vào/ra, an toàn dự án, sự kiện bàn phím, thông điệp, va chạm, clone, phạm vi biến và thời gian game; lớp 6–8 có lọc/tổng dãy, sắp xếp, ngăn xếp, BFS, micro:bit và kiểm thử logic; lớp 9–10 có sàng nguyên tố, lũy thừa nhanh, chuỗi, ma trận, generator, type hints, môi trường ảo và CLI; lớp 11–12 có quicksort, LIS, tham lam, SQL view/EXISTS/NULL, đồ thị, trie, quy hoạch động và học máy.
- Metadata lớp/chủ đề khớp trong cả 40 cặp; mỗi cheatsheet khai báo đúng `lesson` và liên kết đúng bài. Gắn đầy đủ 40 bài và 40 phiếu vào bản đồ 30 mục; không còn tệp học liệu ngoài bản đồ.
- `npm run check` đạt 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 331 trang tĩnh; kiểm tra nội bộ không phát hiện liên kết hoặc tài nguyên hỏng.
- Astro Preview xác nhận 40 route bài, 40 route cheatsheet và 40 liên kết bài trên `/chuong-trinh/` trả HTTP 200; mỗi trang chi tiết có một tiêu đề chính và phiếu dẫn đúng về bài.
- Học liệu giữ trạng thái `draft`; task 08 và nghiệm thu luồng tích hợp vẫn chờ.

## Kết quả lô 40 cặp học liệu mới

- Soạn song song 40 bài và 40 cheatsheet, nâng tổng kho lên 210 bài và 190 phiếu. Lớp 4–5 có cấu phần máy tính, tệp/thư mục, tìm kiếm web, kiểm chứng nguồn tin, dữ liệu, quyền riêng tư và sản phẩm số dễ tiếp cận. Lớp 6–8 có dung lượng dữ liệu, mạng LAN/Wi‑Fi, lấy mẫu âm thanh, bản quyền, sao lưu, gợi ý nội dung, quyền ứng dụng và dấu vết số. Lớp 9–10 có logic số, máy trạng thái, gói tin/định tuyến, xác thực, Git, DNS, Unicode/UTF‑8 và môi trường thực thi Python. Lớp 11–12 có hợp đồng hàm, chi phí tích lũy, Kadane, SQL CASE, mô phỏng hàng đợi/Conway, HTML truy cập, URL/DNS, lockfile, tệp nhị phân, regex, checksum/parity, chữ ký số, đồng thời, bí mật mã nguồn và sandbox.
- Tất cả 40 cặp có metadata khớp và cheatsheet trỏ đúng bài. Cập nhật bản đồ từ 30 lên 53 mạch; đủ 210 bài và 190 cheatsheet đều được liên kết. Chủ đề không có yêu cầu riêng được ghi rõ là mở rộng. Đổi tiêu đề trang chương trình thành “Tin học theo lớp” để phản ánh phạm vi nội dung rộng hơn lập trình.
- Rà soát nội dung các cặp đã hoàn tất không phát hiện lỗi đáp án nghiêm trọng. Chỉnh mô phỏng hàng đợi để xác thực giờ đến không âm và làm rõ giả định mốc thời gian; chỉnh giải thích tệp nhị phân để nói rõ cả hai loại tệp đều lưu bằng byte.
- `npm run check` hoàn tất với 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 411 trang tĩnh; bước kiểm tra không phát hiện liên kết nội bộ hoặc tài nguyên hỏng.
- Nội dung vẫn ở trạng thái `draft`; task 08 và nghiệm thu luồng học tích hợp vẫn chờ.

## Kết quả lô 40 cặp học liệu tiếp theo

- Soạn song song 40 bài và 40 cheatsheet cho lớp 3–12, đưa tổng kho lên 250 bài và 230 cheatsheet. Nội dung mới trải từ sức khỏe, bảo quản và thao tác thiết bị; trình duyệt, email, mạng xã hội, bản đồ tư duy, quyền riêng tư và cộng tác số; đến chỉnh sửa ảnh/video, hệ điều hành, hiệu năng mạng, gỡ lỗi, tìm kiếm chuỗi, Fenwick/cây đoạn, Huffman/Hamming, REST, SQL cửa sổ, thiên lệch mô hình, ẩn danh và ETL.
- Tất cả 40 cặp có metadata lớp/chủ đề khớp; mỗi cheatsheet trỏ đúng bài. Bản đồ tăng từ 53 lên 74 mạch và gắn đủ từng bài/phiếu mới một lần. Nội dung mở rộng được ghi nhãn, không đổi trạng thái khỏi `draft`.
- `npm run check` hoàn tất với 0 lỗi, 0 cảnh báo và 3 gợi ý deprecation trong `src/content.config.ts` và `src/lib/game/schema.ts`; các gợi ý nằm ở schema có sẵn, ngoài lô học liệu. `npm run build` tạo 491 trang tĩnh; bước kiểm tra không phát hiện liên kết nội bộ hoặc tài nguyên hỏng.
- Task 08 chưa triển khai; nghiệm thu luồng học tích hợp và trạng thái cuối của bản đồ vẫn chờ.

## Kết quả lô 80 cặp học liệu tiếp theo

- Ba nhóm nội dung và tôi đã soạn song song 80 bài và 80 cheatsheet mới cho lớp 3–12. Lớp 3–5 có chỉnh hiển thị, an toàn khi dùng thiết bị chung, storyboard, bản đồ/mô phỏng, quyền riêng tư và luật trò chơi; lớp 6–8 có tìm kiếm, mạng LAN/WAN, đồng bộ tệp, khảo sát, ảnh/cảm biến, dữ liệu mở, bảo mật, AI, đồ thị và kiểm thử; lớp 9–10 có bộ nhớ, quyền tối thiểu, malware, cookie/HTTPS, dữ liệu ảnh/vị trí, TCP/UDP, tường lửa, MFA và Python; lớp 11–12 có thuật toán đồ thị/bitmask, profiling, kiểm thử tính chất, song song, thống kê, chuỗi thời gian, K-fold, cây quyết định, NoSQL và bảo mật web.
- Mỗi cheatsheet khớp lớp/chủ đề và liên kết về đúng bài. Bản đồ tăng từ 74 lên 151 mạch, thêm 77 mạch bổ trợ theo chủ đề; đủ cả 80 cặp mới được gắn đúng một lần, trạng thái giữ `draft`.
- Rà soát chéo đã tách các chủ đề gần nhau theo cấp độ và sửa bài tập thiếu quy tắc tính điểm; làm rõ chi phí thuật toán, giới hạn dữ liệu và giả định trong ví dụ. `npm run check` hoàn tất với 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 655 trang tĩnh; kiểm tra không phát hiện liên kết nội bộ hoặc tài nguyên hỏng.
- Task 08 vẫn chờ; nghiệm thu luồng học tích hợp, tìm kiếm/đánh dấu và trạng thái bản đồ vẫn là bước kế tiếp.

## Kết quả lô 80 cặp học liệu mở rộng

- Bổ sung song song 80 bài và 80 cheatsheet cho cả mười khối lớp: mỗi nhóm 3–5, 6–8, 9–10 và 11–12 có 20 cặp. Tổng kho đạt 410 bài và 390 cheatsheet.
- Các chủ đề gồm sản phẩm số và Scratch; dữ liệu, mạng, quản lý tệp, biểu đồ và an toàn; âm thanh, video, DNS, VPN và Python; cùng cơ sở dữ liệu, kiểm thử phần mềm, API, JavaScript, học máy và thuật toán hình học. Đã rà soát trùng lặp và chỉnh mục tiêu gần nhau theo độ tuổi, gồm QR, nhịp hoạt cảnh, dữ liệu dạng bảng, cây thư mục, máy khách–máy chủ, biểu đồ xu hướng, mypy và VPN.
- Đã gắn 80 cặp vào 78 mạch bổ trợ mới trong `curriculum.json`; tổng bản đồ hiện có 229 mạch. Mỗi cặp khớp lớp/chủ đề, cheatsheet trỏ về bài tương ứng; nội dung mở rộng được ghi nhãn riêng và giữ `draft`.
- `npm run check` đạt 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 815 trang tĩnh và bước kiểm tra xác nhận liên kết nội bộ/tài nguyên tải trang hợp lệ. Task 08 vẫn chờ nghiệm thu luồng học tích hợp.


## Kết quả lô 120 cặp học liệu mở rộng

- Bổ sung 120 bài học và 120 cheatsheet cho cả mười khối lớp, nâng kho lên 530 bài và 510 cheatsheet. Ba nhóm tác giả làm song song 90 cặp theo các dải lớp 3–5, 6–8 và 9–10; phần lớp 11–12 thêm 30 cặp.
- Chủ đề trải từ thiết bị, dữ liệu, an toàn số, Scratch và Python đến giao thức mạng, cơ sở dữ liệu, thuật toán, kiểm thử phần mềm, API, học máy và khả năng tiếp cận web. Rà soát chéo theo nhóm đã sửa các ví dụ và đáp án lệch, làm rõ trường hợp biên và tách mục tiêu của các chủ đề gần nhau.
- Gắn đủ 120 cặp vào 115 mạch bổ trợ mới và mở rộng 2 mạch bổ trợ lớp 12 đã có; bản đồ đạt 344 mạch. Mỗi bài và phiếu được nối đúng một lần, metadata lớp/chủ đề khớp, nội dung bổ trợ giữ trạng thái `draft`.
- Kiểm kê lô xác nhận 120 cặp đủ bài/phiếu, không có bài chưa gắn, liên kết cheatsheet thiếu hoặc ID chương trình trùng. `npm run check` có 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 1055 trang tĩnh; kiểm tra liên kết nội bộ và tài nguyên tải trang đạt.


## Kết quả lô 180 cặp học liệu cực lớn

- Ba nhóm đã tạo 180 bài và 180 cheatsheet mới, đúng 20 cặp mỗi lớp 3–8 và 15 cặp mỗi lớp 9–12; tổng kho hiện đạt 710 bài và 690 phiếu.
- Chủ đề bao quát thao tác thiết bị và sản phẩm số, hoạt động Scratch, an toàn và dữ liệu, mạng, lập trình Python, thuật toán, cơ sở dữ liệu, kỹ thuật phần mềm, học máy và khả năng tiếp cận web. Rà soát chéo đã thay nội dung trùng mục tiêu, chỉnh ví dụ chưa nhất quán và đồng bộ bài với cheatsheet.
- Gắn đủ 180 cặp vào 169 mạch bổ trợ mới và mở rộng 5 mạch bổ trợ hiện có; bản đồ có 513 mạch. Mọi bài và phiếu mới được nối đúng một lần, giữ trạng thái `draft`.
- Kiểm kê xác nhận 180 cặp có lớp/chủ đề/link khớp, đủ section luyện tập và đáp án, không có slug hoặc ID trùng. `npm run check` có 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 1415 trang tĩnh; liên kết nội bộ và tài nguyên đều đạt.

## Kết quả lô 240 cặp học liệu cực lớn

- Soạn song song 240 bài và 240 cheatsheet cho lớp 3–12: G3=27, G4=27, G5=26; G6=27, G7=27, G8=26; mỗi lớp 9–12 có 20 cặp. Tổng kho đạt 950 bài và 930 cheatsheet.
- Nội dung mở rộng thuật toán, dữ liệu, mạng, an toàn số, tệp, âm thanh/hình ảnh/video, nội dung web, lập trình, đồ thị, cơ sở dữ liệu và kỹ năng số. Rà soát chéo đã thay các mục trùng mục tiêu và cập nhật ví dụ, bài luyện, đáp án, sheet theo mục tiêu cuối.
- Đã gắn đủ 240 cặp vào 240 mạch bổ trợ mới; bản đồ có 753 mạch. Mỗi bài và phiếu khớp lớp/chủ đề, liên kết sheet→lesson đúng, không có học liệu lẻ. Mỗi sheet có 6 điểm tra nhanh, tổng 1.440. Các mạch giữ `draft` và có nguồn tham chiếu theo lớp.
- `npm run check` đạt 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 1.895 trang tĩnh; kiểm tra liên kết nội bộ và tài nguyên đều đạt. Không chạy bộ test.

## Kết quả lô 320 cặp học liệu cực lớn

- Bổ sung song song 320 bài và 320 cheatsheet cho lớp 5–12, nâng tổng kho lên 1.270 bài và 1.250 phiếu. Phân bổ: G5=2; G6=27; G7=27; G8=26; G9=70; G10=70; G11=49; G12=49. Lớp 3–4 không nhận thêm bài vì rà soát danh mục cho thấy nguy cơ lặp mục tiêu cao.
- Nội dung trải từ năng lực số cơ bản, dữ liệu và mạng đến cấu trúc dữ liệu, thuật toán, Python, cơ sở dữ liệu, kiểm thử và an toàn phần mềm. Rà soát chéo đã thay các mục trùng mục tiêu, khớp lại bài với phiếu và sửa lỗi công thức Miller–Rabin.
- Gắn đủ 320 cặp vào 320 mạch bổ trợ mới; bản đồ có 1.073 mạch. Mỗi phiếu trỏ đúng bài, có 6 điểm tra nhanh; mọi mạch mới giữ draft và có nguồn tham chiếu theo lớp.
- npm run check đạt 0 lỗi, 0 cảnh báo, 0 gợi ý. npm run build tạo 2.535 trang; kiểm tra xác nhận đầy đủ tuyến, liên kết nội bộ và tài nguyên. Không chạy bộ test.

## Kết quả lô chuyên đề THPT/HSG/ICPC

- Bổ sung song song 360 bài và 360 cheatsheet, chia đều cho lớp 10, 11 và 12 (120 cặp mỗi khối). Lớp 10 có C++17, STL và kỹ thuật triển khai thi; lớp 11 có chứng minh, tổ hợp, số học, quy hoạch động và thuật toán HSG; lớp 12 có chuyên đề thuật toán nâng cao phục vụ HSG/ICPC.
- Các chủ đề bao gồm cấu trúc dữ liệu, đồ thị, luồng, cây, chuỗi, xử lý ngoại tuyến, tối ưu hóa và toán rời rạc. Mỗi cặp được gắn vào một mạch bổ trợ riêng có nguồn tham chiếu, giữ trạng thái `draft` và không thay thế nội dung cốt lõi của chương trình.
- Rà soát xác nhận 360/360 cặp có metadata và liên kết đúng, tiêu đề không trùng chính xác; mỗi cheatsheet có 6 gạch đầu dòng và mỗi bài có ít nhất 2 bài tập kèm đáp án. Đã thực hiện các lượt rà soát nội dung/thuật toán và sửa lỗi biên được phát hiện.
- `npm run check` đạt 0 lỗi, 0 cảnh báo, 0 gợi ý. `npm run build` tạo 3.255 trang tĩnh; hậu kiểm xác nhận route, liên kết nội bộ và tài nguyên tải trang hợp lệ. Không chạy `npm test`; chưa biên dịch snippet C++ do môi trường không có `g++`, `clang++` hoặc `cl`.
