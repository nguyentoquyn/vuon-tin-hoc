import type {SchoolBook} from "../data/schoolBook.ts";
import type {ClassItem,Plan} from "./classPlan.ts";
import {bookHash,items,templateKey} from "./schoolShelf.ts";

export type Template={key:string;book:string;grade:number;number:string;title:string;url:string;read?:string;practice?:string;task?:string};
type Guide=[string,string,string];
// Starter prompts and exit tickets chosen for specific lessons. Book variants
// of the same core lesson share a guide only when the lesson numbers agree.
const guides:Record<string,Guide>={
  "3-1":["Nghe tiếng trống, em biết khi nào ra chơi bằng cách nào?","Theo cặp, một bạn vẽ hoặc phát tín hiệu, bạn kia giải thích và chọn việc cần làm.","q3f q3g"],
  "3-5":["Em dùng phím nào để tách hai tiếng?","Gõ tên một con vật, sửa một chữ sai và chỉ cho bạn phím vừa dùng.","q3d q3e"],
  "4-14":["Một nhân vật Scratch có thể làm những việc gì?","Ghép lệnh chuyển động và đổi trang phục. Dự đoán điều xảy ra khi đảo thứ tự.","q4f q4h"],
  "4-15":["Muốn nhân vật quay ngược hướng, cần quay bao nhiêu độ?","Lập trình một đường đi có hai lần rẽ và một lần dừng. Đổi đường đi với bạn để kiểm tra.","q4g q4i q4j"],
  "5-13":["Trò chơi nên làm gì khi nhân vật chạm đá?","Đặt điều kiện thưởng điểm. Thử ba giá trị nhỏ hơn, bằng và lớn hơn ngưỡng.","q5b q5e"],
  "5-14":["Vì sao điểm cần được đặt lại khi bắt đầu lượt chơi?","Tạo biến sao và mạng. Chạy hai lượt rồi so sánh kết quả.","sc2 q5c q5e"],
  "6-3":["Hai trạng thái bật và tắt biểu diễn được bao nhiêu giá trị?","Dùng ba thẻ hai mặt để mã hoá màu, liệt kê mọi tổ hợp và kiểm tra trùng.","q6f q6g q6h q6i q6j"],
  "6-6":["Trình duyệt và địa chỉ trang web có vai trò gì?","Đọc một địa chỉ web mẫu, xác định tên miền và mô tả cách mở trang.","q6c q6d"],
  "7-14":["Tìm một bạn trong danh sách chưa sắp xếp bằng cách nào?","Dò lần lượt các thẻ số. Đếm số lần so sánh khi có hai kết quả và khi không tìm thấy.","q7a q7d"],
  "7-16":["Sau một lượt sắp xếp, vị trí nào đã chắc chắn đúng?","Dùng thẻ số mô phỏng một lượt sắp xếp chọn và nổi bọt trên cùng một dãy.","q7c q7e"],
  "8-14":["Chọn nhánh thế nào khi điểm nằm đúng ngưỡng?","Viết thuật toán xét đạt cho từng điểm, thử dãy có điểm đúng ngưỡng.","q8f q8h"],
  "8-15":["Chương trình chạy được có chắc đã đúng?","Lập bảng theo dõi biến qua từng bước để tìm chỗ cập nhật sai.","q8g q8i q8j"],
  "10-17":["Sau khi gán y = x, thay đổi x có làm y đổi theo?","Dự đoán giá trị sau từng phép gán số nguyên, chạy thử rồi đối chiếu.","py4 q8d"],
  "10-18":["Dữ liệu từ input thuộc kiểu gì?","Nhập số học sinh, in số nhóm đủ năm người và số bạn còn dư.","py1 py2"],
  "10-22":["Phần tử đầu tiên có chỉ số bao nhiêu?","Gán hai tên cho một danh sách, sửa một phần tử rồi quan sát cả hai.","ar1 ar4"],
  "11-4":["Một cổng logic có thể biến hai bit đầu vào thành kết quả nào?","Lập bảng chân trị và thử từng tổ hợp đầu vào trên mạch logic.","lg1 lg2 lg3 lg4"],
  "12-1":["Máy phân loại ảnh dựa trên dữ liệu nào?","Chia bộ ảnh giả định thành nhóm huấn luyện và kiểm tra, chỉ ra dữ liệu còn thiếu.","q12a q12c q12d"],
  "12-2":["Khi nào không nên tin ngay dự đoán của máy?","So sánh hai tình huống dự đoán, nêu cách đo sai số và kiểm chứng nguồn.","q12b q12e q12f"],
  "3-3":["Muốn vẽ trên máy, em cần những bộ phận nào?","Chỉ vào từng thiết bị và nói việc em làm với nó.","q3a q3b q3c"],
  "4-5":["Nếu hai tệp cùng tên nằm ở hai thư mục thì sao?","Tạo hai thư mục, sao chép một tệp rồi kiểm tra bản gốc.","q4a q4b q4c"],
  "5-11":["Muốn nhân vật đi bốn đoạn bằng nhau, cần mấy lệnh?","Dùng khối lặp, đổi số lần lặp rồi so sánh vị trí cuối.","sc1 sc3"],
  "5-12":["Dự đoán vị trí sau ba lần di chuyển.","Lập trình nhân vật đi rồi quay, đổi số lần lặp và chạy lại.","sc1 sc3"],
  "6-4":["Vì sao nhiều máy dùng được cùng một máy in?","Vẽ mạng phòng máy, đánh dấu thiết bị và đường kết nối.","q6a q6b q6c"],
  "7-15":["Tìm 11 trong dãy 2, 5, 8, 11, 14. Nên xét số nào trước?","Chạy tìm kiếm nhị phân hai lần, một lần với 11 và một lần với 7. Ghi đoạn còn lại sau mỗi bước.","al1 q7a q7b"],
  "8-13":["Trong trò chơi, tên người chơi và điểm được lưu thế nào?","Tạo biến điểm, tăng sau mỗi lượt rồi dự đoán giá trị cuối.","q8a q8b q8c"],
  "9-5":["Khi nào thí nghiệm thật khó thực hiện trên lớp?","Thay một tham số mô phỏng, ghi kết quả và nêu một giới hạn.","q9a q9b q9c"],
  "9-6":["Điều gì cần giữ nguyên khi so sánh hai lần chạy?","Chạy hai phương án, lập bảng kết quả và giải thích khác biệt.","q9a q9b q9c"],
  "10-16":["Máy sẽ in gì khi cộng hai chuỗi chữ số?","Nhập hai số, so sánh kết quả trước và sau khi chuyển kiểu.","py1 py2"],
  "10-20":["Vòng lặp có chạy tới giá trị dừng của range không?","Dự đoán rồi chạy vòng lặp cộng dồn với hai bước nhảy.","ar2 ar3"],
  "10-32":["Biến thay đổi sau từng lệnh như thế nào?","Viết chương trình nhập sĩ số và tính số đội đủ năm bạn.","py1 py2 py3 py4"],
  "11-14":["Làm sao đếm số học sinh đạt điểm từ 8 theo lớp?","Viết truy vấn lọc và đếm, đối chiếu với dữ liệu gốc.","sq1 sq2 sq3"],
  "12-7":["Trình duyệt phân biệt tiêu đề và đoạn văn bằng cách nào?","Tạo trang có tiêu đề và ảnh, kiểm tra khi ảnh không tải.","wb1 wb4"],
  "12-18":["Một trang web dễ đọc cần những thành phần nào?","Thiết kế trang giới thiệu lớp có tiêu đề, ảnh và kiểu riêng.","wb1 wb2 wb4"]
};
export function templatesFor(books:SchoolBook[],catalog:ClassItem[]){
  const byId=new Map(catalog.map(x=>[x.id,x]));
  const activities=new Map<string,string>();
  for(const x of catalog)if(x.lesson&&(/^(mo-phong|tro-choi)-/.test(x.id))&&!activities.has(x.lesson))activities.set(x.lesson,x.id);
  return books.flatMap(book=>items(book).map(({lesson}):Template=>{
    const read=lesson.slugs.map(s=>"bai-hoc-"+s).find(id=>byId.has(id));
    const practice=lesson.slugs.map(s=>activities.get(s)).find(Boolean)
      ??lesson.slugs.slice(1).map(s=>"bai-hoc-"+s).find(id=>byId.has(id));
    return {key:templateKey(book,lesson),book:book.title,grade:book.grade,number:lesson.number,
      title:lesson.title,url:"/chuong-trinh/sgk/"+bookHash(book,lesson),read,practice,task:lesson.task};
  }));
}
export function materialize(t:Template,items:Map<string,ClassItem>):Plan{
  const id=t.grade+"-"+t.number;
  const guide=!t.key.includes("chuyen-de")?guides[id]:undefined;
  const lab=guide&&({"11-4":"lab-logic-studio","10-17":"lab-san-choi-python","10-18":"lab-san-choi-python","10-22":"lab-san-choi-python","11-14":"lab-sql-studio","10-16":"lab-san-choi-python","10-20":"lab-san-choi-python","10-32":"lab-san-choi-python","12-7":"lab-web-studio","12-18":"lab-web-studio"} as Record<string,string>)[id];
  const read=t.read&&items.get(t.read);
  const practice=(lab||t.practice)&&items.get(lab||t.practice!);
  const parts:[string,string,number,ClassItem?][]=[
    ["Khởi động",guide?.[0]??"Em đã gặp “"+t.title+"” ở đâu? Nêu một điều muốn tìm hiểu.",5],
    ["Khám phá",read?read.title:t.title,12,read||undefined],
    ["Thực hành",guide?.[1]??t.task??(practice?practice.title:"Làm theo cặp, thử một ví dụ trong bài rồi đổi một dữ kiện và so sánh."),20,practice||read||undefined],
    ["Cuối tiết","Trình bày kết quả, giải thích một bước và nêu một lỗi cần tránh.",8]
  ];
  const steps=parts.map(([kind,title,minutes,target],i)=>{
    const key="sgk-"+t.key.toLowerCase()+"-"+i;
    items.set(key,{id:key,title,kind,grades:[t.grade],url:target?.url??t.url,lesson:target?.lesson});
    return {id:key,minutes};
  });
  return {title:("Lớp "+t.grade+" · Bài "+t.number+" · "+t.title).slice(0,80),steps,quiz:guide?.[2].split(" ")};
}
