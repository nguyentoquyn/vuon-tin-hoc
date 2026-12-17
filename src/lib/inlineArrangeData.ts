type Trio = [string,string,string];
export type Arrange = {
  kind:"join"|"html"|"flow";
  question:string;
  pieces:Trio;
  slots:Trio;
  why:string;
};

export const arrangements = new Map<string,Arrange>();
function add(slugs:string,kind:Arrange["kind"],question:string,pieces:Trio,slots:Trio,why:string){
  for(const slug of slugs.split(" ")){
    if(arrangements.has(slug))throw Error(slug);
    arrangements.set(slug,{kind,question,pieces,slots,why});
  }
}

add("sql-lien-ket-bang thpt11-ket-noi-bang-sql a6-g11-sql-join-doi-chieu-ket-qua","join",
  "Nối ThanhVien với DangKy theo ma_tv. Mỗi bạn đăng ký một CLB.",
  ["An · 04","Mai · 01","Hà · 09"],["04 · Cờ","01 · Tin","09 · Vẽ"],
  "JOIN so mã thành viên, nên đảo thứ tự hàng vẫn cho cùng các cặp bạn và CLB.");
add("khoa-chinh-va-khoa-ngoai-trong-bang-du-lieu khoa-ngoai-va-hanh-dong-sql a6-g11-quan-he-khoa-ngoai-toan-ven thpt11-khoa-ngoai-va-toan-ven a6-g11-dbms-khoa-ngoai-va-cap-nhat sqlite-khoa-ngoai-hoan-cho-den-commit lien-ket-bang-bang-ma-dinh-danh","join",
  "Ghép từng lượt mượn với sách được tham chiếu. Đối chiếu mã S.",
  ["M1 · S7","M2 · S4","M3 · S2"],["S7 · Tin","S4 · Sử","S2 · Địa"],
  "Mã S là khóa chính của bảng sách. Trong bảng mượn, mã đó là khóa ngoài và có thể lặp lại.");
add("co-so-du-lieu thpt11-thiet-ke-bang-va-khoa thpt11-tao-bang-co-so-du-lieu a6-g11-csdl-khoa-chinh-phu-hop","join",
  "Hai bạn trùng tên. Ghép hồ sơ với điểm theo mã học sinh.",
  ["An · A8","Bảo · B3","An · A2"],["A8 · 9 đ","B3 · 7 đ","A2 · 8 đ"],
  "Tên có thể trùng. Mỗi mã học sinh chỉ nhận diện một hồ sơ.");

function html(slugs:string,question:string,pieces:Trio,slots:Trio,why:string){
  add(slugs,"html",question,pieces,slots,why);
}
html("a6-g12-html-khung-nghia-trang-web html-ngu-nghia-truy-cap html-css-trang-web",
  "Dựng khung trang tin theo vai trò của từng vùng.",
  ["<header>","<main>","<footer>"],["Đầu trang","Nội dung chính","Chân trang"],
  "Các thẻ mô tả vai trò. Bố cục hiển thị còn phụ thuộc vào CSS.");
html("html-bang-du-lieu-co-tieu-de thpt12-html-danh-sach-va-bang a6-g12-html-danh-sach-bang-du-lieu",
  "Gắn thẻ cho bảng điểm của lớp.",
  ["<caption>","<th>","<td>"],["Tên bảng","Ô tiêu đề","Ô dữ liệu"],
  "caption đặt tên bảng. Trong mỗi hàng tr, dùng th cho tiêu đề và td cho dữ liệu.");
html("a6-g12-html-van-ban-tieu-de-ngu-nghia thpt12-html-dinh-dang-van-ban",
  "Chọn thẻ cho bản tin của lớp.",
  ["<h1>","<p>","<strong>"],["Tiêu đề cấp 1","Một đoạn văn","Ý quan trọng"],
  "strong đánh dấu tầm quan trọng của nội dung, kể cả khi CSS thay đổi độ đậm.");
html("a6-g12-html-form-label-validation html-bieu-mau-xac-thuc html-goi-y-ban-phim-so-voi-inputmode html-gan-huong-dan-nhap-bang-aria-describedby",
  "Lắp ô đăng ký. Ghép các thành phần với chức năng.",
  ["<label>","<input>","required"],["Nhãn ô nhập","Ô nhập chữ","Bắt buộc điền"],
  "Gắn for của label với id của input. Thêm required vào thẻ input để yêu cầu nhập.");
html("html-chon-kieu-nut-trong-bieu-mau html-hop-thoai-dialog-va-focus",
  "Điền type cho ba nút trong form.",
  ["button","reset","submit"],["Nút thường","Đặt lại","Gửi form"],
  "Nút thường cần JavaScript để gây tác động. reset khôi phục giá trị mặc định.");
html("html-chia-cac-lua-chon-trong-select-bang-optgroup",
  "Dựng danh sách chọn có nhóm từ ngoài vào trong.",
  ["<select>","<optgroup>","<option>"],["Danh sách","Nhóm","Lựa chọn"],
  "Mỗi optgroup gom các option liên quan trong select.");
html("html-nhan-nhom-lua-chon-fieldset-legend",
  "Ghép thẻ cho nhóm chọn môn tự học.",
  ["<fieldset>","<legend>","<label>"],["Nhóm ô","Tên nhóm","Nhãn từng ô"],
  "Đặt legend đầu tiên trong fieldset. Mỗi ô vẫn cần tên riêng.");
html("html-gan-hinh-va-chu-thich-bang-figure",
  "Dựng một cụm ảnh có chú thích.",
  ["<figure>","<img>","<figcaption>"],["Khung nội dung","Ảnh","Chú thích ảnh"],
  "figcaption đứng đầu hoặc cuối figure. Vẫn cần alt phù hợp cho ảnh.");
html("html-mo-rong-noi-dung-details-summary",
  "Dựng phần gợi ý có thể mở và đóng.",
  ["<details>","<summary>","open"],["Khối gập","Nhãn bấm","Thuộc tính mở"],
  "Đặt summary đầu tiên trong details. Thuộc tính open trên details cho biết khối đang mở.");
html("a6-g12-html-media-iframe-phu-de-va-quyen thpt12-html-da-phuong-tien-iframe",
  "Chọn thẻ cho từng nội dung đa phương tiện.",
  ["<video>","<track>","<iframe>"],["Đoạn phim","Phụ đề phim","Trang nhúng"],
  "Đặt track bên trong video để cung cấp phụ đề. iframe tạo khung chứa một trang khác.");
html("a6-g12-html-lien-ket-tuong-doi-va-dich-vu thpt12-html-lien-ket-giua-trang dieu-huong-muc-cung-trang-html html-viet-lien-ket-tai-tep-doc-duoc html-danh-dau-trang-hien-tai-voi-aria-current",
  "Trang đang ở /lop/tin.html. Ghép href với đích đến.",
  ["#tin","bai.html","/bai.html"],["Mục tin ở đây","/lop/bai.html","Tệp ở gốc web"],
  "Với địa chỉ cơ sở mặc định, # dẫn tới một mục, còn dấu / đầu đường dẫn tính từ gốc website.");
html("html-progress-va-meter html-hien-ket-qua-tinh-bang-the-output",
  "Gắn thẻ cho bảng theo dõi tiến độ.",
  ["<progress>","<meter>","<output>"],["Đang tải tệp","Mức pin","Kết quả tính"],
  "progress dành cho tiến độ công việc. meter là giá trị đo trong khoảng đã biết.");

function flow(slugs:string,question:string,pieces:Trio,why:string){
  add(slugs,"flow",question,pieces,["Bước 1","Bước 2","Bước 3"],why);
}
flow("thu-tu-lenh a6-g10-dinh-dang-input-output",
  "Tính tiền mua vé, mỗi vé 5 nghìn đồng.",["Nhập số vé","Nhân với 5","In tổng tiền"],
  "Cần biết số vé trước khi tính. Kết quả ở đây tính bằng nghìn đồng.");
flow("so-do-khoi-vong-lap","i bắt đầu từ 1. Xếp một lượt của vòng lặp in từ 1 đến 3.",
  ["i ≤ 3?","In i nếu đúng","Tăng i lên 1"],"Sau khi tăng i, quay lại kiểm tra. Nếu điều kiện sai, thoát ngay.");
flow("quy-trinh-thiet-ke-san-pham-so","Tạo bản mẫu đầu tiên cho người dùng thử.",
  ["Hỏi nhu cầu","Làm bản mẫu","Thử bản mẫu"],"Phản hồi sau khi thử sẽ giúp xác định điều cần sửa ở vòng kế tiếp.");
flow("firmware-va-quy-trinh-khoi-dong","Sắp xếp quá trình khởi động máy tính thông thường.",
  ["Bật nguồn","Firmware chạy","Nạp hệ điều hành"],"Firmware khởi tạo phần cứng rồi chuyển điều khiển cho bộ nạp khởi động.");
flow("sao-luu-va-khoi-phuc-du-lieu thpt11-sao-luu-khoi-phuc-csdl thpt12-bao-ve-du-lieu-sao-luu a6-g11-sao-luu-csdl-kich-ban raid-du-phong-dia-khac-sao-luu sqlite-sao-luu-truc-tiep-bang-backup-api",
  "Thử khôi phục từ bản sao vừa tạo ở nơi tách biệt.",
  ["Tạo bản sao","Phục hồi thử","So với bản gốc"],"Đối chiếu bản phục hồi với dữ liệu gốc tại lúc sao lưu mà không ghi đè bản gốc.");
flow("a6-g10-thiet-bi-so-quy-trinh-ket-noi thpt12-ket-noi-thiet-bi-so-quy-trinh",
  "Ghép tai nghe Bluetooth lần đầu.",["Bật ghép nối","Chọn tai nghe","Phát âm thử"],
  "Xác nhận đúng tên thiết bị trước khi kết nối và thử ở âm lượng nhỏ.");
flow("a6-g11-dbms-quy-trinh-nhap-va-sao-luu",
  "Nhập tệp vào bảng trống mới và lưu bản sao có dữ liệu.",["Tạo bảng","Nhập dữ liệu","Sao lưu bảng"],
  "Kiểm tra số hàng sau khi nhập để phát hiện thiếu dữ liệu trước khi sao lưu.");
flow("giao-dich-co-so-du-lieu sql-diem-luu-savepoint muc-do-co-lap-giao-dich-sql",
  "Thay số dư trong một giao dịch SQLite tường minh thành công.",["BEGIN","UPDATE","COMMIT"],
  "BEGIN mở giao dịch. COMMIT xác nhận những thay đổi trong giao dịch đó.");
flow("sql-nhom-va-thong-ke sql-loc-thang-bang-hai-moc-ngay sql-gioi-han-va-sap-thu-tu-xac-dinh a6-g11-sql-truy-van-theo-cau-hoi",
  "Xếp theo thứ tự viết sau SELECT ... FROM trong SQLite.",["WHERE","GROUP BY","ORDER BY"],
  "Lọc từng hàng bằng WHERE, gom nhóm bằng GROUP BY rồi sắp xếp kết quả bằng ORDER BY.");
