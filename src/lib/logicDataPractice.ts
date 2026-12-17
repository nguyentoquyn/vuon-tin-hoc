import type {Gate,Logic} from "./logicModel.ts";
import type {Sheet} from "./dataModel.ts";

const g=(op:Gate["op"],a=0,b=1):Gate=>({op,a,b});
function circuit(task:string,bits:number[],...gates:Gate[]){
  const model:Logic={three:bits.length===3,bits:bits.length===3?bits:[...bits,0],gates};
  return {task,model};
}

export function logicPractice(slug:string,_body:string,_title:string){
  switch(slug){
    case "a6-g10-du-lieu-logic-bang-chan-tri":
      return circuit("A là mưa, B là sấm. Khi chỉ có mưa, đổi OR thành AND và quan sát cảnh báo Y.",[1,0],g("OR"));
    case "bang-chan-tri-cong-logic":
      return circuit("A là thẻ hợp lệ, B là báo cháy. Thử cả bốn dòng để tìm khi nào cửa mở.",[1,0],g("NOT",1),g("AND",0,3));
    case "kiem-thu-ba-dieu-kien":
      return circuit("A là pin đủ, B là có hướng dẫn, C là hết giờ. Bật C rồi tìm dòng duy nhất cho phép bắt đầu.",[1,1,0],g("AND"),g("NOT",2),g("AND",3,4));
    case "bang-kha-nang-cho-tung-cap-dieu-kien":
      return circuit("A bật nếu chọn chiều, B bật nếu chọn sân. Đếm các cặp hợp lệ khi sân đóng buổi chiều.",[1,1],g("NAND"));
    case "ket-hop-dieu-kien-logic":
      return circuit("A là có chìa, B là có mã, C là cửa đang đóng. Thử mở bằng mã rồi tắt C để kiểm tra điều kiện cuối.",[0,1,1],g("OR"),g("AND",3,2));
    case "dieu-kien-ket-hop-trong-scratch":
      return circuit("A là có chìa, B là công tắc sáng. Tắt công tắc và quan sát cửa. Thử đổi AND thành OR.",[1,1],g("AND"));
    case "dieu-kien-logic":
      return circuit("Đọc bốn dòng của AND, sau đó đổi cổng thành OR. Hai phép cho kết quả khác nhau ở đâu?",[1,0],g("AND"));
    default:return null;
  }
}

function table(task:string,headers:string[],rows:(string|number)[][],line=false,measure=1){
  const sheet:Sheet={headers,rows:rows.map(r=>r.map(String))};
  return {task,sheet,line,measure};
}
function series(task:string,name:string,values:number[]){
  return table(task,["STT",name],values.map((v,i)=>[i+1,v]));
}

export function dataPractice(slug:string,_body:string,_title:string){
  switch(slug){
    case "phan-tich-du-lieu-csv":
      return table("Kiểm tra số bản ghi và trung bình của so_trang. Đổi 12 thành 15 rồi dự đoán kết quả.",["ma_ban","so_trang"],[["NhomA",12],["NhomB",8],["NhomC",10]]);
    case "csv-du-lieu":
      return table("Dùng bảng điểm mô phỏng để kiểm tra trung bình cột diem. Thử xóa giá trị ở một ô.",["ma","diem"],[["A",8],["B",6],["C",7]]);
    case "csv-hay-json-chon-cau-truc-du-lieu":
      return table("Thêm một chuyến xe cùng cấu trúc rồi tính tổng số khách. Nếu cần lưu nhiều điểm dừng, em sẽ đổi cấu trúc thế nào?",["ma_xe","ngay","so_khach"],[["XE08","12/10",4]],false,2);
    case "kiem-hang-tieu-de-khi-mo-tep-csv":
      return table("Kiểm tra hai tiêu đề Ma và Ngay. Có bao nhiêu bản ghi? Hai cột chữ không dùng để tính trung bình.",["Ma","Ngay"],[["A1","Thu hai"],["A2","Thu ba"]]);
    case "a6-g11-dbms-import-kiem-tra-schema":
      return table("Kiểm tra ba dòng thử trước khi nhập. Sửa ngày 03/04/2026 sang dạng năm-tháng-ngày nếu ngày đứng trước tháng.",["Mã","Ngày","Số lượng"],[["A1","03/04/2026",2],["A2","2026-04-04",3],["A3","2026-04-05",7]],false,2);
    case "a6-g12-ict-thong-ke-tu-vi-du-va-ngoai-le":
      return series("Tính trung vị và tứ phân vị bằng cách chia đôi dãy. Xóa dòng 30 rồi so sánh trung bình với trung vị.","Giá trị",[2,3,4,5,6,7,8,30]);
    case "thong-ke-mo-ta-phan-vi":
      return series("So sánh trung vị của hai nửa. Tính IQR bằng Q3 trừ Q1.","Giá trị",[2,3,4,5,9,10,11,12]);
    case "thpt12-thong-ke-trung-vi-phan-vi":
      return series("Bỏ trung vị khi chia hai nửa. Tính Q1, Q3 và khoảng tứ phân vị của thời gian đi học.","Phút",[8,10,10,12,14,18,21]);
    case "bieu-do-duong-va-thoi-gian":
      return table("Mầm đậu cao thêm bao nhiêu cm từ ngày 1 đến ngày 5?",["Ngày","Chiều cao (cm)"],[[1,3],[3,5],[5,7]],true);
    case "doc-bieu-do-duong-theo-thoi-gian":
      return table("Nhiệt độ sân trường cao nhất khi nào? Tìm hai mốc liên tiếp có nhiệt độ giảm.",["Thời điểm","Nhiệt độ (°C)"],[["7 giờ",20],["9 giờ",24],["11 giờ",28],["13 giờ",27]],true);
    case "bieu-do-tan-suat-theo-khoang":
      return table("Thêm hai lượt chờ 9 và 10 phút bằng cách sửa tần số đúng khoảng. Kiểm tra tổng mới.",["Khoảng (phút)","Tần số"],[["[0, 5)",3],["[5, 10)",4],["[10, 15)",2]]);
    case "chon-tong-hay-trung-binh-theo-cau-hoi":
      return table("So sánh tổng số sách với số sách trung bình mỗi tổ. Chỉ số nào trả lời câu hỏi toàn lớp góp được bao nhiêu?",["Tổ","Sách (cuốn)"],[[1,4],[2,5],[3,6]]);
    case "danh-gia-choi-thu-bang-bieu-do":
      return table("So sánh hai nhóm phản hồi về luật chơi. Em sẽ sửa gì trước lần thử tiếp theo?",["Luật chơi","Số bạn"],[["Chưa rõ",5],["Đã rõ",3]]);
    case "doc-bieu-do-cot-chong-va-co-cau":
      return table("Hai phần của cột chồng được tách riêng. Tính tỉ lệ gia hạn dựa trên tổng lượt.",["Loại","Lượt"],[["Mượn mới",12],["Gia hạn",8]]);
    case "doc-bieu-do-cot-du-lieu":
      return table("Tìm thể loại được mượn nhiều nhất. Truyện và Khoa học chênh nhau bao nhiêu lượt?",["Thể loại","Lượt mượn"],[["Truyện",8],["Khoa học",5],["Tranh",7]]);
    case "doc-bieu-do-de-phat-hien-thang-do-khac-nhau":
      return table("Quan sát hai cột cùng bắt đầu từ 0. So sánh số bạn tham gia giữa hai lớp.",["Lớp","Số bạn"],[["A",18],["B",20]]);
    case "doc-bieu-do-muc-sang-anh-xam":
      return table("Đổi cột số giữa hai ảnh. Tần số từng mức sáng có cho biết vị trí điểm ảnh không?",["Mức sáng","Ảnh A","Ảnh B"],[[0,2,2],[255,2,2]]);
    case "doc-bieu-do-tranh-co-chu-giai":
      return table("Đổi từ cột số hình sang số quyển. Kiểm tra mỗi hình đại diện bốn quyển sách.",["Ngày","Số hình","Số quyển"],[["Thứ Hai",3,12],["Thứ Ba",2.5,10]]);
    case "doc-waterfall-tai-trang-bang-devtools":
      return table("Ảnh 8 MB tải trong 2,4 giây. Tính tỉ lệ thời gian tải phần thân trên tổng thời gian.",["Chặng","Giây"],[["Download",1.8],["Còn lại",0.6]]);
    case "dot-plot-so-sanh-phan-bo":
      return table("Đổi cột số giữa A và B. So sánh trung vị và hiệu giữa giá trị lớn nhất với nhỏ nhất.",["Bạn","A (trang)","B (trang)"],[[1,2,1],[2,3,3],[3,3,3],[4,4,3],[5,5,9]]);
    case "tao-bieu-do-tu-bang-dem-du-lieu":
      return table("Hoạt động nào nhận nhiều phiếu nhất? Thêm hai phiếu cho vẽ rồi so sánh lại.",["Hoạt động","Số phiếu"],[["Đọc sách",4],["Vẽ",3],["Chơi cờ",2]]);
    case "thpt12-bieu-do-thong-ke-chon-bieu-do":
      return table("Tìm tháng có lượt mượn giảm so với tháng trước. Đổi sang biểu đồ cột để so sánh.",["Tháng","Lượt mượn"],[[1,20],[2,22],[3,24],[4,23],[5,31],[6,35]],true);
    case "thpt12-pivottable-phan-tich-bang-tinh":
      return table("Lọc bảng đơn mô phỏng theo 12A. Phân biệt số dòng đơn hàng với tổng số lượng bán.",["Mặt hàng","Ngày","Số lượng","Lớp bán"],[["Bút","01/10",3,"12A"],["Vở","02/10",6,"12B"],["Vở","03/10",2,"12A"]],false,2);
    case "truc-quan-hoa-du-lieu-matplotlib":
      return table("Đối chiếu ba điểm với mã Matplotlib. Từ Thứ 3 đến Thứ 4 thời gian đọc thay đổi bao nhiêu phút?",["Ngày","Phút đọc"],[["Thứ 2",20],["Thứ 3",30],["Thứ 4",25]],true);
    case "thud10-thong-ke-va-chon-phuong-an":
      return table("Lọc 12 gian hàng mô phỏng theo loại. So sánh tổng vật liệu và đổi cột số sang chi phí.",["Gian","Loại","Vật liệu","Nghìn đồng"],Array.from({length:12},(_,i)=>[i+1,["Vẽ","Đọc","Cờ"][i%3],2+i%5,25+3*i]),false,2);
    default:return null;
  }
}
