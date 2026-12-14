import type {Card} from "./recallDeck.ts";

// These follow-ups have their own reference. Never grade the original card
// against an extension question or record the extension as a second review.
type Drill = {question:string;answer:string};
const drills=new Map<string,Drill>();
function add(ids:string,question:string,answer:string){
  for(const id of ids.split(" ")) drills.set(id,{question,answer});
}
add("tong-doan-bang-mang-tien-to cp10-cpp17-prefix-sums",
  "P[i] là tổng i phần tử đầu, P[0] = 0. Đánh số từ 1, hãy viết tổng đoạn [l, r] và thời gian mỗi truy vấn khi đã có P.",
  "P[r] - P[l-1]. Thời gian O(1).");
add("tim-mot-so-thieu-bang-tong-day-lien-tiep",
  "Trước khi trừ các số đã biết, hãy viết công thức tính S từ 1 đến n và thời gian tính bằng số phép toán đơn vị.",
  "S = n*(n+1)/2. Thời gian O(1).");
add("tim-kiem tim-kiem-nhi-phan-khong-thay cp10-cpp17-binary-search tim-kiem-nhi-phan-trong-day-giam",
  "Tìm kiếm nhị phân cần điều kiện gì? Vì sao việc bỏ một nửa dãy vẫn an toàn và thuật toán sẽ dừng? Nêu thời gian xấu nhất.",
  "Tìm kiếm nhị phân trên dãy đã sắp xếp. Đáp án nếu có luôn nằm trong đoạn đang xét. Mỗi bước loại một nửa. Thời gian O(log n).");
add("balo-0-1-quy-hoach-dong",
  "Ba lô 0/1 có n món và sức chứa W. Với bảng một chiều, bạn cập nhật theo chiều nào, vì sao? Nêu thời gian và bộ nhớ.",
  "Ba lô 0/1 duyệt sức chứa giảm dần để không chọn lại một món. Thời gian O(nW). Bộ nhớ O(W).");
add("duong-di-ngan-nhat-dijkstra khoi-phuc-duong-di-dijkstra",
  "Dijkstra cần điều kiện gì về cạnh và chọn đỉnh nào để chốt? Với ma trận kề và quét tuyến tính để chọn đỉnh, nêu thời gian theo n đỉnh.",
  "Dijkstra cần trọng số không âm. Chọn đỉnh chưa chốt có khoảng cách nhỏ nhất. Thời gian O(n²).");
add("duyet-do-thi-bfs-dfs danh-sach-ke-la-cach-ghi-do-thi-bang-chu sap-xep-to-po-do-thi",
  "Dùng danh sách kề, duyệt hết V đỉnh và E cạnh một lần. Nêu thời gian và bộ nhớ phụ cho hàng đợi cùng mảng đánh dấu, không tính đồ thị.",
  "Thời gian O(V+E). Bộ nhớ O(V).");
add("sap-xep-tron",
  "Sắp xếp trộn n phần tử trên mảng với một mảng phụ dùng chung. Nêu thời gian xấu nhất và bộ nhớ phụ.",
  "Thời gian O(n log n). Bộ nhớ O(n).");
add("sap-xep-chon sap-xep-chen-bang-python sap-xep-chen-bang-tay sap-xep-noi-bot",
  "Với phiên bản lặp sắp xếp tại chỗ, nêu thời gian xấu nhất và bộ nhớ phụ theo số phần tử n.",
  "Thời gian O(n²). Bộ nhớ O(1).");
add("cay-fenwick-tong-tich-luy cay-doan-truy-van-khoang",
  "Với cây đã xây trên n phần tử, nêu thời gian xấu nhất cho một lần cập nhật điểm và bộ nhớ lưu cả cây.",
  "Thời gian O(log n). Bộ nhớ O(n).");
add("hsg11-ghep-cap-giam-tong-lon-nhat hsg11-tham-lam-balo-phan-so",
  "Để chứng minh một bước tham lam, bạn biến đổi phương án tối ưu thế nào và cần kiểm tra gì về giá trị sau biến đổi?",
  "Dùng lập luận trao đổi để đưa lựa chọn tham lam vào phương án tối ưu. Phương án sau đó không tệ hơn.");

export function drillFor(card:Card) {
  return drills.get(card.lesson||card.slug);
}
