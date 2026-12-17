import type {Choice,Case} from "../../lib/graduation.ts";

type Fact=[string,boolean,string];
function scenario(topic:Case["topic"],ask:string,facts:Fact[],n:number):Case{
  const start=n%4;
  return {topic,ask,items:[...facts.slice(start),...facts.slice(0,start)].map(([text,answer,why])=>({text,answer,why}))};
}
function choice(topic:Choice["topic"],ask:string,options:string[],why:string):Choice{
  return {topic,ask,options,answer:0,why};
}
function count(topic:Choice["topic"],ask:string,values:number[],why:string){
  return choice(topic,ask,values.map(String),why);
}

const sources=[
  ["ảnh lá cây","có sâu bệnh","cùng một cây","giống cây"],
  ["thư điện tử","là thư rác","cùng một chiến dịch gửi thư","ngôn ngữ"],
  ["bản ghi âm","có tiếng còi","cùng một buổi thu","loại micro"],
  ["ảnh sản phẩm","có lỗi","cùng một sản phẩm","dây chuyền"],
  ["bài đánh giá","có lời xúc phạm","cùng một tác giả","nhóm tuổi"],
  ["đoạn phim","có xe đi ngược chiều","cùng một chuyến xe","điều kiện ánh sáng"],
  ["ảnh trang sách","có chữ viết tay","cùng một cuốn sách","kiểu giấy"],
  ["tin nhắn","có dấu hiệu lừa đảo","cùng một cuộc trò chuyện","nền tảng nhắn tin"],
];

function intelligence(i:number){
  const [kind,label,group,attribute]=sources[i%8];
  const intro="Nhóm xây dựng mô hình dự đoán mỗi mẫu "+kind+" có thuộc lớp “"+label+"” hay không. ";
  const concept=([
    ()=>choice("ai",intro+"Nhóm đã có nhãn đúng cho từng mẫu và dùng nhãn để điều chỉnh mô hình. Đây là cách học nào?",
      ["Học có giám sát","Phân cụm không nhãn","Học tăng cường qua phần thưởng","Duyệt cây thư mục"],
      "Nhãn đúng đóng vai trò đáp án mẫu để đo sai lệch và điều chỉnh mô hình."),
    ()=>choice("ai",intro+"Đầu ra cuối cùng của mỗi lần dự đoán là một trong hai nhãn. Bài toán thuộc loại nào?",
      ["Phân loại nhị phân","Hồi quy giá trị liên tục","Nén dữ liệu","Sinh văn bản tự do"],
      "Mỗi mẫu được gán một trong hai lớp, kể cả khi bên trong mô hình có tính điểm số liên tục."),
    ()=>choice("ai",intro+"Nhiều mẫu gần như trùng nhau đến từ "+group+". Cần đo khả năng dự đoán với nhóm hoàn toàn mới. Nên chia dữ liệu thế nào?",
      ["Giữ các mẫu cùng nhóm trong cùng một tập","Đưa bản sao mỗi mẫu vào cả hai tập","Chọn mẫu huấn luyện dễ nhất để kiểm thử","Chia xen kẽ các bản sao"],
      "Chia theo nhóm giúp tránh việc mô hình gặp lại những mẫu gần trùng với dữ liệu huấn luyện."),
    ()=>choice("ai",intro+"Dữ liệu huấn luyện chỉ đại diện cho một "+attribute+". Cách đánh giá nào giúp phát hiện hiệu quả chênh lệch theo "+attribute+"?",
      ["So sánh tỉ lệ đúng trên các nhóm độc lập đủ lớn theo "+attribute,"Chỉ báo cáo số mẫu đã thu","Đổi tên tệp trước khi dự đoán","Chỉ tính điểm trên tập huấn luyện"],
      "Điểm chung có thể che khuất một nhóm hoạt động kém. Cần mẫu kiểm thử đại diện cho từng nhóm."),
    ()=>choice("ai",intro+"Khi chưa có nhãn, nhóm muốn tự động tập hợp các mẫu có đặc trưng tương tự để chuyên gia xem xét. Chọn kỹ thuật nào?",
      ["Phân cụm","Học có giám sát từ nhãn đúng","Sắp xếp theo thời điểm tải lên","Sao lưu gia tăng"],
      "Phân cụm dựa vào độ tương tự của đặc trưng. Cụm tạo ra chưa chắc trùng với hai lớp cần dự đoán."),
    ()=>choice("ai",intro+"Nhóm đã thử nhiều phiên bản. Để báo cáo kết quả cuối cùng khách quan hơn, cần dữ liệu nào?",
      ["Tập kiểm thử chưa dùng để chọn phiên bản","Các mẫu mô hình vừa học thuộc","Tập đã dùng để chọn tham số tốt nhất","Dữ liệu chỉ chứa mẫu từng đoán đúng"],
      "Chọn phiên bản dựa trên một tập sẽ khiến điểm đo lại trên chính tập đó dễ lạc quan quá mức."),
  ])[Math.floor(i/8)]();

  const tp=28+i,fp=4+i%7,fn=12+i%9,tn=90+i;
  const prompt="Khi kiểm tra "+kind+", hệ thống đánh dấu "+(tp+fp)+" mẫu là “"+label+"”, trong đó "+fp+" mẫu bị đánh dấu nhầm. Có thêm "+fn+" mẫu thuộc lớp này bị bỏ sót và "+tn+" mẫu được loại đúng. ";
  const metric=([
    ()=>count("ai",prompt+"Có bao nhiêu mẫu được đánh dấu đúng?",[tp,tp+fp,tp+fn,tn],(tp+fp)+" mẫu được đánh dấu trừ "+fp+" lần báo nhầm còn "+tp+" mẫu."),
    ()=>count("ai",prompt+"Tổng số dự đoán sai là bao nhiêu?",[fp+fn,fp,fn,tp],"Cộng báo nhầm và bỏ sót được "+fp+" + "+fn+" = "+(fp+fn)+"."),
    ()=>count("ai",prompt+"Thực tế có bao nhiêu mẫu thuộc lớp cần phát hiện?",[tp+fn,tp+fp,tp,tn],"Cần cộng các mẫu đánh dấu đúng với các mẫu bỏ sót, tức "+tp+" + "+fn+" = "+(tp+fn)+"."),
    ()=>count("ai",prompt+"Có tất cả bao nhiêu dự đoán đúng ở cả hai lớp?",[tp+tn,tn,tp+fp+tn,tp+tn+fn],"Có "+tp+" mẫu được đánh dấu đúng và "+tn+" mẫu được loại đúng."),
    ()=>count("ai",prompt+"Có bao nhiêu mẫu không được đánh dấu?",[tn+fn,tn,tn+fp,tp+fp],"Nhóm không được đánh dấu gồm "+tn+" mẫu loại đúng và "+fn+" mẫu bỏ sót."),
  ])[i%5]();

  const t=45+(i*13)%47, step=1+i%5;
  const scores=[t-step*2,t-step,t,t+step,t+step*2,t+step*3].map(x=>x+1);
  const lower=t+1,upper=t+step+1;
  const rule=[
    ["ít nhất "+lower,4],["lớn hơn "+upper,2],["nhỏ hơn "+lower,2],
    ["không vượt quá "+upper,4],["trong đoạn từ "+lower+" đến "+upper+" (kể cả hai đầu)",2],
    ["bằng "+lower,1],["khác "+upper,5],
  ] as const;
  const [condition,value]=rule[i%7];
  const task=count("ai","Một bộ lọc AI chấm sáu mẫu "+kind+" lần lượt "+scores.join(", ")+" điểm. Hệ thống chuyển cho người kiểm tra đúng những mẫu có điểm "+condition+". Có bao nhiêu mẫu được chuyển?",[value,3,6,value===2?4:2],
    "Xét từng điểm theo điều kiện “"+condition+"”. Có "+value+" trong sáu mẫu thỏa điều kiện.");
  const cluster=Math.floor(i/8);
  if(cluster%2===0){
    const newTask=([
      ()=>choice("ai",intro+"Dữ liệu có nhiều mẫu "+kind+" bị gán nhãn trái ngược dù nội dung giống hệt nhau. Nên làm gì trước khi huấn luyện?",
        ["Rà soát tiêu chí và nhờ người có chuyên môn xác minh nhãn","Nhân bản toàn bộ mẫu mâu thuẫn","Dùng nhãn do mô hình chưa được đánh giá tự chọn","Chuyển các mẫu mâu thuẫn vào tập kiểm thử để tăng độ chính xác"],
        "Nhãn mâu thuẫn tạo tín hiệu học không nhất quán. Cần kiểm tra cả nhãn lẫn quy tắc gán nhãn."),
      ()=>choice("ai",intro+"Mô hình xét ba mẫu gần nhất theo độ tương tự. Hai mẫu thuộc lớp cần tìm và một mẫu không thuộc lớp đó. Nếu bỏ phiếu đa số, trọng số mỗi phiếu bằng nhau, kết quả là gì?",
        ["Gán vào lớp cần tìm","Gán vào lớp còn lại","Không quyết định được vì ba phiếu hòa","Đảm bảo dự đoán đúng với xác suất 100%"],
        "Hai trong ba phiếu ủng hộ lớp cần tìm. Đa số phiếu cho ra một dự đoán, chưa chứng minh nhãn thực tế."),
      ()=>choice("ai",intro+"Khi tăng độ phức tạp mô hình, tỉ lệ đúng trên tập huấn luyện tăng từ 86% lên 99% nhưng trên tập xác thực giảm từ 83% xuống 68%. Dấu hiệu nào đáng lưu ý nhất?",
        ["Mô hình có thể đang quá khớp với tập huấn luyện","Mô hình chắc chắn tốt hơn trên dữ liệu mới","Mô hình đã loại được mọi sai lệch dữ liệu","Không cần tập xác thực nữa"],
        "Điểm huấn luyện tăng trong khi điểm xác thực giảm là dấu hiệu khả năng khái quát hóa suy giảm."),
    ])[cluster/2]();
    return [concept,metric,newTask];
  }
  if(i%2){
    const training=200+i*10;
    const split=count("ai","Nhóm có "+training+" mẫu "+kind+" đã gắn nhãn để phát hiện mẫu “"+label+"”. Họ dành 20% số mẫu ban đầu để kiểm thử và 10% số mẫu ban đầu để xác thực. Ba tập không giao nhau. Bao nhiêu mẫu còn lại để huấn luyện?",
      [training*7/10,training*8/10,training*9/10,training*3/10],
      "Huấn luyện dùng 100% − 20% − 10% = 70% tổng số, tức "+training*7/10+" mẫu.");
    return [concept,split,task];
  }
  return [concept,metric,task];
}

const projects=[
  ["cuộc thi vẽ","mã bài","chấm tranh ẩn danh","ảnh tranh không ký tên"],
  ["hội thao","mã vận động viên","xếp hạng chạy theo thời gian","thời gian chạy"],
  ["ngày hội sách","mã sách","xếp sách theo số lượt mượn","số lượt mượn"],
  ["kì thi thử","mã bài thi","xếp hạng theo điểm","điểm thi"],
  ["chương trình tái chế","mã đội","xếp hạng theo khối lượng thu gom","khối lượng thu gom"],
  ["triển lãm ảnh","mã tác phẩm","xếp hạng theo lượt bình chọn","số phiếu hợp lệ"],
  ["giải cờ vua","mã kỳ thủ","xếp hạng theo số trận thắng","số trận thắng"],
  ["hội diễn","mã tiết mục","xếp lịch dựa trên độ dài tiết mục","thời lượng biểu diễn"],
];
function citizenship(i:number){
  const [event,key,goal,field]=projects[i%8];
  const context="Ban tổ chức "+event+" ";
  const privacy=([
    ()=>choice("ethics",context+"cần "+goal+". Mỗi đối tượng đã có "+key+" riêng. Nên gửi những trường nào cho nhóm xử lý để chỉ cung cấp dữ liệu cần thiết?",
      [key+" và "+field,key+" và số điện thoại",field+" và địa chỉ nhà",key+", "+field+" và ảnh căn cước"],
      "Mã phân biệt từng đối tượng và trường "+field+" phục vụ trực tiếp việc xử lý. Thông tin liên hệ không cần thiết."),
    ()=>choice("ethics",context+"đã thay tên người tham gia bằng mã và giữ bảng đối chiếu mã với tên. Nhận xét nào phù hợp?",
      ["Người có bảng đối chiếu vẫn có thể nhận diện cá nhân","Mã hóa tên thành mã đồng nghĩa với xóa mọi dữ liệu","Có thể công khai cả hai bảng vì tên đã bị thay","Mã thay tên tự ngăn sao chép tệp"],
      "Mã thay thế giảm việc lộ tên trực tiếp nhưng bảng đối chiếu cho phép liên kết trở lại."),
    ()=>choice("ethics",context+"cần cộng tác viên chỉ đọc lịch nội bộ trong một tuần. Cách cấp quyền nào phù hợp nhất?",
      ["Quyền xem riêng tệp lịch, hết hạn sau một tuần","Cấp quyền sửa toàn bộ ổ dùng chung","Công khai liên kết không thời hạn","Chia sẻ tài khoản quản trị"],
      "Giới hạn quyền theo tài liệu, thao tác và thời gian đúng với nhiệm vụ."),
    ()=>choice("ethics",context+"vô tình đặt danh sách liên hệ ở chế độ ai có liên kết cũng xem được. Việc nào cần ưu tiên?",
      ["Thu hồi quyền công khai và báo ngay cho người phụ trách","Đổi màu tiêu đề tệp","Chỉ đổi tên tệp và giữ quyền cũ","Gửi lại liên kết cho cả trường để cảnh báo"],
      "Thu hồi quyền giúp hạn chế truy cập mới. Người phụ trách cần đánh giá phạm vi lộ dữ liệu và xử lý tiếp."),
    ()=>choice("ethics",context+"muốn gửi thư chung cho người tham gia mà không tiết lộ địa chỉ thư của họ cho nhau. Chọn cách nào?",
      ["Đặt các địa chỉ người tham gia trong Bcc","Đặt toàn bộ địa chỉ trong Cc","Liệt kê mọi địa chỉ trong nội dung thư","Đặt toàn bộ địa chỉ trong To"],
      "Bcc ẩn danh sách người nhận bản sao kín với những người nhận khác trong thư gửi này."),
    ()=>choice("ethics",context+"muốn dùng ảnh chân dung vốn chỉ được đồng ý dùng làm thẻ để quảng bá công khai. Theo nguyên tắc tôn trọng phạm vi đồng ý, nên làm gì?",
      ["Xin đồng ý cho mục đích mới trước khi đăng","Đăng ngay vì đã có tệp ảnh","Đăng ảnh rồi mới hỏi","Thêm biểu trưng của trường là đủ"],
      "Sự đồng ý dùng ảnh cho thẻ không bao hàm mục đích quảng bá công khai."),
  ])[Math.floor(i/8)]();

  const material=["nhạc nền","ảnh minh họa","đoạn phim","tranh số","bản đồ","bản thu lời kể","biểu đồ","đoạn văn"][Math.floor(i/6)];
  const work=context+"muốn dùng "+material+" trong một sản phẩm truyền thông. ";
  const rights=([
    ()=>choice("ethics",work+"Tác giả chỉ cho phép chia sẻ nguyên bản, không cho phổ biến bản chỉnh sửa. Nhóm muốn đăng bản đã sửa. Cần làm gì để có sự cho phép?",
      ["Xin tác giả cho phép phổ biến bản đã sửa","Chỉ thêm lời cảm ơn","Xóa tên tác giả","Giảm chất lượng bản đã sửa"],
      "Quyền chia sẻ nguyên bản không bao gồm quyền phổ biến phiên bản đã chỉnh sửa."),
    ()=>choice("ethics",work+"Điều kiện sử dụng yêu cầu ghi tên tác giả và liên kết nguồn. Phương án nào đáp ứng đủ hai yêu cầu?",
      ["Ghi tên tác giả kèm đường dẫn nguồn","Chỉ ghi tên trang tìm kiếm","Chỉ dẫn nguồn mà bỏ tên tác giả","Chỉ ghi tên tác giả"],
      "Cả hai thông tin đều bắt buộc theo điều kiện đã nêu."),
    ()=>choice("ethics",work+"Nhóm tìm thấy tài nguyên qua công cụ tìm kiếm nhưng chưa biết điều kiện sử dụng. Bước phù hợp nhất là gì?",
      ["Truy về nguồn gốc để kiểm tra quyền sử dụng","Coi mọi kết quả tìm kiếm là miễn bản quyền","Dùng bản có kích thước nhỏ nhất để khỏi cần kiểm tra","Dùng nếu tệp không có mật khẩu"],
      "Khả năng tải xuống không xác định quyền tái sử dụng."),
    ()=>choice("ethics",work+"Chủ sở hữu chỉ cho phép dùng trong lớp học. Hoạt động nào nằm trong phạm vi cho phép?",
      ["Trình bày nội bộ trong giờ học","Đăng công khai trên mạng xã hội","Bán bản sao cho nhà tài trợ","Đưa lên kho mở cho mọi người tải"],
      "Ba hoạt động còn lại đều mở rộng đối tượng tiếp cận ra ngoài lớp học."),
    ()=>choice("ethics",work+"Một bản được cấp phép chỉ dùng phi thương mại. Nhóm định bán bản sao để kiếm lợi nhuận. Phương án nào phù hợp?",
      ["Chọn tài nguyên khác cho phép bán lại và tuân thủ điều kiện","Bán với giá thấp","Chỉ bán qua mạng","Ghi nguồn rồi tự ý bán"],
      "Bán để kiếm lợi nhuận là mục đích thương mại, không nằm trong giấy phép đã nêu."),
    ()=>choice("ethics",work+"Công cụ AI gợi ý tên tác giả và đường dẫn nhưng đường dẫn không hoạt động. Nhóm nên làm gì?",
      ["Kiểm chứng tác giả và nguồn thực trước khi trích dẫn","Tin tên tác giả vì AI viết rất tự tin","Tự đặt một địa chỉ nguồn gần giống","Ghi tên người nhập lệnh là tác giả tài liệu gốc"],
      "AI có thể tạo ra thông tin trích dẫn không tồn tại. Cần xác minh bằng nguồn có thể đối chiếu."),
  ])[i%6]();

  const total=100+i*3,deny=10+i%9,pending=4+i%5,yes=total-deny-pending;
  const ask=context+"nhận "+total+" phiếu về việc công bố tên. Có "+deny+" người từ chối, "+pending+" người bỏ trống, số còn lại đồng ý. Chỉ người đồng ý mới được công bố. ";
  const permission=([
    ()=>count("ethics",ask+"Tối đa bao nhiêu tên được đăng?",[yes,total-deny,total-pending,total],"Loại cả phiếu từ chối và phiếu bỏ trống, còn "+yes+" tên được phép đăng."),
    ()=>count("ethics",ask+"Phải loại ít nhất bao nhiêu tên trước khi đăng?",[deny+pending,deny,pending,total],"Bỏ trống không phải đồng ý. Cần loại "+deny+" + "+pending+" tên."),
    ()=>count("ethics",ask+"Sau đó 3 người đã đồng ý rút lại sự đồng ý trước khi đăng. Còn tối đa bao nhiêu tên được đăng?",[yes-3,yes,total-deny,total],"Trừ tiếp 3 người rút lại khỏi "+yes+" người đã đồng ý."),
    ()=>count("ethics",ask+"Nếu đăng tất cả trừ những người từ chối, có bao nhiêu tên bị công bố sai quy tắc?",[pending,deny,deny+pending,0],"Những người bỏ trống chưa đồng ý công bố, nên cả "+pending+" tên này đều bị đăng sai."),
  ])[i%4]();
  const security=([
    ()=>choice("ethics",context+"nhận tin nhắn tự xưng là nhà tài trợ yêu cầu gửi mã OTP để nhận tiền ngay. Nên xử lý thế nào?",
      ["Không gửi mã, xác minh bằng kênh liên hệ đã biết của nhà tài trợ","Gửi mã nếu ảnh đại diện đúng","Gửi mã qua tin nhắn riêng để bảo mật","Chỉ gửi mã khi người yêu cầu biết đúng tên sự kiện"],
      "Mã OTP dùng để xác nhận thao tác của chủ tài khoản. Tên, ảnh và thông tin sự kiện đều có thể bị sao chép."),
    ()=>choice("ethics",context+"nhận thư báo tài khoản sắp bị khóa với liên kết yêu cầu đăng nhập. Cách kiểm tra nào giảm nguy cơ nhập mật khẩu vào trang giả?",
      ["Tự mở ứng dụng chính thức để xem thông báo tài khoản","Bấm liên kết nếu thấy biểu tượng ổ khóa","Đăng nhập thử bằng tài khoản của bạn cùng nhóm","Tin ngay nếu thư không có lỗi chính tả"],
      "Kênh chính thức đã biết tránh phụ thuộc đường dẫn do người gửi cung cấp. Kết nối mã hóa không bảo đảm uy tín của trang."),
    ()=>choice("ethics",context+"thấy bài đăng lan truyền lịch hoãn sự kiện, kèm ảnh chụp một thông báo không rõ nguồn. Nên làm gì trước khi chia sẻ?",
      ["Đối chiếu với thông báo gốc trên kênh chính thức, kiểm tra ngày và phạm vi áp dụng","Tin vì bài đăng có nhiều lượt chia sẻ","Chuyển tiếp ngay và ghi thêm chữ có thể","Tin vì ảnh có biểu trưng quen thuộc"],
      "Ảnh chụp có thể bị sửa hoặc lấy từ một năm khác. Nguồn gốc, thời điểm và ngữ cảnh cần được xác minh."),
    ()=>choice("ethics",context+"nhận cuộc gọi video giống giọng và khuôn mặt của trưởng nhóm, yêu cầu chuyển tiền đến tài khoản mới. Bước xác minh nào đáng tin cậy hơn?",
      ["Tạm dừng và gọi lại số đã lưu của trưởng nhóm để đối chiếu yêu cầu","Chỉ dựa vào hình ảnh trong video","Nhắn lại chính tài khoản vừa gọi để xin xác nhận","Tin nếu người gọi nói đúng tên các thành viên"],
      "Hình và tiếng có thể bị giả mạo. Liên hệ qua kênh độc lập đã biết giúp kiểm tra người yêu cầu."),
    ()=>choice("ethics",context+"phát hiện mật khẩu quản lý sự kiện trùng với mật khẩu đã bị lộ ở dịch vụ khác. Nên ưu tiên biện pháp nào?",
      ["Đổi mật khẩu riêng cho từng dịch vụ liên quan và thu hồi phiên đăng nhập đáng ngờ","Chỉ thay ảnh đại diện","Giữ nguyên vì hai dịch vụ có tên khác nhau","Chỉ đổi địa chỉ thư liên hệ"],
      "Dùng chung mật khẩu làm tăng rủi ro liên đới. Cần vô hiệu hóa thông tin đăng nhập đã lộ và kiểm tra phiên truy cập."),
    ()=>choice("ethics",context+"chuẩn bị cài ứng dụng đếm ngược chỉ cần hiển thị thời gian. Ứng dụng yêu cầu truy cập danh bạ và micro. Lựa chọn nào hạn chế thu thập dữ liệu không cần thiết?",
      ["Từ chối quyền không liên quan, chọn ứng dụng phù hợp nếu cần","Cấp mọi quyền để tránh hiện thông báo","Chỉ tắt âm lượng rồi cấp quyền micro","Đổi tên danh bạ rồi cấp quyền truy cập"],
      "Chức năng đếm ngược không cần dữ liệu danh bạ hay âm thanh. Tắt âm lượng loa không vô hiệu hóa quyền ghi âm."),
  ])[Math.floor(i/8)]();
  if(i%4===0)return [privacy,rights,security];
  if(i%4===1)return [privacy,security,permission];
  if(i%4===2)return [security,rights,permission];
  return [privacy,rights,permission];
}

function common(i:number){
  const [event]=projects[i%8];
  const [kind,label]=sources[(i*3)%8];
  const n=25+i,k=4+i%7,m=n-k;
  const a=i%2===0 ? scenario("data","Tại "+event+", bảng Nhom(id, ten) có "+n+" hàng, id là khóa chính. Bảng DangKy(ma, idNhom) có "+(2*m)+" hàng, ma là khóa chính, idNhom là khóa ngoại bắt buộc tham chiếu Nhom.id. Có "+k+" nhóm chưa có đăng ký.",[
    ["Hai đăng ký khác nhau có thể có cùng idNhom.",true,"Khóa chính của DangKy là ma. Nhiều đăng ký có thể cùng tham chiếu một nhóm."],
    ["SELECT COUNT(DISTINCT idNhom) FROM DangKy trả về "+(i%3?n:m)+".",i%3===0,"Có "+n+" − "+k+" = "+m+" mã nhóm xuất hiện trong DangKy."],
    ["Mỗi nhóm có đăng ký chắc chắn có đúng hai đăng ký.",false,"Trung bình là hai nhưng có thể có nhóm chỉ một đăng ký và nhóm khác ba đăng ký."],
    ["Nối trong hai bảng theo Nhom.id = DangKy.idNhom cho "+(i%6===2?n:2*m)+" hàng.",i%6!==2,"Mỗi đăng ký khớp đúng một nhóm, nên kết quả có "+(2*m)+" hàng."],
  ],Math.floor(i/2)) : scenario("network","Ban tổ chức "+event+" truyền "+k+" tệp, mỗi tệp "+n+" MB, qua một đường truyền chung 8 Mbit/s. Xét trường hợp lý tưởng dùng hết băng thông, bỏ qua phần phụ trội, 1 MB = 8 Mbit.",[
    ["Dung lượng cả bộ tệp bằng "+(n*k)+" Mbit.",false,"Bộ tệp có "+(n*k)+" MB, tức "+(8*n*k)+" Mbit."],
    ["Truyền tuần tự toàn bộ tệp mất "+(n*k)+" giây.",true,"Ở tốc độ 1 MB/s, thời gian tính bằng giây bằng tổng số MB."],
    ["Nếu truyền đồng thời, mỗi tệp đều có thể dùng trọn 8 Mbit/s trong suốt quá trình.",false,"Các luồng phải chia sẻ giới hạn 8 Mbit/s của đường truyền chung."],
    ["Để truyền cả bộ trong "+n+" giây, tốc độ trung bình cần đạt "+(i%3?8*k:k)+" Mbit/s.",i%3!==0,"Tổng số Mbit chia cho "+n+" giây bằng "+(8*k)+" Mbit/s."],
  ],Math.floor(i/2));
  const b=i%4<2 ? scenario("ai","Mô hình phát hiện mẫu "+kind+" thuộc lớp “"+label+"” trên 100 mẫu độc lập. Có "+n+" mẫu thực sự thuộc lớp này. Mô hình bỏ sót "+k+" mẫu và báo nhầm "+(k+2)+" mẫu khác.",[
    ["Số mẫu được phát hiện đúng trong lớp cần tìm là "+(i%3?m:n)+".",i%3!==0,"Lấy "+n+" mẫu thực tế trừ "+k+" mẫu bị bỏ sót còn "+m+" mẫu."],
    ["Mô hình đánh dấu tổng cộng "+(n+2)+" mẫu.",true,"Cộng "+m+" phát hiện đúng với "+(k+2)+" báo nhầm."],
    ["Tỉ lệ dự đoán đúng trên cả hai lớp là "+(100-k)+"%.",false,"Có cả lỗi bỏ sót và báo nhầm, nên tỉ lệ đúng là "+(100-2*k-2)+"%."],
    ["Chỉ từ kết quả này có thể đảm bảo tỉ lệ đúng y hệt với mọi nguồn dữ liệu mới.",false,"Phân bố dữ liệu mới có thể khác tập đã kiểm tra."],
  ],Math.floor(i/3)) : scenario("ethics","Nhóm phụ trách "+event+" cấp cho "+n+" cộng tác viên quyền xem danh sách liên hệ qua tài khoản cá nhân. Trong số đó "+k+" người đã kết thúc nhiệm vụ và phải mất quyền ngay. Danh sách chỉ dùng để liên lạc nội bộ, cấm sao chép sang thiết bị cá nhân.",[
    ["Sau khi thu hồi đúng quy định, còn "+(i%3?m:n)+" cộng tác viên được xem.",i%3!==0,"Chỉ "+n+" − "+k+" = "+m+" người còn nhiệm vụ được xem."],
    ["Có thể thay quyền từng người bằng liên kết công khai chỉ xem mà vẫn đảm bảo giới hạn người đọc.",false,"Chỉ xem giới hạn thao tác nhưng liên kết công khai không giới hạn đúng đối tượng."],
    ["Thu hồi quyền trên hệ thống đảm bảo xóa cả các bản sao đã bị lưu trái phép trước đó.",false,"Quyền truy cập hiện tại không kiểm soát được bản sao độc lập đã tải về."],
    ["Nếu phát hiện ảnh chụp danh sách bị đăng công khai, cần báo người phụ trách để xử lý và tránh chia sẻ tiếp.",true,"Báo đúng đầu mối và hạn chế lan truyền giúp giảm thiệt hại."],
  ],Math.floor(i/4));
  return [a,b];
}
export function social(n:number):{mc:Choice[];common:Case[]}{
  const i=n-4;
  return {mc:[...intelligence(i),...citizenship(i)],common:common(i)};
}
