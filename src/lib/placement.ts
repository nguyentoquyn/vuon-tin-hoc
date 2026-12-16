export const placementKey="vt-placement-v1";
export const skills=[
  ["Biến và kiểu dữ liệu","python-lap-trinh-co-ban","Đổi chuỗi thành số rồi thử lại phép cộng."],
  ["Điều kiện","python-chon-gia-tri-bang-bieu-thuc-if-else","Thử ba giá trị ngay dưới, bằng và vượt ngưỡng."],
  ["Vòng lặp","python-vong-lap-while","Ghi giá trị biến sau mỗi lượt và tìm lúc vòng lặp dừng."],
  ["Danh sách","python-chuoi-va-danh-sach","Đánh số các ô từ 0 rồi đổi phần tử cuối."],
  ["Tư duy thuật toán","tim-kiem","So sánh số lần tìm khi mục tiêu ở đầu và cuối dãy."]
];
function q(prompt:string,code:string,choices:string[],answer:string,why:string){
  return {prompt,code,choices,answer,why};
}
// Each group starts with a prediction, then a repair and an ordering task.
export const questions=[
  q("Bíp sẽ in gì?",'x = "3"\nprint(x + x)',["6","33","Lỗi"],"1","Hai chuỗi được nối lại. Dấu ngoặc kép cho biết 3 là văn bản."),
  q("Nhập 7. Thay dấu ? để in 8.",'n = input()\nprint(? + 1)',["int(n)","n","str(n)"],"0","input() trả về chuỗi. int chuyển chuỗi số thành số nguyên."),
  q("Xếp các dòng để in 12.","",["print(gia)","gia += 5","gia = 7"],"210","Gán 7, cộng thêm 5 rồi in giá trị mới."),
  q("Kết quả là gì?",'x = 5\nprint("A" if x > 5 else "B")',["A","AB","B"],"2","5 bằng ngưỡng nên điều kiện lớn hơn là sai."),
  q("Từ 8 điểm trở lên đều được thưởng. Điền toán tử.",'if diem ? 8:\n    print("Thưởng")',[">",">=","=="],"1","Dấu >= nhận cả 8 lẫn các điểm cao hơn."),
  q("Xếp chương trình chỉ in khi n âm. Giữ nguyên thụt dòng.","",["n = -2","    print(n)","if n < 0:"],"021","Đặt giá trị trước khi kiểm tra. Dòng in nằm trong nhánh if."),
  q("Kết quả là gì?","s = 0\nfor i in range(1, 4):\n    s += i\nprint(s)",["10","6","4"],"1","range dừng trước 4 nên tổng là 1 + 2 + 3."),
  q("Điền dòng để in 3, 2, 1 rồi dừng.","n = 3\nwhile n > 0:\n    print(n)\n    ?",["n += 1","n = 3","n -= 1"],"2","Giảm 1 mỗi lượt đưa n về 0, làm điều kiện sai."),
  q("Xếp các dòng để in 2, 4, 6.","",["for i in range(1, 4):","    print(x)","    x = 2 * i"],"021","Mỗi lượt cần tính giá trị mới rồi mới in."),
  q("Số nào được in?","a = [9, 4, 7]\nprint(a[1])",["4","9","7"],"0","Chỉ số 1 chỉ ô thứ hai vì ô đầu có chỉ số 0."),
  q("Chọn chỉ số để luôn lấy phần tử cuối của danh sách không rỗng.","print(a[?])",["len(a)","0","-1"],"2","Chỉ số -1 đếm từ cuối. len(a) vượt chỉ số cuối một đơn vị."),
  q("Xếp để in [5, 2].","",["a.append(2)","a = [5]","print(a)"],"102","Tạo danh sách chứa 5 rồi thêm 2 vào cuối."),
  q("Tìm tuần tự từ trái sang phải. Cần so sánh mấy lần?","a = [6, 2, 8, 2]\nfor x in a:\n    if x == 2:\n        break",["1","2","4"],"1","So sánh 6 rồi 2. break dừng ngay ở lần khớp đầu tiên."),
  q("Sửa giá trị khởi tạo để tìm đúng số lớn nhất kể cả khi mọi số đều âm. Dãy luôn có phần tử.","best = ?\nfor x in a:\n    best = max(best, x)",["a[0]","0","len(a)"],"0","Khởi đầu từ một phần tử thật để không đưa giá trị ngoài dãy vào kết quả."),
  q("Dãy tăng dần gồm 1, 3, 5, 7, 9. Xếp các bước tìm nhị phân số 9, dùng chỉ số giữa làm tròn xuống.","",["So với 7, giữ lại 9","So với 9, tìm thấy","So với 5, giữ lại 7 và 9"],"201","Mỗi lần loại nửa chắc chắn không chứa 9. Các giá trị được so sánh là 5, 7, 9.")
];
export function validAnswers(value:unknown):value is string[]{
  return Array.isArray(value)&&value.length<=questions.length&&value.every((v,i)=>
    typeof v==="string"&&(v==="?"||(v.length===questions[i].answer.length&&/^[012]+$/.test(v)&&new Set(v).size===v.length)));
}
export function evaluate(answers:string[]){
  return skills.map(([title,slug,tip],i)=>({title,slug,tip,
    score:questions.slice(i*3,i*3+3).filter((q,j)=>q.answer===answers[i*3+j]).length
  }));
}
