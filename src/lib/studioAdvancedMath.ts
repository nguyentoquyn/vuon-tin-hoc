type Level="THPT"|"HSG"|"ICPC";
function group(topic:string){
  return (level:Level,name:string,input:string,idea:string,code:string)=>({
    topic,level,name,input,idea,code:code.replace(/^([a-zA-Z, ]+) = nums$/gm,"$1 = map(int, input().split())")
  });
}
const geo=group("Hình học tính toán"), mod=group("Số học mô đun"), comb=group("Tổ hợp"), mat=group("Ma trận");
export const advancedMath=[
geo("THPT","Robot rẽ hướng","0 0 3 2 4 5","Đổi thứ tự hai điểm cuối để đảo hướng.",`a,b,c,d,x,y = nums
cross = (c-a)*(y-b)-(d-b)*(x-a)
print("Trái" if cross>0 else "Phải" if cross<0 else "Thẳng")`),
geo("THPT","Cọc mốc trên lối đi","1 1 9 7","In cả tọa độ từng cọc nguyên trên đoạn.",`from math import gcd
x,y,u,v = nums
print("Số cọc kể cả hai đầu:",gcd(abs(x-u),abs(y-v))+1)`),
geo("THPT","Hai tấm kính chồng nhau","0 0 6 4\n3 1 8 5","Tính diện tích hợp của hai hình chữ nhật.",`# Góc dưới trái và góc trên phải
a,b,c,d = nums
x,y,u,v = nums
w = max(0,min(c,u)-max(a,x))
h = max(0,min(d,v)-max(b,y))
print("Diện tích chung:", w*h)`),
geo("HSG","Vùng phủ sóng kép","0 0 4 6 0 2","Di chuyển trạm thứ hai để có hai giao điểm.",`x,y,r,u,v,s = nums
d = (x-u)**2+(y-v)**2
if d==0 and r==s:
    print("Trùng nhau")
elif d in [(r+s)**2,(r-s)**2]:
    print("Tiếp xúc")
else:
    print("Số giao điểm:",2 if (r-s)**2<d<(r+s)**2 else 0)`),
geo("HSG","Điểm neo gần nhất","1 4 0 0 5 2","Thử một điểm có hình chiếu nằm ngoài đoạn.",`x,y,a,b,c,d = nums
u,v = c-a,d-b
t = ((x-a)*u+(y-b)*v)/(u*u+v*v) if u or v else 0
t = min(1,max(0,t))
print("Điểm trên đoạn:",a+t*u,b+t*v)`),
geo("HSG","Giao lộ đường thẳng","2 1 5\n1 -1 1","Thử hai đường thẳng song song.",`# Mỗi dòng mô tả ax + by = c
a,b,c = nums
d,e,f = nums
det = a*e-b*d
if det:
    print((c*e-b*f)/det,(a*f-c*d)/det)
else:
    print("Không có giao điểm duy nhất")`),
geo("HSG","Lưới điểm trong tam giác","0 0 8 0 2 5","Kiểm tra bằng cách liệt kê các điểm bên trong.",`from math import gcd
a,b,c,d,x,y = nums
area2 = abs((c-a)*(y-b)-(d-b)*(x-a))
edge = gcd(c-a,d-b)+gcd(x-c,y-d)+gcd(a-x,b-y)
print((area2-edge+2)//2 if area2 else 0)`),
geo("HSG","Trạm xa nhất theo phố","1 2\n4 8\n-2 3\n6 0","Tìm cặp điểm tạo nên khoảng cách lớn nhất.",`p = [tuple(map(int,input().split())) for _ in range(4)]
best = 0
for sign in [-1,1]:
    z = [x+sign*y for x,y in p]
    best = max(best,max(z)-min(z))
print("Khoảng cách Manhattan:",best)`),
geo("ICPC","Hàng rào bao lồi","0 0\n1 1\n0 3\n4 0\n3 3","Giữ cả các cọc thẳng hàng trên cạnh.",`p = sorted(set(tuple(map(int,input().split())) for _ in range(5)))
def half(points):
    h = []
    for x,y in points:
        while len(h)>1:
            (a,b),(c,d) = h[-2:]
            if (c-a)*(y-b)>(d-b)*(x-a):
                break
            h.pop()
        h.append((x,y))
    return h[:-1]
print(half(p)+half(p[::-1]) if len(p)>1 else p)`),
geo("ICPC","Tia dò trong đa giác","3 3","Kiểm tra thêm trường hợp nằm đúng trên cạnh.",`# Chọn điểm ngoài đường biên
x,y = nums
p = [(0,0),(6,0),(4,2),(6,5),(0,5)]
inside = False
for i,(a,b) in enumerate(p):
    c,d = p[i-1]
    if (b>y)!=(d>y) and x<a+(c-a)*(y-b)/(d-b):
        inside = not inside
print("Trong" if inside else "Ngoài")`),
geo("ICPC","Hai tuyến cáp cắt nhau","0 0 4 3\n1 4 3 0","Bổ sung trường hợp hai đoạn chạm đầu mút.",`# Chỉ đếm giao cắt ngang ở phần trong hai đoạn
a,b,c,d = nums
x,y,u,v = nums
def side(a,b,c,d,x,y):
    return (c-a)*(y-b)-(d-b)*(x-a)
s = side(a,b,c,d,x,y)*side(a,b,c,d,u,v)
t = side(x,y,u,v,a,b)*side(x,y,u,v,c,d)
print(s<0 and t<0)`),
geo("ICPC","Diện tích phủ băng quảng cáo","0 4 2\n2 5 5\n4 7 3","Đổi chiều cao rồi in diện tích từng lát cắt.",`# Mép trái, mép phải, chiều cao từ mặt đất
bars = [tuple(map(int,input().split())) for _ in range(3)]
xs = sorted({a for l,r,h in bars for a in (l,r)})
area = 0
for a,b in zip(xs,xs[1:]):
    height = max([0]+[h for l,r,h in bars if l<=a and b<=r])
    area += (b-a)*height
print(area)`),
mod("THPT","Mã vé siêu dài","83719462938472939412\n97","Đọc mã ở hệ nhị phân thay vì thập phân.",`s = input()
m = int(input())
r = 0
for c in s:
    r = (10*r+int(c))%m
print("Số dư:",r)`),
mod("THPT","Đường đua vòng tròn","12 8","Thay bước nhảy để đi qua mọi ô.",`n,k = nums
seen = []
i = 0
while i not in seen:
    seen.append(i)
    i = (i+k)%n
print(seen)`),
mod("THPT","Đếm cặp tròn chục","10\n1 9 5 5 11 0","Thay 10 bằng 7 và liệt kê các cặp.",`m = int(input())
freq = {}
count = 0
for x in map(int,input().split()):
    count += freq.get((-x)%m,0)
    freq[x%m] = freq.get(x%m,0)+1
print(count)`),
mod("HSG","Ngày hội hai lịch","2 5 3 7","Ghép thêm một lịch thứ ba có chu kỳ nguyên tố cùng nhau.",`# Hai chu kỳ m,n nguyên tố cùng nhau
a,m,b,n = nums
k = (b-a)*pow(m,-1,n)%n
print("Ngày đầu tiên:",(a+k*m)%(m*n))`),
mod("HSG","Giải khóa đồng dư","6 9 15","Thử một vế phải không chia hết cho ước chung.",`from math import gcd
a,b,m = nums
g = gcd(a,m)
if b%g:
    print("Vô nghiệm")
else:
    step = m//g
    x = b//g*pow(a//g,-1,step)%step
    print(list(range(x,m,step)))`),
mod("HSG","Chu kỳ thập phân","1 28","Tách phần không lặp và phần lặp của 1/6.",`a,b = nums
r = a%b
seen = {}
digits = ""
while r and r not in seen:
    seen[r] = len(digits)
    q,r = divmod(10*r,b)
    digits += str(q)
print("Chu kỳ:",digits[seen[r]:] if r else "Hữu hạn")`),
mod("HSG","Đồng hồ gặp nhau","3 2\n5 4","Thử hai dòng 4 1 và 6 4. Vì sao hai đồng hồ không gặp nhau?",`# Tìm thời điểm t nhỏ nhất có t % a = x và t % b = y
a, x = map(int, input().split())
b, y = map(int, input().split())
for k in range(b):
    t = x + k*a
    if t % b == y:
        print(t)
        break
else:
    print("Không gặp nhau")`),
mod("HSG","Đội hình nguyên tố cùng nhau","36","Kiểm tra kết quả bằng cách đếm trực tiếp với gcd.",`n = int(input())
phi = n
p = 2
while p*p<=n:
    if n%p==0:
        phi -= phi//p
        while n%p==0:
            n //= p
    p += 1
if n>1:
    phi -= phi//n
print(phi)`),
mod("ICPC","Logarit rời rạc tí hon","2 13 23","Thử tìm số mũ khi cơ số không sinh toàn bộ nhóm.",`# p nguyên tố, a không chia hết cho p
from math import isqrt
a,b,p = nums
m = isqrt(p)+1
baby = {}
for j in range(m):
    baby.setdefault(pow(a,j,p),j)
v = b%p
for i in range(m+1):
    if v in baby:
        print(i*m+baby[v])
        break
    v = v*pow(a,-m,p)%p
else:
    print("Vô nghiệm")`),
mod("ICPC","Tổng cấp số nhân cực dài","3 1000 100","Kiểm tra trường hợp công bội bằng 1.",`a,n,m = nums
def pair(n):
    if n==0:
        return 1,0
    p,s = pair(n//2)
    t = s*(1+p)%m
    q = p*p%m
    if n%2:
        return q*a%m,(t+q)%m
    return q,t
print(pair(n)[1])`),
mod("ICPC","Bảng nghịch đảo hàng loạt","11","Kiểm tra tích từng phần tử và nghịch đảo theo mô đun.",`# p nguyên tố
p = int(input())
inv = [0,1]
for i in range(2,p):
    inv.append((-(p//i)*inv[p%i])%p)
print(inv[1:])`),
mod("ICPC","Lucas chọn đội","100 16 7","So sánh với tổ hợp trực tiếp chia dư.",`from math import comb
# p nguyên tố
n,k,p = nums
v = 1
while n or k:
    v = v*comb(n%p,k%p)%p
    n //= p
    k //= p
print(v)`),
comb("THPT","Bảng tên không trùng","BANANA","Đổi sang tên có cả chữ hoa và chữ thường.",`from math import factorial
from collections import Counter
s = input()
n = factorial(len(s))
for k in Counter(s).values():
    n //= factorial(k)
print(n)`),
comb("THPT","Chia kẹo công bằng tối thiểu","12 4","Yêu cầu mỗi bạn nhận ít nhất hai viên.",`from math import comb
# n viên giống nhau, k bạn, mỗi bạn ít nhất một viên
n,k = nums
print(comb(n-1,k-1) if n>=k else 0)`),
comb("THPT","Chọn ban cán sự","4 5 3","Tăng số thành viên tối thiểu của nhóm đầu lên hai.",`from math import comb
a,b,k = nums
print("Có cả hai nhóm:",comb(a+b,k)-comb(a,k)-comb(b,k))`),
comb("THPT","Thẻ nhị phân cách ly","5","Cấm cả hai số 0 đứng liền nhau.",`n = int(input())
for mask in range(1<<n):
    if not mask & (mask>>1):
        print(bin(mask)[2:].zfill(n))`),
comb("HSG","Đổi quà bí mật","6","Liệt kê các hoán vị không điểm cố định khi có 4 bạn.",`n = int(input())
d = [1,0]
for i in range(2,n+1):
    d.append((i-1)*(d[-1]+d[-2]))
print(d[n])`),
comb("HSG","Ngoặc cân bằng","4","So sánh với số cách chia đa giác lồi thành tam giác.",`from math import comb
n = int(input())
print("Số chuỗi ngoặc:",comb(2*n,n)//(n+1))`),
comb("HSG","Phân nhóm không nhãn","6 3","Tính tổng cho mọi số nhóm khả dĩ.",`n,k = nums
s = [1]+[0]*k
for i in range(n):
    s = [0]+[j*s[j]+s[j-1] for j in range(1,k+1)]
print(s[k])`),
comb("HSG","Hoán vị theo số vé","5 42","Tìm hoán vị cuối cùng bằng cách đổi số vé.",`from math import factorial
# Vé từ 1 đến n!
n,k = nums
a = list(range(1,n+1))
k -= 1
while a:
    j,k = divmod(k,factorial(len(a)-1))
    print(a.pop(j),end=" ")`),
comb("ICPC","Lọc số bằng bao hàm loại trừ","100\n3 4 6","Đếm số không chia hết cho bất kỳ số nào đã cho.",`from math import lcm
from itertools import combinations
n = int(input())
a = list(map(int,input().split()))
s = 0
for k in range(1,len(a)+1):
    for t in combinations(a,k):
        s += (-1)**(k+1)*(n//lcm(*t))
print(s)`),
comb("ICPC","Vòng hạt đổi màu","6 3","Thử vòng có số hạt nguyên tố.",`from math import gcd
# Các vòng giống nhau khi xoay được về nhau
n,k = nums
print(sum(k**gcd(n,i) for i in range(n))//n)`),
comb("ICPC","Mã cây Prüfer","4 4 4 5","Tạo mã cho cây hình sao.",`from collections import Counter
a = list(map(int,input().split()))
d = Counter(a)
nodes = set(range(1,len(a)+3))
for v in a:
    u = min(x for x in nodes if not d[x])
    print(u,v)
    nodes.remove(u)
    d[v] -= 1
print(*sorted(nodes))`),
comb("ICPC","Chia số thành phần khác nhau","12","Đảo chiều duyệt để cho phép dùng lại mỗi phần.",`n = int(input())
ways = [1]+[0]*n
for x in range(1,n+1):
    for i in range(n,x-1,-1):
        ways[i] += ways[i-x]
print(ways[n])`),
mat("THPT","Xoay ảnh điểm","1 2 3\n4 5 6","Xoay ngược chiều kim đồng hồ.",`a = [input().split() for _ in range(2)]
for row in zip(*a[::-1]):
    print(*row)`),
mat("THPT","Bản đồ nhiệt thu nhỏ","1 3 2\n4 9 6\n7 8 5","Đổi bộ lọc trung bình thành cực đại.",`a = [list(map(int,input().split())) for _ in range(3)]
for i in range(2):
    row = []
    for j in range(2):
        row.append(sum(a[i][j:j+2]+a[i+1][j:j+2])/4)
    print(row)`),
mat("THPT","Cổng kiểm tra đối xứng","2 3 4\n3 0 1\n4 1 5","Tìm cặp ô đầu tiên vi phạm đối xứng.",`a = [input().split() for _ in range(3)]
print(a==[list(col) for col in zip(*a)])`),
mat("THPT","Đọc bảng xoắn ốc","1 2 3\n4 5 6\n7 8 9","Bắt đầu từ góc dưới bên trái.",`a = [input().split() for _ in range(3)]
while a:
    print(*a.pop(0),end=" ")
    a = list(zip(*a))[::-1]`),
mat("HSG","Biến hình qua phép quay","2 3","Thay ma trận quay bằng phép đối xứng qua trục tung.",`v = list(map(int,input().split()))
a = [[0,-1],[1,0]]
for _ in range(4):
    v = [sum(x*y for x,y in zip(row,v)) for row in a]
    print(v)`),
mat("HSG","Cửa sổ thu hoạch","1 4 2\n3 7 1\n2 6 8","Tìm tọa độ ô vuông 2 × 2 có tổng lớn nhất.",`s = [[0]*4 for _ in range(4)]
for i in range(1,4):
    for j,x in enumerate(map(int,input().split()),1):
        s[i][j] = x+s[i-1][j]+s[i][j-1]-s[i-1][j-1]
for i in [2,3]:
    for j in [2,3]:
        print(s[i][j]-s[i-2][j]-s[i][j-2]+s[i-2][j-2])`),
mat("HSG","Bước nhảy mạng lưới","3","Đổi mạng thành đồ thị có hướng.",`k = int(input())
a = [[0,1,1],[1,0,1],[1,1,0]]
v = [1,0,0]
for _ in range(k):
    v = [sum(x*y for x,y in zip(v,col)) for col in zip(*a)]
print("Số hành trình tới từng đỉnh:",v)`),
mat("HSG","Định thức ba chiều","1 2 3\n2 1 4\n3 1 5","Lặp một hàng để xem định thức thay đổi.",`a,b,c = nums
d,e,f = nums
g,h,i = nums
print(a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g))`),
mat("ICPC","Fibonacci nhảy cóc","25","Tính theo mô đun để xử lý chỉ số lớn hơn.",`def mul(a,b):
    x,y,z,t = a
    u,v,w,q = b
    return x*u+y*w,x*v+y*q,z*u+t*w,z*v+t*q
n = int(input())
a = (1,1,1,0)
r = (1,0,0,1)
while n:
    if n%2:
        r = mul(r,a)
    a = mul(a,a)
    n //= 2
print(r[1])`),
mat("ICPC","Hạng ma trận nhị phân","101\n110\n011","Thêm một hàng độc lập và theo dõi số trụ.",`basis = {}
for _ in range(3):
    x = int(input(),2)
    while x:
        b = x.bit_length()
        if b not in basis:
            basis[b] = x
            break
        x ^= basis[b]
print("Hạng trên GF(2):",len(basis))`),
mat("ICPC","Khử Gauss có chọn trụ","2 1 7\n1 -1 2","Thử hệ không có nghiệm duy nhất.",`a = [list(map(float,input().split())) for _ in range(2)]
for j in range(2):
    k = max(range(j,2),key=lambda i: abs(a[i][j]))
    a[j],a[k] = a[k],a[j]
    if abs(a[j][j])<1e-9:
        print("Không có nghiệm duy nhất")
        break
    a[j] = [v/a[j][j] for v in a[j]]
    i = 1-j
    a[i] = [u-a[i][j]*v for u,v in zip(a[i],a[j])]
else:
    print(a[0][-1],a[1][-1])`),
mat("ICPC","Tích min cộng","0 3 9\n2 0 4\n5 7 0","Lặp phép nhân để cho phép hành trình dài hơn.",`# Đường chéo 0 cho phép đứng yên
a = [list(map(int,input().split())) for _ in range(3)]
for row in a:
    print([min(x+y for x,y in zip(row,col)) for col in zip(*a)])`),
];
