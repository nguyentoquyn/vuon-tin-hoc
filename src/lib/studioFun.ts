function sample(topic:string,name:string,input:string,idea:string,code:string,level="Cơ bản"){
  return {topic,name,input,idea,code,level};
}
const art="Vẽ bằng ký tự",game="Trò chơi chữ và số",life="Đời sống",word="Xử lý văn bản";
export const fun=[
sample(art,"Thông phủ tuyết","5","Thêm ngôi sao trên ngọn cây.",`n = int(input())
for i in range(n):
    print(" " * (n-i-1) + "*" * (2*i+1))
print(" " * (n-1) + "|")`),
sample(art,"Biển tên lớp","11 Tin","Thêm một dòng khẩu hiệu vào khung.",`ten = input()
vien = "+" + "-" * (len(ten)+2) + "+"
print(vien)
print("|", ten, "|")
print(vien)`),
sample(art,"Cờ ca rô","6","Đổi kích thước mỗi ô thành hai ký tự.",`n = int(input())
for i in range(n):
    dong = ""
    for j in range(n):
        dong += "#."[(i+j) % 2]
    print(dong)`),
sample(art,"Viên ngọc rỗng","4","Tô kín phần giữa bằng dấu chấm.",`r = int(input())
for y in range(-r, r+1):
    x = r - abs(y)
    giua = "*" if x == 0 else "*" + " " * (2*x-1) + "*"
    print(" " * abs(y) + giua)`,"THPT"),
sample(art,"Thành phố về đêm","3 5 1 4 2","Tạo cửa sổ sáng ở các tầng chẵn.",`nha = list(map(int, input().split()))
for tang in range(max(nha), 0, -1):
    print(" ".join("█" if h >= tang else " " for h in nha))
print("═" * (2*len(nha)-1))`,"THPT"),
sample(art,"Dải sóng âm","1 2 4 2 3 1","Đổi dấu cộng giữa sóng thành số đo.",`for x in input().split():
    n = int(x)
    print(("=" * n + "+" + "=" * n).center(15))`),
sample(art,"Đồng hồ cát","4","Di chuyển một hạt cát từ trên xuống dưới.",`n = int(input())
for i in range(1-n, n):
    print(" " * (n-1-abs(i)) + "o" * (2*abs(i)+1))`),
sample(art,"Mặt trăng pixel","4","Tạo trăng khuyết bằng cách che một hình tròn lệch tâm.",`r = int(input())
for y in range(-r, r+1):
    dong = ""
    for x in range(-r, r+1):
        dong += "██" if x*x+y*y <= r*r else "  "
    print(dong)`,"THPT"),
sample(art,"Mưa chéo","9","Đổi hướng rơi sau mỗi ba dòng.",`n = int(input())
for i in range(n):
    dong = "." * i + "/" + "." * (n-i-1)
    print(dong * 3)`),
sample(art,"Thảm tam giác","8","Đổi phép AND bit sang XOR rồi tìm quy luật mới.",`n = int(input())
for i in range(n):
    dong = ""
    for j in range(n):
        dong += "▲ " if (i & j) == 0 else "  "
    print(dong)`,"THPT"),
sample(game,"Đoán số bí mật","20 50 42","Tính điểm theo số lượt còn lại.",`bi_mat = 42
for x in input().split():
    so = int(x)
    if so == bi_mat:
        print("Đúng rồi!")
        break
    print("Cao hơn" if so < bi_mat else "Thấp hơn")
else:
    print("Thử lại nhé!")`),
sample(game,"Oẳn tù tì","kéo búa","Tổ chức trận đấu ba lượt.",`a, b = input().split()
thang = {"kéo":"bao", "bao":"búa", "búa":"kéo"}
if a == b:
    print("Hòa")
elif thang[a] == b:
    print("Bạn A thắng")
else:
    print("Bạn B thắng")`),
sample(game,"Đường hầm kho báu","trái\nđỏ","Thêm lối đi bí mật bên phải.",`huong = input()
cua = input()
if huong == "trái":
    if cua == "đỏ":
        print("Tìm thấy rương vàng!")
    else:
        print("Một căn phòng trống")
else:
    print("Trở lại cửa hang")`),
sample(game,"Robot nhặt sao","RRULU","Thêm chướng ngại vật tại ô (1, 1).",`x = y = 0
sao = {(1,0), (2,1), (1,2)}
buoc = {"R":(1,0), "L":(-1,0), "U":(0,1), "D":(0,-1)}
for lenh in input():
    dx, dy = buoc[lenh]
    x, y = x+dx, y+dy
    sao.discard((x,y))
    print(x, y, "Còn", len(sao), "sao")`,"THPT"),
sample(game,"Giải cứu mật thư","aion","Giới hạn số lần đoán sai.",`tu = "algorithm"
da_doan = set()
for c in input():
    da_doan.add(c)
    print(" ".join(x if x in da_doan else "_" for x in tu))
print("Thắng!" if set(tu) <= da_doan else "Còn thiếu chữ")`,"THPT"),
sample(game,"Nối tiếng","hoa hồng\nhồng trà\ntrà sữa","Phát hiện cụm từ bị lặp lại.",`cuoi = ""
for i in range(3):
    cum = input().lower().split()
    if cuoi and cum[0] != cuoi:
        print("Đứt chuỗi ở lượt", i+1)
        break
    cuoi = cum[-1]
else:
    print("Nối tiếp bằng", cuoi)`),
sample(game,"Săn bộ ba","2 2 2 1 1 5 5 5","Thưởng thêm điểm nếu có bốn số liên tiếp giống nhau.",`truoc = ""
dem = diem = 0
for x in input().split():
    dem = dem+1 if x == truoc else 1
    if dem == 3:
        diem += 10
    truoc = x
print("Điểm", diem)`),
sample(game,"Trận đấu nhịp điệu","LLRUD\nLRRUD","Thêm điểm thưởng khi đúng ba nhịp liên tục.",`mau = input()
choi = input()
diem = 0
for i, phim in enumerate(mau):
    if i < len(choi) and choi[i] == phim:
        diem += 2
    else:
        diem -= 1
    print("Nhịp", i+1, "Điểm", diem)`),
sample(game,"Két số bốn chữ","1234\n4211","Cho phép nhập nhiều lần thử đến khi mở két.",`ma = input()
thu = input()
dung = sum(a == b for a,b in zip(ma, thu))
chung = 0
for c in sorted(set(ma)):
    chung += min(ma.count(c), thu.count(c))
print("Đúng vị trí", dung)
print("Đúng số sai vị trí", chung-dung)`,"THPT"),
sample(game,"Bàn cờ X O","XOO\nOX.\n..X","Cho phép người chơi nhập nước đi vào ô trống.",`a = [input() for _ in range(3)]
duong = a + ["".join(cot) for cot in zip(*a)]
duong.append("".join(a[i][i] for i in range(3)))
duong.append("".join(a[i][2-i] for i in range(3)))
for d in duong:
    if d in ("XXX", "OOO"):
        print(d[0], "thắng")
        break
else:
    print("Chơi tiếp" if "." in "".join(a) else "Hòa")`,"THPT"),
sample(life,"Quỹ dã ngoại","1350000 32","Tính lại khi có thêm khoản tài trợ.",`tong, nguoi = map(int, input().split())
moi_ban = (tong + nguoi - 1) // nguoi
print("Mỗi bạn đóng", moi_ban, "đồng")
print("Còn dư", moi_ban*nguoi-tong)`),
sample(life,"Bếp bánh quy","12 30","Thêm nguyên liệu và in danh sách mua sắm.",`goc, moi = map(int, input().split())
for mon, gam in [("Bột",180), ("Bơ",80), ("Đường",50)]:
    print(mon, round(gam*moi/goc, 1), "g")`),
sample(life,"Chuông tan học","7 15 5","Cho giờ ra chơi sau tiết hai dài hơn 10 phút.",`gio, phut, tiet = map(int, input().split())
moc = gio*60 + phut
for i in range(tiet):
    moc += 45
    print(f"Tiết {i+1} kết thúc {moc//60:02}:{moc%60:02}")
    moc += 5`),
sample(life,"Kế hoạch mua sách","180000 30000 12000","Mỗi chủ nhật tiết kiệm gấp đôi.",`gia, co, moi_ngay = map(int, input().split())
thieu = max(0, gia-co)
ngay = (thieu+moi_ngay-1)//moi_ngay
print("Số ngày cần thêm", ngay)`),
sample(life,"Thống kê bước chân","5200 7100 8300 4000 8900 9000 6200","Tìm chuỗi ngày đạt mục tiêu dài nhất.",`buoc = list(map(int, input().split()))
print("Trung bình", round(sum(buoc)/len(buoc)))
print("Số ngày đạt mốc", sum(x >= 7000 for x in buoc))
print("Ngày kỷ lục", buoc.index(max(buoc))+1)`),
sample(life,"Lịch trực nhật","An Bảo Chi Duy Hà\n2","Ghép hai bạn trực cùng một ngày.",`lop = input().split()
tuan = int(input())
for i in range(5):
    vi_tri = ((tuan-1)*5+i) % len(lop)
    print("Thứ", i+2, lop[vi_tri])`),
sample(life,"Quầy nước giờ ra chơi","trà sữa trà cam trà","Giảm giá khi mua từ ba cốc cùng loại.",`gia = {"trà":8, "sữa":10, "cam":15}
tong = 0
for mon in input().split():
    if mon in gia:
        tong += gia[mon]
    else:
        print("Hết món", mon)
print("Tổng", tong, "nghìn đồng")`),
sample(life,"Hẹn chuyến xe buýt","7 43\n6 0\n15","Thêm giờ kết thúc phục vụ.",`def phut():
    h, m = map(int, input().split())
    return h*60 + m

den = phut()
dau = phut()
cach = int(input())
luot = max(0, (den-dau+cach-1)//cach)
xe = dau + luot*cach
print("Chờ", xe-den, "phút")
print(f"{xe//60:02}:{xe%60:02}")`,"THPT"),
sample(life,"Thư viện lớp","-Tin +Toán +Tin -Văn","Ghi tên bạn đang mượn từng cuốn.",`ke = {"Tin", "Văn"}
for lenh in input().split():
    sach = lenh[1:]
    if lenh[0] == "+":
        ke.add(sach)
    elif sach in ke:
        ke.remove(sach)
    else:
        print("Chưa có", sach)
print("Còn trên kệ", *sorted(ke))`,"THPT"),
sample(life,"Bình chọn địa điểm","biển núi biển hồ núi","Thêm vòng bỏ phiếu phụ nếu đồng hạng.",`phieu = {}
for noi in input().split():
    phieu[noi] = phieu.get(noi, 0) + 1
cao = max(phieu.values())
for noi, so in phieu.items():
    if so == cao:
        print(noi, so, "phiếu")`,"THPT"),
sample(word,"Chữ ký viết tắt","nguyễn   minh anh","Thử giữ nguyên tên cuối cùng.",`ten = input().split()
tat = ""
for tu in ten:
    tat += tu[0].upper()
print(tat)`),
sample(word,"Gương soi câu chữ","Never odd or even","Hiển thị cặp ký tự đầu tiên không đối xứng.",`s = input().lower()
gon = "".join(c for c in s if c.isalnum())
print(gon[::-1])
print("Đối xứng" if gon == gon[::-1] else "Chưa đối xứng")`),
sample(word,"Biên tập dấu câu","Bíp ,chào bạn !Học nhé ?","Giữ nguyên các số thập phân.",`s = input()
for dau in ",.!?":
    s = s.replace(dau, dau + " ")
s = " ".join(s.split())
for dau in ",.!?":
    s = s.replace(" " + dau, dau)
print(s)`),
sample(word,"Bảng đếm từ khóa","mưa rơi mưa rơi trên lá","Chỉ in ba từ xuất hiện nhiều nhất.",`dem = {}
for tu in input().lower().split():
    dem[tu] = dem.get(tu, 0) + 1
for tu in sorted(dem, key=dem.get, reverse=True):
    print(tu, "*" * dem[tu])`,"THPT"),
sample(word,"Nén dải màu","RRRBBGGGGYY","Viết chương trình giải nén chuỗi màu.",`s = input()
i = 0
nen = ""
while i < len(s):
    j = i+1
    while j < len(s) and s[j] == s[i]:
        j += 1
    nen += s[i] + str(j-i)
    i = j
print(nen)`,"THPT"),
sample(word,"Máy tạo hashtag","  ngày hội   tin học ","Loại bỏ dấu câu trước khi tạo hashtag.",`tu = input().split()
nhan = "#" + "".join(x.capitalize() for x in tu)
print(nhan, len(nhan), "ký tự")`),
sample(word,"Vòng xoay chữ cái","BIP XYZ\n3","Dùng số âm để đảo ngược phép dịch.",`s = input().upper()
k = int(input())
bang = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
moi = ""
for c in s:
    if c in bang:
        c = bang[(bang.index(c)+k)%26]
    moi += c
print(moi)`),
sample(word,"Tìm cặp đảo chữ","listen silent tin nit garden","In thêm số nhóm tìm được.",`nhom = {}
for tu in input().split():
    khoa = "".join(sorted(tu))
    nhom.setdefault(khoa, []).append(tu)
for day in nhom.values():
    if len(day) > 1:
        print(*day)`,"THPT"),
sample(word,"Bảng tin tự xuống dòng","12\nMỗi ngày học một điều mới cùng Bíp","Căn giữa từng dòng sau khi ngắt.",`rong = int(input())
dong = ""
for tu in input().split():
    if dong and len(dong)+1+len(tu) > rong:
        print(dong)
        dong = ""
    dong = (dong + " " + tu).strip()
print(dong)`,"THPT"),
sample(word,"Thơ giấu tên","Bầu trời xanh\nÍt mây trắng\nPhố đón nắng","Thay chữ đầu dòng bằng chữ cuối dòng.",`ten = ""
for i in range(3):
    dong = input().strip()
    ten += dong[:1].upper()
print("Lời nhắn", ten)`)
];
