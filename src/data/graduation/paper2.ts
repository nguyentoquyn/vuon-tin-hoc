import type { Paper } from "../../lib/graduation.ts";

export const paper2: Paper = {
  id: "02",
  title: "Ngày hội truyền thông số",
  mc: [
    {
      topic: "digital",
      ask: "Một ảnh nền 1920 × 1080 điểm ảnh dùng 24 bit cho mỗi điểm. Bỏ qua phần đầu tệp và không nén, cần bao nhiêu byte để lưu các điểm ảnh?",
      options: ["2 073 600", "49 766 400", "6 220 800", "8 294 400"],
      answer: 2,
      why: "Mỗi điểm chiếm 24 / 8 = 3 byte. Nhân 1920 × 1080 × 3 được 6 220 800 byte."
    },
    {
      topic: "digital",
      ask: "Để đổi kích thước biểu trưng từ thẻ tên lên phông sân khấu mà vẫn giữ đường cong sắc nét, nhóm nên giữ bản gốc nào?",
      options: ["SVG vẽ bằng đường vector", "JPEG thu nhỏ để gửi tin nhắn", "PNG chụp từ thẻ tên", "GIF dùng bảng màu 256 màu"],
      answer: 0,
      why: "Đường vector được mô tả bằng hình học nên có thể vẽ lại ở kích thước mới. Phóng to ảnh điểm ảnh không khôi phục được chi tiết đã mất."
    },
    {
      topic: "ethics",
      ask: "Ban truyền thông chỉ cần biết số khách theo từng khối để vẽ biểu đồ. Tệp nào nên gửi cho nhóm thiết kế để đáp ứng đúng nhu cầu và hạn chế lộ thông tin cá nhân?",
      options: ["Danh sách tên, lớp và số điện thoại", "Bản sao phiếu đăng ký đã ẩn cột tên", "Danh sách email kèm khối lớp", "Bảng gồm khối lớp và tổng số khách mỗi khối"],
      answer: 3,
      why: "Biểu đồ chỉ cần các tổng theo khối. Gửi bảng tổng hợp tránh chia sẻ dữ liệu của từng người."
    },
    {
      topic: "program",
      ask: "Mỗi chuyến xe chở tối đa 16 khách. Với n là số nguyên dương, biểu thức Python nào luôn cho số chuyến ít nhất để chở hết khách?",
      options: ["n // 16 + 1", "(n + 15) // 16", "n // 16", "round(n / 16)"],
      answer: 1,
      why: "Cộng 15 trước khi chia lấy phần nguyên giúp làm tròn lên. Nếu n = 16 thì cần 1 chuyến, còn n = 17 cần 2 chuyến."
    },
    {
      topic: "program",
      ask: "Mã vé hợp lệ có đúng 5 kí tự, bắt đầu bằng NH và kết thúc bằng ba chữ số từ 0 đến 9. Biết s chỉ chứa chữ cái Latin viết hoa và chữ số từ 0 đến 9. Điều kiện nào kiểm tra đúng?",
      options: [
        "len(s) == 5 and s[:2] == 'NH' and s[2:].isdigit()",
        "len(s) == 5 and s[:2] == 'NH'",
        "s[:2] == 'NH' and s[2:].isdigit()",
        "len(s) == 5 and s[2:] == 'NH' and s[:2].isdigit()"
      ],
      answer: 0,
      why: "Cần kiểm tra đủ độ dài, tiền tố và phần còn lại. Chỉ kiểm tra tiền tố và độ dài sẽ nhận nhầm NHABC."
    },
    {
      topic: "program",
      ask: "Đoạn Python sau đánh số ghế dành cho khách mời. Dãy số nào được in ra?\nfor i in range(2, 12, 3):\n    if i % 2 != 0:\n        print(i)",
      options: ["2, 8", "3, 9", "5, 11", "5, 9"],
      answer: 2,
      why: "Vòng lặp lần lượt lấy 2, 5, 8, 11. Điều kiện giữ lại các số lẻ 5 và 11."
    },
    {
      topic: "digital",
      ask: "Một đoạn phỏng vấn dài 90 giây được mã hóa với tốc độ bit cố định 128 kbit/s. Theo đơn vị thập phân và bỏ qua dữ liệu phụ, tệp có dung lượng bao nhiêu MB?",
      options: ["11,52", "1,28", "0,96", "1,44"],
      answer: 3,
      why: "90 × 128 = 11 520 kbit. Chia 8 được 1 440 kB, tương đương 1,44 MB."
    },
    {
      topic: "data",
      ask: "Bảng ThamGia(MaKhach, MaPhien, GioVao) ghi một lần vào cho mỗi cặp khách và phiên. Một khách có thể dự nhiều phiên, mỗi phiên có nhiều khách, nhiều người có thể vào cùng giờ. Khóa chính tối thiểu phù hợp là gì?",
      options: ["MaKhach", "MaPhien", "(MaKhach, MaPhien)", "(MaPhien, GioVao)"],
      answer: 2,
      why: "Mỗi cặp khách và phiên xác định một bản ghi. Từng mã riêng lẻ có thể lặp lại và giờ vào cũng không phân biệt được mọi khách."
    },
    {
      topic: "data",
      ask: "Trong bảng Phien, cột Phong có năm giá trị 'A', 'B', 'A', NULL, 'B'. Truy vấn SELECT COUNT(DISTINCT Phong) FROM Phien trả về bao nhiêu?",
      options: ["3", "2", "4", "5"],
      answer: 1,
      why: "COUNT(DISTINCT Phong) bỏ qua NULL và chỉ đếm mỗi giá trị khác nhau một lần, ở đây là A và B."
    },
    {
      topic: "data",
      ask: "Với bảng Ve(MaVe, MaPhien, Gia), truy vấn nào liệt kê mã các phiên đã phát ít nhất 20 vé, kể cả vé miễn phí? Mỗi hàng là một vé.",
      options: [
        "SELECT MaPhien FROM Ve WHERE Gia >= 20;",
        "SELECT MaPhien FROM Ve GROUP BY MaPhien HAVING COUNT(*) >= 20;",
        "SELECT MaPhien FROM Ve GROUP BY MaPhien HAVING SUM(Gia) >= 20;",
        "SELECT MaPhien FROM Ve GROUP BY MaPhien HAVING COUNT(*) > 20;"
      ],
      answer: 1,
      why: "GROUP BY gom theo phiên, COUNT(*) đếm cả vé giá 0. HAVING dùng dấu >= để giữ cả phiên vừa đủ 20 vé."
    },
    {
      topic: "program",
      ask: "Trong Python, sau khi thực hiện các lệnh sau, màn hình hiển thị gì?\na = [2, 4, 6]\nb = a[:]\nb[1] += 3\nprint(a[1], b[1])",
      options: ["7 7", "4 4", "7 4", "4 7"],
      answer: 3,
      why: "a[:] tạo danh sách mới. Phép gán vào b[1] thay phần tử thứ hai của b, còn a[1] vẫn là 4."
    },
    {
      topic: "ai",
      ask: "Nhóm muốn phân loại ảnh ngày hội thành ba loại là sân khấu, gian hàng và khán giả. Dữ liệu nào phù hợp nhất để huấn luyện bằng học có giám sát?",
      options: ["Ảnh đa dạng kèm nhãn loại đã kiểm tra", "Ảnh chỉ kèm tên người chụp", "Bảng số khách theo từng giờ", "Ảnh đã bỏ toàn bộ nhãn loại"],
      answer: 0,
      why: "Học có giám sát cần các cặp đầu vào và đầu ra mong muốn. Nhãn phải thể hiện loại cảnh cần dự đoán."
    },
    {
      topic: "ai",
      ask: "Trợ lý AI soạn thông báo có ghi một thời điểm khai mạc khác lịch đã duyệt. Cách xử lý nào đáng tin cậy nhất trước khi đăng?",
      options: ["Yêu cầu AI viết trang trọng hơn", "Hỏi lại nhiều lần và lấy giờ xuất hiện nhiều nhất", "Giữ giờ do AI nêu nếu lời giải thích nghe hợp lý", "Đối chiếu lịch mới nhất của ban tổ chức và sửa thông báo"],
      answer: 3,
      why: "Văn bản sinh tự động có thể chứa chi tiết sai. Lịch đã được xác nhận là căn cứ để kiểm tra giờ khai mạc."
    },
    {
      topic: "network",
      ask: "Trong mạng có dây của ban tổ chức, thiết bị nào chuyển tiếp khung Ethernet giữa các máy trong cùng một LAN dựa chủ yếu vào địa chỉ MAC đích đã học?",
      options: ["Switch lớp 2", "Bộ lặp tín hiệu", "Máy chủ DNS", "Bộ chia hub"],
      answer: 0,
      why: "Switch đối chiếu MAC đích với bảng địa chỉ để chọn cổng. Hub lặp tín hiệu ra các cổng khác mà không tra bảng MAC."
    },
    {
      topic: "network",
      ask: "Các máy tính bảng mới vào Wi-Fi cần tự nhận địa chỉ IP, mặt nạ mạng và cổng mặc định. Dịch vụ nào thường cấp các thông số này?",
      options: ["DNS", "DHCP", "HTTP", "SMTP"],
      answer: 1,
      why: "DHCP cấp cấu hình mạng cho máy khách. DNS chủ yếu hỗ trợ phân giải tên miền."
    },
    {
      topic: "network",
      ask: "Máy A có IP 192.168.10.20/24, cổng mặc định 192.168.10.1. Máy chỉ có tuyến mạng trực tiếp và tuyến mặc định. Khi gửi gói đến 192.168.11.20, A chuyển gói đến nút nào tiếp theo?",
      options: ["Máy 192.168.10.20", "Máy chủ DNS", "Cổng 192.168.10.1", "Trực tiếp đến 192.168.11.20 trên cùng LAN"],
      answer: 2,
      why: "Với /24, hai máy có ba octet đầu khác nhau nên thuộc hai mạng khác nhau. A chọn tuyến mặc định."
    },
    {
      topic: "web",
      ask: "Trang /su-kien/lich/index.html cần liên kết tới /su-kien/anh/logo.svg trên cùng website. Không có thẻ base. Đường dẫn tương đối nào đúng?",
      options: ["../anh/logo.svg", "anh/logo.svg", "../../anh/logo.svg", "./lich/anh/logo.svg"],
      answer: 0,
      why: "Từ thư mục lich, đi lên một cấp tới su-kien rồi vào thư mục anh."
    },
    {
      topic: "web",
      ask: "Trong thẻ video, phần tử HTML nào dùng để chỉ định một tệp phụ đề WebVTT tiếng Việt?",
      options: ["<source src='vi.vtt'>", "<caption>vi.vtt</caption>", "<track kind='subtitles' src='vi.vtt' srclang='vi'>", "<label for='video'>vi.vtt</label>"],
      answer: 2,
      why: "track khai báo rãnh văn bản theo thời gian. kind='subtitles' cho biết đó là phụ đề và srclang chỉ ngôn ngữ."
    },
    {
      topic: "web",
      ask: "Trang có <p id='gio' class='tin'>08:00</p>. Cùng một tệp CSS có các quy tắc theo thứ tự sau. Không còn kiểu nào khác. Chữ sẽ có màu gì?\n.tin {color: blue}\n#gio {color: green}\np.tin {color: red}\np {color: black}",
      options: ["Đỏ", "Xanh lá", "Đen", "Xanh dương"],
      answer: 1,
      why: "Bộ chọn ID #gio có độ ưu tiên cao hơn các bộ chọn còn lại. Thứ tự khai báo chỉ phân thắng thua khi các mức ưu tiên liên quan đã bằng nhau."
    },
    {
      topic: "web",
      ask: "Một thẻ div có box-sizing: content-box; width: 240px; padding: 10px 20px; border: 2px solid; margin: 8px. Chiều rộng từ mép viền trái đến mép viền phải là bao nhiêu?",
      options: ["240 px", "264 px", "300 px", "284 px"],
      answer: 3,
      why: "Hai bên có 20 px đệm và 2 px viền mỗi bên. Tổng là 240 + 40 + 4 = 284 px, chưa kể lề ngoài."
    },
    {
      topic: "web",
      ask: "Liên kết nào giữa nhãn và ô nhập cho phép nhấn vào chữ 'Email' để đưa con trỏ vào ô, với hai phần tử đặt cạnh nhau?",
      options: ["Đặt cùng thuộc tính class cho cả hai", "Đặt for của label trùng với placeholder của input", "Đặt for của label trùng với id duy nhất của input", "Đặt name của input bằng nội dung nhãn"],
      answer: 2,
      why: "Thuộc tính for của label tham chiếu id của ô nhập. Nội dung nhãn và placeholder không tạo liên kết này."
    },
    {
      topic: "ethics",
      ask: "Nhóm đã công bố nhầm tên tác giả của một bức ảnh. Sau khi nhận được bằng chứng xác thực, hành động nào thể hiện trách nhiệm với tác giả và người xem?",
      options: ["Tắt bình luận để tránh thắc mắc", "Sửa tên ở bản đã đăng và công khai đính chính", "Giữ nguyên vì bài đã có nhiều lượt chia sẻ", "Chỉ sửa bản lưu nội bộ"],
      answer: 1,
      why: "Sửa bản công khai giúp người xem sau nhận thông tin đúng. Đính chính còn giúp người đã xem biết thông tin cũ có sai sót."
    },
    {
      topic: "digital",
      ask: "Một máy chuyên dựng video khởi động bình thường nhưng thường xuyên phải chuyển dữ liệu tạm sang ổ đĩa vì bộ nhớ chính đã đầy. Thành phần nào cần xem xét nâng cấp trước để giảm hiện tượng này?",
      options: ["Card mạng", "Màn hình", "Bộ thu âm", "RAM"],
      answer: 3,
      why: "RAM chứa dữ liệu và chương trình đang hoạt động. Tăng dung lượng RAM giúp giữ nhiều dữ liệu đang dùng trong bộ nhớ chính hơn."
    },
    {
      topic: "ai",
      ask: "Hệ thống gắn nhãn 40 ảnh là 'có sân khấu'. Kiểm tra lại thấy chỉ 30 ảnh trong nhóm này thật sự có sân khấu. Trong số ảnh được gắn nhãn đó, tỉ lệ gắn đúng là bao nhiêu?",
      options: ["75%", "25%", "30%", "40%"],
      answer: 0,
      why: "Mẫu số là 40 ảnh hệ thống đã chọn. Có 30 ảnh đúng nên tỉ lệ là 30/40 = 75%."
    }
  ],
  common: [
    {
      topic: "data",
      ask: "Bảng Gian(Ma, Ten) có khóa chính Ma, gồm (1, Sách), (2, Nhạc), (3, Ảnh). Bảng Luot(Id, MaGian, Phut) có khóa chính Id và khóa ngoại MaGian tham chiếu Gian.Ma. Ba dòng lần lượt là (11, 1, 8), (12, 1, 6), (13, 2, 9). Xét truy vấn sau trên dữ liệu ban đầu.\nSELECT g.Ma, COUNT(l.Id), SUM(l.Phut)\nFROM Gian g LEFT JOIN Luot l ON g.Ma = l.MaGian\nGROUP BY g.Ma;",
      items: [
        {text:"Hai lượt 11 và 12 cùng có MaGian = 1 nên vi phạm khóa chính của Luot.",answer:false,why:"Id mới là khóa chính. Nhiều lượt được phép tham chiếu đến cùng một gian."},
        {text:"Dòng của gian 1 có số lượt là 2 và tổng số phút là 14.",answer:true,why:"Hai lượt tại gian 1 có thời lượng 8 và 6 phút."},
        {text:"Dòng của gian 3 có COUNT(l.Id) bằng 0 và SUM(l.Phut) bằng NULL.",answer:true,why:"LEFT JOIN giữ gian 3. Không có Id khác NULL để đếm, còn SUM không có giá trị để cộng nên trả NULL."},
        {text:"Đổi LEFT JOIN thành INNER JOIN làm số dòng kết quả giảm đi một.",answer:true,why:"INNER JOIN loại gian 3 vì không có lượt tương ứng. Số dòng giảm từ 3 xuống 2."}
      ]
    },
    {
      topic: "network",
      ask: "Máy phát trực tiếp nối Internet qua đường truyền có tốc độ tải lên ổn định 12 Mbit/s. Video cần 8 Mbit/s, âm thanh cần 0,2 Mbit/s. Một máy khác cùng tải bản sao lên đám mây ở tốc độ 5 Mbit/s. Giả sử chỉ có các luồng này, dùng đơn vị thập phân và bỏ qua mọi chi phí giao thức.",
      items: [
        {text:"Nếu chỉ phát trực tiếp thì phần băng thông tải lên còn dư là 3,8 Mbit/s.",answer:true,why:"Hai luồng phát cần 8,2 Mbit/s. Lấy 12 trừ 8,2 còn 3,8."},
        {text:"Đường truyền đáp ứng đồng thời cả ba luồng ở đúng tốc độ yêu cầu.",answer:false,why:"Tổng nhu cầu là 13,2 Mbit/s, cao hơn giới hạn 12 Mbit/s."},
        {text:"Nếu máy sao lưu tải lên một mình ở tốc độ 5 Mbit/s thì gửi 150 MB mất 30 giây.",answer:false,why:"150 MB tương đương 1 200 Mbit. Thời gian là 1 200 / 5 = 240 giây."},
        {text:"Nếu chỉ giảm tốc độ sao lưu đi 1 Mbit/s thì đường truyền đủ cho cả ba luồng.",answer:false,why:"Tổng mới là 8,2 + 4 = 12,2 Mbit/s, vẫn vượt giới hạn 12 Mbit/s."}
      ]
    }
  ],
  ict: [
    {
      topic: "web",
      ask: "Trang đăng ký có đoạn HTML và CSS dưới đây. Xét từng thay đổi độc lập trên mã ban đầu.\n<form action='/dang-ky' method='get'>\n  <input type='radio' name='ca' value='sang' checked> Sáng\n  <input type='radio' name='ca' value='chieu'> Chiều\n  <button>Gửi</button>\n</form>\nCSS: input:checked { outline: 2px solid green; }",
      items: [
        {text:"Khi mở trang lần đầu theo trạng thái mặc định, nút chọn Sáng có viền outline màu xanh lá.",answer:true,why:"Thuộc tính checked đặt Sáng ở trạng thái được chọn, khớp với input:checked."},
        {text:"Sau khi chọn Chiều và bấm Gửi, chuỗi truy vấn chứa ca=chieu.",answer:true,why:"GET gửi tên và giá trị của nút đang được chọn vào chuỗi truy vấn."},
        {text:"Đổi name của nút Chiều thành buoi vẫn đảm bảo chỉ chọn được một trong hai nút.",answer:false,why:"Hai tên khác nhau tạo hai nhóm radio độc lập trong biểu mẫu này."},
        {text:"Xóa thuộc tính value của nút Chiều khiến trình duyệt tự gửi chữ Chiều làm giá trị khi chọn nút đó.",answer:false,why:"Giá trị mặc định của radio không có value là on. Văn bản cạnh nút không thay thế value."}
      ]
    },
    {
      topic: "digital",
      ask: "Nhóm dựng video dùng hai đoạn A dài 18 giây và B dài 14 giây. A bắt đầu ở giây 0, B bắt đầu ở giây 16. Trong 2 giây chồng nhau, hình A mờ dần và hình B hiện dần. Dự án không có khoảng trống, xuất 25 khung hình mỗi giây, âm thanh được đặt trên một rãnh độc lập.",
      items: [
        {text:"Video thành phẩm dài 32 giây.",answer:false,why:"Hai đoạn dùng chung 2 giây, nên tổng thời lượng là 18 + 14 − 2 = 30 giây."},
        {text:"Khoảng chuyển cảnh dài 50 khung hình ở tốc độ xuất đã cho.",answer:true,why:"2 giây nhân 25 khung mỗi giây được 50 khung hình."},
        {text:"Giữ nguyên thời lượng và tăng tốc độ xuất lên 50 khung hình mỗi giây sẽ làm tổng số khung hình giảm một nửa.",answer:false,why:"Số khung tăng từ 750 lên 1 500 vì thời lượng không đổi và tốc độ khung hình tăng gấp đôi."},
        {text:"Có thể giảm âm lượng rãnh nhạc tại đoạn chuyển cảnh mà vẫn giữ nguyên thời điểm bắt đầu của B.",answer:true,why:"Thay đổi mức âm lượng trên rãnh độc lập không yêu cầu di chuyển đoạn hình B."}
      ]
    }
  ],
  cs: [
    {
      topic: "program",
      ask: "Hàm Python tìm vị trí chèn một mã vé vào dãy a đã sắp xếp không giảm. Chỉ số bắt đầu từ 0.\ndef vi_tri(a, x):\n    l, r = 0, len(a)\n    while l < r:\n        m = (l + r) // 2\n        if a[m] < x:\n            l = m + 1\n        else:\n            r = m\n    return l\nXét a = [2, 4, 4, 4, 9, 12].",
      items: [
        {text:"Khi x = 4, sau lượt đầu tiên l = 0 và r = 3.",answer:true,why:"m = 3 và a[3] bằng 4 nên thực hiện r = m."},
        {text:"vi_tri(a, 4) trả về 3 vì đó là vị trí đầu tiên hàm xét thấy 4.",answer:false,why:"Khi gặp 4, hàm tiếp tục thu hẹp về bên trái. Kết quả là chỉ số 1."},
        {text:"vi_tri(a, 15) trả về 6 mà không đọc a[6].",answer:true,why:"Khi l < r thì m luôn nhỏ hơn r. Lượt cuối đưa l lên 6 và vòng lặp dừng."},
        {text:"Nếu thay l = m + 1 bằng l = m thì hàm vẫn luôn kết thúc.",answer:false,why:"Với x = 15, khi l = 5 và r = 6 thì m = 5. Gán l = m không làm khoảng xét nhỏ đi."}
      ]
    },
    {
      topic: "program",
      ask: "Robot giao thẻ đi theo các lối một chiều, mỗi lối ghi thời gian di chuyển theo phút. Các cạnh duy nhất là S → A (2), S → B (5), A → B (1), A → T (8), B → T (2), S → T (9). Xét đường đi từ S đến T. Mỗi nhận định dùng đồ thị ban đầu nếu không nói khác.",
      items: [
        {text:"Đường có ít cạnh nhất cũng có tổng thời gian nhỏ nhất.",answer:false,why:"Cạnh trực tiếp S → T mất 9 phút, trong khi S → A → B → T chỉ mất 5 phút."},
        {text:"Sau khi Dijkstra xử lý S rồi A, khoảng cách tạm thời đến B là 5.",answer:false,why:"Đi qua A tốn 2 + 1 = 3 phút, nên nhãn của B giảm từ 5 xuống 3."},
        {text:"Có thể tính thời gian ngắn nhất bằng cách cập nhật các cạnh đi ra lần lượt theo thứ tự S, A, B, T.",answer:true,why:"Đây là thứ tự tô pô. Mỗi đỉnh nhận đủ cập nhật từ tiền nhiệm trước khi xét các cạnh đi ra."},
        {text:"Nếu bỏ riêng cạnh A → B thì thời gian ngắn nhất là 7 phút.",answer:true,why:"S → B → T mất 5 + 2 = 7 phút. Hai lựa chọn còn lại mất 9 và 10 phút."}
      ]
    }
  ]
};
