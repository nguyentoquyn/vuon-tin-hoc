import type { Choice, Case, Topic } from "../../lib/graduation.ts";

// Each family has its own worked solution. The paper number fixes all inputs
// so a saved attempt remains reproducible even when it is reopened offline.
type Value = string | number;
function question(topic:Topic,ask:string,why:string,...values:Value[]):Choice {
  const options=Array.from(new Set(values.map(String))).slice(0,4);
  if(options.length!==4)throw Error(ask);
  return {topic,ask,why,answer:0,options};
}
function pick<T>(bank:(()=>T)[],seed:number,count=4){
  return Array.from({length:count},(_,i)=>bank[(seed+i*3)%bank.length]());
}
const item=(text:string,answer:boolean,why:string)=>({text,answer,why});
function scenario(ask:string,...items:Case["items"]):Case{
  return {topic:"program",ask,items};
}
const array=(a:number[])=>"["+a.join(", ")+"]";
const sum=(a:number[])=>a.reduce((s,x)=>s+x,0);
const bin=(x:number)=>x.toString(2).padStart(8,"0");

function programming(n:number){
  const k=2+n%5, m=n*k+3, a=[n+1,k,n+5,n-2,n,k+2,n+4];
  const py=(code:string,why:string,...answers:Value[])=>question("program","Python in ra gì?\n"+code,why,...answers);
  return pick([
    ()=>{
      const r=m%k,t=Math.floor(m/k);
      return py(`print(${m} // ${k} + ${m} % ${k})`,`${m} = ${t} × ${k} + ${r}. Cộng thương nguyên và số dư được ${t+r}.`,t+r,t,r,m,t+2,t-1);
    },
    ()=>py(`a = ${array(a)}\nprint(a[-${k}])`,`Chỉ số âm tính từ cuối. -${k} tương ứng vị trí ${a.length-k} khi tính từ 0.`,a[a.length-k],a[k],a[k-1],a[6],a[2],a[0],a[3]),
    ()=>{
      const total=n*(n+1)/2;
      return py(`s = 0\nfor i in range(1, ${n+1}):\n    s += i\nprint(s)`,`Cận phải bị loại. Tổng từ 1 đến ${n} là ${n} × ${n+1} / 2 = ${total}.`,total,total-n,total+n+1,n*n);
    },
    ()=>{
      const result=a.slice(1,6).filter((_,i)=>i%2===0);
      return py(`a = ${array(a)}\nprint(sum(a[1:6:2]))`,`Các chỉ số 1, 3, 5 cho tổng ${result.join(" + ")}.`,sum(result),sum(a),sum(a.slice(1,6)),sum(result)+a[6],0);
    },
    ()=>{
      const limit=2*n+1,steps=Math.ceil(Math.log2(limit));
      return py(`x, dem = 1, 0\nwhile x < ${limit}:\n    x *= 2\n    dem += 1\nprint(dem)`,`Sau ${steps-1} lượt x = ${2**(steps-1)}. Lượt tiếp theo x = ${2**steps} nên dừng.`,steps,steps-1,steps+1,2**steps);
    },
    ()=>py(`a, b = ${n}, ${m}\na, b = b - a, a\nprint(b)`,`Vế phải được tính trước khi gán nên b nhận giá trị cũ của a là ${n}.`,n,m,m-n,m+n),
    ()=>py(`a = [${n}, ${k}]\nb = a[:]\nb[0] += ${k}\nprint(a[0])`,"Lát cắt tạo danh sách mới. Gán vào b không thay đổi phần tử của a.",n,n+k,k,n*2,n+k+1),
    ()=>{
      const s=`TH${n}-${m}`;
      return py(`s = "${s}"\nprint(s[::-1])`,"Bước âm một duyệt từ ký tự cuối đến đầu.",[...s].reverse().join(""),s,`${m}-TH${n}`,s.slice(1));
    },
    ()=>{
      const x=n*k+1;
      return py(`def tang(x):\n    x = x * ${k} + 1\n    return x\nx = ${n}\nprint(tang(x) - x)`,`Biến cục bộ nhận ${x}, còn x bên ngoài vẫn là ${n}.`,x-n,x,n,x+n);
    },
    ()=>{
      const t=Math.floor(n/k);
      return py(`print(len([i for i in range(${n+1}) if i % ${k} == 0]))`,`Các bội từ 0 đến ${t*k} gồm cả 0 nên có ${t+1} số.`,t+1,t,t+2,n+1);
    },
    ()=>{
      const b=[...a].sort((x,y)=>y-x);
      return py(`a = ${array(a)}\na.sort(reverse=True)\nprint(a[1])`,`Sau khi sắp giảm dần, danh sách là ${array(b)}. Chỉ số 1 chỉ phần tử thứ hai.`,b[1],b[0],b[6],b[3],b[2],0);
    },
    ()=>py(`s = 0\nfor i in range(${n}):\n    for j in range(${k}):\n        s += 1\nprint(s)`,`Mỗi một trong ${n} lượt ngoài có ${k} lượt trong. Tổng cộng ${n*k} lượt.`,n*k,n+k,n,k,n*k+1,n*k-k),
    ()=>{
      const t=n%3+2;
      return py(`d = {}\nfor x in [${n}, ${n+1}] * ${t}:\n    d[x] = d.get(x, 0) + 1\nprint(d[${n}])`,`Mỗi cặp chứa đúng một số ${n}. Cặp được lặp ${t} lần.`,t,2*t,t-1,0);
    },
    ()=>py(`a = ${array(a)}\nx = a.pop(2)\nprint(x + len(a))`,`pop(2) lấy ra ${a[2]}. Danh sách còn 6 phần tử.`,a[2]+6,a[2]+7,a[2],6),
    ()=>{
      const i=n%4+1;
      return py(`a = ${array(a)}\nfor x in a:\n    if x > ${n+i}:\n        break\nprint(x)`,`Hai số đầu không vượt ${n+i}. Số ${n+5} thoả điều kiện nên break dừng vòng lặp ngay.`,n+5,n+1,n+4,k,0);
    },
    ()=>py(`a = [${n}, ${n+2}]\nb = a\nb.append(${k})\nprint(sum(a))`,`a và b cùng trỏ tới một danh sách. Tổng mới là ${n} + ${n+2} + ${k}.`,2*n+2+k,2*n+2,k,2*n+k,n+2)
  ],n*7);
}

function databases(n:number){
  const db=(ask:string,why:string,...answers:Value[])=>question("data",ask,why,...answers);
  const k=2+n%4,m=k*n,r=n%3+1;
  const values=[n+2,n-1,n,n+3,n-2,n+1];
  const table=`Bảng Kho có cột Ton kiểu số nguyên gồm các giá trị ${values.join(", ")}.`;
  const x=n+10,y=n+20;
  return pick([
    ()=>db(`${table} Truy vấn sau trả về số nào?\nSELECT SUM(Ton) FROM Kho WHERE Ton >= ${n+1}`,`Ba giá trị được giữ lại là ${n+2}, ${n+3} và ${n+1}.`,3*n+6,4*n+6,6*n+3,3),
    ()=>db(`Bảng Thi có ${n+r} dòng, trong đó ${r} dòng có Diem là NULL. SELECT COUNT(Diem) FROM Thi trả về gì?`,`COUNT(Diem) bỏ qua NULL nên đếm ${n+r} − ${r} = ${n} dòng.`,n,n+r,r,n+2*r),
    ()=>db(`Câu lạc bộ có ${n} thành viên. Mỗi người đăng kí đúng ${k} môn khác nhau. Bảng DangKi(MaTV, MaMon) ghi một dòng cho mỗi cặp thành viên và môn. SELECT COUNT(DISTINCT MaTV) FROM DangKi cho kết quả nào?`,"DISTINCT loại mã lặp. Mỗi người có đăng kí nên mỗi mã thành viên được tính một lần.",n,m,n+k,k,0),
    ()=>db(`${table} Sau lệnh UPDATE Kho SET Ton = Ton + ${k} WHERE Ton < ${n}, tổng tồn tăng bao nhiêu?`,`Hai dòng ${n-1} và ${n-2} thoả điều kiện, mỗi dòng tăng ${k}.`,2*k,k,3*k,6*k),
    ()=>db(`Bảng A có ${n} dòng. Với mỗi dòng A có đúng ${k} dòng B khớp điều kiện nối và còn ${r} dòng B không khớp với bất kì dòng A nào. INNER JOIN cho bao nhiêu dòng nếu không lọc hay khử trùng?`,`Chỉ các cặp khớp mới được giữ. Có ${n} × ${k} = ${m} cặp.`,m,m+r,n,k,m+n),
    ()=>db(`Có ${n} tác giả. Trong đó ${r} người chưa có sách, mỗi người còn lại có đúng ${k} sách riêng. Mỗi sách chỉ có một tác giả. Khi LEFT JOIN từ tác giả sang sách theo mã tác giả, kết quả có bao nhiêu dòng?`,`Mỗi người chưa có sách vẫn góp một dòng. Tổng là (${n} − ${r}) × ${k} + ${r}.`,(n-r)*k+r,(n-r)*k,m,m+r),
    ()=>db(`${table} Giá trị đầu tiên của SELECT Ton FROM Kho WHERE Ton < ${n+2} ORDER BY Ton DESC là gì?`,`Sắp giảm dần sau khi lọc nên phần tử đầu là số lớn nhất nhỏ hơn ${n+2}.`,n+1,n+2,n+3,n-2),
    ()=>db(`Trong bảng Ghi có đúng ${n} nhóm MaLop. Có ${r} nhóm mỗi nhóm ${k} bản ghi, các nhóm còn lại đều có ${k+1}. Truy vấn trả về bao nhiêu dòng?\nSELECT MaLop FROM Ghi GROUP BY MaLop HAVING COUNT(*) > ${k}`,`HAVING loại ${r} nhóm có đúng ${k} bản ghi. Mỗi nhóm còn lại xuất hiện một lần.`,n-r,n,r,n+r,0),
    ()=>db(`${table} Sau DELETE FROM Kho WHERE Ton BETWEEN ${n-r} AND ${n+1}, giá trị nhỏ nhất còn lại là bao nhiêu?`,`BETWEEN gồm cả hai đầu mút. ${r===1?"Giá trị "+(n-2)+" nhỏ hơn cận dưới nên còn lại.":"Chỉ còn hai số "+(n+2)+" và "+(n+3)+"."}`,r===1?n-2:n+2,n,n+1,n+3),
    ()=>db(`Bảng Diem có khóa chính (MaHS, MaMon), chỉ có hai cặp (${x}, 1), (${y}, 2). Chỉ xét ràng buộc này, thêm cặp nào sẽ bị từ chối?`,"Cả hai thành phần trùng với một cặp đã có thì khóa chính bị lặp.",`(${x}, 1)`,`(${x}, 2)`,`(${y}, 1)`,`(${x}, 3)`),
    ()=>db(`Lop chỉ có hai mã ${x} và ${y}. Trong HocSinh, MaLop là khóa ngoại bắt buộc tham chiếu Lop. Xét riêng ràng buộc này, giá trị nào hợp lệ?`,"Giá trị phải có trong bảng được tham chiếu và không được để trống.",y,x-1,y+1,"NULL"),
    ()=>db(`Hai danh sách mã học sinh A và B mỗi danh sách có ${n} mã khác nhau. Có ${r} mã chung. SELECT Ma FROM A UNION SELECT Ma FROM B trả về bao nhiêu dòng?`,`UNION khử trùng, mỗi mã chung chỉ tính một lần nên có 2 × ${n} − ${r} dòng.`,2*n-r,2*n,n,r),
    ()=>db(`${table} Truy vấn nào lấy các mặt hàng có tồn từ ${n} đến ${n+2} kể cả hai đầu? Chọn điều kiện WHERE.`,"Hai giới hạn cần đồng thời thoả mãn và phải dùng phép so sánh có dấu bằng.",`Ton >= ${n} AND Ton <= ${n+2}`,`Ton >= ${n} OR Ton <= ${n+2}`,`Ton > ${n} AND Ton < ${n+2}`,`Ton <= ${n} AND Ton >= ${n+2}`),
    ()=>db(`Bảng Lop có ${n} dòng. Mỗi dòng có ${k} thuộc tính. Nếu thêm một cột GhiChu cho toàn bảng mà không thêm dòng, số ô dữ liệu của bảng chữ nhật sau thay đổi là bao nhiêu, tính cả ô trống?`,`Mỗi dòng có thêm một ô, số ô mới là ${n} × (${k} + 1).`,m+n,m,m+k,m+1,0),
    ()=>db(`Bảng Don có ba giá trị Tien là ${n}, NULL và ${n+2}. SELECT AVG(Tien) FROM Don trả về bao nhiêu?`,`AVG không tính NULL. Trung bình của ${n} và ${n+2} là ${n+1}.`,n+1,n,2*n+2,n+2),
    ()=>db(`Cần lấy thông tin hóa đơn có tổng tiền lớn hơn ${x} và đã thanh toán. Cột DaTra bằng 1 nếu đã trả, 0 nếu chưa. Chọn điều kiện lọc SQL.`,"Dùng AND để buộc cả hai điều kiện cùng đúng. Bằng ngưỡng chưa đạt yêu cầu.",`Tong > ${x} AND DaTra = 1`,`Tong >= ${x} AND DaTra = 1`,`Tong > ${x} OR DaTra = 1`,`Tong > ${x} AND DaTra = 0`)
  ],n*5);
}

function networks(n:number){
  const net=(ask:string,why:string,...answers:Value[])=>question("network",ask,why,...answers);
  const k=2+n%4,b=n*k,ip=`192.168.${n}`,name=`lop${n}.example`;
  return pick([
    ()=>net(`Tải tệp ${b} MB qua đường truyền ổn định ${8*k} Mb/s. Dùng đơn vị thập phân và bỏ qua mọi chi phí phụ. Cần bao nhiêu giây?`,`Đổi byte sang bit rồi chia tốc độ, được ${b} × 8 / ${8*k} = ${n} giây.`,n,8*n,n/8,b),
    ()=>net(`Một phòng máy có ${n} máy tính và một máy in mạng, mỗi thiết bị dùng một cáp riêng tới cùng switch. Cần thêm một cổng nối router. Switch cần tối thiểu bao nhiêu cổng?`,`Cần ${n} cổng cho máy tính, một cho máy in, một cho router.`,n+2,n,n+1,n+3),
    ()=>net(`Máy A dùng ${ip}.10 với mặt nạ 255.255.255.0. Địa chỉ máy nào cùng mạng con IPv4 nếu cùng dùng mặt nạ đó?`,"Ba nhóm số đầu là phần mạng. Nhóm cuối phải khác 0 và 255 để gán cho máy trong mạng này.",ip+".20",ip+".0",ip+".255",`192.168.${n+1}.20`),
    ()=>net(`Biểu diễn nhị phân đủ 8 bit của nhóm cuối trong địa chỉ 10.0.0.${n} là gì?`,`${n} = ${[128,64,32,16,8,4,2,1].filter(v=>n&v).join(" + ")}. Đặt bit 1 ở các trọng số này.`,bin(n),bin(n+1),bin(2*n),bin(n+128)),
    ()=>net(`Một luồng video dùng ${k} Mb/s. Mạng có tổng băng thông ${b+1} Mb/s dành riêng cho các luồng độc lập cùng loại. Bỏ qua chi phí phụ. Tối đa bao nhiêu luồng chạy đồng thời đủ tốc độ?`,`${n} luồng chiếm ${b} Mb/s. Còn 1 Mb/s, không đủ thêm một luồng.`,n,n+1,n-1,b),
    ()=>net(`Máy truy cập được máy chủ bằng địa chỉ IP nhưng không phân giải được tên ${name} thành IP. Nên kiểm tra dịch vụ nào trước?`,"DNS thực hiện phân giải tên miền. Truy cập bằng địa chỉ số không cần bước tra tên.","DNS","SMTP","FTP","NTP"),
    ()=>net(`Mạng lớp có ${n} máy. Cần tự cấp địa chỉ IP và thông tin cổng mặc định cho máy mới tham gia. Dịch vụ nào phù hợp?`,"DHCP có thể cấp địa chỉ IP, mặt nạ và các tham số như cổng mặc định.","DHCP","HTTPS","DNS","IMAP"),
    ()=>net(`Có ${n} máy ở hai mạng con IP khác nhau. Thiết bị nào có chức năng chính là chuyển tiếp gói IP giữa hai mạng này?`,"Router tra bảng định tuyến để quyết định đường chuyển tiếp theo địa chỉ IP đích.","Router","Bộ lặp tín hiệu","Hub","Switch thuần lớp 2"),
    ()=>net(`Trong URL https://${name}:8443/tin/bai?ma=${n} phần nào là tên máy chủ?`,"Tên máy chủ đứng sau dấu // và trước dấu hai chấm chỉ cổng trong URL này.",name,"8443","/tin/bai",`ma=${n}`),
    ()=>net(`Máy chủ gửi ${n} gói dữ liệu, mỗi gói chứa ${k*100} byte nội dung và 40 byte tiêu đề. Tổng số byte tiêu đề đã gửi là bao nhiêu nếu không truyền lại?`,`Mỗi gói chỉ có 40 byte tiêu đề. Nhân với ${n} gói, không cộng phần nội dung.`,40*n,b*100,b*100+40*n,40),
    ()=>net(`Tệp dữ liệu dài ${b*100+1} byte được chia thành các khối, mỗi khối chứa tối đa ${100*k} byte dữ liệu. Cần ít nhất bao nhiêu khối?`,`${n} khối đầy chứa ${b*100} byte. Một byte dư vẫn cần một khối nữa.`,n+1,n,n-1,n+2),
    ()=>net(`Trên đường truyền nối tiếp qua ba chặng có tốc độ ${b}, ${n} và ${n+2} Mb/s, tốc độ dữ liệu liên tục bị giới hạn bởi chặng chậm nhất. Giới hạn này là bao nhiêu Mb/s?`,`Mọi dữ liệu phải đi qua cả ba chặng. Tốc độ nhỏ nhất là ${n} Mb/s.`,n,b,n+2,b+2*n+2),
    ()=>net(`Một yêu cầu đi từ máy khách đến máy chủ mất ${n} ms, máy chủ xử lí ${k} ms, phản hồi đi về mất ${n+3} ms. Không có độ trễ khác. Sau bao lâu máy khách nhận phản hồi, tính bằng ms?`,`Cộng thời gian đi, xử lí và về được ${n} + ${k} + ${n+3} ms.`,2*n+3+k,2*n+3,n+k,n+3,2*n),
    ()=>net(`Trong mạng LAN, switch lớp 2 đã học đầy đủ bảng chuyển tiếp. Khi nhận khung unicast từ máy có IP ${ip}.15, trường nào trong khung được dùng để tra cổng đích?`,"Switch lớp 2 chuyển khung theo địa chỉ MAC đích. MAC nguồn được dùng để học vị trí máy gửi.","MAC đích","MAC nguồn","IP nguồn","Cổng TCP nguồn"),
    ()=>net(`Tại phòng ${n}, máy tính đã kết nối Wi-Fi và truy cập được máy in cùng mạng con nhưng không thể gửi gói tới bất kì IP ngoài mạng nào. Máy không có tuyến riêng đến các mạng ngoài. Thông số nào giúp máy biết nơi chuyển gói ra ngoài?`,"Khi không có tuyến cụ thể, máy dùng tuyến mặc định qua cổng mặc định.","Cổng mặc định","Tên máy in","Mật khẩu Wi-Fi","Tên máy tính"),
    ()=>net(`Một máy chủ nhận đồng thời ${n} kết nối. Cần giao thức tầng vận chuyển cung cấp luồng byte tin cậy, đúng thứ tự cho mỗi kết nối. Chọn giao thức phù hợp.`,"TCP đánh số thứ tự và hỗ trợ xác nhận, truyền lại để giao luồng byte theo đúng thứ tự.","TCP","UDP","IP","ARP")
  ],n*3);
}

function computerScience(n:number){
  const k=2+n%5,a=[n+2,n-1,n,n+3,n-2,n+1],b=[n,n+2,n,n+1,n+2,n];
  const even=n%2===0,flip=n%3===1;
  const cases=pick([
    ()=>scenario(`Đếm tần suất mã sản phẩm bằng Python.\na = ${array(b)}\nd = {}\nfor x in a:\n    d[x] = d.get(x, 0) + 1`,
      item(`Sau vòng lặp d[${n}] bằng ${flip?2:3}.`,!flip,`Mã ${n} xuất hiện ở các chỉ số 0, 2 và 5.`),
      item("len(d) bằng len(a).",false,"Có ba mã khác nhau nhưng sáu lượt ghi."),
      item("Tổng các giá trị trong d bằng 6.",true,"Mỗi lần duyệt tăng đúng một bộ đếm thêm 1."),
      item("Thay d.get(x, 0) bằng d[x] vẫn chạy ngay từ lượt đầu.",false,"Khóa đầu tiên chưa có trong từ điển, truy cập trực tiếp gây KeyError.")),
    ()=>scenario(`Xét một lượt sắp xếp trong Python.\na = ${array(a)}\nfor i in range(len(a)-1):\n    if a[i] > a[i+1]:\n        a[i], a[i+1] = a[i+1], a[i]`,
      item(`Lượt đầu đưa ${n-1} về chỉ số 0.`,true,"Cặp đầu sai thứ tự nên bị hoán đổi."),
      item("Sau vòng lặp, danh sách tăng dần.",false,`Số ${n-2} vẫn đứng sau ${n-1}.`),
      item(`Giá trị cuối là ${even?n+3:n+1}.`,even,`Giá trị lớn nhất là ${n+3}. Nó đi sang phải mỗi khi được so sánh với số nhỏ hơn.`),
      item("Có đúng năm lần so sánh hai giá trị trong danh sách.",true,"i nhận các giá trị từ 0 tới 4.")),
    ()=>scenario(`Dùng danh sách làm ngăn xếp trong Python.\ns = [${n}]\nfor x in [${k}, ${n+1}]:\n    s.append(x)\ny = s.pop()\ns.append(y + 1)`,
      item(`y bằng ${n+1}.`,true,"pop() lấy giá trị vừa đưa vào cuối cùng."),
      item(`Sau cùng s có ${flip?4:3} phần tử.`,!flip,"Ban đầu có một, thêm hai, lấy một, rồi thêm một."),
      item(`Phần tử cuối của s bằng ${n}.`,false,`Giá trị được thêm lần cuối là ${n+2}.`),
      item("Đổi pop() thành pop(0) sẽ làm thay đổi y.",true,`pop(0) trả về phần tử đầu là ${n}.`)),
    ()=>scenario(`Tìm ước chung bằng Python.\na, b = ${n*5}, ${n*3}\nwhile b != 0:\n    a, b = b, a % b\nprint(a)`,
      item(`Sau lượt đầu, b bằng ${flip?n:n*2}.`,!flip,`Số dư của ${5*n} chia ${3*n} là ${2*n}.`),
      item(`Kết quả in ra là ${n}.`,true,`Các số dư lần lượt là ${2*n}, ${n}, 0. Số chia cuối khác 0 là ${n}.`),
      item("Lệnh gán trong vòng lặp chạy đúng hai lần.",false,"Cần ba phép chia lấy dư mới đạt số dư 0."),
      item("Nếu b ban đầu bằng 0 thì chương trình gặp lỗi chia cho 0.",false,"Điều kiện sai ngay từ đầu nên không tính số dư.")),
    ()=>scenario(`Tìm kiếm tuần tự trong Python.\na = ${array(b)}\ni = 0\nwhile i < len(a) and a[i] != ${n+2}:\n    i += 1\nprint(i)`,
      item("Kết quả là 4.",false,"Vòng lặp gặp giá trị cần tìm lần đầu ở chỉ số 1 và dừng."),
      item("Biểu thức a[i] được đọc hai lần với dữ liệu trên.",true,"Đọc tại chỉ số 0 và 1."),
      item(`Nếu đổi giá trị cần tìm thành ${n+8} thì chương trình in ra ${flip?6:-1}.`,flip,"Không có giá trị đó. i đạt len(a) và vế trái của and sai."),
      item("Đảo thứ tự hai vế của and vẫn an toàn cho danh sách rỗng.",false,"Đọc a[0] của danh sách rỗng gây IndexError.")),
    ()=>scenario(`Các tuyến một chiều A → B, B → C, A → C và C → D lần lượt dài ${n}, ${k}, ${n+k+2} và 3 km. Không có tuyến nào khác.`,
      item(`Đường ngắn nhất từ A đến C dài ${n+k} km.`,true,"Qua B tiết kiệm 2 km so với đi thẳng."),
      item("Có đường đi từ D về A.",false,"Không có tuyến đi ra từ D."),
      item(`Đi từ A đến D qua B và C dài ${n+k+(flip?3:5)} km.`,flip,`Cộng ba đoạn được ${n} + ${k} + 3 = ${n+k+3} km.`),
      item("Đường có ít cạnh nhất từ A đến D cũng ngắn nhất theo km.",false,"Đi qua C mà bỏ B dùng ít cạnh hơn nhưng dài hơn 2 km.")),
    ()=>scenario(`Xét hàm Python với t nguyên không âm.\ndef f(t):\n    if t == 0:\n        return 0\n    return t % 10 + f(t // 10)\nprint(f(${n*10+k}))`,
      item(`Lời gọi đệ quy đầu tiên nhận t = ${n}.`,true,"Chia nguyên cho 10 bỏ chữ số hàng đơn vị."),
      item(`Chữ số hàng đơn vị của đầu vào là ${flip?k:k+1}.`,!flip,`Lấy dư cho 10 được ${k}.`),
      item("Hàm đếm số chữ số của mọi số nguyên dương nhỏ hơn 100.",false,"Chẳng hạn f(9) bằng 9 chứ không phải 1."),
      item(`Chương trình in ra ${Math.floor(n/10)+n%10+k}.`,true,"Mỗi bước cộng chữ số cuối rồi bỏ chữ số đó. Tổng chính là tổng các chữ số.")),
    ()=>scenario(`Ghép hai dãy đã sắp xếp tăng bằng cách liên tục lấy số nhỏ hơn trong hai số đầu còn lại. Khi một dãy hết, chép phần còn lại của dãy kia. A = ${array([n,n+3,n+5])}, B = ${array([n+1,n+2,n+4])}.`,
      item("Số đầu tiên lấy từ B.",false,`Số ${n} ở đầu A nhỏ hơn ${n+1}.`),
      item(`Sau ba bước, số đầu còn lại của A là ${flip?n+5:n+3}.`,!flip,"Ba bước lấy lần lượt từ A, B và B."),
      item("Dãy kết quả có sáu phần tử.",true,"Không loại bỏ phần tử nào khi ghép."),
      item("Phải so sánh hai số đầu đúng sáu lần.",false,"Sau năm phép so sánh, B đã hết và còn một số ở A được chép thẳng.")),
    ()=>scenario(`Chương trình Python tính tổng lớn nhất của hai ngày liên tiếp.\na = ${array(a)}\nbest = a[0] + a[1]\nfor i in range(1, len(a)-1):\n    best = max(best, a[i] + a[i+1])`,
      item(`Giá trị ban đầu của best bằng ${2*n+1}.`,true,"Cộng hai phần tử ở chỉ số 0 và 1."),
      item(`Kết thúc, best bằng ${2*n+(flip?3:5)}.`,flip,`Các tổng theo thứ tự là ${a.slice(1).map((x,i)=>x+a[i]).join(", ")}.`),
      item("Vòng lặp có xét cặp cuối cùng.",true,"Khi i bằng 4, chương trình xét a[4] và a[5]."),
      item("Đổi giá trị khởi tạo thành 0 luôn đúng với mọi dãy số nguyên có ít nhất hai phần tử.",false,"Với dãy [-1, -2], kết quả cần là -3 nhưng cách đổi cho 0.")),
    ()=>scenario(`Mã hóa các đoạn kí tự giống nhau liên tiếp. Mỗi đoạn được lưu thành một cặp (kí tự, số lần). Chuỗi ban đầu gồm ${n} chữ A, tiếp đến ${k} chữ B rồi ${n+1} chữ A.`,
      item("Kết quả gồm hai cặp vì chỉ có hai loại kí tự.",false,"Hai đoạn A bị ngăn cách nên cần ba cặp."),
      item(`Độ dài chuỗi gốc là ${2*n+k+(flip?0:1)}.`,!flip,`Tổng độ dài ba đoạn bằng ${2*n+k+1}.`),
      item("Nếu chỉ lưu tổng tần suất của mỗi chữ thì luôn khôi phục được đúng thứ tự ban đầu.",false,"AB và BA có cùng tần suất nhưng khác thứ tự."),
      item(`Nối thêm một chữ A vào cuối làm số đếm ở cặp cuối thành ${n+2}.`,true,"Đoạn cuối vẫn là A nên chỉ cần tăng số lần lên một."))
  ],n*3,2);
  for(const c of cases)c.items.push(...c.items.splice(0,Math.floor(n/5)%4));
  return cases;
}

export function technical(n:number):{mc:Choice[];cs:Case[]}{
  return {mc:[...programming(n),...databases(n),...networks(n)],cs:computerScience(n)};
}
