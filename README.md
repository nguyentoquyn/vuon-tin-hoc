# Vườn Tin Học

**Nâng cấp trải nghiệm VT-01–20** · [Kế hoạch tổng](tasks/experience/README.md) · [Bàn giao thiết kế](tasks/experience/HANDOFF.md) · [Kiểm thử](tasks/experience/QA.md)

Thư viện Tin học trực quan bằng tiếng Việt cho lớp 3–12, gồm máy tính, dữ liệu, Internet, an toàn số, lập trình và Khoa học máy tính; không bao gồm Word, Excel. Website tĩnh viết bằng Astro, TypeScript và React. Học sinh tra cứu, chơi và dùng mô phỏng trực tiếp trên trình duyệt. Danh sách đánh dấu được lưu trên thiết bị.

## Chạy dự án

Dùng Node.js 26 và npm. Tại thư mục dự án, chạy lần lượt:

```sh
npm ci
npm run dev
```

Mở địa chỉ Astro in ra. Để kiểm tra và tạo bản phát hành:

```sh
npm test
npm run build
npm run preview
```

Có thể đưa thư mục `dist/` lên dịch vụ lưu trữ tĩnh tại gốc tên miền. Máy chủ cần phục vụ `index.html` bên trong mỗi thư mục. Không cần máy chủ ứng dụng hoặc cơ sở dữ liệu.

Trong giai đoạn thí điểm, dùng `npm exec -- astro build` để dựng các trang hiện có. `npm run build` kiểm tra thêm số lượng học liệu cần có khi phát hành.

## Triển khai Cloudflare Workers

`wrangler.jsonc` cấu hình Worker `vuon-tin` để phục vụ thư mục `dist/`, gồm quy tắc `_headers`, PWA và các gói học liệu offline. Sau `npm ci`, đăng nhập Cloudflare CLI một lần bằng `npx wrangler login`, rồi chạy:

```sh
npm run deploy:cloudflare
```

Lệnh tự dựng và tải bản phát hành lên Cloudflare Workers. Địa chỉ workers.dev hiện tại là `https://vuon-tin.nguyentoquyen203.workers.dev`. Khi chưa có tên miền chính thức, bản dựng giữ `noindex` để tránh lập chỉ mục địa chỉ tạm. Sau khi có tên miền, đặt `SITE_URL` ở môi trường build production trước khi triển khai.

## Giao diện

Vườn Tin Học mở với giao diện sáng ở lần đầu. Dùng nút **Nền trắng** trên thanh đầu trang để đổi chế độ. Trình duyệt lưu lựa chọn trên thiết bị.

`src/styles/themes.css` định nghĩa màu nền, bề mặt, chữ, nút, viền tập trung, trạng thái hoạt động và màn hình kết quả cho cả hai chế độ. Dùng lại các biến này khi thêm học liệu hoặc trò chơi. Hiệu ứng quét và phản hồi của Bíp tôn trọng tùy chọn giảm chuyển động. Bài học và phiếu khi in dùng nền trắng, chữ đen.

## Bàn thử Python trong bài học

Các ví dụ vòng lặp có thể mở bằng **Thử từng bước**. Bộ chạy [Pyodide](https://pyodide.org/) được đóng gói cùng website và chỉ tải khi học sinh bắt đầu chạy; mỗi lần chạy dùng một Web Worker riêng. Mã Python gốc vẫn xuất hiện nếu không dùng JavaScript. Những ví dụ cần tệp, yêu cầu mạng hoặc thư viện ngoài bộ chuẩn cần được bổ sung dữ liệu hoặc điều chỉnh trước khi chạy. Bàn thử ghi tối đa 400 bước để chương trình quá dài không giữ giao diện mãi.

Pyodide được phát hành theo [MPL 2.0 và các giấy phép đi kèm](https://github.com/pyodide/pyodide/blob/main/LICENSE); mã nguồn bộ chạy nằm tại [pyodide/pyodide](https://github.com/pyodide/pyodide).

## Game

Mở `/game/` để vào Xưởng Bíp. Quần đảo có tuyến Tiểu học, THCS và THPT. Arcade mở các máy luyện tự do. Hồ sơ nằm trong LocalStorage của từng trình duyệt và có thể xuất hoặc nhập từ **Cài đặt Game**.

Chạy `npm run build` rồi `npm run preview` để thử PWA. Trên bản triển khai, mở Game qua HTTPS. Chọn **Tải đảo để chơi offline** trên Quần đảo, chờ hiện **Đã tải**, rồi có thể mở lại Game và chơi đảo đó khi ngoại tuyến.

Thêm bài tập chơi được qua `gameExamples` trong frontmatter bài học, với ID ổn định. Bài tìm kiếm dùng nhãn `<!-- game-dataset: id -->` ngay trước đoạn Python khai báo dãy mẫu. Bản build kiểm tra đáp án và liên kết bài nguồn trước khi tạo các gói trong `dist/game/goi/`.

## Phát triển học liệu

- Viết bài và phiếu tra cứu trong `src/content/lessons/` và `src/content/sheets/`. Tên tệp là slug trong URL. Dùng tiêu đề frontmatter và bắt đầu đề mục nội dung từ `##`. Xem trường dữ liệu, liên kết và ví dụ ở [task 02](tasks/02-content-contract.md).
- Nối yêu cầu cần đạt với bài qua `src/data/curriculum.json`. Trang `/chuong-trinh/` hiển thị nguồn, vị trí đối chiếu và liên kết tham khảo cho mỗi mục.
- Danh mục tương tác ở `src/lib/resources.ts`. Mỗi hoạt động có loại, slug và bài học liên quan. Route chi tiết mở mô phỏng hoặc đưa người đọc đến máy tương ứng trong Game.
- Danh sách việc và tiêu chí nghiệm thu nằm trong [tasks/00-index.md](tasks/00-index.md). Kiểm thử thuật toán và kiểm tra liên kết sau build bảo vệ các đường dẫn đã dùng trong lớp.


## Nghiệm thu học liệu

Cần Node.js 26, npm và CPython 3.10 trở lên với lệnh `python`. Cài phụ thuộc bằng `npm ci`. Dùng `npm run audit:materials` khi chỉnh nội dung và `npm run release:check` trước khi phát hành. Lệnh thứ hai chạy kiểm định học liệu, kiểm thử, Astro Check, dựng trang và kiểm tra bản dựng. Chuỗi dừng ở bước lỗi đầu tiên.

- `npm run audit:content` đọc bài và phiếu trong src/content. Kiểm tra cấu trúc, metadata, mã Markdown, tệp sai chỗ, tiêu đề và nội dung trùng. Báo cáo ở `.astro/content-audit.json`. Lỗi chặn phát hành. Cảnh báo được lưu riêng để biên tập viên quyết định. So khớp gần đúng dùng tập cụm 5 từ, tối thiểu 20 cụm chung và hệ số Jaccard từ 0,65. Chỉ số này có thể bỏ qua bài trùng ý được viết lại.
- `npm run audit:links` đối chiếu chương trình, lớp, thứ tự tiên quyết đã khai báo và các cặp bài, phiếu, hoạt động, mô phỏng. Giáo viên cần xác nhận quan hệ nào còn thiếu và mức độ phù hợp của nội dung với học sinh.
- `npm run audit:python` biên dịch khối mã có nhãn Python, py hoặc python3. Chỉ chạy mẫu có assert cấp cao nhất phù hợp danh sách cho phép và giới hạn truy vết. Chỉ chạy trên mã nguồn tin cậy đã được rà soát. Không dùng như môi trường cách ly mã bên ngoài.
- `npm run audit:python -- --review` tạo lại [danh sách ví dụ cần kiểm tra thủ công](docs/python-review.csv). Mở tệp tại dòng được chỉ ra, đối chiếu dữ liệu vào, kết quả và trường hợp biên. Nhãn no_assert chỉ ví dụ thiếu phép kiểm tra trực tiếp. Nhãn context chỉ ví dụ cần ngữ cảnh hoặc tính năng ngoài phạm vi bộ chạy. Một số ví dụ cố ý minh họa lỗi nên cần đọc cả lời giải thích.

- `npm run audit:sql` chạy các khối SQL của từng bài và phiếu trên SQLite riêng, đối chiếu một số kết quả mẫu và số dòng của đáp án Studio.
- `npm run audit:exercises` đối chiếu đáp án cuối tiết với danh sách đã rà soát theo mã câu, kiểm tra bài đầu vào, ca lỗi, bài đọc mã, mẫu và dự án Python. Khi sửa câu hỏi đã chia sẻ, giữ ổn định mã và thứ tự phương án. Tạo mã mới nếu thay đổi ý nghĩa đáp án.
- `npm run audit:materials` bao gồm cả hai lệnh trên. Với ví dụ Python in kết quả đơn giản, ghi đầu ra mong đợi sau mỗi lệnh in như `print(2 + 3)  # → 5` để đối chiếu khi chạy.

Khi đặt tên bài, dùng thuật ngữ quen thuộc trong sách và tên thuật toán phổ biến để học sinh tìm được bằng cả hai cách. Nêu rõ bài toán hoặc thao tác cần làm. Tránh ghép nhiều nhãn như “Phiếu thực hành – Bài tập – Thực hành”. Giữ đường dẫn ổn định khi biên tập tiêu đề.

Kiểm định tự động không xác nhận mọi chứng minh, độ phức tạp, mã C++ hay tính chính xác sư phạm của từng bài.

## Dạy trên lớp và học cá nhân

Từ Theo lớp, mở **Soạn tiết học** hoặc dùng **Thêm vào tiết học** ở trang bài học và cheatsheet. Bàn soạn tại `/tiet-hoc/` lưu một bản nháp trên trình duyệt, tối đa 12 hoạt động. Có thể chỉnh thời lượng, đổi thứ tự, xem như học sinh và in kế hoạch. Chia sẻ QR tạo ảnh trên thiết bị. Học sinh cần truy cập được tên miền của giáo viên. Liên kết chứa tên tiết học và danh sách hoạt động ở thời điểm chia sẻ, không tự cập nhật khi bản nháp thay đổi. Không ghi tên học sinh hoặc dữ liệu riêng tư vào tên tiết học.

Trong bài, mở **Dạy trên lớp** để hẹn giờ, in hoặc che các khối đáp án được nhận diện. Kiểm tra trước khi chiếu vì lời giải viết lẫn trong văn bản có thể vẫn hiện. Chức năng che đáp án chỉ hỗ trợ trình bày trên lớp.

Trạng thái bài học và lịch ôn lưu trong trình duyệt. Lịch ôn tính theo ngày địa phương, lần lượt sau 1, 3, 7, 14 và 30 ngày khi học sinh xác nhận nhớ bài đúng hạn. Không có đồng bộ tài khoản. Khi dùng máy chung, người tiếp theo có thể thấy tiến độ và bản nháp.

Để thử sau khi dựng trang, dùng Chrome và Playwright như trong [tài liệu kiểm thử](scripts/drag-qa/README.md), chạy `node scripts/drag-qa/classroom.cjs` và `node scripts/drag-qa/journey.cjs`.

## Kiểm tra bàn phím và khả năng tiếp cận

Sau khi cài phụ thuộc và chạy `npm run build`, dùng `npm run qa:accessibility` với Chrome trên máy. Bộ thử Playwright kiểm tra lối tắt đến nội dung, hướng dẫn, tìm kiếm, thư viện, mô phỏng và Game ở 360, 820 và 1440 px. Bộ quét axe-core dùng các quy tắc WCAG 2.0 và 2.1 mức A, AA trên 12 URL đại diện ở 360 và 1440 px. Báo cáo nằm tại `.astro/accessibility.json`. Một trường hợp vi phạm sẽ làm lệnh trả về mã lỗi.

Khi nghiệm thu thủ công, dùng Tab và Shift + Tab để kiểm tra thứ tự và khả năng nhìn thấy tiêu điểm. Thử phóng to 200%, bật tương phản cao và giảm chuyển động. Kiểm tra lời đọc với trình đọc màn hình, nhất là thông báo kết quả bài tập và trò chơi. Kiểm thử tự động không xác nhận website đạt chuẩn WCAG.

## Pre-release 05 — Quyền riêng tư và kiểm tra phát hành

Chạy `npm run release:preflight` trên máy có Chrome, Python và kết nối npm registry. Lệnh dừng khi npm audit phát hiện cảnh báo từ mức trung bình, khi kiểm định nội dung hoặc build lỗi, hoặc khi kiểm thử trình duyệt thất bại. Bản vá tạm thời ghim css-what 8.1.0 cho SVGO và css-select. Xem lại override khi nâng Astro.

- Chỉ xuất bản thư mục `dist` qua HTTPS. Bản build tạo `dist/_headers` với CSP theo hàm băm SHA-256 của script nội tuyến, giới hạn nhúng trong cùng nguồn, tắt gửi referrer và chặn các quyền camera, micro, vị trí, thanh toán. CSS nội tuyến và WebAssembly vẫn được phép. Cần chuyển các quy tắc này sang cấu hình máy chủ nếu nền tảng không đọc định dạng _headers.
- Phát hành đồng thời HTML, tài nguyên và _headers. Tắt tính năng tự viết lại HTML hoặc chèn script của CDN. Kiểm tra header thực tế trên trang chủ, bài học và worker. Đảm bảo máy chủ trả đúng MIME cho .mjs và .wasm, cho phép lưu cache tài nguyên công khai và kiểm tra lại sw.js cùng chỉ mục gói mỗi khi tải. Dùng lại trang đã mở ở chế độ máy bay để kiểm tra bản cập nhật.
- Bộ thử Chrome áp dụng header bảo mật của bản dựng trên máy cục bộ, chạy ví dụ qua worker Python và theo dõi lỗi CSP khi mở 12 trang đại diện. Python chạy trong worker của cùng website. Chỉ dùng mã đáng tin cậy vì giới hạn thời gian không ngăn mọi trường hợp cạn RAM.
- Trên máy dùng chung, đóng các thẻ khác rồi dùng **Dữ liệu trên máy** ở cuối trang. Kiểm tra liên kết chia sẻ trước khi gửi. Xóa dữ liệu cục bộ không xóa lịch sử trình duyệt, nhật ký máy chủ hoặc liên kết người khác đã nhận. Tránh đưa dữ liệu cá nhân vào ô tìm kiếm, tiêu đề tiết học và mã ví dụ.

## Pre-release 06 — SEO và nhận diện

Dùng `npm run build` để tạo thư mục phát hành. Bước kiểm tra sau Astro dựng robots.txt và sitemap từ HTML thực tế. Không dùng trực tiếp `astro build` vì sẽ bỏ qua bước này và tệp _headers.

Khi chưa đặt biến môi trường `SITE_URL`, mọi trang có `noindex`. robots.txt cho phép trình thu thập đọc chỉ dẫn đó. Không tạo sitemap hay gắn tên miền giả. Chế độ này không bảo vệ nội dung riêng tư. Nếu cần hạn chế người xem, hãy dùng kiểm soát truy cập của hosting.

Khi đã có tên miền, đặt `SITE_URL` trong môi trường build production của hosting. Chỉ dùng gốc HTTPS chính thức, không thêm đường dẫn. Ví dụ chạy cục bộ bằng PowerShell sau khi thay giá trị mẫu bằng tên miền đã mua.

```powershell
$env:SITE_URL = 'https://example.org'
npm run release:preflight
```

Để quay lại chế độ xem thử trong cùng phiên PowerShell, chạy `Remove-Item Env:SITE_URL` rồi build lại. Không đặt biến này cho bản xem thử trên CI.

- Đối chiếu `dist/robots.txt`, `dist/sitemap.xml` và canonical trang chủ trước khi xuất bản. Trang 404, kho ngoại tuyến, màn chơi phụ thuộc tham số và đường dẫn chuyển hướng cũ không vào sitemap.
- Sau khi triển khai, kiểm tra ảnh `/social/vuon-tin.png` trả về đúng kiểu PNG, xác nhận một liên kết bài học khi chia sẻ và gửi sitemap cho công cụ tìm kiếm. Chuyển hướng các tên miền phụ về tên miền đã chọn.
- Dựng lại thẻ chia sẻ bằng `node scripts/social-card.mjs` (Chrome) và bộ biểu tượng bằng `node scripts/brand-icons.mjs`, sau đó chạy lại build.

## Pre-release 07 — Hành trình người học

Sau `npm run build`, chạy `npm run qa:journey` với Chrome đã cài trên máy. `npm run release:preflight` cũng chạy bộ này sau kiểm tra accessibility. Máy chủ thử nghiệm chỉ nghe trên loopback, dùng tài nguyên trong dist và áp dụng các quy tắc từ _headers. Không cần tên miền hay tài khoản.

Mỗi kích thước 360, 820 và 1440 px bắt đầu với hồ sơ Chrome sạch. Hai kích thước nhỏ mô phỏng cảm ứng. Năm chặng dùng chung một hồ sơ và một thẻ trong từng lượt.

1. Đọc hướng dẫn, đổi giao diện, tải lại, tìm không dấu, đánh dấu, mở bài Tìm kiếm và đi qua cheatsheet rồi trở về bài.
2. Sửa và chạy ví dụ Python, kiểm tra kết quả, khôi phục mã. Làm đúng 3/4 câu, ôn lại câu sai và kiểm tra tiến độ sau khi tải lại.
3. Chọn đích 12, theo dõi ba bước tìm kiếm. Chơi Tàu hàng trong Đấu trường, thử quá tải, sửa đáp án và kiểm tra sao khi sang màn mới.
4. Lưu bài, tải gói Python, ngắt mạng trong trình duyệt, tải lại kho, tìm và mở bài từ service worker, chạy Python ra 42 rồi kết nối lại.
5. Dịch lịch trình duyệt sang hôm sau, mở bài đến hạn từ trang chủ, chuyển giữa mô phỏng và Game nhúng rồi quay lại phần ôn tập.

Kết quả từng chặng đã qua và thời gian chạy được ghi ở `.astro/journey07.json`. Khi lỗi, xem thông báo terminal và ảnh `.astro/failed07-<chiều rộng>.png` nếu chụp được. Có thể chạy riêng một phần, chẳng hạn `npm run qa:journey -- lesson return`. Chặng return cần chặng lesson trước để có lịch ôn.

Bộ này kiểm thử luồng đại diện trên Chrome. Trước phát hành vẫn cần thử trên thiết bị vật lý, đặc biệt là giới hạn lưu trữ của Safari, cài đặt PWA và mất mạng thực.

## Pre-release 08 — Tổng duyệt

Xem [hướng dẫn phát hành và khôi phục](docs/PHAT-HANH.md) để kiểm tra hiệu năng, cấu hình hosting, lưu bản đã xác minh và diễn tập quay về phiên bản trước.

## Pre-release 09 — Kiểm thử staging

Dùng bản dựng không đặt SITE_URL và kiểm tra robots.txt không có Sitemap. Chỉ đưa dist lên hosting. Không đưa mã nhận quyền quản lý, thư mục .netlify hay tệp nhật ký lên website. Bản staging có thể được truy cập bởi người biết URL. Chỉ dẫn noindex không thay thế kiểm soát truy cập.

Để đối chiếu với cùng bản dựng, đặt STAGING_URL bằng địa chỉ HTTPS gốc của deployment. Ví dụ với PowerShell, thay tên miền mẫu trước khi chạy.

```powershell
$env:STAGING_URL = 'https://staging.example.org'
npm run qa:staging
npm run qa:staging:journey
```

Lệnh đầu kiểm tra 11 địa chỉ, gồm phản hồi 404, CSP và noindex trên HTML, MIME, service worker, nội dung gói Python so với dist. Lệnh thứ hai dùng Chrome với hồ sơ mới ở ba kích thước và ghi kết quả vào .astro/staging09.json. Có thể chọn chặng bằng cách truyền địa chỉ và tên chặng, ví dụ `npm run qa:staging:journey -- https://staging.example.org lesson return`. Giữ nguyên dist trong suốt quá trình. Kiểm tra thêm trên điện thoại thật trước khi phát hành.


## Pre-release 10 — Netlify staging

Đích triển khai duy nhất là https://eclectic-jelly-5ccf8e.netlify.app. Chỉ tài khoản đã nhận quyền quản lý dự án mới có thể cập nhật địa chỉ này. Chế độ ẩn danh của Netlify CLI 27.29.0 bỏ qua các quy tắc trong _headers. Dùng đăng nhập CLI trên máy quản trị. Không lưu mã nhận quyền hoặc token vào dự án.

Sau khi dựng bản thử với SITE_URL bỏ trống, chạy các lệnh sau theo thứ tự và dừng khi có lỗi.

```powershell
npm run deploy:staging -- --check-only
npm run qa:hosting
npm run deploy:staging
$env:STAGING_URL = 'https://eclectic-jelly-5ccf8e.netlify.app'
npm run qa:staging
npm run qa:staging:pwa
npm run qa:staging:journey
```

Lệnh deploy dùng đúng mã dự án và xác nhận tên Netlify trước khi cập nhật URL chính của dự án staging. Lệnh từ chối chạy nếu dự án đã gắn tên miền riêng. Chế độ --check-only kiểm tra bản dựng trên máy, không xác thực với Netlify. Bộ thử PWA mở riêng phạm vi / và /game/, đọc manifest, giải mã biểu tượng và đợi service worker thực sự kiểm soát trang. Không coi việc chạy được offline là bằng chứng máy chủ đã trả CSP hay MIME đúng.
