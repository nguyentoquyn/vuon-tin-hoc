import {graphs} from "./contest/graphs.ts";
import {sequences} from "./contest/sequences.ts";
import {numbers} from "./contest/numbers.ts";
import {examPapers} from "./examPapers.ts";
import {missions,type Mission} from "./pythonMissions.ts";

// Solutions are used by the build-time audit only. The editor starts blank.
type Problem = readonly [string,string,string,1|2|3,string,string,readonly (readonly [string,string])[]];
export const contestProblems: readonly Problem[] = [...graphs,...sequences,...numbers];
const guides:Record<string,[string,string]>={
  "Đồ thị":["do-thi-co-huong-va-khong-co-huong","Thử vẽ đồ thị có một đỉnh cô lập và một chu trình. Đại lượng nào thay đổi khi thêm một cạnh?"],
  "Đồ thị có hướng":["sap-xep-to-po-do-thi","Đánh dấu riêng cạnh đi vào và đi ra. Kiểm tra thêm trường hợp có chu trình."],
  "Cây":["duyet-cay-nhi-phan","Chọn gốc và ghi lại cha của từng đỉnh. Thử xử lý từ lá ngược về gốc."],
  "Đường đi ngắn nhất":["duong-di-ngan-nhat-dijkstra","Xác định cần lưu gì ngoài khoảng cách khi đến một đỉnh. Thử hai đường đi bằng chi phí."],
  "Lưới":["bfs-duong-di-tren-luoi","Thử lưới một hàng và trường hợp sát biên. Xác định rõ khi nào được phép sang ô kề."],
  "DSU":["dsu-hoan-tac-ghep-nhom-ve-moc","Theo dõi đại diện của mỗi nhóm trước và sau khi nối. Điều gì xảy ra nếu hai đầu đã cùng nhóm?"],
  "Số học":["ucln-euclid-vong-lap","Thử phân tích các số nhỏ thành thừa số. Với giới hạn trong đề, có thể duyệt bao nhiêu ứng viên?"],
  "Hình học":["kiem-tra-cac-diem-thang-hang-bang-tich-cheo","Vẽ hình với tọa độ nhỏ. Thử so sánh bằng số nguyên trước khi dùng số thực."],
  "Thao tác bit":["dem-to-hop-tu-so-bit","Viết vài giá trị bằng hệ nhị phân và xét đóng góp của từng vị trí bit."],
  "Tổ hợp":["hsg11-he-so-nhi-thuc-to-hop","Liệt kê trường hợp nhỏ nhất. Khi hoán đổi hai phần tử, kết quả có được tính thêm một lần không?"],
  "Bảng tần số":["sap-xep-dem-tan-so","Lập bảng đếm theo khóa và thử khi mọi khóa đều bằng nhau."],
  "Quét sự kiện":["sap-xep-theo-khoa-python","Sắp xếp mốc thay đổi. Nếu hai sự kiện trùng thời điểm thì cần xử lý sự kiện nào trước?"],
  "Tổng tiền tố":["tong-doan-bang-mang-tien-to","Thêm tổng của đoạn rỗng trước phần tử đầu tiên để xử lý đoạn bắt đầu ở đầu dãy."],
  "Dãy số":["python-duyet-danh-sach-bang-enumerate","Xét lần lượt từng vị trí. Có thể giữ thông tin nào để tránh quét lại đoạn trước?"],
  "Xử lý xâu":["python-chuoi-va-danh-sach","Thử xâu toàn ký tự giống nhau và xâu có mẫu xuất hiện chồng lấn."],
  "Tham lam":["tham-lam-doi-tien","Thử đổi chỗ hai lựa chọn liên tiếp để kiểm tra tiêu chí ưu tiên."],
  "Sắp xếp":["sap-xep-theo-khoa-python","Xác định khóa sắp xếp và cách xử lý khi hai khóa bằng nhau."],
  "Cửa sổ trượt":["cua-so-truot","Ghi lại dữ liệu cần thêm ở đầu phải và loại bỏ ở đầu trái."],
  "Quy hoạch động":["quy-hoach-dong-fibonacci","Viết ý nghĩa của một trạng thái và trường hợp đầu tiên trước khi lập công thức chuyển."],
  "Ngăn xếp":["ngan-xep-don-dieu","Thử một dãy tăng, một dãy giảm và hai giá trị bằng nhau. Khi nào có thể bỏ đỉnh ngăn xếp?"],
  "Tìm kiếm nhị phân":["tim-kiem-nhi-phan-khong-thay","Nếu một ngưỡng thỏa điều kiện, mọi ngưỡng lớn hơn có còn thỏa không?"],
  "Cấu trúc dữ liệu":["cay-fenwick-tong-tich-luy","Tách thao tác cập nhật và truy vấn. Thử nén các giá trị nếu miền chỉ số quá lớn."]
};
const levels=new Map(examPapers.flatMap(p=>p.ids.map(id=>[id,p.level] as const)));
export const practiceMissions:Mission[]=[...missions,...contestProblems.map(([id,name,topic,,prompt,,tests]):Mission=>{
  const level=levels.get(id);
  if(!level || !guides[topic]) throw Error("Thiếu đề hoặc chuyên đề "+id);
  const [lesson,hint]=guides[topic];
  return {id,name,topic,prompt,lesson,hint,level,code:"",tests:tests.map(([x,y])=>[x,y])};
})];
