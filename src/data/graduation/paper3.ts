import type {Paper} from "../../lib/graduation.ts";

export const paper3:Paper = {
  id: "03",
  title: "Giao thông thông minh và dữ liệu đô thị",
  mc: [
    {
      topic: "digital",
      ask: "Mỗi trạm trong 260 trạm xe đạp được cấp một mã nhị phân riêng có cùng độ dài. Cần ít nhất bao nhiêu bit cho mỗi mã?",
      options: ["7 bit", "8 bit", "9 bit", "10 bit"],
      answer: 2,
      why: "8 bit chỉ tạo được 256 mã. Với 9 bit có 512 mã, đủ để phân biệt cả 260 trạm."
    },
    {
      topic: "digital",
      ask: "Một ảnh bản đồ gồm 800 × 600 điểm ảnh. Mỗi điểm dùng 24 bit màu. Bỏ qua phần thông tin mô tả, ảnh chưa nén chiếm bao nhiêu byte?",
      options: ["1 440 000", "480 000", "3 840 000", "11 520 000"],
      answer: 0,
      why: "Mỗi điểm chiếm 24 / 8 = 3 byte. Nhân 480 000 điểm với 3 được 1 440 000 byte."
    },
    {
      topic: "ethics",
      ask: "Nhóm học sinh muốn công bố lượng khách mỗi tuyến theo giờ. Tệp gốc có mã thẻ, thời điểm và vị trí từng lượt quét. Cách nào vừa đạt mục tiêu vừa giảm nguy cơ lộ hành trình cá nhân?",
      options: [
        "Đổi mã thẻ thành số thứ tự cố định rồi đăng từng lượt",
        "Bỏ tên tuyến nhưng giữ mã thẻ và trạm",
        "Chỉ làm tròn thời điểm quét đến phút",
        "Gộp theo tuyến và giờ, gộp thêm các nhóm quá ít khách và chỉ đăng số lượt"
      ],
      answer: 3,
      why: "Số liệu tổng hợp phục vụ biểu đồ. Nếu vẫn công bố từng lượt có mã cố định, người xem có thể nối các lượt thành hành trình."
    },
    {
      topic: "program",
      ask: "Trong Python, m là số phút đã qua kể từ 0 giờ. Biểu thức nào cho số phút phải chờ nếu xe xuất phát lúc 0 giờ và cứ 15 phút có một chuyến? Đến đúng lúc xe chạy thì chờ 0 phút.",
      options: ["15 - m % 15", "(15 - m % 15) % 15", "m // 15", "m % 15"],
      answer: 1,
      why: "Lấy 15 trừ số phút lẻ rồi lấy dư lần nữa để đổi 15 thành 0 khi đến đúng chuyến. Ví dụ m = 17 thì chờ 13 phút."
    },
    {
      topic: "program",
      ask: "Đoạn Python sau in ra số nào?\na = [7, 9, 9, 6, 11, 8]\ns = 0\nfor i in range(1, len(a), 2):\n    if a[i] > a[i-1]:\n        s += a[i] - a[i-1]\nprint(s)",
      options: ["2", "5", "7", "9"],
      answer: 0,
      why: "Chỉ số i lần lượt là 1, 3, 5. Chỉ cặp 7 và 9 tăng nên s nhận thêm 2 đúng một lần."
    },
    {
      topic: "program",
      ask: "Chương trình Python đọc mã tuyến từ chuỗi 'B02;B12;B02'. Biểu thức nào trả về số mã khác nhau?",
      options: [
        "len('B02;B12;B02')",
        "len('B02;B12;B02'.split(';'))",
        "len(set('B02;B12;B02'.split(';')))",
        "len(set('B02;B12;B02'))"
      ],
      answer: 2,
      why: "split tách được ba mã. Tập hợp loại mã B02 lặp lại, còn hai phần tử B02 và B12."
    },
    {
      topic: "program",
      ask: "Một xe đang có 18 khách. Tại mỗi trạm, khách xuống trước rồi khách mới lên. Đoạn Python sau in gì?\ndef ghe(n, xuong, len_xe):\n    return n - xuong + len_xe\nn = 18\nghe(n, 4, 9)\nprint(ghe(n, 3, 2))",
      options: ["22", "17", "18", "23"],
      answer: 1,
      why: "Lần gọi đầu trả về 23 nhưng không gán kết quả cho n. Lần gọi trong print vẫn dùng 18 nên cho 18 − 3 + 2 = 17."
    },
    {
      topic: "data",
      ask: "Bảng GheTram lưu thứ tự dừng của từng chuyến. Mỗi chuyến có mã riêng, có thể qua cùng một trạm hai lần và đánh số thứ tự từ 1. Khóa chính nào phù hợp?",
      options: ["MaTram", "MaChuyen", "(MaChuyen, MaTram)", "(MaChuyen, ThuTu)"],
      answer: 3,
      why: "Trong một chuyến, mỗi thứ tự chỉ xuất hiện một lần. Một cặp mã chuyến và mã trạm có thể lặp trên tuyến vòng."
    },
    {
      topic: "data",
      ask: "Bảng Luot(MaTuyen, SoKhach) lưu một dòng cho mỗi chuyến. Cần tìm các tuyến có tổng số khách từ 500 trở lên. Sau GROUP BY MaTuyen, dùng mệnh đề nào?",
      options: ["WHERE SoKhach >= 500", "HAVING COUNT(*) >= 500", "HAVING SUM(SoKhach) >= 500", "ORDER BY SUM(SoKhach) DESC"],
      answer: 2,
      why: "SUM cộng số khách các chuyến trong nhóm. HAVING lọc trên tổng vừa tính, còn COUNT(*) đếm số chuyến."
    },
    {
      topic: "data",
      ask: "Máy chủ ghi nhận việc trả xe bằng hai cập nhật liên tiếp. Một cập nhật kết thúc lượt thuê, cập nhật kia tăng số xe tại trạm. Cần tránh trường hợp chỉ một cập nhật thành công. Nên làm gì?",
      options: [
        "Tạo chỉ mục trên mã xe",
        "Gộp hai cập nhật trong một giao dịch, hoàn tác nếu có lỗi",
        "Sắp xếp lượt thuê theo mã trạm",
        "Sao chép bảng trạm mỗi cuối ngày"
      ],
      answer: 1,
      why: "Tính nguyên tử của giao dịch bảo đảm cả hai thay đổi cùng được ghi nhận hoặc cùng bị hủy."
    },
    {
      topic: "digital",
      ask: "Một biểu tượng xe buýt gồm các hình cơ bản cần dùng cho cả màn hình nhỏ và biển in lớn. Nên giữ bản thiết kế gốc dưới dạng nào để dễ sửa từng hình và phóng to vẫn sắc nét?",
      options: ["Đồ họa vectơ có các đối tượng riêng", "JPEG chất lượng thấp", "Ảnh chụp màn hình PNG", "Ảnh GIF 256 màu"],
      answer: 0,
      why: "Đồ họa vectơ lưu hình bằng đối tượng hình học. Có thể sửa từng phần và tạo lại hình ở kích thước cần dùng."
    },
    {
      topic: "ai",
      ask: "Hệ thống cần dự đoán số phút xe sẽ đến muộn dựa trên quãng đường, lượng mưa và tốc độ. Tập huấn luyện có số phút trễ thực tế. Bài toán phù hợp nhất là gì?",
      options: ["Phân cụm trạm", "Nhận dạng kí tự", "Phân loại tuyến nội thành và ngoại thành", "Hồi quy có giám sát"],
      answer: 3,
      why: "Đầu ra là đại lượng số và dữ liệu có nhãn là số phút trễ. Đây là bài toán hồi quy có giám sát."
    },
    {
      topic: "ai",
      ask: "Camera đọc biển số đạt độ chính xác cao ban ngày nhưng thường nhầm khi trời tối. Cách nào kiểm tra trực tiếp giả thuyết rằng ánh sáng ảnh hưởng tới kết quả?",
      options: [
        "Tính độ chính xác chung trên ảnh huấn luyện",
        "Đánh giá riêng trên hai nhóm ảnh ngày và đêm chưa dùng để học, có góc chụp tương đồng",
        "Tăng độ phân giải màn hình hiển thị báo cáo",
        "Gộp mọi ảnh thành một nhóm rồi đếm số xe"
      ],
      answer: 1,
      why: "Tách kết quả theo điều kiện sáng và giữ góc chụp tương đồng giúp so sánh khả năng nhận dạng trong hai điều kiện."
    },
    {
      topic: "network",
      ask: "Máy tại trạm vẫn truy cập được trang nội bộ bằng địa chỉ IP nhưng không phân giải được tên miền của chính trang đó. Cần kiểm tra dịch vụ nào trước?",
      options: ["HTTP", "DHCP", "FTP", "DNS"],
      answer: 3,
      why: "DNS phân giải tên miền thành địa chỉ IP. Truy cập trực tiếp bằng IP bỏ qua bước tra tên."
    },
    {
      topic: "network",
      ask: "Máy chủ và các máy bán vé cắm vào cùng một thiết bị trong mạng LAN. Thiết bị chuyển tiếp khung dựa vào bảng địa chỉ MAC. Đó là thiết bị nào?",
      options: ["Switch", "Bộ lặp tín hiệu", "Modem", "Hub"],
      answer: 0,
      why: "Switch dùng bảng MAC để chuyển khung tới cổng phù hợp khi đã biết địa chỉ đích."
    },
    {
      topic: "network",
      ask: "Một trạm có đường truyền 20 Mbit/s. Tải tệp 150 MB mất ít nhất bao lâu nếu tốc độ ổn định, bỏ qua mọi chi phí truyền và dùng đơn vị thập phân?",
      options: ["7,5 giây", "30 giây", "60 giây", "120 giây"],
      answer: 2,
      why: "150 MB tương ứng 1 200 Mbit. Chia cho 20 Mbit/s được 60 giây."
    },
    {
      topic: "network",
      ask: "Máy bán vé đặt IP tĩnh và mặt nạ mạng chính xác. Máy liên lạc được với các thiết bị cùng mạng con nhưng không tới được bất cứ mạng con nào khác. Các máy bên cạnh vẫn hoạt động. Máy không có tuyến tĩnh riêng. Cần kiểm tra cấu hình nào để chuyển gói ra ngoài mạng con?",
      options: ["Độ sáng màn hình", "Tên nhóm làm việc", "Địa chỉ máy in", "Cổng mặc định"],
      answer: 3,
      why: "Với đích ngoài mạng con và không có tuyến cụ thể hơn, máy cần cổng mặc định để chuyển tiếp gói."
    },
    {
      topic: "web",
      ask: "Tệp /tin/ben-xe.html cần liên kết tương đối tới /anh/ban-do.png trên cùng máy chủ. Không có thẻ base. Giá trị src nào đúng?",
      options: ["../anh/ban-do.png", "anh/ban-do.png", "./tin/anh/ban-do.png", "../tin/ban-do.png"],
      answer: 0,
      why: "Từ thư mục tin, đi lên một cấp bằng ../ rồi đi vào thư mục anh."
    },
    {
      topic: "web",
      ask: "Cần cho khách chọn đúng một trong hai loại vé bằng các nút tròn. Hai thẻ input phải có cấu hình nào để trình duyệt tự bỏ chọn nút còn lại trong cùng biểu mẫu?",
      options: [
        "type='checkbox' và cùng name",
        "type='radio' và cùng name",
        "type='radio' và khác name",
        "type='text' và cùng value"
      ],
      answer: 1,
      why: "Các nút radio chung tên trong cùng biểu mẫu thuộc cùng nhóm lựa chọn. Mỗi nút nên có value riêng để phân biệt loại vé."
    },
    {
      topic: "web",
      ask: "Xét HTML <p id='gio' class='tre'>08:15</p>. CSS trong cùng một tệp là p {color:blue} #gio {color:red} .tre {color:green}. Không có quy tắc khác. Chữ hiện màu gì?",
      options: ["Xanh lam", "Xanh lá", "Đỏ", "Đen"],
      answer: 2,
      why: "Bộ chọn ID #gio có độ ưu tiên cao hơn bộ chọn lớp và bộ chọn tên thẻ trong các quy tắc đã cho."
    },
    {
      topic: "web",
      ask: "Một thẻ có width: 180px, padding: 10px, border: 2px solid và box-sizing: content-box. Chiều rộng từ mép ngoài viền trái tới mép ngoài viền phải là bao nhiêu?",
      options: ["204px", "180px", "192px", "200px"],
      answer: 0,
      why: "Chiều rộng phần nội dung là 180px. Hai bên cộng thêm 2 × (10 + 2) = 24px."
    },
    {
      topic: "web",
      ask: "Trang lịch xe có cấu trúc <section class='lich'><p>A</p><div><p>B</p></div></section>. Bộ chọn CSS nào chọn đoạn A và bỏ qua đoạn B?",
      options: [".lich p", "section p", ".lich div p", ".lich > p"],
      answer: 3,
      why: "Dấu > yêu cầu quan hệ cha và con trực tiếp. Đoạn B có cha trực tiếp là div."
    },
    {
      topic: "ethics",
      ask: "Bản đồ được tác giả cho phép đăng lại với điều kiện giữ nguyên và ghi đủ tên tác giả, nguồn. Nhóm muốn đăng trên cổng thông tin lớp. Phương án nào đáp ứng đúng điều kiện đã nêu?",
      options: [
        "Cắt phần chú thích, giữ tên tác giả",
        "Đăng nguyên bản, chỉ ghi tên nhóm lớp",
        "Đăng nguyên bản kèm tên tác giả và đường dẫn nguồn",
        "Tô lại màu rồi ghi đầy đủ nguồn và tác giả"
      ],
      answer: 2,
      why: "Phương án này đồng thời giữ nguyên tác phẩm và cung cấp cả hai thông tin được yêu cầu."
    },
    {
      topic: "digital",
      ask: "Đội vận hành cần một người theo dõi tải máy chủ, quản lí tài khoản, phân quyền và lập lịch sao lưu cho hệ thống vé. Vị trí nào phù hợp nhất?",
      options: ["Nhà thiết kế giao diện", "Quản trị viên hệ thống", "Biên tập viên nội dung", "Kĩ thuật viên dựng phim"],
      answer: 1,
      why: "Quản trị viên hệ thống chịu trách nhiệm duy trì hoạt động, quản lí quyền truy cập và tổ chức sao lưu."
    }
  ],
  common: [
    {
      topic: "data",
      ask: "Cơ sở dữ liệu có Tram(ma, ten) với khóa chính ma và Luot(id, ma_tram, phut) với khóa chính id. Khóa ngoại ma_tram tham chiếu Tram.ma. Có ba trạm A, B, C. Các dòng của Luot là (1,A,5), (2,A,9), (3,B,7). Cột phut không nhận NULL.",
      items: [
        {text:"Hai lượt có cùng ma_tram là hợp lệ.",answer:true,why:"Mỗi dòng có id khác nhau. Khóa ngoại được phép lặp."},
        {text:"Nối hai bảng bằng INNER JOIN theo mã trạm sẽ cho mỗi trạm đúng một dòng.",answer:false,why:"A có hai lượt nên hiện hai lần. C không có lượt nên không hiện."},
        {text:"SELECT ma_tram FROM Luot GROUP BY ma_tram HAVING AVG(phut) >= 7 trả về cả A và B.",answer:true,why:"Trung bình của A là (5 + 9) / 2 = 7 và của B là 7. Cả hai đều đạt ngưỡng."},
        {text:"Sau khi LEFT JOIN từ Tram sang Luot theo mã trạm và nhóm theo Tram.ma, COUNT(*) của C bằng 0.",answer:false,why:"C vẫn có một dòng ghép với các cột bên phải là NULL. COUNT(*) đếm dòng này, còn COUNT(Luot.id) mới cho 0."}
      ]
    },
    {
      topic: "network",
      ask: "Một bến xe có mạng nhân viên và mạng khách thuộc hai mạng con riêng. Router chỉ cho máy nhân viên truy cập máy chủ vé, khách chỉ được ra Internet. Điện thoại khách nhận IP tự động qua DHCP. Máy chủ vé có địa chỉ tĩnh trong mạng nhân viên.",
      items: [
        {text:"Điện thoại khách nhận được IP chứng tỏ nó đã được phép kết nối máy chủ vé.",answer:false,why:"Cấp địa chỉ và cấp quyền đi tới mạng nhân viên là hai việc khác nhau."},
        {text:"Router có thể chuyển tiếp gói từ mạng khách ra Internet đồng thời chặn gói tới mạng nhân viên.",answer:true,why:"Router có thể áp dụng quy tắc lọc theo mạng nguồn và mạng đích."},
        {text:"Máy chủ vé cần xin IP mới từ DHCP mỗi lần khởi động dù đã đặt IP tĩnh.",answer:false,why:"Với cấu hình tĩnh, máy dùng địa chỉ đã cài đặt mà không cần nhận địa chỉ từ DHCP."},
        {text:"Nếu đường Internet của bến bị ngắt, máy nhân viên vẫn có thể trao đổi với máy chủ vé trong cùng mạng LAN khi mạng nội bộ còn hoạt động.",answer:true,why:"Dữ liệu trong cùng mạng con có thể đi trực tiếp qua mạng nội bộ."}
      ]
    }
  ],
  ict: [
    {
      topic: "digital",
      ask: "Nhóm dựng video hướng dẫn đổi tuyến. Ba đoạn gốc dài 12, 18 và 15 giây. Tại mỗi chỗ nối, hai đoạn chồng lên nhau đúng 2 giây để chuyển cảnh. Không cắt thêm hình, không đổi tốc độ. Video xuất ở 25 khung hình mỗi giây.",
      items: [
        {text:"Nếu ghép thẳng, không chồng đoạn, tổng thời lượng là 45 giây.",answer:true,why:"Cộng ba thời lượng được 12 + 18 + 15 = 45 giây."},
        {text:"Sau hai lần chuyển cảnh, thời lượng hình là 43 giây.",answer:false,why:"Có hai chỗ nối nên phải trừ 2 × 2 = 4 giây. Thời lượng còn 41 giây."},
        {text:"Video 41 giây ở tốc độ xuất đã cho gồm 1 025 khung hình.",answer:true,why:"41 × 25 = 1 025 khung hình."},
        {text:"Một bản thuyết minh dài 40 giây đặt từ giây thứ 0 sẽ kết thúc trước khi hết hình 1 giây.",answer:true,why:"Hình kéo dài 41 giây, còn âm thanh kết thúc tại mốc 40 giây."}
      ]
    },
    {
      topic: "data",
      ask: "Trong bảng tính, cột A là mã tuyến, B là số lượt và C là giá vé mỗi lượt. Các hàng 2 đến 4 lần lượt là (T1,20,7000), (T2,12,9000), (T1,15,7000). Ô F1 chứa tỉ lệ giảm giá 10% áp dụng cho mọi lượt. Dùng dấu phẩy để phân cách đối số hàm.",
      items: [
        {text:"Công thức =B2*C2*(1-F1) có thể sao chép từ D2 xuống D3 mà vẫn tham chiếu đúng ô F1.",answer:false,why:"Tham chiếu tương đối F1 sẽ thành F2. Có thể dùng $F$1 để cố định ô."},
        {text:"Công thức =SUMIF(A2:A4,\"T1\",B2:B4) cho kết quả 35.",answer:true,why:"Hai hàng của tuyến T1 có 20 và 15 lượt, tổng là 35."},
        {text:"Doanh thu T1 sau giảm giá là 245 000 đồng.",answer:false,why:"245 000 đồng là số tiền trước giảm. Sau giảm còn 245 000 × 0,9 = 220 500 đồng."},
        {text:"Chỉ sắp xếp riêng cột B theo thứ tự tăng dần vẫn giữ đúng số lượt tương ứng từng hàng ban đầu.",answer:false,why:"Cột B sẽ thành 12, 15, 20 trong khi mã tuyến và giá vé vẫn ở nguyên vị trí. Cần sắp xếp cả các hàng dữ liệu."}
      ]
    }
  ],
  cs: [
    {
      topic: "program",
      ask: "Nhóm cần tìm số phút chờ nhỏ nhất không dưới 8 trong dãy đã sắp tăng. Xét mã Python sau.\na = [2, 5, 8, 8, 11, 16]\nl, r = 0, len(a)\nwhile l < r:\n    m = (l + r) // 2\n    if a[m] < 8:\n        l = m + 1\n    else:\n        r = m\nprint(l)",
      items: [
        {text:"Trong lượt đầu, m bằng 3 và r được cập nhật thành 3.",answer:true,why:"Ban đầu m = (0 + 6) // 2 = 3. Vì a[3] bằng 8 nên nhánh else được chọn."},
        {text:"Kết quả in ra là 8, tức giá trị cần tìm.",answer:false,why:"Lệnh print(l) in chỉ số 2. Phải dùng a[l] để lấy giá trị trong trường hợp này."},
        {text:"Nếu thay điều kiện a[m] < 8 bằng a[m] <= 8 thì kết quả in ra là 3.",answer:false,why:"Cả hai phần tử bằng 8 đều bị bỏ qua. Vị trí đầu tiên lớn hơn 8 là chỉ số 4."},
        {text:"Nếu đổi ngưỡng 8 thành 20 trong điều kiện ban đầu thì vòng lặp kết thúc với l = 6.",answer:true,why:"Mọi phần tử đều nhỏ hơn 20 nên vị trí cần chèn là cuối dãy, bằng len(a)."}
      ]
    },
    {
      topic: "ai",
      ask: "Một mô hình dự báo ùn tắc mỗi 5 phút. Trên 100 khoảng thời gian kiểm tra, thực tế có 20 khoảng ùn tắc. Mô hình cảnh báo đúng 15 khoảng ùn tắc và cảnh báo nhầm 10 khoảng thông thoáng. Mỗi khoảng chỉ nhận một dự báo.",
      items: [
        {text:"Có 10 khoảng ùn tắc mà hệ thống bỏ sót.",answer:false,why:"Có 20 khoảng ùn tắc và 15 cảnh báo đúng nên bỏ sót 5 khoảng."},
        {text:"Trong các khoảng được cảnh báo, 60% thực sự ùn tắc.",answer:true,why:"Tổng số cảnh báo là 15 + 10 = 25. Tỉ lệ đúng trong các cảnh báo là 15 / 25 = 60%."},
        {text:"Tỉ lệ dự báo đúng trên toàn bộ 100 khoảng là 85%.",answer:true,why:"Trong 80 khoảng thông thoáng, hệ thống nhận đúng 70. Cộng với 15 khoảng ùn tắc được nhận đúng là 85."},
        {text:"Nếu luôn dự báo thông thoáng thì tỉ lệ dự báo đúng trên tập kiểm tra này cao hơn mô hình.",answer:false,why:"Luôn dự báo thông thoáng chỉ đúng 80 khoảng trong 100, thấp hơn 85%."}
      ]
    }
  ]
};
