const project = (topic:string) => (name:string,level:string,input:string,idea:string,code:string) =>
  ({name,level,topic,input,idea,code});
const math = project("Toán khám phá");
const data = project("Phân tích dữ liệu");
const lab = project("Mô phỏng khoa học");
const money = project("Quản lý chi tiêu");

export const science = [
  math("Thợ lát gạch vuông","Cơ bản","18 24","In thêm số viên gạch vuông lớn nhất cần dùng.",`a, b = map(int, input().split())
while b:
    a, b = b, a % b
print("Cạnh viên gạch:", a)`),
  math("Bộ ba vuông","Cơ bản","13 5 12","Thử phân biệt cả tam giác nhọn và tù.",`a, b, c = sorted(map(int, input().split()))
vuong = a > 0 and a*a + b*b == c*c
print("Tam giác vuông" if vuong else "Không vuông")`),
  math("Bậc thang Collatz","THPT","13","Ghi lại giá trị lớn nhất trên đường đi.",`n = int(input())
for buoc in range(40):
    print(n, end=" ")
    if n == 1:
        break
    n = n // 2 if n % 2 == 0 else 3*n + 1`),
  math("Sàng tìm sao nguyên tố","THPT","30","Tìm các cặp nguyên tố cách nhau đúng 2.",`n = int(input())
sang = [True] * (n + 1)
for p in range(2, n + 1):
    if sang[p]:
        print(p, end=" ")
        for boi in range(p*p, n + 1, p):
            sang[boi] = False`),
  math("Kim tự tháp Pascal","THPT","6","Đổi số lẻ thành dấu sao và số chẵn thành khoảng trống.",`hang = [1]
for i in range(int(input())):
    print(*hang)
    hang = [1] + [a+b for a, b in zip(hang, hang[1:])] + [1]`),
  math("Đo sân bằng tọa độ","HSG","0 0\n4 0\n5 3\n1 4","Đổi tọa độ để đo một hình thang.",`# Nhập bốn đỉnh theo thứ tự quanh sân
dinh = [tuple(map(int, input().split())) for _ in range(4)]
tong = 0
for (x, y), (u, v) in zip(dinh, dinh[1:] + dinh[:1]):
    tong += x*v - y*u
print("Diện tích:", abs(tong) / 2)`),
  math("Đồng hồ lũy thừa","HSG","7 123 12","Đổi môđun thành 24 để dùng mặt đồng hồ 24 giờ.",`a, n, m = map(int, input().split())
kq = 1 % m
while n > 0:
    if n % 2:
        kq = kq * a % m
    a = a * a % m
    n //= 2
print(kq)`),
  math("Phân số Ai Cập","HSG","5 6","Thử tách 4/13 rồi kiểm tra tổng các phân số đơn vị.",`# Dùng phân số dương nhỏ hơn 1
a, b = map(int, input().split())
phan = []
while a:
    d = (b + a - 1) // a
    phan.append("1/" + str(d))
    a, b = a*d - b, b*d
print(" + ".join(phan))`),
  math("Nghịch đảo trên vòng số","ICPC","17 43","Thử hai số có ước chung lớn hơn 1.",`a, m = map(int, input().split())
b = m
x, y = 1, 0
while b:
    q = a // b
    a, b = b, a - q*b
    x, y = y, x - q*y
print(x % m if a == 1 else "Không có nghịch đảo")`),
  math("Bàn cờ và các ô chữ nhật","THPT","3 4","Đếm riêng số hình vuông có thể chọn.",`m, n = map(int, input().split())
# Chọn hai đường ngang và hai đường dọc
ngang = m * (m + 1) // 2
doc = n * (n + 1) // 2
print("Hình chữ nhật:", ngang * doc)`),

  data("Nhật ký mưa","Cơ bản","0 2 7 0 4 1 0","Đếm thêm ngày mưa trên 3 mm.",`mua = list(map(int, input().split()))
print("Tổng lượng mưa:", sum(mua), "mm")
print("Ngày khô:", mua.count(0))`),
  data("Bình chọn câu lạc bộ","Cơ bản","Cờ Vẽ Cờ Nhạc Vẽ Cờ","In những lựa chọn cùng đứng đầu.",`phieu = input().split()
for ten in sorted(set(phieu)):
    print(ten, "█" * phieu.count(ten))`),
  data("Trung vị điểm thi","THPT","6 4 8 10 7 9","So sánh trung vị với trung bình khi thêm một điểm 0.",`a = sorted(map(int, input().split()))
n = len(a)
print("Trung vị:", (a[(n-1)//2] + a[n//2]) / 2)`),
  data("Làm mượt cảm biến","THPT","10 12 32 14 13 15","Đổi cửa sổ từ ba sang bốn lần đo.",`a = list(map(int, input().split()))
k = 3
for i in range(k, len(a)+1):
    print(round(sum(a[i-k:i]) / k, 2))`),
  data("Chuỗi ngày đọc sách","THPT","15 0 20 21 30 0 12","Ghi thêm ngày kết thúc chuỗi dài nhất.",`lien_tiep = ky_luc = 0
for phut in map(int, input().split()):
    lien_tiep = lien_tiep + 1 if phut >= 15 else 0
    ky_luc = max(ky_luc, lien_tiep)
print("Chuỗi đạt 15 phút:", ky_luc)`),
  data("Khôi phục dữ liệu trống","THPT","2 ? ? 8 6 ? 4","Thêm dấu hỏi và quan sát khoảng cách giữa các điểm nội suy.",`# Hai đầu dãy phải có số
a = input().split()
truoc = 0
for i in range(1, len(a)):
    if a[i] == "?":
        continue
    x, y = float(a[truoc]), float(a[i])
    for j in range(truoc+1, i):
        a[j] = str(round(x + (y-x)*(j-truoc)/(i-truoc), 2))
    truoc = i
print(*a)`),
  data("Xếp hạng đồng điểm","THPT","7 9 7 5 9 8","Đổi sang kiểu xếp hạng có bỏ bậc sau đồng điểm.",`diem = list(map(int, input().split()))
muc = sorted(set(diem), reverse=True)
hang = {x:i for i, x in enumerate(muc, 1)}
print(*(hang[x] for x in diem))`),
  data("Tìm điểm bất thường","HSG","8 10 9 42 11 9 10","Thay ngưỡng ba lần độ lệch tuyệt đối trung vị.",`def trung_vi(a):
    b = sorted(a)
    n = len(b)
    return (b[n//2] + b[(n-1)//2])/2

a = list(map(int, input().split()))
m = trung_vi(a)
lech = trung_vi([abs(x-m) for x in a])
print("Cần kiểm tra:", [x for x in a if abs(x-m) > 3*lech])`),
  data("Dự báo lượt ghé thư viện","HSG","24 26 25 28 29","Đổi dữ liệu rồi so với dự báo bằng trung bình.",`# Khớp đường thẳng với ít nhất hai ngày
y = list(map(int, input().split()))
n = len(y)
x0 = (n-1)/2
y0 = sum(y)/n
tu = sum((i-x0)*(v-y0) for i, v in enumerate(y))
mau = sum((i-x0)**2 for i in range(n))
print("Ngày tiếp theo:", round(y0 + tu/mau*(n-x0)))`),
  data("Đỉnh tải trượt","ICPC","4 1 6 2 7 3 5","Tìm đáy tải bằng cách đảo chiều phép so sánh.",`from collections import deque
a = list(map(int, input().split()))
q = deque()
k = 3
for i, v in enumerate(a):
    while q and q[0] <= i-k:
        q.popleft()
    while q and a[q[-1]] <= v:
        q.pop()
    q.append(i)
    if i >= k-1:
        print(a[q[0]], end=" ")`),

  lab("Bóng nắng trên sân","Cơ bản","150 100 360","Ước lượng chiều cao cột cờ từ bóng của chính bạn.",`# Cùng thời điểm, mọi độ dài tính bằng cm
cao, bong, bong_cot = map(float, input().split())
print("Cột cờ cao", round(cao * bong_cot / bong, 1), "cm")`),
  lab("Tiếng vọng trong hang","Cơ bản","0.8","Đổi tốc độ âm để thử mô hình dưới nước.",`giay = float(input())
van_toc = 343
print("Khoảng cách:", round(van_toc * giay / 2, 2), "m")`),
  lab("Tách trà nguội dần","THPT","90 25","Thử thay đổi tỉ lệ mất nhiệt mỗi phút.",`tra, phong = map(float, input().split())
for phut in range(11):
    print(phut, round(tra, 1), "°C")
    tra += (phong - tra) * 0.12`),
  lab("Hành trình giọt nước","THPT","18 3 5 0 6","Thêm ngày mưa để tính lượng nước tràn bể.",`be = 10
tran = 0
for mua in map(int, input().split()):
    be += mua
    tran += max(0, be - 25)
    be = max(0, min(be, 25) - 4)
    print("Cuối ngày:", be)
print("Tràn:", tran)`),
  lab("Con lắc nhỏ","THPT","0.25 1 4","So sánh chu kỳ khi đổi gia tốc trọng trường.",`from math import pi, sqrt
for dai in map(float, input().split()):
    chu_ky = 2*pi*sqrt(dai/9.81)
    print(dai, "m →", round(chu_ky, 2), "s")`),
  lab("Quần thể trong ao","THPT","12 100","Thử thay đổi sức chứa và quan sát tốc độ tăng.",`ca, suc_chua = map(float, input().split())
for thang in range(13):
    print(thang, round(ca))
    ca += 0.4 * ca * (1 - ca/suc_chua)`),
  lab("Ánh sáng qua kính màu","THPT","80 60 90","Tính số lớp kính giống nhau để ánh sáng còn dưới 10%.",`cuong_do = 100
for ti_le in map(float, input().split()):
    cuong_do *= ti_le / 100
    print("Còn", round(cuong_do, 2), "%")`),
  lab("Nhiệt lan trên thanh kim loại","HSG","0 0 100 0 0","Thay nhiệt độ cố định ở hai đầu thanh.",`a = list(map(float, input().split()))
for t in range(5):
    b = a.copy()
    for i in range(1, len(a)-1):
        b[i] += 0.25 * (a[i-1] + a[i+1] - 2*a[i])
    a = b
    print([round(x, 1) for x in a])`),
  lab("Giao thoa hai sóng","HSG","90","Đổi độ lệch pha thành 180° để thấy hai sóng triệt tiêu.",`from math import sin, radians
pha = int(input())
for goc in range(0, 361, 30):
    y = sin(radians(goc)) + sin(radians(goc + pha))
    print(" " * round(12 + 6*y) + "●")`),
  lab("Ước lượng diện tích hồ","HSG","2 3 5 4 1","Giảm khoảng cách giữa các lát cắt để thử phép tích phân hình thang.",`# Bề rộng theo mét, các lát cắt cách nhau 5 m
rong = list(map(float, input().split()))
buoc = 5
dien_tich = 0
for a, b in zip(rong, rong[1:]):
    dien_tich += (a+b) * buoc / 2
print(dien_tich, "m²")`),

  money("Ống heo mơ ước","Cơ bản","120 500 35","Tính ngày đạt mục tiêu nếu mỗi tuần tiết kiệm thêm 10 nghìn.",`# Đơn vị nghìn đồng
co, dich, moi_ngay = map(int, input().split())
thieu = max(0, dich - co)
print("Số ngày:", (thieu + moi_ngay - 1) // moi_ngay)`),
  money("Chia quỹ dã ngoại","Cơ bản","257000 6","Kiểm tra tổng sau khi chia luôn phần dư.",`tong, nguoi = map(int, input().split())
chung, du = divmod(tong, nguoi)
for i in range(nguoi):
    print("Bạn", i+1, chung + int(i < du), "đồng")`),
  money("Giỏ hàng hội sách","Cơ bản","20 2\n35 1\n12 3","Thêm phí bọc sách theo tổng số cuốn.",`tong = 0
for i in range(3):
    gia, so = map(int, input().split())
    tong += gia * so
print("Tổng:", tong, "nghìn đồng")`),
  money("Chọn phiếu ưu đãi","THPT","180000","Tìm giá trị đơn hàng nhỏ nhất làm hai phiếu ngang nhau.",`gia = int(input())
a = min(gia, 20000)
b = min(gia * 15 // 100, 40000)
print("Giảm cố định:", a)
print("Giảm theo tỉ lệ:", b)
print("Trả ít nhất:", gia - max(a, b))`),
  money("Giá vé theo nhóm","THPT","23","So sánh tổng tiền với cách giảm giá cho toàn bộ nhóm.",`n = int(input())
# 10 vé đầu 30 nghìn, 10 vé sau 25, còn lại 20
tong = 0
for muc, gia in [(10, 30), (10, 25), (n, 20)]:
    ve = min(n, muc)
    tong += ve * gia
    n -= ve
print(tong, "nghìn đồng")`),
  money("Sổ quỹ lớp","THPT","100 -40 -35 -30 50","Tính số tiền đầu kỳ nhỏ nhất để quỹ luôn không âm.",`quy = 0
for ngay, tien in enumerate(map(int, input().split()), 1):
    quy += tien
    if quy < 0:
        print("Thiếu vào ngày", ngay, -quy)
print("Cuối kỳ:", quy)`),
  money("Gian hàng hòa vốn","THPT","200 8 13","Tính thêm số sản phẩm để lãi 100 nghìn.",`# Chi phí cố định, giá vốn mỗi món, giá bán
phi, von, ban = map(int, input().split())
lai = ban - von
if lai > 0:
    print("Cần bán:", (phi + lai - 1) // lai)
else:
    print("Không bù được chi phí cố định dương")`),
  money("Lịch mua vé xe buýt","HSG","1 2 4 5 9 10 11","Thêm vé 7 ngày và tìm phương án rẻ nhất.",`ngay = set(map(int, input().split()))
# Vé một ngày 8 nghìn, ba ngày 17 nghìn
dp = [0]
for i in range(1, max(ngay)+1):
    phi = dp[-1]
    if i in ngay:
        phi = min(phi + 8, dp[max(0, i-3)] + 17)
    dp.append(phi)
print("Chi tối thiểu:", dp[-1])`),
  money("Gói đồ dùng học tập","HSG","12\n4 5 7 3\n6 7 9 4","Ghi lại cả danh sách món được chọn.",`quy = int(input())
gia = list(map(int, input().split()))
diem = list(map(int, input().split()))
dp = [0] * (quy + 1)
for g, d in zip(gia, diem):
    for j in range(quy, g-1, -1):
        dp[j] = max(dp[j], dp[j-g] + d)
print("Điểm hữu ích:", dp[quy])`),
  money("Cân bằng chi nhóm","HSG","15 23 8 14","In tên hai nhóm sau khi tìm được độ lệch nhỏ nhất.",`chi = list(map(int, input().split()))
tong = sum(chi)
co_the = {0}
for x in chi:
    co_the |= {v+x for v in co_the}
gan = min(co_the, key=lambda v: (abs(tong-2*v), v))
print("Hai phần:", gan, tong-gan)`),
];
