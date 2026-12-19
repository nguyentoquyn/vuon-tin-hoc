import {normalize} from "./catalogFilters.ts";
import {bookPath,bookHash,pages,searchBooks,type Shelf} from "./schoolShelf.ts";
export type Row = [url:string, title:string, kind:string, grades:string, terms:string];
export const tools:Row[]=[
    [bookPath,"Học theo SGK","kết nối tri thức sách giáo khoa kntt mục lục trang tin học"],
    ["/ho-so/","Hồ sơ sản phẩm","portfolio cá nhân trưng bày giới thiệu dự án đã làm trình bày thành quả"],
    ["/web-studio/","Web Studio","html css javascript viết trang web xem trước"],
    ["/sql-studio/","SQL Studio","sqlite thực hành cơ sở dữ liệu csdl truy vấn bảng select join group by"],
    ["/logic-studio/","Logic Studio","mạch logic mạch số cổng logic bảng chân trị AND OR NOT XOR lôgic"],
    ["/data-studio/","Data Studio","phân tích dữ liệu thống kê biểu đồ trực quan hóa nhập CSV bảng số liệu"],
    ["/danh-gia/","Đánh giá đầu vào Python","kiểm tra năng lực bắt đầu từ đâu"],
    ["/ban-do/","Bản đồ kiến thức","python thuật toán lộ trình cá nhân kỹ năng bài tiên quyết đánh giá đầu vào cùng bíp"],
    ["/san-choi-python/","Sân chơi Python","chạy python viết code tự do dự án mẫu"],
    ["/san-choi-python/#du-an","Thực hành dự án Python","phòng thực hành sản phẩm từng chặng nhiệm vụ"],
    ["/luyen-python/","Luyện Python","bài tập chấm bài sửa lỗi"],
    ["/doc-ma/","Đọc mã cùng Bíp","đoán kết quả python"],
    ["/phong-kham/","Phòng khám lỗi lập trình","debug tìm lỗi sửa lỗi python"],
    ["/phan-vi-du/","Phòng khám thuật toán","tìm phản ví dụ counterexample phân tích lời giải sai kiểm thử thuật toán tham lam"],
    ["/tot-nghiep/","Thi tốt nghiệp THPT","thi thử Tin học ICT CS đúng sai TN THPT"],
    ["/thi-thu/","Thi thử HSG ICPC","phòng thi đề thi học sinh giỏi"],
    ["/mo-phong/phong-thi-nghiem/","Phòng thí nghiệm thuật toán","so sánh thuật toán vẽ đồ thị"],
    ["/tiet-hoc/","Soạn tiết học","giáo viên chia sẻ lớp học qr giao bài thu bài tổng hợp kết quả lớp phiếu cuối tiết"],
    ["/giao-vien/","Tiết dạy mẫu","giáo viên giáo án bài giảng tương tác thao giảng tiết học mẫu"],
    ["/dong-hanh/","Đồng hành cùng Vườn Tin Học","ủng hộ chia sẻ phản hồi góp ý thử lớp giáo viên"],
    ["/goc-hoc-tap/","Góc học tập","ghi chú thẻ ôn tập sao lưu khôi phục tiến độ sổ câu hay quên"],
    ["/ngoai-tuyen/","Kho ngoại tuyến","offline tải gói cài đặt"],
    ["/game/","Xưởng Bíp","game trò chơi"],
  ].map(([url,title,aliases]):Row=>[url,title,"Công cụ","",normalize(title+" "+aliases)]);
export function schoolResults(shelf:Shelf, query:string, grade=""){
  const books=shelf.books.filter(b=>!grade||(grade==="thpt"?b.grade>=10:String(b.grade)===grade));
  return searchBooks(books,query).map(({book,lesson})=>{
    const title="Bài "+lesson.number+" · "+lesson.title;
    const chapter=book.chapters.findIndex(c=>c.lessons.includes(lesson))+1;
    const subtitle=book.title+" · Ch. "+chapter+(lesson.page==null?"":" · "+pages(lesson));
    const url=bookPath+bookHash(book,lesson);
    const keys=[...lesson.slugs,...(lesson.sheets??[]).map(s=>"sheet:"+s)];
    return {title,subtitle,url,resources:keys.flatMap(key=>shelf.links[key]??[])};
  });
}
