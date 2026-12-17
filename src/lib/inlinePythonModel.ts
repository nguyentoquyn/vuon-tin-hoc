type Trace = {
  code:string; labels:string[]; values:number[]; answer:number;
  why:string; repair?:boolean;
};
type Exercise = {
  label:string; min:number; max:number; start:number; prompt:string;
  trace:(n:number)=>Trace;
};
const seq=(n:number)=>Array.from({length:n},(_,i)=>i+1);
function sum(code:string,inputs:number[],why:string,include=(_x:number)=>true):Trace {
  let answer=0;
  const values=inputs.map(x=>answer+=include(x)?x:0);
  return {code,labels:inputs.map(String),values,answer,why};
}
function repair(temp=false):Exercise {
  return {
    label:temp?"Nhiệt độ (°C)":"Điểm", min:temp?27:0,max:temp?33:10,start:temp?30:5,
    prompt:temp?"Nóng khi trên 30°C. Sửa dấu so sánh cho đúng với mọi nhiệt độ.":"Từ 5 điểm là đạt. Sửa dấu so sánh cho đúng với mọi điểm.",
    trace:n=>{
      const cut=temp?30:5;
      const values=[cut-1,cut,cut+1].map(x=>Number(temp?x>cut:x>=cut));
      return {
        code:temp?"nong = nhiet_do >= 30":"dat = diem > 5",
        labels:[cut-1,cut,cut+1].map(String),values,repair:true,
        answer:Number(temp?n>cut:n>=cut),
        why:temp?"30°C vẫn bình thường. Chỉ giá trị lớn hơn 30 mới là nóng.":"5 điểm nằm ngay ở ngưỡng đạt nên phải tính cả trường hợp bằng 5."
      };
    }
  };
}
export const exercises:Record<string,Exercise>={
  "a6-g10-for-tich-luy-vong-lap":{
    label:"Cận dừng",min:2,max:16,start:11,prompt:"Dự đoán tổng in ra.",
    trace:n=>sum(`tong = 0
for i in range(2, ${n}, 2):
    tong += i
print(tong)`,seq(Math.floor((n-1)/2)).map(i=>i*2),
      `range bỏ cận ${n}. `+(n===2?"Vòng lặp không chạy.":"Thử dịch cận một đơn vị để xem tổng có đổi không."))
  },
  "a6-g10-while-diem-dung-trang-thai":{
    label:"Tổng cần đạt",min:1,max:28,start:20,prompt:"Tổng bằng bao nhiêu khi vòng lặp dừng?",
    trace:n=>{
      let s=0,i=1;
      while(s<n)s+=i++;
      return sum(`tong, i = 0, 1
while tong < ${n}:
    tong += i
    i += 1
print(tong)`,seq(i-1),`Lần đầu tổng đạt ít nhất ${n} là sau ${i-1} lượt cộng.`);
    }
  },
  "so-do-khoi-vong-lap":{
    label:"Số cuối",min:1,max:8,start:5,prompt:"Dự đoán kết quả cộng dồn.",
    trace:n=>sum(`tong, i = 0, 1
while i <= ${n}:
    tong += i
    i += 1
print(tong)`,seq(n),`Sau khi cộng ${n}, i tăng lên ${n+1}. Điều kiện lặp không còn đúng.`)
  },
  "python-vong-lap-while":{
    label:"Số lượt",min:0,max:8,start:3,prompt:"Có bao nhiêu dòng được in, tính cả dòng cuối?",
    trace:n=>({
      code:`con_lai = ${n}
while con_lai > 0:
    print(con_lai)
    con_lai -= 1
print("Đã hết lượt")`,
      labels:[...seq(n).reverse().map(String),"Hết"],values:seq(n+1),answer:n+1,
      why:"Mỗi ô ghi nội dung in và số dòng đã in. Lệnh cuối nằm ngoài vòng lặp."
    })
  },
  "vong-lap-long-nhau":{
    label:"Số hàng",min:1,max:6,start:3,prompt:"Lưới có 4 cột. Có bao nhiêu cặp được in?",
    trace:n=>({code:`for hang in range(1, ${n+1}):
    for cot in range(1, 5):
        print(hang, cot)`,
      labels:seq(n).map(i=>"H"+i),values:seq(n).map(i=>i*4),answer:n*4,
      why:`Mỗi hàng thêm 4 cặp. Có ${n} hàng nên số cặp bằng ${n} × 4.`})
  },
  "bat-bien-vong-lap":{
    label:"Số phần tử đã xét",min:0,max:5,start:3,prompt:"Tổng các số dương đã xét là bao nhiêu?",
    trace:n=>sum(`ds = [4, -1, 2, 0, 5]
tong = 0
for x in ds[:${n}]:
    if x > 0:
        tong += x`,[4,-1,2,0,5].slice(0,n),"Mỗi lượt chỉ cộng số dương. Số âm và số 0 giữ nguyên tổng.",x=>x>0)
  },
  "tong-cac-so-theo-dieu-kien":{
    label:"Phần tử cuối",min:0,max:10,start:4,prompt:"Tổng các số chẵn là bao nhiêu?",
    trace:n=>sum(`tong = 0
for x in [3, -2, 0, 7, ${n}]:
    if x % 2 == 0:
        tong += x`,[3,-2,0,7,n],"Chỉ cộng số chia hết cho 2. Cả −2 và 0 đều chẵn.",x=>x%2===0)
  },
  "python-lap-trinh-co-ban":{
    label:"Số vé",min:1,max:8,start:4,prompt:"Tổng tiền là bao nhiêu nghìn đồng?",
    trace:n=>({code:`so_ve = ${n}
tong = so_ve * 25
if so_ve >= 5:
    print("Hỏi ưu đãi")
print(tong)`,labels:seq(n).map(i=>"Vé "+i),values:seq(n).map(i=>i*25),answer:n*25,
      why:(n>=5?"Có lời nhắc hỏi ưu đãi. ":"Chưa đến 5 vé. ")+"Lệnh if không thay đổi giá vé."})
  },
  "a6-g10-trace-bien-lenh-gan":{
    label:"Giá trị a ban đầu",min:3,max:12,start:7,prompt:"Dự đoán giá trị cuối của c.",
    trace:n=>({code:`a = ${n}
b = a - 3
a = b * 2
c = a + b`,labels:["a","b","a mới","c"],values:[n,n-3,2*(n-3),3*(n-3)],answer:3*(n-3),
      why:"Gán lại a không làm b thay đổi. Lệnh cuối dùng a mới cộng với b."})
  },
  "chia-lay-du-va-dieu-kien":{
    label:"Số chia",min:2,max:10,start:5,prompt:"Dự đoán số dư của phép chia.",
    trace:n=>({code:`print(24 % ${n})`,labels:["Thương","Dư"],values:[Math.floor(24/n),24%n],answer:24%n,
      why:`24 = ${Math.floor(24/n)} × ${n} + ${24%n}. Số dư luôn nhỏ hơn ${n}.`})
  },
  "a6-g10-if-phan-loai-ket-qua":{
    label:"Điểm",min:0,max:10,start:8,prompt:"Dự đoán mã xếp loại (0 chưa đạt, 1 đạt, 2 tốt).",
    trace:n=>({code:`diem = ${n}
if diem < 5:
    print(0)
elif diem < 8:
    print(1)
else:
    print(2)`,labels:["Điểm","Mã"],values:[n,n<5?0:n<8?1:2],answer:n<5?0:n<8?1:2,
      why:n<5?"Điểm dưới 5, chọn nhánh đầu.":n<8?"Từ 5 đến dưới 8, chọn nhánh elif.":"Từ 8 trở lên, cả hai điều kiện đều sai nên chạy else."})
  },
  "a6-g10-kiem-thu-bang-ca-bien":repair(true),
  "a6-g10-phan-loai-loi-chuong-trinh":repair(),
  "kiem-thu-gia-tri-bien":repair()
};
export const pythonSlugs=Object.keys(exercises);
