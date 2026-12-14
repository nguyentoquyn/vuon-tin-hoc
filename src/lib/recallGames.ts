// Plain metadata keeps the board components and their challenges off the home page.
// First entry per topic is the general practice game. Exact lessons use their own cabinet.
const cabinets: [string, string, string, string, string, string?][] = [
  // Đồ thị
  ["bfs","Trạm phát sóng","Đồ thị","duyet-do-thi-bfs-dfs","Duyệt rộng BFS","BFS"],
  ["kruskal","Nối đảo","Đồ thị","kruskal-cay-khung-nho-nhat","Cây khung nhỏ nhất","Kruskal"],
  ["matching","Bắt cặp","Đồ thị","hien-thuc-bipartite-matching","Ghép cặp hai phía","Ghép cặp"],
  ["euler","Một nét mực","Đồ thị","duong-di-euler","Đường đi Euler"],
  ["hamilton","Hộ chiếu sao","Đồ thị","duong-di-hamilton-voi-bitmask","Hamilton và bitmask"],
  ["to-mau","Đèn hội","Đồ thị","to-mau-do-thi-quay-lui","Tô màu đồ thị"],
  ["cau","Mạch sống","Đồ thị","tim-cau-do-thi-vo-huong","Cầu của đồ thị","Cầu"],
  ["khop","Nút thắt","Đồ thị","tim-diem-khop-trong-do-thi-vo-huong","Đỉnh khớp"],
  ["konig","Đội gác dây","Đồ thị","icpc-phu-dinh-hai-phia-konig","Phủ đỉnh König"],
  // Đường đi ngắn nhất
  ["dijkstra","Đường đua","Đường đi ngắn nhất","duong-di-ngan-nhat-dijkstra","Đường đi ngắn nhất","Dijkstra"],
  ["phieu","Chuyến nửa giá","Đường đi ngắn nhất","icpc-duong-di-voi-tai-nguyen","Dijkstra hai trạng thái"],
  ["minimax","Đèo mây","Đường đi ngắn nhất","icpc-nguong-duong-di-minimax-mst","Đường đi minimax"],
  // Quy hoạch động
  ["balo","Tàu hàng","Quy hoạch động","balo-0-1-quy-hoach-dong","Ba lô 0/1","Ba lô"],
  ["xu","Két xu","Quy hoạch động","doi-tien-it-xu-nhat-khong-gioi-han","Đổi tiền tối ưu"],
  ["hai-dau","Đấu tay đôi","Quy hoạch động","hsg11-dp-tro-choi-lay-hai-dau-doan","DP chênh lệch"],
  ["ghep-viec","Chia ca","Quy hoạch động","quy-hoach-dong-bitmask-ghep-viec","DP bitmask"],
  ["gop-da","Lò hợp nhất","Quy hoạch động","icpc-dp-knuth-gop-da","DP đoạn · Knuth"],
  ["vong-sao","Quỹ đạo","Quy hoạch động","hsg11-dp-tren-vong-tron-khong-ke-nhau","DP trên vòng"],
  ["ma-tran","Xưởng ma trận","Quy hoạch động","hsg11-dp-chuoi-ma-tran","Nhân chuỗi ma trận"],
  ["domino","Cầu lát gạch","Quy hoạch động","icpc-dp-profile-lat-domino","DP biên"],
  ["sos","Đài thu bit","Quy hoạch động","icpc-sos-dp-tong-tap-con","SOS DP"],
  ["lcs","Chòm sao đôi","Quy hoạch động","day-con-chung-dai-nhat-lcs","Dãy con chung dài nhất","LCS"],
  ["edit","Bàn sửa chữ","Quy hoạch động","khoang-cach-chinh-sua-chuoi","Khoảng cách chỉnh sửa"],
  ["cat-guong","Tiệm cắt gương","Quy hoạch động","hsg11-dp-cat-chuoi-thanh-doi-xung","DP tách chuỗi đối xứng"],
  ["tach-tu","Thợ ghép từ","Quy hoạch động","hsg11-dp-tu-dien-tach-chuoi","DP tiền tố"],
  ["chia-day","Cân đoàn tàu","Quy hoạch động","hsg11-dp-phan-doan-day-thanh-k-nhom","DP phân đoạn"],
  ["lich-diem","Sân khấu nhỏ","Quy hoạch động","lich-trong-so-khong-chong-lan","Lịch trọng số"],
  ["phi-doi","Đường ray kép","Quy hoạch động","hsg11-dp-dong-tien-va-phi-chuyen-trang-thai","DP chuyển trạng thái"],
  ["balo-gia","Hành lý nhẹ","Quy hoạch động","icpc-dp-balo-theo-gia-tri","ICPC · Ba lô theo giá trị"],
  ["tranh-mau","Cổng tín hiệu","Quy hoạch động","icpc-aho-dp-tranh-mau-cam","ICPC · Aho–Corasick và DP"],
  // Dãy số
  ["lis","Bậc sóng","Dãy số","day-con-tang-dai-nhat","Dãy con tăng dài nhất","LIS"],
  // Lưới
  ["luoi","Vườn sao","Lưới","quy-hoach-dong-duong-di-luoi","Đường đi trên lưới"],
  ["khu-vuon","Vườn xanh","Lưới","hsg11-dp-ma-tran-nhi-phan-toan-o","Hình chữ nhật toàn 1"],
  // Cửa sổ trượt
  ["cua-so","Ống kính","Cửa sổ trượt","cua-so-truot","Cửa sổ trượt"],
  ["deque","Đỉnh di động","Cửa sổ trượt","cua-so-truot-cuc-dai-bang-hang-doi","Cực đại cửa sổ"],
  // Cấu trúc dữ liệu
  ["cay-doan","Tháp đoạn","Cấu trúc dữ liệu","cay-doan-truy-van-khoang","Segment tree"],
  ["heap","Sửa kim tự tháp","Cấu trúc dữ liệu","heap-hang-doi-uu-tien","Min heap","Heap"],
  ["sparse","Hai mái vòm","Cấu trúc dữ liệu","sparse-table-truy-van-tinh","Sparse table · RMQ"],
  ["roi","Đường ráp","Cấu trúc dữ liệu","icpc-sparse-table-phan-doan-roi","Disjoint sparse table"],
  // Tham lam
  ["lich","Xếp lịch","Tham lam","cp10-greedy-activity-selection","Tham lam"],
  ["han-chot","Chuyến cuối","Tham lam","hsg11-tham-lam-han-chot-som","Hạn chót sớm · EDD"],
  ["ngan-truoc","Hàng chờ","Tham lam","hsg11-tham-lam-thoi-gian-xu-ly-ngan-truoc","Việc ngắn trước · SPT"],
  ["hai-may","Xưởng song đôi","Tham lam","hsg11-tham-lam-chia-viec-hai-may","Chia việc trên hai máy"],
  ["chia-tui","Kho hạt giống","Tham lam","hsg11-tham-lam-balo-phan-so","Ba lô phân số"],
  // Đồ thị có hướng
  ["topo","Bệ phóng","Đồ thị có hướng","sap-xep-to-po-do-thi","Sắp xếp topo","Sắp xếp tô pô"],
  ["scc","Vé khứ hồi","Đồ thị có hướng","thanh-phan-lien-thong-manh-kosaraju","Kosaraju · Liên thông mạnh","SCC"],
  ["dinic","Trạm bơm","Đồ thị có hướng","icpc-luong-dinic","Luồng cực đại Dinic","Dinic"],
  // Cây
  ["duong-kinh","Hai đầu rừng","Cây","tim-duong-kinh-cay-hai-luot-bfs","Đường kính cây"],
  ["lca","Dấu chân trong rừng","Cây","icpc-cay-lca-rmq-euler","LCA bằng Euler và RMQ","LCA"],
  ["prufer","Mật mã cành cây","Cây","icpc-cay-tu-ma-prufer","Mã Prüfer"],
  ["cay-doc-lap","Vườn đom đóm","Cây","icpc-cay-dp-chon-dinh-khong-ke","DP cây · Tập độc lập"],
  ["cay-ghep","Song hành","Cây","icpc-cay-dp-ghep-canh","DP cây · Ghép cạnh"],
  ["goc-dong","Rễ dịch chuyển","Cây","icpc-goc-dong-doi-cay-con","Cây con khi đổi gốc"],
  // Xử lý xâu
  ["kmp","Săn dấu chân","Xử lý xâu","kmp-tim-chuoi","Khớp mẫu KMP","KMP"],
  ["period","Máy dệt","Xử lý xâu","icpc-tim-chu-ky-tu-bien-chuoi","Chu kỳ từ biên"],
  ["z-array","Đài cộng hưởng","Xử lý xâu","icpc-z-array-doi-chieu-tien-to","Mảng Z"],
  ["manacher","Gương đôi","Xử lý xâu","icpc-manacher-ban-kinh-doi-xung","Bán kính Manacher","Manacher"],
  ["booth","Vòng mật mã","Xử lý xâu","icpc-booth-xoay-tu-dien","Phép xoay Booth"],
  ["suffix-array","Kho đuôi chữ","Xử lý xâu","suffix-array-tim-mau-chuoi","Suffix array"],
  ["kasai","Gọt phần trùng","Xử lý xâu","icpc-lcp-kasai-dem-chuoi-con","LCP và Kasai"],
  ["trie","Cành chữ","Xử lý xâu","cay-tien-to-trie","Cây tiền tố Trie","Trie"],
  // Số học
  ["phan-tich","Lò tinh thể","Số học","phan-tich-thua-so-nguyen-to","Thừa số nguyên tố"],
  ["phi","Đảo nguyên tố","Số học","icpc-phi-euler-dem-nguyen-to-cung-nhau","Hàm φ Euler"],
  ["bezout","Cân Bézout","Số học","hsg11-dang-bezout-cua-uoc-chung","Tổ hợp tuyến tính"],
  ["crt","Đồng hồ kép","Số học","giai-he-dong-du-bang-so-du-trung-hoa","Số dư Trung Hoa","CRT"],
  // Thao tác bit
  ["gray","Bước một bit","Thao tác bit","hsg11-gray-code-duyet-tap-con-thay-mot-bit","Mã Gray"],
  ["nim","Kho đá","Thao tác bit","nim-va-xor-tong-trang-thai","Nim và XOR","Nim"],
  ["xor","Tách nhánh","Thao tác bit","icpc-trie-bit-xor-tham-lam","Trie nhị phân"],
  // Tổ hợp
  ["catalan","Qua đèo","Tổ hợp","icpc-catalan-dem-duong-khong-vuot","Đường Catalan","Catalan"],
  ["nghich-the","Đổi ngôi","Tổ hợp","hsg11-xay-dung-hoan-vi-k-nghich-the","Hoán vị k nghịch thế"],
  ["nua-tong","Điểm hẹn","Tổ hợp","meet-in-the-middle-dem-tap-con-co-tong-muc-tieu","Meet in the middle"],
  // Hình học
  ["bao-loi","Vườn căng dây","Hình học","bao-loi-monotone-chain","Bao lồi"],
  // Sắp xếp
  ["tron","Hai dòng suối","Sắp xếp","sap-xep-tron","Trộn ổn định","Sắp xếp trộn"],
  ["chot","Ba cửa chia","Sắp xếp","quicksort-phan-hoach","Quicksort ba phía","Quicksort"],
  ["radix","Đường băng số","Sắp xếp","sap-xep-radix-lsd","Radix sort LSD","Radix sort"],
  // Hai con trỏ
  ["hai-tro","Gọng kìm","Hai con trỏ","tim-cap-co-tong-hai-con-tro","Hai con trỏ"],
  // Ngăn xếp
  ["stack","Tháp tín hiệu","Ngăn xếp","ngan-xep-don-dieu","Ngăn xếp đơn điệu"],
  ["phien-ban","Dòng thời gian","Ngăn xếp","icpc-persistent-stack-duong-cha","Persistent stack"],
  // Hàng đợi
  ["hai-ngan","Trạm chuyển thư","Hàng đợi","icpc-queue-gop-bang-hai-ngan","Queue hai ngăn xếp"],
  // Tổng tiền tố
  ["fenwick","Nhịp lowbit","Tổng tiền tố","cay-fenwick-tong-tich-luy","Fenwick · Tổng tiền tố","Fenwick"],
  // Bảng tần số
  ["tan-suat","Vé thứ k","Bảng tần số","icpc-fenwick-tim-theo-tan-suat","Fenwick · Tìm theo tần suất"],
  // DSU
  ["dsu","Gom đảo","DSU","cau-truc-disjoint-set","Disjoint set union"],
  ["rollback","Tua ngược","DSU","dsu-hoan-tac-ghep-nhom-ve-moc","DSU rollback"],
];

type Link = [string,string];
export const recallGames: Record<string,Link> = Object.create(null);
export const machineTopics: Record<string,string> = Object.create(null);
export const gameByLesson: Record<string,Link> = Object.create(null);

for (const [id,name,topic,lesson,skill,alias] of cabinets) {
  const link: Link = ["/game/arcade/?khu=thi&may="+id+"&man=1",name];
  machineTopics[name] = topic;
  gameByLesson[lesson] = link;
  recallGames[topic] ??= link;
  recallGames[skill] = link;
  if (alias) recallGames[alias] = link;
}

function practice(band: string, id: string, title: string): Link {
  return ["/game/choi/?dao="+band+"&che-do=luyen&man="+id, title];
}

recallGames["Điều khiển robot"] = practice("tieu-hoc","bip-re-trai","Xếp đường đi");
recallGames["Tìm kiếm"] = practice("thcs","tim-do-so-25","Dò từng ô");
recallGames["Tìm kiếm nhị phân"] = practice("thcs","tim-chia-phai","Chia đôi dãy");
recallGames["Xuất dữ liệu"] = practice("thpt","man-hinh-meo","Dựng đầu ra");
recallGames["Vòng lặp"] = practice("thpt","vong-lap-thieu-luot","Sửa vòng lặp");
recallGames["Nhập môn"] = recallGames["Xuất dữ liệu"];
recallGames["Quét sự kiện"] = recallGames["Tham lam"];
recallGames["Tìm kiếm tuần tự"] = recallGames["Tìm kiếm"];
recallGames["Cây đoạn"] = recallGames["Segment tree"];
recallGames["Cây Fenwick"] = recallGames["Fenwick"];
recallGames["Cộng nhị phân"] = practice("thpt","bit-dat-so-nho","Theo dõi số nhớ");
gameByLesson["tim-kiem"] = recallGames["Tìm kiếm"];
gameByLesson["thu-tu-lenh"] = recallGames["Điều khiển robot"];
gameByLesson["cong-nhi-phan-va-tran-so"] = recallGames["Cộng nhị phân"];
gameByLesson["python-lap-trinh-co-ban"] = recallGames["Xuất dữ liệu"];
gameByLesson["vong-lap"] = recallGames["Vòng lặp"];
gameByLesson["tim-kiem-nhi-phan-khong-thay"] = recallGames["Tìm kiếm nhị phân"];
