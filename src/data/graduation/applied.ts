import type {Choice,Case} from "../../lib/graduation.ts";

type Entry=[string,string,string];
type Question=[string,string|number,(string|number)[],string];

// Vary the claims as well as the values. The explanation always describes
// the actual outcome, independently of the claim being shown.
function scenario(topic:"web"|"digital",seed:number,ask:string,entries:Entry[]):Case{
  const mask=1+((seed*11+Math.floor(seed/5))%14);
  return {topic,ask,items:entries.map(([yes,no,why],i)=>{
    const answer=!!(mask&(1<<i));
    return {text:answer?yes:no,answer,why};
  })};
}

function choices(topic:"web"|"digital",n:number,groups:Question[][]):Choice[]{
  return groups.map((group,i)=>{
    const [ask,key,others,why]=group[(n+Math.floor(n/(5+i))+i)%group.length];
    return {topic,ask,options:[key,...others].map(String),answer:0,why};
  });
}

function media(n:number){
  const w=16*(n+60),h=9*(n+60),s=n+15,fps=[24,25,30][n%3],k=n%4+2;
  const pixels=w*h,tracks=s*k;
  return choices("digital",n,[
    [
      [`Ảnh gốc ${w} × ${h} px được thu nhỏ đúng tỉ lệ về chiều rộng ${w/2} px. Chiều cao mới là bao nhiêu px?`,h/2,[h,w/2,h*2],`Chiều rộng giảm một nửa nên chiều cao cũng giảm từ ${h} xuống ${h/2} px.`],
      [`Ảnh RGB ${w} × ${h} px dùng 8 bit mỗi kênh, không có kênh trong suốt. Dữ liệu điểm ảnh chưa nén chiếm bao nhiêu byte nếu bỏ qua phần đệm?`,pixels*3,[pixels*24,pixels,pixels*4],`Mỗi điểm cần 3 × 8 bit = 3 byte. Nhân với ${pixels} điểm được ${pixels*3} byte.`],
      [`Cắt ảnh ${w} × ${h} px thành hình vuông lớn nhất, giữ nguyên độ phân giải của vùng chọn. Tổng số cột điểm ảnh bị loại là bao nhiêu?`,w-h,[h,w,w+h],`Cạnh vuông bằng cạnh ngắn ${h} px. Cần bỏ ${w} − ${h} = ${w-h} cột.`],
      [`Bản in cần mật độ 300 điểm ảnh mỗi inch. Tệp có chiều ngang ${300*s} px. Không nội suy, chiều ngang bản in là bao nhiêu inch?`,s,[s*2,s*3,s*10],`Lấy ${300*s} điểm ảnh chia cho 300 điểm ảnh/inch được ${s} inch.`],
      [`Một ảnh có bảng màu gồm ${2**k-1} màu riêng biệt và rộng ${w} px. Với mã nhị phân cùng độ dài, cần ít nhất bao nhiêu bit để chỉ một màu?`,k,[k-1,k+1,k+2],`Với ${k-1} bit chỉ có ${2**(k-1)} mã. Dùng ${k} bit có ${2**k} mã, đủ cho bảng màu. Chiều rộng không ảnh hưởng số bit mỗi mã.`]
    ],[
      [`Xuất hoạt hình dài ${s} giây với tốc độ cố định ${fps} khung hình/giây. Tệp có bao nhiêu khung hình?`,s*fps,[s*fps+1,(s-1)*fps,s+fps],`Mỗi giây có ${fps} khung. Tổng cộng ${s} × ${fps} = ${s*fps} khung.`],
      [`Video dài ${tracks} giây được phát nhanh gấp ${k} lần, không cắt đoạn nào. Thời lượng phát tính bằng giây là bao nhiêu?`,s,[tracks,tracks*k,tracks+k],`Tốc độ tăng ${k} lần nên thời lượng giảm ${k} lần còn ${tracks} / ${k} = ${s} giây.`],
      [`Trên cùng đường hình, ${k} đoạn phim dài ${s} giây mỗi đoạn nối tiếp nhau. Tại mỗi chỗ nối, hai đoạn chồng nhau 2 giây. Phim dài bao nhiêu giây?`,tracks-2*(k-1),[tracks,tracks-2*k,tracks+2*(k-1)],`Có ${k-1} chỗ nối. Trừ phần chồng bị tính hai lần được ${tracks} − ${2*(k-1)} = ${tracks-2*(k-1)} giây.`],
      [`Tệp phỏng vấn dài ${s} giây, mã hóa âm thanh với tốc độ bit cố định 128 kbit/s cho cả tệp. Bỏ qua phần phụ, dữ liệu âm thanh chiếm bao nhiêu kB theo hệ thập phân?`,s*16,[s*128,s*8,s*32],`Một byte có 8 bit. Dung lượng là ${s} × 128 / 8 = ${s*16} kB.`],
      [`Phim dài ${s} giây. Phụ đề bắt đầu ở giây ${k} và kết thúc trước khi hết phim ${k+1} giây. Phụ đề hiện liên tục bao nhiêu giây?`,s-2*k-1,[s-k,s-k-1,s-2*k],`Khoảng hiển thị từ giây ${k} đến mốc ${s-k-1}, dài ${s-2*k-1} giây.`]
    ],[
      [`Có ${tracks} ảnh cần trình chiếu, mỗi trang chứa tối đa ${k+1} ảnh. Cần ít nhất bao nhiêu trang?`,Math.ceil(tracks/(k+1)),[Math.ceil(tracks/(k+1))-1,Math.ceil(tracks/(k+1))+1,tracks],`Chia ${tracks} cho ${k+1} và làm tròn lên để đủ chỗ, được ${Math.ceil(tracks/(k+1))} trang.`],
      [`Một tệp thiết kế ${s*4} MB được nén giảm 25% dung lượng. Tệp mới có dung lượng bao nhiêu MB?`,s*3,[s,s*5,s*4],`Còn 75% dung lượng gốc, tức ${s*4} × 0,75 = ${s*3} MB.`],
      [`Một nhóm lưu ${s} sản phẩm, mỗi sản phẩm gồm tệp nguồn 12 MB và bản xuất 3 MB. Chỉ giữ bản xuất của tất cả sản phẩm sẽ tiết kiệm bao nhiêu MB?`,s*12,[s*3,s*15,s*9],`Mỗi sản phẩm bỏ đi 12 MB tệp nguồn. Tổng giảm ${s*12} MB, nhưng không còn bản nguồn để chỉnh sửa từng lớp.`],
      [`Bộ sưu tập có ${s*8} ảnh, mỗi ảnh 2 MB. Đường truyền tải lên ổn định 16 Mbit/s. Bỏ qua chi phí giao thức, cần bao nhiêu giây để tải hết theo hệ thập phân?`,s*8,[s,s*16,s*4],`Mỗi ảnh 2 MB tương ứng 16 Mbit nên mất một giây. Tổng thời gian là ${s*8} giây.`]
    ]
  ]);
}

function html(n:number){
  const w=200+4*n,p=n+3,b=n%4+1,m=n+7,x=w+2*(p+b);
  const rows=n+5,cols=n%4+3,count=rows*cols;
  const tag=["p","h3","span","em"][n%4],id="tin"+n;
  return choices("web",n,[
    [
      [`Một div có CSS width: ${w}px; padding: ${p}px; border: ${b}px solid; margin: ${m}px; box-sizing: content-box. Tính chiều rộng đến hai mép ngoài viền, không tính lề, theo px.`,x,[w,w+2*p,x+2*m],`Cộng chiều rộng nội dung và hai bên đệm, viền được ${w} + 2 × (${p} + ${b}) = ${x} px.`],
      [`Một hộp CSS dùng box-sizing: border-box; width: ${w}px; padding: ${p}px; border: ${b}px solid. Không có thanh cuộn. Vùng nội dung rộng bao nhiêu px?`,w-2*(p+b),[w,w-2*p,w-p-b],`Chiều rộng đã gồm đệm và viền hai bên. Vùng trong còn ${w} − 2 × (${p} + ${b}) = ${w-2*(p+b)} px.`],
      [`Phần tử cha có font-size: ${p}px. Phần tử con khai báo font-size: 150%. Cỡ chữ tính được của phần tử con bằng bao nhiêu px?`,p*1.5,[p,p*2.5,p/2],`Tỉ lệ 150% áp dụng theo cỡ chữ cha, nên được ${p} × 1,5 = ${p*1.5} px.`],
      [`Khối cha có vùng nội dung rộng ${w*2}px. Khối con bình thường đặt width: 75%; box-sizing: content-box; padding: ${p}px. Vùng nội dung khối con rộng bao nhiêu px?`,w*1.5,[w,w*1.5+2*p,w*2],`Chiều rộng nội dung bằng 75% của ${w*2} px, tức ${w*1.5} px. Đệm nằm ngoài nội dung.`]
    ],[
      [`Bảng HTML gồm ${rows} hàng dữ liệu, mỗi hàng có ${cols} ô td, thêm một hàng đầu chỉ chứa th. Không có bảng lồng. Bộ chọn table td khớp bao nhiêu phần tử trong bảng?`,count,[count+cols,rows,rows+cols],`Mỗi hàng dữ liệu đóng góp ${cols} phần tử td. Các ô th không khớp, kết quả là ${count}.`],
      [`Danh sách <ol start="${rows}"> có ${cols} mục li trực tiếp, không có reversed hoặc giá trị riêng. Số thứ tự mặc định của mục cuối là bao nhiêu?`,rows+cols-1,[rows+cols,rows-1,rows+cols+1],`Mục đầu mang số ${rows}. Sau ${cols-1} lần tăng ta được ${rows+cols-1}.`],
      [`Trang có ${rows} thẻ article độc lập. Mỗi article chứa một liên kết trực tiếp và ${cols} liên kết khác nằm trong đoạn p. Bộ chọn article > a khớp bao nhiêu liên kết?`,rows,[count,count+rows,rows+1],`Dấu > chỉ lấy con trực tiếp. Có một liên kết như vậy cho mỗi article, tổng cộng ${rows}.`],
      [`ul chỉ chứa ${rows} phần tử li, không lồng danh sách. Bộ chọn ul > li:nth-child(even) chọn bao nhiêu mục?`,Math.floor(rows/2),[rows,Math.floor(rows/2)+1,rows-1],`Đánh số từ 1. Các vị trí 2, 4, … đến ${2*Math.floor(rows/2)} cho ${Math.floor(rows/2)} mục.`]
    ],[
      [`Tệp /lop/${id}/index.html cần trỏ tới /lop/anh/${id}.png. Không có thẻ base. Giá trị href nào đúng?`,`../anh/${id}.png`,[`anh/${id}.png`,`../../anh/${id}.png`,`/anh/${id}.png`],`Dùng ../ để trở về /lop/ rồi vào anh/ và chọn ${id}.png.`],
      [`Bộ chọn nào chỉ khớp các phần tử ${tag} có lớp ${id}, không chọn phần tử con chỉ vì cha có lớp này?`,`${tag}.${id}`,[`.${id} ${tag}`,`${tag}#${id}`,`${tag} .${id}`],`Ghép tên thẻ và lớp không có khoảng trắng để kiểm tra trên cùng phần tử. # dùng cho id.`],
      [`Với <${tag} id="${id}" class="moi">Tin</${tag}>, CSS duy nhất là #${id}{color:navy} ${tag}.moi{color:olive} .moi{color:teal} ${tag}{color:gray}. Chữ Tin có màu nào?`,"navy",["olive","teal","gray"],`Bộ chọn #${id} có độ đặc hiệu cao nhất nhờ dùng id, dù đứng trước các quy tắc khác.`],
      [`Trong cùng tài liệu không có base, giá trị href nào tạo liên kết đến <${tag} id="${id}">Nội dung</${tag}> theo mã định danh?`,`#${id}`,[`.${id}`,`/${id}`,`?${id}`],`Phần sau dấu # là định danh đích trong tài liệu. Dùng #${id}.`]
    ]
  ]);
}

function editing(n:number):Case{
  const a=n+20,b=9+n%5,k=n%3+2,w=16*a,h=9*a;
  switch(n%5){
    case 0:return scenario("digital",n,`Dựng phim từ đoạn A dài ${a} giây và B dài ${2*b} giây. A chạy tốc độ gốc, B chạy nhanh gấp đôi. Ghép nối tiếp, không chồng hình. Nhạc nền dài ${a+k} giây bắt đầu cùng A, không lặp. Xuất cả phim ở 24 khung hình/giây.`,[
      [`B xuất hiện trong ${b} giây.`,`B xuất hiện trong ${2*b} giây.`,`Phát nhanh gấp đôi làm thời lượng còn ${2*b} / 2 = ${b} giây.`],
      [`Tổng thời lượng hình là ${a+b} giây.`,`Tổng thời lượng hình là ${a+2*b} giây.`,`Hai đoạn nối tiếp dài ${a} + ${b} = ${a+b} giây.`],
      [`Có ${b-k} giây cuối không còn nhạc nền.`,`Nhạc nền phủ kín toàn bộ phim.`,`Phim dài hơn nhạc nền ${a+b} − ${a+k} = ${b-k} giây.`],
      [`Phim có ${24*(a+b)} khung hình.`,`Phim có ${24*(a+k)} khung hình.`,`Đếm khung theo phần hình, được ${24*(a+b)} khung.`]
    ]);
    case 1:return scenario("digital",n,`Ảnh nền ${w} × ${h} px phủ kín khung. Phía trên lần lượt là lớp chữ và lớp nhãn. Nhãn che hoàn toàn một phần chữ. Ngoài vùng nhãn, lớp nhãn trong suốt. Nhóm muốn giữ bản chỉnh sửa và xuất một ảnh JPEG phẳng. Xét từng nhận định độc lập.`,[
      ["Ẩn lớp nhãn sẽ làm hiện phần chữ bị che.","Ẩn lớp nền sẽ làm hiện phần chữ bị nhãn che.","Nhãn ở phía trên chữ, nên phải bỏ vật che ở phía trên để thấy phần chữ đó."],
      ["Bản JPEG phẳng không giữ các lớp để di chuyển riêng.","Mở lại JPEG phẳng vẫn có thể tắt riêng lớp chữ ban đầu.","Bản phẳng chỉ chứa kết quả ghép. Cần giữ tệp nguồn có lớp."],
      [`Tỉ lệ khung là 16:9.`,`Tỉ lệ khung là 4:3.`,`Chia cả ${w} và ${h} cho ${a} được 16 và 9.`],
      [`Thu cả hai chiều còn một nửa làm số điểm ảnh còn ${w*h/4}.`,`Thu cả hai chiều còn một nửa làm số điểm ảnh còn ${w*h/2}.`,`Số điểm mới bằng ${w/2} × ${h/2} = ${w*h/4}, bằng một phần tư ban đầu.`]
    ]);
    case 2:return scenario("digital",n,`Thu bài nói dài ${a} giây, âm thanh PCM hai kênh, mỗi kênh 48 000 mẫu/giây, 16 bit mỗi mẫu. Bỏ qua thông tin phụ. Khi cắt bỏ ${k} giây đầu và ${b} giây cuối, giữ nguyên các thông số khác.`,[
      ["Một mẫu của một kênh chiếm 2 byte.","Một mẫu của một kênh chiếm 16 byte.","16 bit tương ứng 2 byte."],
      ["Mỗi giây có 192 000 byte âm thanh.","Mỗi giây có 96 000 byte âm thanh.","48 000 mẫu × 2 byte × 2 kênh = 192 000 byte."],
      [`Sau khi cắt còn ${a-k-b} giây.`,`Sau khi cắt còn ${a-b} giây.`,`Trừ cả hai đầu còn ${a} − ${k} − ${b} = ${a-k-b} giây.`],
      [`Nếu chuyển bản đã cắt thành một kênh ở cùng tần số lấy mẫu và độ sâu bit, dữ liệu còn ${96000*(a-k-b)} byte.`,"Giảm còn một kênh sẽ làm thời lượng phát giảm một nửa.",`Giảm số kênh không đổi thời lượng. Một kênh cần 96 000 × ${a-k-b} byte.`]
    ]);
    case 3:return scenario("digital",n,`Nhóm làm hoạt hình gồm ${a} hình khác nhau, mỗi hình hiển thị liên tiếp ${k} khung ở tốc độ 24 khung hình/giây. Các hình gốc là PNG có nền trong suốt. Khi xuất, nhóm muốn giữ thời lượng trình chiếu.`,[
      [`Có tổng cộng ${a*k} khung hình.`,`Có tổng cộng ${a+k} khung hình.`,`Nhân ${a} hình với ${k} khung mỗi hình được ${a*k} khung.`],
      [`Thời lượng là ${a*k}/24 giây.`,`Thời lượng là ${a}/24 giây.`,"Thời lượng bằng tổng số khung chia cho tốc độ khung hình."],
      [`Ở 48 khung hình/giây cần giữ mỗi hình ${2*k} khung để không đổi thời lượng.`,`Ở 48 khung hình/giây chỉ cần giữ mỗi hình ${k} khung để không đổi thời lượng.`,"Tốc độ tăng gấp đôi nên số khung cũng cần tăng gấp đôi."],
      ["Chuyển ảnh gốc sang JPEG thông thường sẽ mất kênh trong suốt.","JPEG thông thường giữ được mọi mức trong suốt như PNG.","JPEG thông thường không có kênh alpha để biểu diễn độ trong suốt."]
    ]);
    default:return scenario("digital",n,`Nhóm thiết kế ${a} áp phích. Mỗi áp phích có bản nguồn ${b} MB và bản xem trước ${k} MB. Có một thư mục chỉ chứa các bản xem trước để gửi người duyệt và một thư mục riêng chứa các bản nguồn. Dùng đơn vị thập phân.`,[
      [`Các bản xem trước chiếm ${a*k} MB.`,`Các bản xem trước chiếm ${a*b} MB.`,`Mỗi bản xem trước chiếm ${k} MB nên tổng là ${a*k} MB.`],
      [`Hai thư mục có tổng dung lượng ${a*(b+k)} MB.`,`Hai thư mục có tổng dung lượng ${a*(b-k)} MB.`,`Mỗi cặp tệp chiếm ${b+k} MB, tổng bằng ${a} × ${b+k} MB.`],
      ["Chỉ cấp quyền xem thư mục bản xem trước là đủ để người duyệt xem sản phẩm.","Cần cấp quyền sửa thư mục nguồn thì người duyệt mới xem được các bản xem trước.","Hai thư mục độc lập. Chỉ nên cấp quyền cần thiết cho người duyệt."],
      [`Ở tốc độ 8 Mbit/s, tải toàn bộ bản nguồn mất ${a*b} giây nếu bỏ qua chi phí giao thức.`,`Ở tốc độ 8 Mbit/s, tải toàn bộ bản nguồn mất ${a*b*8} giây nếu bỏ qua chi phí giao thức.`,"8 Mbit/s tương ứng 1 MB/s. Số giây bằng số MB của các bản nguồn."]
    ]);
  }
}

function site(n:number):Case{
  const id="lop"+n,w=4*n+320,p=n+6,b=2+n%3,total=w+2*(b+p);
  switch(n%5){
    case 1:return scenario("web",n+7,`Trang /tin/${id}/index.html không có base, chứa đoạn mã sau. Xét từng thay đổi độc lập.\n<a href="../anh/${id}.png">Ảnh</a>\n<a href="#lich">Lịch</a>\n<h2 id="lich">Lịch học</h2>`,[
      [`Liên kết Ảnh trỏ tới /tin/anh/${id}.png.`,`Liên kết Ảnh trỏ tới /anh/${id}.png.`,"Một lần ../ đi lên đúng một cấp, đến /tin/."],
      ["Liên kết Lịch có đích là tiêu đề h2 trên cùng trang.","Liên kết Lịch trỏ tới một tệp tên lich.","#lich chỉ đến phần tử có id là lich."],
      ["Thay id bằng class cùng giá trị sẽ làm liên kết Lịch mất đích ban đầu.","Thay id bằng class cùng giá trị sẽ giữ nguyên đích của liên kết Lịch.","Tên lớp không thay thế mã định danh của đích liên kết."],
      ["Đổi ../ thành ./ trong liên kết Ảnh làm thay đổi đường dẫn đích.","Đổi ../ thành ./ trong liên kết Ảnh không ảnh hưởng đường dẫn đích.","./ bắt đầu tại thư mục chứa trang, còn ../ bắt đầu ở cấp trên."]
    ]);
    case 2:return scenario("web",n+7,`Một div bình thường không có thanh cuộn, không chịu ràng buộc kích thước khác. Xét riêng từng thay đổi so với CSS sau.\ndiv { width: ${w}px; padding: ${p}px; border: ${b}px solid; margin: 10px; box-sizing: content-box; }`,[
      [`Nội dung rộng ${w}px.`,`Nội dung rộng ${w-2*p}px.`,"Với content-box, width chỉ quy định chiều rộng nội dung."],
      [`Khoảng cách giữa hai mép ngoài viền là ${total}px.`,`Khoảng cách giữa hai mép ngoài viền là ${total+20}px.`,`Cộng đệm và viền hai bên, không cộng margin, được ${total}px.`],
      [`Chuyển sang border-box làm nội dung còn ${w-2*(p+b)}px.`,`Chuyển sang border-box vẫn giữ nội dung rộng ${w}px.`,`Trừ cả đệm và viền hai bên khỏi ${w}px.`],
      ["Tăng padding lên thêm 5px làm chiều rộng tính cả viền tăng 10px.","Tăng padding lên thêm 5px chỉ làm chiều rộng tính cả viền tăng 5px.","Đệm tăng ở cả bên trái và bên phải."]
    ]);
    case 3:return scenario("web",n+7,`Biểu mẫu sau gửi bằng GET, không có script. Học sinh nhập An, giữ nguyên ô chọn rồi bấm Gửi.\n<form action="/${id}" method="get">\n<label for="hs">Tên</label><input id="hs" name="ten" required>\n<input type="checkbox" name="tin" value="co">\n<button>Gửi</button></form>`,[
      ["Nhãn Tên liên kết với ô nhập nhờ for khớp id.","Nhãn Tên không liên kết với ô nhập vì for khác name.","Thuộc tính for của label dùng id, ở đây là hs."],
      ["Dữ liệu gửi đi chứa ten=An.","Dữ liệu gửi đi chứa hs=An thay vì ten=An.","Tên trường gửi đi do name quyết định."],
      ["Dữ liệu gửi đi không có trường tin.","Dữ liệu gửi đi có tin=co dù chưa đánh dấu.","Hộp kiểm không được chọn không tạo cặp tên và giá trị khi gửi."],
      ["Nếu bỏ trống tên, trình duyệt có thể chặn gửi do required.","Thuộc tính required tự kiểm tra được mọi yêu cầu gửi trực tiếp đến máy chủ.","required hỗ trợ kiểm tra phía trình duyệt. Máy chủ vẫn cần kiểm tra dữ liệu."]
    ]);
    case 4:return scenario("web",n+7,`Trang chỉ có CSS tác giả như sau. Xét từng thay đổi độc lập.\n<section id="${id}"><p>A</p><div><p>B</p></div></section>\n#${id} p { color: green; }\n#${id} > p { color: blue; }\np { color: red; }`,[
      ["Chữ A có màu xanh dương.","Chữ A có màu đỏ.","Hai bộ chọn có id cùng độ đặc hiệu. Quy tắc con trực tiếp đứng sau nên thắng với A."],
      ["Chữ B có màu xanh lá.","Chữ B có màu xanh dương.","B nằm trong div nên chỉ khớp bộ chọn hậu duệ và bộ chọn p. Bộ chọn có id thắng."],
      ["Đảo thứ tự hai quy tắc đầu làm A đổi màu.","Đảo thứ tự hai quy tắc đầu làm B đổi màu.","Chỉ A khớp cả hai quy tắc đầu nên bị ảnh hưởng bởi thứ tự."],
      ["Bỏ cặp thẻ div nhưng giữ p bên trong sẽ làm B cùng màu với A.","Bỏ cặp thẻ div nhưng giữ p bên trong sẽ khiến B có màu đỏ.","Cả hai p lúc này đều là con trực tiếp của section."]
    ]);
    default:return scenario("web",n+7,`Trang có đoạn HTML dưới đây. Giả sử tệp ảnh gốc rộng ${w} px, cao ${w/2} px. Không có CSS tác giả.\n<figure><img src="${id}.png" width="${w/2}" alt="Sơ đồ lớp ${n}"><figcaption>Chỗ ngồi</figcaption></figure>`,[
      [`Trình duyệt dành chiều rộng ${w/2} CSS px cho ảnh theo width.`,`Thuộc tính width ghi đè tệp trên máy chủ thành ảnh rộng ${w/2} px.`,"width chỉ đặt kích thước trình bày, không sửa tệp gốc."],
      [`Khi ảnh tải thành công, chiều cao theo tỉ lệ gốc là ${w/4} CSS px.`,`Khi ảnh tải thành công, chiều cao giữ nguyên ${w/2} CSS px.`,"Ảnh rộng gấp đôi chiều cao, nên lấy chiều rộng hiển thị chia hai."],
      ["alt cung cấp văn bản thay thế cho ảnh.","alt quy định đường dẫn tệp thay thế khi ảnh lỗi.","alt chứa mô tả bằng văn bản, còn src là đường dẫn."],
      ["figcaption là chú thích cho figure.","figcaption phải nằm trong thẻ img mới hiển thị.","img là phần tử rỗng. figcaption nằm trong figure để chú thích."]
    ]);
  }
}

export function applied(n:number):{mc:Choice[];ict:Case[]}{
  return {mc:[...media(n),...html(n)],ict:[site(n),editing(n)]};
}
