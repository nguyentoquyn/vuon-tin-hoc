const s="Thuật toán chuỗi", b="Kỹ thuật bit", g="Tham lam", r="Truy vấn đoạn";
const t="THPT", h="HSG", i="ICPC";
function p(topic:string,level:string,name:string,idea:string,input:string,code:string){
  return {topic,level,name,idea,input,code};
}
export const advancedSeq=[
p(s,t,"Mật mã xoay vòng","In thêm số bước xoay nhỏ nhất.","abcd cdab",`a,b = input().split()
print(len(a)==len(b) and b in a+a)`),
p(s,t,"Băng nhạc tuần hoàn","Thử chuỗi có một ký tự lệch nhịp.","abcabcabc",`a = input()
for k in range(1,len(a)+1):
    if a[:k]*(len(a)//k)==a:
        print("Mẫu ngắn nhất:",a[:k])
        break`),
p(s,t,"Đoạn không lặp ký tự","In cả chỉ số đầu và cuối.","abcbade",`a = input()
last = {}
l = 0
best = ""
for j,c in enumerate(a):
    l = max(l,last.get(c,-1)+1)
    last[c] = j
    if j-l+1>len(best):
        best = a[l:j+1]
print(best)`),
p(s,h,"Gương hai tâm","Đếm mọi đoạn đối xứng thay vì chỉ lấy dài nhất.","baabbad",`a = input()
best = ""
for k in range(2*len(a)-1):
    l,r = k//2,(k+1)//2
    while l>=0 and r<len(a) and a[l]==a[r]:
        if r-l+1>len(best):
            best = a[l:r+1]
        l -= 1
        r += 1
print(best)`),
p(s,h,"Đường biên KMP","Lần ngược bảng để liệt kê mọi biên khác rỗng.","abacaba",`a = input()
pi = [0]*len(a)
for j in range(1,len(a)):
    k = pi[j-1]
    while k and a[k]!=a[j]:
        k = pi[k-1]
    pi[j] = k+(a[k]==a[j])
print(pi)
print("Biên dài nhất:",a[:pi[-1]])`),
p(s,h,"Vân tay Rabin–Karp","Giảm mô đun để tạo va chạm và kiểm tra lại lát cắt.","ababa aba",`a,b = input().split()
m = len(b)
y = 0
for c in b:
    y = (y*31+ord(c))%101
x = 0
for j,c in enumerate(a):
    x = (31*x+ord(c))%101
    if j>=m:
        x = (x-ord(a[j-m])*pow(31,m,101))%101
    if j>=m-1 and x==y and a[j-m+1:j+1]==b:
        print("Khớp tại",j-m+1)`),
p(s,h,"Sửa tên trên vé","Tăng chi phí thay chữ lên 2.","mua muao",`a,b = input().split()
d = list(range(len(b)+1))
for x in a:
    row = [d[0]+1]
    for j,y in enumerate(b):
        row.append(min(d[j]+(x!=y),d[j+1]+1,row[j]+1))
    d = row
print("Số phép sửa:",d[-1])`),
p(s,h,"Cửa sổ đảo chữ","Đếm các vị trí kể cả khi hai cửa sổ chồng nhau.","cabacba abc",`from collections import Counter
a,b = input().split()
m = len(b)
goal = Counter(b)
window = Counter(a[:m])
hits = []
for j in range(m,len(a)+1):
    if window==goal:
        hits.append(j-m)
    if j<len(a):
        window[a[j-m]] -= 1
        window[a[j]] += 1
print(hits)`),
p(s,i,"Hộp Z tìm tín hiệu","Đổi mẫu thành aa và dò trong aaaaa.","aba ababa",`pattern,text = input().split()
a = pattern+"#"+text
z = [0]*len(a)
l = r = 0
for j in range(1,len(a)):
    if j<r:
        z[j] = min(r-j,z[j-l])
    while j+z[j]<len(a) and a[z[j]]==a[j+z[j]]:
        z[j] += 1
    if j+z[j]>r:
        l,r = j,j+z[j]
print([j-len(pattern)-1 for j,v in enumerate(z) if v==len(pattern)])`),
p(s,i,"Hậu tố nhân đôi","In thứ hạng sau mỗi lần tăng gấp đôi.","banana",`a = input()
n = len(a)
rank = list(map(ord,a))
k = 1
while k<n:
    keys = [(rank[j],rank[j+k] if j+k<n else -1) for j in range(n)]
    ids = {v:j for j,v in enumerate(sorted(set(keys)))}
    rank = [ids[v] for v in keys]
    k *= 2
print(sorted(range(n),key=rank.__getitem__))`),
p(s,i,"Kho chuỗi con phân biệt","Tìm cặp hậu tố có tiền tố chung dài nhất.","banana",`a = input()
suffix = sorted(a[j:] for j in range(len(a)))
total = 0
prev = ""
for word in suffix:
    k = 0
    while k<len(prev) and prev[k]==word[k]:
        k += 1
    total += len(word)-k
    prev = word
print(total)`),
p(s,i,"Vòng cổ bé nhất","Thử vòng có nhiều cách xoay giống nhau.","baca",`a = input()
n = len(a)
d = a+a
x,y,k = 0,1,0
while max(x,y,k)<n:
    if d[x+k]==d[y+k]:
        k += 1
        continue
    if d[x+k]>d[y+k]:
        x += k+1
        x += x==y
    else:
        y += k+1
        y += x==y
    k = 0
j = min(x,y)
print(d[j:j+n])`),
p(b,t,"Bảng đèn công tắc","Đảo cùng một đèn hai lần.","0 2 3 2",`mask = 0
for k in map(int,input().split()):
    mask ^= 1<<k
    print(format(mask,"08b"))`),
p(b,t,"Mã thẻ thất lạc","Thêm một cặp mã mới và quan sát XOR.","4 9 2 9 4",`x = 0
for v in map(int,input().split()):
    x ^= v
print("Mã lẻ:",x)`),
p(b,t,"Khoảng cách Hamming","In chỉ số từng bit khác nhau.","13 7",`a,b = map(int,input().split())
x = a^b
count = 0
while x:
    x &= x-1
    count += 1
print(count)`),
p(b,t,"Lịch rảnh chung","Thêm người thứ ba, xét 7 ngày từ bit thấp.","1011001 0011011",`a,b = [int(v,2) for v in input().split()]
print("Ngày rảnh:",[j+1 for j in range(7) if a&b&(1<<j)])`),
p(b,h,"Mã Gray trên vòng đèn","Kiểm tra hai mã đầu cuối khác nhau mấy bit.","3",`n = int(input())
for k in range(1<<n):
    gray = k^(k>>1)
    print(format(gray,f"0{n}b"))`),
p(b,h,"Mọi mặt nạ con","Liệt kê theo thứ tự tăng dần.","13",`mask = int(input())
v = mask
while v:
    print(bin(v))
    v = (v-1)&mask
print(bin(0))`),
p(b,h,"Ba lô bitset","Giới hạn tổng còn 10 bằng mặt nạ.","2 3 6",`bits = 1
for x in map(int,input().split()):
    bits |= bits<<x
print([k for k in range(bits.bit_length()) if bits>>k&1])`),
p(b,h,"Hai số lẻ đôi","Thử hai số lẻ chỉ khác nhau ở bit cao.","3 4 3 9 5 5",`a = list(map(int,input().split()))
x = 0
for v in a:
    x ^= v
bit = x&-x
y = 0
for v in a:
    if v&bit:
        y ^= v
print(y,x^y)`),
p(b,h,"Tổng XOR mọi cặp","Thay XOR bằng AND và sửa cách đếm cặp.","1 2 4 5",`a = list(map(int,input().split()))
total = 0
for k in range(max(a).bit_length()):
    ones = sum(v>>k&1 for v in a)
    total += ones*(len(a)-ones)*(1<<k)
print(total)`),
p(b,i,"Cơ sở XOR cực đại","In số chiều của cơ sở sau mỗi lần chèn.","3 5 6 8",`basis = []
for x in map(int,input().split()):
    for v in basis:
        x = min(x,x^v)
    if x:
        basis.append(x)
best = 0
for v in basis:
    best = max(best,best^v)
print(best)`),
p(b,i,"Tổng trên tập con SOS","Đổi phép cộng thành phép lấy lớn nhất.","1 3 2 4 1 0 2 1",`# Số phần tử là lũy thừa của 2
f = list(map(int,input().split()))
bit = 1
while bit<len(f):
    for m in range(len(f)):
        if m&bit:
            f[m] += f[m^bit]
    bit <<= 1
print(f)`),
p(b,i,"Đội hình Gosper","Chọn 3 trong 5 vị trí và đếm số đội.","5 2",`# 1 <= k <= n
n,k = map(int,input().split())
x = (1<<k)-1
while x<1<<n:
    print(format(x,f"0{n}b"))
    low = x&-x
    y = x+low
    x = y|(((y^x)>>2)//low)`),
p(g,t,"Xếp lịch sân bóng","Thêm 1 giờ nghỉ giữa hai trận.","1 3 2 5 3 4 4 6",`a = iter(map(int,input().split()))
end = 0
for l,r in sorted(zip(a,a),key=lambda p:p[1]):
    if l>=end:
        print(l,r)
        end = r`),
p(g,t,"Thuyền đôi qua hồ","Đổi tải trọng thuyền, mỗi thuyền chở tối đa hai người.","40 45 55 80 65",`a = sorted(map(int,input().split()))
count = 0
while a:
    heavy = a.pop()
    if a and heavy+a[0]<=100:
        a.pop(0)
    count += 1
print("Số thuyền:",count)`),
p(g,t,"Chờ đến lượt in","So sánh với cách in tài liệu dài trước.","8 1 4 3",`elapsed = wait = 0
for pages in sorted(map(int,input().split())):
    wait += elapsed
    elapsed += pages
print("Tổng thời gian chờ:",wait)`),
p(g,t,"Phát bánh theo nhu cầu","In những bạn chưa nhận được bánh.","2 1 4 5",`needs = sorted(map(int,input().split()))
given = 0
for cake in [1,2,2,4]:
    if given<len(needs) and cake>=needs[given]:
        given += 1
print(given)`),
p(g,h,"Đặt camera phủ đường","Đổi bán kính phủ từ 2 lên 3.","1 3 5 7 8 14",`cameras = []
for x in sorted(map(int,input().split())):
    if not cameras or x>cameras[-1]+2:
        cameras.append(x+2)
print(cameras)`),
p(g,h,"Gánh hàng chia nhỏ","So sánh khi chỉ được lấy nguyên kiện.","11",`cap = int(input())
# Khối lượng, giá trị
goods = [(4,12),(6,24),(8,16)]
value = 0
for w,v in sorted(goods,key=lambda x:-x[1]/x[0]):
    take = min(cap,w)
    value += take*v/w
    cap -= take
print(value)`),
p(g,h,"Đồng xu thiếu đầu tiên","Thêm một đồng mệnh giá 5.","1 1 3 8 10",`reach = 0
for x in sorted(map(int,input().split())):
    if x>reach+1:
        break
    reach += x
print(reach+1)`),
p(g,h,"Xóa chữ số lấy cực đại","Sửa để nhận số nhỏ nhất sau khi xóa.","192874 2",`digits,k = input().split()
k = int(k)
st = []
for c in digits:
    while k and st and st[-1]<c:
        st.pop()
        k -= 1
    st.append(c)
print("".join(st[:len(st)-k]))`),
p(g,h,"Ghép biển số lớn nhất","Thử cặp số 9 và 91.","3 30 34 5 9",`from functools import cmp_to_key
def compare(a,b):
    return (a+b<b+a)-(a+b>b+a)
digits = sorted(input().split(),key=cmp_to_key(compare))
print("".join(digits).lstrip("0") or "0")`),
p(g,i,"Hạn nộp và tiền thưởng","Thêm việc có hạn nộp 1 và thưởng 100.","1 8 2 20 2 9 3 7",`from heapq import heappush,heappop
a = iter(map(int,input().split()))
chosen = []
for deadline,reward in sorted(zip(a,a)):
    heappush(chosen,reward)
    if len(chosen)>deadline:
        heappop(chosen)
print(sum(chosen))`),
p(g,i,"Tiếp nhiên liệu ít lần","Giảm xăng ban đầu để tìm trường hợp mắc kẹt.","10",`from heapq import heappush,heappop
reach = int(input())
fuel = []
count = 0
for pos,extra in [(8,15),(10,8),(21,18),(40,0)]:
    while reach<pos and fuel:
        reach -= heappop(fuel)
        count += 1
    if reach<pos:
        count = -1
        break
    heappush(fuel,-extra)
print(count)`),
p(g,i,"Khóa học trước kỳ thi","In cả thời lượng các khóa được chọn.","3 4 5 7 2 8 4 9",`from heapq import heappush,heappop
a = iter(map(int,input().split()))
total = 0
heap = []
for duration,end in sorted(zip(a,a),key=lambda x:x[1]):
    total += duration
    heappush(heap,-duration)
    if total>end:
        total += heappop(heap)
print(len(heap))`),
p(r,t,"Mưa giữa hai ngày","Thử một khoảng chỉ có một ngày.","2 4",`l,r = map(int,input().split())
prefix = [0]
for rain in [4,0,7,3,8]:
    prefix.append(prefix[-1]+rain)
print(prefix[r]-prefix[l-1])`),
p(r,t,"Lịch tưới đồng loạt","Thêm lần tưới từ ngày 1 đến ngày 5.","2 4 3",`l,r,x = map(int,input().split())
delta = [0]*7
for a,b,v in [(1,3,2),(l,r,x)]:
    delta[a] += v
    delta[b+1] -= v
water = 0
for j in range(1,6):
    water += delta[j]
    print(j,water)`),
p(r,t,"Cổng đếm khách","Đếm lượt trong khoảng mở hai đầu.","3 7",`from bisect import bisect_left,bisect_right
times = [1,3,3,5,7,9]
l,r = map(int,input().split())
print(bisect_right(times,r)-bisect_left(times,l))`),
p(r,h,"Mảnh vườn chữ nhật","Đổi góc trên trái sang hàng 2 cột 1.","1 2 3 3",`a = [[1,2,3],[4,5,6],[7,8,9]]
d = [[0]*4 for _ in range(4)]
for i in range(1,4):
    for j in range(1,4):
        d[i][j] = a[i-1][j-1]+d[i-1][j]+d[i][j-1]-d[i-1][j-1]
x,y,u,v = map(int,input().split())
print(d[u][v]-d[x-1][v]-d[u][y-1]+d[x-1][y-1])`),
p(r,h,"Điểm thấp nhất Sparse Table","Đổi min thành max ở cả hai nơi.","1 4",`# Chỉ số từ 0, lấy cả hai đầu
st = [[6,5,3,7,1,2]]
k = 1
while 2*k<=len(st[0]):
    prev = st[-1]
    st.append([min(a,b) for a,b in zip(prev,prev[k:])])
    k *= 2
l,r = map(int,input().split())
j = (r-l+1).bit_length()-1
print(min(st[j][l],st[j][r-(1<<j)+1]))`),
p(r,h,"Cây đoạn tổng lặp","Thử đoạn rỗng khi hai mốc bằng nhau.","1 5",`# Lấy từ l đến trước r
a = [1,4,3,6,2,9]
n = len(a)
t = [0]*n+a
for j in range(n-1,0,-1):
    t[j] = t[2*j]+t[2*j+1]
l,r = [n+int(v) for v in input().split()]
ans = 0
while l<r:
    if l%2:
        ans += t[l]
        l += 1
    if r%2:
        r -= 1
        ans += t[r]
    l //= 2
    r //= 2
print(ans)`),
p(r,h,"Đếm điểm cùng màu","Thử truy vấn một màu chưa xuất hiện.","2 6 3",`from bisect import bisect_left,bisect_right
pos = {}
for j,c in enumerate([3,2,3,1,3,2],1):
    pos.setdefault(c,[]).append(j)
l,r,c = map(int,input().split())
ids = pos.get(c,[])
print(bisect_right(ids,r)-bisect_left(ids,l))`),
p(r,h,"Kho hàng chia khối","Thử độ dài khối khác 3.","1 8",`a = [2,6,1,5,4,7,3,9]
b = 3
blocks = [sum(a[j:j+b]) for j in range(0,len(a),b)]
l,r = map(int,input().split())
total = 0
while l<r:
    if l%b==0 and l+b<=r:
        total += blocks[l//b]
        l += b
    else:
        total += a[l]
        l += 1
print(total)`),
p(r,h,"Đỉnh sóng trong đoạn","Thử tính cả hai đầu đoạn nếu chúng là đỉnh của dãy.","1 6",`a = [2,5,3,7,1,8,2]
prefix = [0]
for j in range(1,len(a)-1):
    peak = a[j-1]<a[j]>a[j+1]
    prefix.append(prefix[-1]+peak)
l,r = map(int,input().split())
print("Đỉnh nằm hẳn bên trong:",prefix[r-1]-prefix[l] if r>l else 0)`),
p(r,i,"Thống kê ngoại tuyến Mo","Thêm truy vấn từ 0 đến 2.","1 2 1 4 2 3",`from collections import Counter
a = list(map(int,input().split()))
queries = [(2,5),(0,3),(1,4)]
freq = Counter()
l = 0
r = -1
for x,y in sorted(queries,key=lambda q:(q[0]//2,q[1])):
    while l>x:
        l -= 1
        freq[a[l]] += 1
    while r<y:
        r += 1
        freq[a[r]] += 1
    while l<x:
        freq[a[l]] -= 1
        l += 1
    while r>y:
        freq[a[r]] -= 1
        r -= 1
    print(x,y,len(+freq))`),
p(r,i,"Tìm ghế thứ k còn trống","Đổi trạng thái một ghế ở lá và dựng lại cây.","3",`k = int(input())
t = [0]*8+[1,0,1,1,0,1,0,1]
for j in range(7,0,-1):
    t[j] = t[j*2]+t[j*2+1]
if 1<=k<=t[1]:
    j = 1
    while j<8:
        j *= 2
        if k>t[j]:
            k -= t[j]
            j += 1
    print(j-7)
else:
    print("Không đủ ghế")`),
p(r,i,"Đếm vượt ngưỡng bằng quét","Đổi điều kiện lớn hơn thành lớn hơn hoặc bằng.","6 2 7 4 3",`a = list(map(int,input().split()))
n = len(a)
pairs = sorted((x,j) for j,x in enumerate(a,1))
bit = [0]*(n+1)
def prefix(j):
    total = 0
    while j:
        total += bit[j]
        j -= j&-j
    return total
for k,l,r in sorted([(3,2,5),(5,1,3)],reverse=True):
    while pairs and pairs[-1][0]>k:
        x,j = pairs.pop()
        while j<=n:
            bit[j] += 1
            j += j&-j
    print(k,prefix(r)-prefix(l-1))`),
];
