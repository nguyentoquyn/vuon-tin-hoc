type Step = {title:string,task:string,hint:string,tests:[string,string][],solution:string};
export type Workshop = {id:string,name:string,level:string,goal:string,starter:string,extension:string,steps:Step[]};

type Stage = [title:string, task:string, hint:string, code:string, outputs:[string,string,string]];
function project(id:string,name:string,level:string,goal:string,extension:string,read:string,
  inputs:[string,string,string],stages:[Stage,Stage,Stage]):Workshop {
  let solution=read;
  const steps=stages.map(([title,task,hint,code,outputs]):Step=>{
    solution+="\n"+code;
    const tests=inputs.map((value,i):[string,string]=>[value,outputs[i]]);
    return {title,task,hint,solution,tests};
  });
  return {id,name,level,goal,extension,starter:read+"\n# Viết tiếp tại đây\n",steps};
}

// Each stage appends output to the previous stage. Tests use the same three inputs throughout.
export const workshops:Workshop[]=[
  project("piggy","Ống heo mơ ước","Cơ bản",
    "Theo dõi tiền mua sách. Nhập một dòng gồm mục tiêu dương, số tiền ban đầu và tiền vừa thêm, đều tính bằng nghìn đồng.",
    "Nhập thêm số tiền tiết kiệm mỗi tuần và dự đoán khi nào bạn mua được sách.",
    "muc, cu, them = map(int, input().split())",
    ["100 35 15","80 60 20","50 45 15"],[
      ["Đếm tiền","In tổng số tiền hiện có.","Cộng tiền cũ với tiền mới.","tong = cu + them\nprint(tong)",["50","80","60"]],
      ["Còn thiếu bao nhiêu?","Giữ dòng đầu. Dòng hai in số tiền còn thiếu, tối thiểu bằng 0.","Dùng max để chặn kết quả âm.","thieu = max(0, muc - tong)\nprint(thieu)",["50\n50","80\n0","60\n0"]],
      ["Báo tin","Thêm dòng ba in ĐỦ nếu đã đạt mục tiêu, nếu chưa thì in GÓP TIẾP.","Kiểm tra số tiền còn thiếu có bằng 0 không.",'print("ĐỦ" if thieu == 0 else "GÓP TIẾP")',["50\n50\nGÓP TIẾP","80\n0\nĐỦ","60\n0\nĐỦ"]]
    ]),
  project("clock","Chuông hẹn học","Cơ bản",
    "Tính giờ nghỉ. Nhập giờ bắt đầu, phút bắt đầu và thời lượng học theo phút trên một dòng, dùng đồng hồ 24 giờ.",
    "Thêm một khoảng nghỉ 5 phút và in giờ bắt đầu phiên kế tiếp.",
    "gio, phut, hoc = map(int, input().split())",
    ["8 5 40","23 50 15","12 30 90"],[
      ["Quy về phút","In tổng số phút từ 0 giờ ngày bắt đầu đến khi học xong.","Mỗi giờ có 60 phút.","tong = gio * 60 + phut + hoc\nprint(tong)",["525","1445","840"]],
      ["Qua nửa đêm","Thêm dòng hai in số ngày trọn vẹn đã qua tính từ mốc 0 giờ.","Một ngày có 1440 phút.","print(tong // 1440)",["525\n0","1445\n1","840\n0"]],
      ["Mặt đồng hồ","Thêm dòng ba in giờ kết thúc dạng HH:MM, mỗi phần đủ hai chữ số.","Lấy giờ theo mô đun 24 và định dạng số với :02d.",'h = tong // 60 % 24\nm = tong % 60\nprint(f"{h:02d}:{m:02d}")',["525\n0\n08:45","1445\n1\n00:05","840\n0\n14:00"]]
    ]),
  project("poster","Biển tên câu lạc bộ","Cơ bản",
    "Tạo bản xem trước biển tên. Nhập một dòng văn bản có ít nhất một từ, có thể thừa dấu cách.",
    "Thêm khung sao căn theo chiều dài tên đã chuẩn hóa.",
    "ten = input()",
    ["CLB   Tin hoc","Bip","  Vuon  xanh  "],[
      ["Dọn khoảng trắng","In tên với đúng một dấu cách giữa hai từ, bỏ khoảng trắng ở hai đầu.","Tách từ bằng split rồi ghép bằng join.",'tu = ten.split()\nprint(" ".join(tu))',["CLB Tin hoc","Bip","Vuon xanh"]],
      ["Tên viết tắt","Thêm dòng hai in liền chữ đầu mỗi từ, viết hoa.","Duyệt danh sách từ, dùng chỉ số 0 rồi upper().",'ma = ""\nfor t in tu:\n    ma += t[0].upper()\nprint(ma)',["CLB Tin hoc\nCTH","Bip\nB","Vuon xanh\nVX"]],
      ["Gạch chân","Thêm dòng ba gồm các dấu =, mỗi ký tự viết tắt ứng với một dấu.","Nhân chuỗi với độ dài mã.",'print("=" * len(ma))',["CLB Tin hoc\nCTH\n===","Bip\nB\n=","Vuon xanh\nVX\n=="]]
    ]),
  project("steps","Nhật ký bước chân","THPT",
    "Theo dõi chuỗi ngày vận động. Dòng đầu là mục tiêu bước chân mỗi ngày. Dòng hai là số bước từng ngày, có ít nhất một ngày.",
    "In thêm ngày bắt đầu của chuỗi dài nhất. Nếu hòa, lấy chuỗi sớm nhất.",
    "muc = int(input())\nngay = list(map(int, input().split()))",
    ["5\n6 3 5 7 2","10\n1 2 3","4\n4 4 5"],[
      ["Tổng bước","In tổng số bước của cả kỳ.","Dùng sum với danh sách ngày.","print(sum(ngay))",["23","6","13"]],
      ["Đạt mục tiêu","Thêm dòng hai in số ngày đi được ít nhất bằng mục tiêu.","Mỗi phép so sánh đúng đóng góp 1 khi cộng.","print(sum(x >= muc for x in ngay))",["23\n3","6\n0","13\n3"]],
      ["Kỷ lục liên tiếp","Thêm dòng ba in độ dài chuỗi ngày đạt mục tiêu dài nhất, hoặc 0 nếu chưa đạt.","Đặt lại bộ đếm khi gặp ngày dưới mục tiêu.","dem = best = 0\nfor x in ngay:\n    dem = dem + 1 if x >= muc else 0\n    best = max(best, dem)\nprint(best)",["23\n3\n2","6\n0\n0","13\n3\n3"]]
    ]),
  project("votes","Hòm phiếu dã ngoại","THPT",
    "Đếm phiếu chọn điểm đến. Nhập một dòng gồm các mã địa điểm cách nhau bởi dấu cách. Có ít nhất một phiếu.",
    "Phát hiện mã ngoài danh sách cho phép và in số phiếu không hợp lệ.",
    "phieu = input().split()",
    ["B A B C B","Z A Z A","R"],[
      ["Số ứng viên","In số địa điểm khác nhau.","Dùng từ điển để gộp những mã giống nhau.","dem = {}\nfor ma in phieu:\n    dem[ma] = dem.get(ma, 0) + 1\nprint(len(dem))",["3","2","1"]],
      ["Số phiếu dẫn đầu","Thêm dòng hai in số phiếu lớn nhất mà một địa điểm nhận được.","Tìm max trên các giá trị của từ điển.","cao = max(dem.values())\nprint(cao)",["3\n3","2\n2","1\n1"]],
      ["Công bố kết quả","Thêm dòng ba in mọi mã dẫn đầu theo thứ tự từ điển, cách nhau bằng một dấu cách.","Lọc theo số phiếu cao nhất rồi sắp xếp mã.","top = sorted(ma for ma in dem if dem[ma] == cao)\nprint(*top)",["3\n3\nB","2\n2\nA Z","1\n1\nR"]]
    ]),
  project("bus","Sức chứa xe buýt","THPT",
    "Kiểm tra một chuyến xe ban đầu trống. Dòng một là số chỗ. Dòng hai ghi thay đổi số khách tại mỗi trạm, dương khi lên và âm khi xuống. Số khách luôn không âm.",
    "In thêm số trạm mà xe còn chỗ trống.",
    "cho = int(input())\ntram = list(map(int, input().split()))",
    ["5\n3 4 -3 2","4\n2 2 -4","2\n3 -1 2"],[
      ["Cuối chuyến","In số khách trên xe sau trạm cuối.","Cộng tất cả thay đổi.","print(sum(tram))",["6","0","4"]],
      ["Cao điểm","Thêm dòng hai in lượng khách lớn nhất trên xe trong chuyến.","Theo dõi số khách sau từng trạm rồi lấy max.","so = 0\nlich = []\nfor x in tram:\n    so += x\n    lich.append(so)\nprint(max(lich))",["6\n7","0\n4","4\n4"]],
      ["Cảnh báo","Thêm dòng ba in số thứ tự trạm đầu tiên vượt số chỗ, tính từ 1. In 0 nếu không vượt.","Dùng enumerate bắt đầu từ 1 và dừng khi gặp trạm đầu tiên quá tải.","bao = 0\nfor i, x in enumerate(lich, 1):\n    if x > cho:\n        bao = i\n        break\nprint(bao)",["6\n7\n2","0\n4\n0","4\n4\n1"]]
    ]),
  project("stage","Lịch sân khấu","HSG",
    "Xếp tiết mục không chồng lấn. Dòng đầu ghi số tiết mục dương n. Mỗi dòng tiếp ghi phút bắt đầu và kết thúc. Có thể diễn ngay khi tiết mục trước kết thúc.",
    "Nếu mỗi tiết mục có điểm thưởng riêng, hãy thử tối đa hóa tổng điểm thay cho số tiết mục.",
    "n = int(input())\nlich = [tuple(map(int, input().split())) for _ in range(n)]",
    ["4\n0 5\n1 2\n2 3\n3 5","3\n0 2\n0 3\n1 4","2\n5 7\n0 5"],[
      ["Hạ màn sớm","In thời điểm kết thúc sớm nhất.","Sắp xếp theo thành phần thứ hai của mỗi cặp.","lich.sort(key=lambda cap: cap[1])\nprint(lich[0][1])",["2","2","5"]],
      ["Chọn tiết mục","Thêm dòng hai in số tiết mục tối đa có thể xếp lên một sân khấu. Thời gian bắt đầu không âm.","Duyệt theo giờ kết thúc tăng dần và nhận tiết mục đầu tiên còn phù hợp.","cuoi = dem = 0\nfor a, b in lich:\n    if a >= cuoi:\n        dem += 1\n        cuoi = b\nprint(dem)",["2\n3","2\n1","5\n2"]],
      ["Đặt sân phụ","Thêm dòng ba in số tiết mục phải chuyển sang nơi khác.","Trừ số tiết mục được chọn khỏi tổng số.","print(n - dem)",["2\n3\n1","2\n1\n2","5\n2\n0"]]
    ]),
  project("pack","Ba lô cứu trợ","HSG",
    "Chọn vật phẩm để tối đa hóa điểm hữu ích. Dòng đầu ghi n và tải trọng. Mỗi dòng sau ghi khối lượng và điểm của một món, đều nguyên dương. Mỗi món chỉ có một.",
    "Truy vết để in danh sách vật phẩm trong một phương án tối ưu.",
    "n, tai = map(int, input().split())\ndo = [tuple(map(int, input().split())) for _ in range(n)]",
    ["3 5\n2 4\n3 5\n5 8","2 1\n2 4\n3 6","3 6\n2 4\n3 5\n4 9"],[
      ["Cân hàng","In tổng khối lượng nếu lấy tất cả các món.","Cộng thành phần đầu tiên của mọi cặp.","print(sum(w for w, v in do))",["10","5","9"]],
      ["Chọn một món","Thêm dòng hai in điểm cao nhất khi lấy tối đa một món vừa sức, hoặc 0 nếu không có.","Lọc theo khối lượng rồi dùng max với default=0.","print(max((v for w, v in do if w <= tai), default=0))",["10\n8","5\n0","9\n9"]],
      ["Phối hợp vật phẩm","Thêm dòng ba in điểm tối đa khi chọn nhiều món trong tải trọng cho phép.","Dùng quy hoạch động theo sức chứa. Duyệt sức chứa giảm dần để không dùng một món hai lần.","dp = [0] * (tai + 1)\nfor w, v in do:\n    for c in range(tai, w-1, -1):\n        dp[c] = max(dp[c], dp[c-w] + v)\nprint(dp[tai])",["10\n8\n9","5\n0\n0","9\n9\n13"]]
    ])
];
