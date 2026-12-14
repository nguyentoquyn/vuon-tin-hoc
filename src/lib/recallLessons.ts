// Shared by daily review and the offline shelf. Keep the short titles usable on phones.
export const recallLessons: Record<string,[string,string]> = {
  "Nhập môn": ["python-lap-trinh-co-ban","Biến và dữ liệu vào trong Python"],
  "Dãy số": ["python-duyet-danh-sach-bang-enumerate","Duyệt dãy theo chỉ số và giá trị"],
  "Xử lý xâu": ["python-chuoi-va-danh-sach","Chuỗi và danh sách trong Python"],
  "Sắp xếp": ["sap-xep-va-tim-kiem-bang-python","Sắp xếp và tìm kiếm bằng Python"],
  "Tổng tiền tố": ["tong-doan-bang-mang-tien-to","Tính tổng đoạn bằng tổng tiền tố"],
  "Số học": ["phan-tich-thua-so-nguyen-to","Phân tích thừa số nguyên tố"],
  "Tổ hợp": ["hsg11-he-so-nhi-thuc-to-hop","Hệ số nhị thức và tổ hợp"],
  "Thao tác bit": ["mat-na-bit-doc-va-doi-co","Đọc và đổi cờ bằng mặt nạ bit"],
  "Hình học": ["kiem-tra-cac-diem-thang-hang-bang-tich-cheo","Kiểm tra thẳng hàng bằng tích chéo"],
  "Đồ thị": ["duyet-do-thi-bfs-dfs","Duyệt đồ thị bằng BFS và DFS"],
  "Quy hoạch động": ["quy-hoach-dong-fibonacci","Ghi nhớ kết quả với Fibonacci"],
  "Ngăn xếp": ["ngan-xep-va-hang-doi","Ngăn xếp và hàng đợi"],
  "Hàng đợi": ["hang-doi-xu-ly-cong-viec-theo-thu-tu-den","Hàng đợi và thứ tự đến"],
  "Cấu trúc dữ liệu": ["cau-truc-du-lieu-nang-cao","Cấu trúc dữ liệu nâng cao"],
  "Tìm kiếm nhị phân": ["tim-kiem-nhi-phan-khong-thay","Khi tìm kiếm nhị phân không thấy đích"],
  "Cây": ["duyet-cay-nhi-phan","Duyệt cây nhị phân"],
  "Lưới": ["bfs-duong-di-tren-luoi","Tìm đường trên lưới bằng BFS"],
  "Đồ thị có hướng": ["do-thi-co-huong-va-khong-co-huong","Phân biệt đồ thị có hướng và vô hướng"],
  "Quét sự kiện": ["icpc-dien-tich-hop-hcn-quet","Quét sự kiện tính diện tích hợp hình chữ nhật"],
  "Bảng tần số": ["bang-tan-so-va-ti-le-phan-tram","Lập bảng tần số"],
  "Điều khiển robot": ["thu-tu-lenh","Sắp xếp lệnh theo thứ tự"],
  "Tìm kiếm": ["tim-kiem","Tìm kiếm tuần tự và nhị phân"],
  "Xuất dữ liệu": ["python-lap-bang-hien-thi-voi-print-sep-end","Định dạng với print, sep và end"],
  "Vòng lặp": ["python-lap-trinh-co-ban","Vòng lặp for và range trong Python"],
  "Đệ quy": ["de-quy-chia-de-tri","Đệ quy và chia để trị"],
  "Quay lui": ["duyet-va-quay-lui","Duyệt và quay lui"],
  "Rẽ nhánh": ["re-nhanh","Điều kiện và rẽ nhánh"],
  "Sắp xếp nổi bọt": ["sap-xep-noi-bot","Sắp xếp nổi bọt"],
  "Sắp xếp chèn": ["sap-xep-chen-bang-python","Sắp xếp chèn bằng Python"],
  "Sắp xếp chọn": ["sap-xep-chon","Sắp xếp chọn"],
  "Floyd–Warshall": ["floyd-warshall-tat-ca-cap","Đường đi ngắn nhất mọi cặp"],
  "Euclid": ["ucln-euclid-vong-lap","Tìm ước chung lớn nhất bằng Euclid"],
};

// The arena stores cabinet names as topics. The subject also works as a lookup key.
const arena: [string,string,string][] = [
  ["Nối đảo","Cây khung nhỏ nhất","kruskal-cay-khung-nho-nhat"],
  ["Đường đua","Đường đi ngắn nhất","duong-di-ngan-nhat-dijkstra"],
  ["Bắt cặp","Ghép cặp hai phía","hien-thuc-bipartite-matching"],
  ["Tàu hàng","Ba lô 0/1","balo-0-1-quy-hoach-dong"],
  ["Bậc sóng","Dãy con tăng dài nhất","day-con-tang-dai-nhat"],
  ["Vườn sao","Đường đi trên lưới","quy-hoach-dong-duong-di-luoi"],
  ["Ống kính","Cửa sổ trượt","cua-so-truot"],
  ["Tháp đoạn","Segment tree","cay-doan-truy-van-khoang"],
  ["Xếp lịch","Tham lam","cp10-greedy-activity-selection"],
  ["Một nét mực","Đường đi Euler","duong-di-euler"],
  ["Hộ chiếu sao","Hamilton và bitmask","duong-di-hamilton-voi-bitmask"],
  ["Bệ phóng","Sắp xếp topo","sap-xep-to-po-do-thi"],
  ["Đèn hội","Tô màu đồ thị","to-mau-do-thi-quay-lui"],
  ["Mạch sống","Cầu của đồ thị","tim-cau-do-thi-vo-huong"],
  ["Vườn đom đóm","DP cây · Tập độc lập","icpc-cay-dp-chon-dinh-khong-ke"],
  ["Song hành","DP cây · Ghép cạnh","icpc-cay-dp-ghep-canh"],
  ["Rễ dịch chuyển","Cây con khi đổi gốc","icpc-goc-dong-doi-cay-con"],
  ["Săn dấu chân","Khớp mẫu KMP","kmp-tim-chuoi"],
  ["Máy dệt","Chu kỳ từ biên","icpc-tim-chu-ky-tu-bien-chuoi"],
  ["Đài cộng hưởng","Mảng Z","icpc-z-array-doi-chieu-tien-to"],
  ["Gương đôi","Bán kính Manacher","icpc-manacher-ban-kinh-doi-xung"],
  ["Vòng mật mã","Phép xoay Booth","icpc-booth-xoay-tu-dien"],
  ["Kho đuôi chữ","Suffix array","suffix-array-tim-mau-chuoi"],
  ["Gọt phần trùng","LCP và Kasai","icpc-lcp-kasai-dem-chuoi-con"],
  ["Cành chữ","Cây tiền tố Trie","cay-tien-to-trie"],
  ["Két xu","Đổi tiền tối ưu","doi-tien-it-xu-nhat-khong-gioi-han"],
  ["Đấu tay đôi","DP chênh lệch","hsg11-dp-tro-choi-lay-hai-dau-doan"],
  ["Chia ca","DP bitmask","quy-hoach-dong-bitmask-ghep-viec"],
  ["Lò hợp nhất","DP đoạn · Knuth","icpc-dp-knuth-gop-da"],
  ["Quỹ đạo","DP trên vòng","hsg11-dp-tren-vong-tron-khong-ke-nhau"],
  ["Xưởng ma trận","Nhân chuỗi ma trận","hsg11-dp-chuoi-ma-tran"],
  ["Cầu lát gạch","DP biên","icpc-dp-profile-lat-domino"],
  ["Đài thu bit","SOS DP","icpc-sos-dp-tong-tap-con"],
  ["Lò tinh thể","Thừa số nguyên tố","phan-tich-thua-so-nguyen-to"],
  ["Đảo nguyên tố","Hàm φ Euler","icpc-phi-euler-dem-nguyen-to-cung-nhau"],
  ["Cân Bézout","Tổ hợp tuyến tính","hsg11-dang-bezout-cua-uoc-chung"],
  ["Đồng hồ kép","Số dư Trung Hoa","giai-he-dong-du-bang-so-du-trung-hoa"],
  ["Bước một bit","Mã Gray","hsg11-gray-code-duyet-tap-con-thay-mot-bit"],
  ["Kho đá","Nim và XOR","nim-va-xor-tong-trang-thai"],
  ["Qua đèo","Đường Catalan","icpc-catalan-dem-duong-khong-vuot"],
  ["Vườn căng dây","Bao lồi","bao-loi-monotone-chain"],
  ["Hai dòng suối","Trộn ổn định","sap-xep-tron"],
  ["Ba cửa chia","Quicksort ba phía","quicksort-phan-hoach"],
  ["Đường băng số","Radix sort LSD","sap-xep-radix-lsd"],
  ["Gọng kìm","Hai con trỏ","tim-cap-co-tong-hai-con-tro"],
  ["Đổi ngôi","Hoán vị k nghịch thế","hsg11-xay-dung-hoan-vi-k-nghich-the"],
  ["Điểm hẹn","Meet in the middle","meet-in-the-middle-dem-tap-con-co-tong-muc-tieu"],
  ["Chuyến cuối","Hạn chót sớm · EDD","hsg11-tham-lam-han-chot-som"],
  ["Hàng chờ","Việc ngắn trước · SPT","hsg11-tham-lam-thoi-gian-xu-ly-ngan-truoc"],
  ["Xưởng song đôi","Chia việc trên hai máy","hsg11-tham-lam-chia-viec-hai-may"],
  ["Kho hạt giống","Ba lô phân số","hsg11-tham-lam-balo-phan-so"],
  ["Trạm phát sóng","Duyệt rộng BFS","duyet-do-thi-bfs-dfs"],
  ["Nút thắt","Đỉnh khớp","tim-diem-khop-trong-do-thi-vo-huong"],
  ["Vé khứ hồi","Kosaraju · Liên thông mạnh","thanh-phan-lien-thong-manh-kosaraju"],
  ["Chuyến nửa giá","Dijkstra hai trạng thái","icpc-duong-di-voi-tai-nguyen"],
  ["Hai đầu rừng","Đường kính cây","tim-duong-kinh-cay-hai-luot-bfs"],
  ["Dấu chân trong rừng","LCA bằng Euler và RMQ","icpc-cay-lca-rmq-euler"],
  ["Mật mã cành cây","Mã Prüfer","icpc-cay-tu-ma-prufer"],
  ["Đội gác dây","Phủ đỉnh König","icpc-phu-dinh-hai-phia-konig"],
  ["Trạm bơm","Luồng cực đại Dinic","icpc-luong-dinic"],
  ["Đèo mây","Đường đi minimax","icpc-nguong-duong-di-minimax-mst"],
  ["Chòm sao đôi","Dãy con chung dài nhất","day-con-chung-dai-nhat-lcs"],
  ["Bàn sửa chữ","Khoảng cách chỉnh sửa","khoang-cach-chinh-sua-chuoi"],
  ["Tiệm cắt gương","DP tách chuỗi đối xứng","hsg11-dp-cat-chuoi-thanh-doi-xung"],
  ["Thợ ghép từ","DP tiền tố","hsg11-dp-tu-dien-tach-chuoi"],
  ["Cân đoàn tàu","DP phân đoạn","hsg11-dp-phan-doan-day-thanh-k-nhom"],
  ["Sân khấu nhỏ","Lịch trọng số","lich-trong-so-khong-chong-lan"],
  ["Đường ray kép","DP chuyển trạng thái","hsg11-dp-dong-tien-va-phi-chuyen-trang-thai"],
  ["Vườn xanh","Hình chữ nhật toàn 1","hsg11-dp-ma-tran-nhi-phan-toan-o"],
  ["Hành lý nhẹ","ICPC · Ba lô theo giá trị","icpc-dp-balo-theo-gia-tri"],
  ["Cổng tín hiệu","ICPC · Aho–Corasick và DP","icpc-aho-dp-tranh-mau-cam"],
  ["Tháp tín hiệu","Ngăn xếp đơn điệu","ngan-xep-don-dieu"],
  ["Đỉnh di động","Cực đại cửa sổ","cua-so-truot-cuc-dai-bang-hang-doi"],
  ["Sửa kim tự tháp","Min heap","heap-hang-doi-uu-tien"],
  ["Nhịp lowbit","Fenwick · Tổng tiền tố","cay-fenwick-tong-tich-luy"],
  ["Vé thứ k","Fenwick · Tìm theo tần suất","icpc-fenwick-tim-theo-tan-suat"],
  ["Gom đảo","Disjoint set union","cau-truc-disjoint-set"],
  ["Tua ngược","DSU rollback","dsu-hoan-tac-ghep-nhom-ve-moc"],
  ["Hai mái vòm","Sparse table · RMQ","sparse-table-truy-van-tinh"],
  ["Đường ráp","Disjoint sparse table","icpc-sparse-table-phan-doan-roi"],
  ["Tách nhánh","Trie nhị phân","icpc-trie-bit-xor-tham-lam"],
  ["Dòng thời gian","Persistent stack","icpc-persistent-stack-duong-cha"],
  ["Trạm chuyển thư","Queue hai ngăn xếp","icpc-queue-gop-bang-hai-ngan"],
];
for(const [name,subject,slug] of arena) {
  recallLessons[name]=[slug,subject];
  recallLessons[subject]??=recallLessons[name];
}

recallLessons["DSU"]=recallLessons["Gom đảo"];
recallLessons["BFS"]=recallLessons["Đồ thị"];
recallLessons["DFS"]=recallLessons["Đồ thị"];
recallLessons["Dijkstra"]=recallLessons["Đường đua"];
recallLessons["Kruskal"]=recallLessons["Nối đảo"];
recallLessons["Tham lam"]=recallLessons["Xếp lịch"];
recallLessons["KMP"]=recallLessons["Săn dấu chân"];
recallLessons["LIS"]=recallLessons["Bậc sóng"];
recallLessons["LCS"]=recallLessons["Chòm sao đôi"];
recallLessons["Cây đoạn"]=recallLessons["Tháp đoạn"];
recallLessons["Cây Fenwick"]=recallLessons["Nhịp lowbit"];
recallLessons["Tìm kiếm tuần tự"]=recallLessons["Tìm kiếm"];
recallLessons["Sắp xếp trộn"]=recallLessons["Hai dòng suối"];
recallLessons["Sắp xếp nhanh"]=recallLessons["Ba cửa chia"];
recallLessons["Trie"]=recallLessons["Cành chữ"];
recallLessons["Ba lô"]=recallLessons["Tàu hàng"];
recallLessons["LCA"]=recallLessons["Dấu chân trong rừng"];
recallLessons["SCC"]=recallLessons["Vé khứ hồi"];
recallLessons["Heap"]=recallLessons["Sửa kim tự tháp"];
recallLessons["DP"]=recallLessons["Quy hoạch động"];
