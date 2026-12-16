type Question = {
  id: string;
  topic: string;
  prompt: string;
  options: string[];
  answer: number;
  why: string;
};

// Shared lesson links and submitted answers refer to these IDs and option positions.
const group = (topic: string) =>
  (id: string, prompt: string, options: [string, string, string, string], answer: number, why: string): Question =>
    ({ id, topic, prompt, options, answer, why });

const scratch = group("Scratch");
const python = group("Python cơ bản");
const sequence = group("Dãy và vòng lặp");
const algo = group("Thuật toán");
const logic = group("Mạch logic");
const data = group("Phân tích dữ liệu");
const sql = group("SQL");
const web = group("Thiết kế web");

export const quizBank: Question[] = [
  scratch("sc1", "Bíp ở x = 10, hướng sang phải. Sau 3 lần đi 5 bước, tọa độ x bằng bao nhiêu?",
    ["15", "25", "30", "50"], 1, "Mỗi lần đi làm x tăng 5. Sau ba lần, x bằng 10 + 3 × 5 = 25."),
  scratch("sc2", "Để trò chơi bắt đầu lại từ 0 điểm mỗi khi bấm cờ xanh, em đặt khối nào ngay dưới khối sự kiện?",
    ["Thay đổi điểm một lượng 0", "Ẩn biến điểm", "Thay đổi điểm một lượng 1", "Đặt điểm thành 0"], 3,
    "Khối đặt biến ghi giá trị mới. Cộng thêm 0 vẫn giữ điểm của lượt trước."),
  scratch("sc3", "Bíp lặp 4 lần hai việc liên tiếp, đi 40 bước rồi quay phải 90°. Đường đi tạo thành hình gì?",
    ["Hình vuông", "Hình tam giác", "Đường thẳng", "Hình tròn"], 0,
    "Bốn cạnh dài bằng nhau và mỗi lần rẽ một góc vuông đưa Bíp về điểm xuất phát."),
  scratch("sc4", "Mèo phát tin “Đến lượt bạn”. Khối sự kiện nào giúp thỏ bắt đầu chạy đúng lúc nhận tin?",
    ["Khi bấm cờ xanh", "Khi bấm vào thỏ", "Khi nhận “Đến lượt bạn”", "Khi nhấn phím cách"], 2,
    "Khối nhận tin có cùng tên với tin mèo phát sẽ kích hoạt kịch bản của thỏ."),

  python("py1", "Người dùng nhập 12 vào lệnh n = input(). Biểu thức nào cho kết quả số nguyên 13?",
    ["n + 1", "n + '1'", "int(n) + 1", "int(n + '1')"], 2,
    "input() trả về chuỗi. Cần chuyển '12' thành số trước khi cộng 1."),
  python("py2", "Có 23 học sinh, mỗi đội đủ 5 bạn. Biểu thức Python nào tính số bạn còn dư?",
    ["23 % 5", "23 // 5", "23 / 5", "23 - 5"], 0,
    "Phép % lấy phần dư. Bốn đội dùng 20 bạn và còn dư 3 bạn."),
  python("py3", "Điểm x phải từ 5 đến 10, kể cả hai đầu. Điều kiện Python nào kiểm tra đúng?",
    ["5 < x < 10", "x >= 5 or x <= 10", "x > 5 and x <= 10", "5 <= x <= 10"], 3,
    "Cả hai dấu <= đều nhận trường hợp bằng. Hai điều kiện phải cùng đúng."),
  python("py4", "Sau ba lệnh x = 4, y = x và x = x + 3, giá trị của y là bao nhiêu?",
    ["3", "4", "7", "11"], 1,
    "Lúc gán y = x, x có giá trị 4. Gán lại x sau đó không đổi giá trị của y."),

  sequence("ar1", "Cho a = [4, 8, 12, 16]. Python trả về gì với a[1:3]?",
    ["[8, 12]", "[4, 8, 12]", "[8, 12, 16]", "[4, 8]"], 0,
    "Lát cắt bắt đầu ở chỉ số 1 và dừng trước chỉ số 3 nên lấy các phần tử 8 và 12."),
  sequence("ar2", "Vòng lặp for i in range(2, 10, 3) chạy bao nhiêu lượt?",
    ["2", "4", "3", "8"], 2,
    "Các giá trị của i là 2, 5 và 8. Giá trị tiếp theo là 11, đã vượt giới hạn."),
  sequence("ar3", "Ban đầu s = 0. Với mỗi x trong [3, 6, 2, 4], chỉ khi x chẵn mới thực hiện s += x. Cuối cùng s bằng bao nhiêu?",
    ["3", "12", "15", "10"], 1,
    "Ba số chẵn là 6, 2 và 4. Cộng các giá trị này được 12."),
  sequence("ar4", "Trong Python, a = [1, 2], b = a rồi b.append(3). Danh sách a lúc này là gì?",
    ["[1, 2]", "[3]", "[1, 2, [3]]", "[1, 2, 3]"], 3,
    "Hai tên cùng trỏ tới một danh sách. append thay đổi trực tiếp danh sách đó."),

  algo("al1", "Tìm nhị phân số 11 trong [2, 5, 8, 11, 14]. Sau khi so sánh với 8, cần xét tiếp phần nào?",
    ["[2, 5]", "[8]", "[5, 8]", "[11, 14]"], 3,
    "Dãy tăng dần và 11 lớn hơn 8 nên có thể bỏ cả phần bên trái lẫn vị trí giữa."),
  algo("al2", "Một thuật toán tìm cực đại khởi tạo best = 0 rồi cập nhật best = max(best, x) với từng x. Dãy nào làm lộ lỗi?",
    ["[0, 4]", "[-5, -2]", "[-3, 0]", "[2, -7]"], 1,
    "Với dãy toàn số âm, thuật toán giữ 0 dù cực đại thật là -2. Có thể khởi tạo từ phần tử đầu tiên."),
  algo("al3", "Mỗi cạnh biểu diễn một lần chuyển xe. Muốn tìm đường ít lần chuyển nhất trên đồ thị không trọng số, nên duyệt thế nào?",
    ["DFS rồi dừng ngay khi gặp đích", "Luôn chọn đỉnh có số hiệu nhỏ nhất", "BFS từ điểm xuất phát", "Luôn đến đỉnh có nhiều cạnh nhất"], 2,
    "BFS lần lượt thăm các đỉnh cách điểm đầu 1 cạnh, 2 cạnh rồi xa hơn. Lần đầu gặp đích đã dùng ít cạnh nhất."),
  algo("al4", "Gọi P[i] là tổng i số đầu tiên của dãy, P[0] = 0. Tổng từ số thứ 3 đến số thứ 7, tính cả hai đầu, bằng gì?",
    ["P[7] - P[2]", "P[7] - P[3]", "P[6] - P[2]", "P[7] + P[2]"], 0,
    "Tổng bảy số đầu chứa hai số cần bỏ. Trừ đi P[2] sẽ giữ đúng các số thứ 3 đến thứ 7."),

  logic("lg1", "Đèn chỉ sáng khi đúng một trong hai công tắc bật. Cổng nào phù hợp?",
    ["OR", "XOR", "AND", "NAND"], 1,
    "XOR cho 1 ở hai tổ hợp 01 và 10, cho 0 ở 00 và 11."),
  logic("lg2", "Mạch có ba đầu vào độc lập A, B, C. Mỗi đầu vào nhận 0 hoặc 1. Bảng chân trị đầy đủ có bao nhiêu dòng dữ liệu?",
    ["3", "6", "9", "8"], 3,
    "Mỗi đầu vào có hai khả năng, tạo thành 2 × 2 × 2 = 8 tổ hợp."),
  logic("lg3", "Với A = 1 và B = 0, hai tín hiệu NOT B và A AND (NOT B) lần lượt bằng gì?",
    ["1 và 1", "0 và 0", "1 và 0", "0 và 1"], 0,
    "Đảo B được 1. Ghép AND với A = 1 cho kết quả 1."),
  logic("lg4", "Mạch nào luôn cho cùng đầu ra với NOT (A OR B)?",
    ["(NOT A) OR (NOT B)", "A AND B", "(NOT A) AND (NOT B)", "A XOR B"], 2,
    "Đầu ra chỉ bằng 1 khi cả A và B đều bằng 0. Khi đó cả hai tín hiệu đảo đều bằng 1."),

  data("da1", "Bốn thời gian chạy đã sắp tăng dần là 10, 12, 14, 40 giây. Trung vị bằng bao nhiêu?",
    ["12", "14", "13", "19"], 2,
    "Với bốn quan sát, lấy trung bình hai giá trị giữa là 12 và 14."),
  data("da2", "Bảng ghi nhiệt độ mỗi giờ trong một ngày. Biểu đồ nào giúp quan sát diễn biến theo giờ rõ nhất?",
    ["Biểu đồ đường theo thứ tự giờ", "Biểu đồ tròn", "Biểu đồ cột sắp theo nhiệt độ tăng dần", "Bảng đếm số giờ theo khoảng nhiệt độ"], 0,
    "Trục ngang giữ thứ tự thời gian. Đường nối các điểm cho thấy khi nào nhiệt độ tăng hoặc giảm."),
  data("da3", "Có ba điểm 6, 8, 10 và một ô trống do chưa chấm. Trung bình của riêng các bài đã chấm là bao nhiêu?",
    ["6", "8", "9", "24"], 1,
    "Tổng là 24 và có ba bài đã chấm. Ô trống không được tính là điểm 0."),
  data("da4", "Với cổng AND hai đầu vào, xét đủ bốn tổ hợp mỗi tổ hợp một lần. Trung bình cột đầu ra Y là bao nhiêu?",
    ["0", "0,5", "0,75", "0,25"], 3,
    "Chỉ tổ hợp 11 cho Y = 1. Tổng cột là 1, chia cho 4 được 0,25."),

  sql("sq1", "Bảng diem có hai cột ten và so_diem. Câu nào chỉ lấy tên học sinh đạt từ 8 điểm?",
    ["SELECT ten FROM diem WHERE so_diem >= 8", "SELECT ten FROM diem WHERE so_diem > 8", "SELECT so_diem FROM diem WHERE so_diem >= 8", "SELECT ten FROM diem ORDER BY so_diem"], 0,
    "SELECT chọn cột ten, WHERE lọc dòng và >= giữ cả học sinh đạt đúng 8 điểm."),
  sql("sq2", "Bảng diem có ba dòng với so_diem lần lượt là 8, NULL, 0. COUNT(so_diem) trả về bao nhiêu?",
    ["0", "1", "2", "3"], 2,
    "COUNT với tên cột bỏ qua NULL nhưng vẫn đếm số 0. COUNT(*) mới đếm cả ba dòng."),
  sql("sq3", "Để đếm số học sinh mỗi lớp, cần thêm mệnh đề nào sau SELECT lop, COUNT(*) FROM hoc_sinh?",
    ["ORDER BY lop", "LIMIT 1", "WHERE lop IS NULL", "GROUP BY lop"], 3,
    "GROUP BY gom các dòng cùng lớp để COUNT(*) tính riêng cho từng nhóm."),
  sql("sq4", "Muốn thống kê cả những độc giả chưa mượn sách, phép nối nào giữ mọi dòng của bảng doc_gia ở bên trái?",
    ["INNER JOIN", "LEFT JOIN", "CROSS JOIN rồi chỉ giữ các mã bằng nhau", "Chỉ lấy các mã có trong bảng phieu_muon"], 1,
    "LEFT JOIN giữ cả độc giả không có phiếu khớp. Hãy đếm cột mã phiếu không rỗng để nhóm đó có kết quả 0."),

  web("wb1", "Thẻ HTML nào biểu diễn tiêu đề cấp cao nhất trong nội dung trang?",
    ["<title>", "<head>", "<p>", "<h1>"], 3,
    "h1 đánh dấu tiêu đề cấp 1 trong nội dung. title đặt tên tài liệu thường hiển thị trên thẻ trình duyệt."),
  web("wb2", "Phần tử có class=\"the-hoc\". Bộ chọn CSS nào chọn mọi phần tử mang lớp này?",
    ["#the-hoc", ".the-hoc", "the-hoc", "[id=the-hoc]"], 1,
    "Dấu chấm đứng trước tên lớp. Dấu # chọn theo id."),
  web("wb3", "Đã có nút HTML lưu trong biến nut. Dòng JavaScript nào đăng ký hàm dem chạy mỗi lần bấm nút?",
    ["nut.addEventListener('load', dem)", "dem()", "nut.addEventListener('click', dem)", "nut.textContent = 'dem'"], 2,
    "Truyền hàm dem làm trình xử lý sự kiện click. Gọi dem() trực tiếp sẽ chạy ngay tại dòng lệnh đó."),
  web("wb4", "Một ảnh minh họa sơ đồ có ý nghĩa trong bài học. Thuộc tính HTML nào cung cấp văn bản thay thế cho ảnh?",
    ["alt", "src", "width", "class"], 0,
    "alt mô tả thông tin chính của ảnh cho người dùng trình đọc màn hình hoặc khi ảnh không tải được."),
];
