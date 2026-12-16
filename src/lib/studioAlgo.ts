const graph = "Đồ thị", dp = "Quy hoạch động", ds = "Cấu trúc dữ liệu", search = "Tìm kiếm";
function sample(topic:string, level:"THPT"|"HSG"|"ICPC", name:string, idea:string, input:string, code:string){
  return {name,topic,level,input,idea,code};
}

export const algo = [
sample(graph,"THPT","Đài phát tin","Đổi trạm xuất phát và so sánh số lượt truyền.","0",`g = [[1,2], [3], [3,4], [5], [], []]
s = int(input())
d = [-1] * len(g)
d[s] = 0
q = [s]
for u in q:
    for v in g[u]:
        if d[v] == -1:
            d[v] = d[u] + 1
            q.append(v)
print("Số chặng:", d)`),
sample(graph,"THPT","Đếm quần đảo","Nối hai đảo bằng một dải đất.","1100\n0010\n0011",`a = [list(input()) for _ in range(3)]
def visit(i,j):
    if 0 <= i < 3 and 0 <= j < 4 and a[i][j] == "1":
        a[i][j] = "0"
        for x,y in [(0,1),(0,-1),(1,0),(-1,0)]:
            visit(i+x,j+y)
count = 0
for i in range(3):
    for j in range(4):
        if a[i][j] == "1":
            count += 1
            visit(i,j)
print("Số đảo:", count)`),
sample(graph,"HSG","Lịch học tiên quyết","Tạo một chu trình để xem lịch bị kẹt.","0 1\n0 2\n1 3\n2 3",`g = [[] for _ in range(4)]
degree = [0]*4
for _ in range(4):
    u,v = map(int,input().split())
    g[u].append(v)
    degree[v] += 1
order = [i for i in range(4) if degree[i] == 0]
for u in order:
    for v in g[u]:
        degree[v] -= 1
        if degree[v] == 0:
            order.append(v)
print(order if len(order)==4 else "Lịch bị kẹt")`),
sample(graph,"HSG","Hai đội đối thủ","Thêm cạnh giữa 0 và 2 để thử tam giác.","4",`n = int(input())
# Các đội đứng trên vòng tròn
color = [-1]*n
color[0] = 0
q = [0]
ok = True
for u in q:
    for v in [(u+1)%n, (u-1)%n]:
        if color[v] == -1:
            color[v] = 1-color[u]
            q.append(v)
        elif color[v] == color[u]:
            ok = False
print(color if ok else "Không chia được")`),
sample(graph,"HSG","Taxi rẻ nhất","Thay giá các tuyến và tìm đường đi vòng có lợi.","0",`from heapq import heappop, heappush
g = [[(1,7),(2,2)],[(3,1)],[(1,2),(3,9)],[]]
s = int(input())
d = [float("inf")]*4
d[s] = 0
q = [(0,s)]
while q:
    cost,u = heappop(q)
    if cost != d[u]:
        continue
    for v,w in g[u]:
        if cost+w < d[v]:
            d[v] = cost+w
            heappush(q,(d[v],v))
print("Giá đến các bến:", d)`),
sample(graph,"HSG","Cáp nối trường học","Thêm đường cáp mới giữa trường 0 và 3.","2 5 3 1",`a,b,c,d = map(int,input().split())
edges = [(a,0,1),(b,0,2),(c,1,2),(d,2,3)]
group = list(range(4))
total = 0
for w,u,v in sorted(edges):
    x,y = group[u],group[v]
    if x != y:
        group = [x if k==y else k for k in group]
        total += w
        print("Nối",u,v)
print("Tổng chi phí:", total)`),
sample(graph,"ICPC","Cổng dịch chuyển 0–1","Đổi cổng miễn phí thành cổng thu phí.","0",`from collections import deque
g = [[(1,1),(2,0)],[(3,1)],[(1,0),(3,1)],[]]
s = int(input())
d = [99]*4
d[s] = 0
q = deque([s])
while q:
    u = q.popleft()
    for v,w in g[u]:
        if d[v] > d[u]+w:
            d[v] = d[u]+w
            if w:
                q.append(v)
            else:
                q.appendleft(v)
print("Phí tối thiểu:",d)`),
sample(graph,"ICPC","Ghép người với robot","Cho mỗi người thêm một lựa chọn robot.","0 1\n0\n1 2",`choices = [list(map(int,input().split())) for _ in range(3)]
owner = [-1]*3
def pair(u,seen):
    for v in choices[u]:
        if v not in seen:
            seen.add(v)
            if owner[v] == -1 or pair(owner[v],seen):
                owner[v] = u
                return True
    return False
for u in range(3):
    pair(u,set())
print("Chủ từng robot:",owner)`),
sample(graph,"ICPC","Đường thư liên hoàn","Thêm hai tuyến ngược chiều và thử lại.","0",`# Mỗi tuyến có hướng phải được đi đúng một lần
g = [[1,2],[2],[0,0]]
stack = [int(input())]
route = []
while stack:
    u = stack[-1]
    if g[u]:
        stack.append(g[u].pop())
    else:
        route.append(stack.pop())
print("Hành trình:",route[::-1])`),
sample(graph,"HSG","Trạm cứu hộ trung tâm","Tăng thời gian giữa hai trạm rồi tìm tâm mới.","3 8 4",`a,b,c = map(int,input().split())
d = [[0,a,b],[a,0,c],[b,c,0]]
for k in range(3):
    for i in range(3):
        for j in range(3):
            d[i][j] = min(d[i][j],d[i][k]+d[k][j])
radius = [max(row) for row in d]
print("Trạm:",radius.index(min(radius)))
print("Thời gian xa nhất:",min(radius))`),
sample(dp,"THPT","Ếch qua suối","Thêm lựa chọn nhảy qua ba hòn đá.","2 8 4 9 5",`h = list(map(int,input().split()))
cost = [0]
for i in range(1,len(h)):
    cost.append(min(cost[j]+abs(h[i]-h[j])
                    for j in range(max(0,i-2),i)))
print("Năng lượng:",cost[-1])`),
sample(dp,"THPT","Hái quả cách cây","In thêm chỉ số các cây được hái.","4 9 3 7 5",`prev = best = 0
for fruit in map(int,input().split()):
    prev,best = best,max(best,prev+fruit)
    print("Kỷ lục tạm:",best)`),
sample(dp,"THPT","Đường tránh hồ","Thêm hồ vào một ô đang trống.","...\n.#.\n...",`ways = [1,0,0]
for _ in range(3):
    row = input()
    for i,tile in enumerate(row):
        if tile == "#":
            ways[i] = 0
        elif i:
            ways[i] += ways[i-1]
    print(ways)
print("Số đường:",ways[-1])`),
sample(dp,"HSG","Ba lô thám hiểm","Thêm món mới và thử đổi sức chứa.","7",`capacity = int(input())
best = [0]*(capacity+1)
for weight,value in [(2,4),(3,5),(4,8),(5,9)]:
    for j in range(capacity,weight-1,-1):
        best[j] = max(best[j],best[j-weight]+value)
print("Giá trị lớn nhất:",best[-1])`),
sample(dp,"HSG","Mật thư chung","Thử hai chuỗi không có chữ cái chung.","BANANA\nBAND",`a,b = input(),input()
row = [""]*(len(b)+1)
for x in a:
    old = row.copy()
    for j,y in enumerate(b,1):
        if x == y:
            row[j] = old[j-1]+x
        else:
            row[j] = max(old[j],row[j-1],key=len)
print("Dãy con chung dài nhất:",row[-1])`),
sample(dp,"HSG","Ghép tem đủ giá","Đổi bộ mệnh giá và đếm số cách ghép.","10",`n = int(input())
ways = [1]+[0]*n
for stamp in [2,3,5]:
    for s in range(stamp,n+1):
        ways[s] += ways[s-stamp]
print("Số cách:",ways[n])`),
sample(dp,"HSG","Nhịp tăng liên tiếp tốt nhất","Thử dãy chỉ có số âm.","-2 3 -1 4 -6 5",`a = list(map(int,input().split()))
best = end = a[0]
for x in a[1:]:
    end = max(x,end+x)
    best = max(best,end)
print("Tổng đoạn lớn nhất:",best)`),
sample(dp,"ICPC","Phân ca bằng mặt nạ bit","Thử đổi chi phí từng nhân viên.","2 5 4\n3 6 2\n4 1 5",`cost = [list(map(int,input().split())) for _ in range(3)]
best = [0]+[float("inf")]*7
for mask in range(7):
    i = mask.bit_count()
    for j in range(3):
        nxt = mask | (1<<j)
        if nxt != mask:
            best[nxt] = min(best[nxt],best[mask]+cost[i][j])
print("Chi phí phân ca:",best[7])`),
sample(dp,"ICPC","Cắt thanh gỗ","Di chuyển điểm cắt để giảm tổng chi phí.","2 4 7",`# Mỗi nhát cắt tốn độ dài đoạn đang cắt
p = [0]+sorted(map(int,input().split()))+[10]
n = len(p)
d = [[0]*n for _ in p]
for size in range(2,n):
    for i in range(n-size):
        j = i+size
        d[i][j] = p[j]-p[i]+min(d[i][k]+d[k][j] for k in range(i+1,j))
print("Chi phí:",d[0][-1])`),
sample(dp,"ICPC","Giải mã dãy số","Thêm số 0 và quan sát các cách tách hợp lệ.","12121",`# Mỗi mã là một số từ 1 đến 26
s = input()
ways = [1]+[0]*len(s)
for i in range(1,len(s)+1):
    if s[i-1] != "0":
        ways[i] += ways[i-1]
    if i>=2 and 10<=int(s[i-2:i])<=26:
        ways[i] += ways[i-2]
print("Số thông điệp:",ways[-1])`),
sample(ds,"THPT","Soát ngoặc biểu thức","Thêm hỗ trợ ngoặc nhọn.","([2+3]*4)",`stack = []
pairs = {")":"(", "]":"["}
ok = True
for c in input():
    if c in "([":
        stack.append(c)
    elif c in pairs and (not stack or stack.pop()!=pairs[c]):
        ok = False
        break
print("Khớp" if ok and not stack else "Lệch")`),
sample(ds,"THPT","Quầy vé luân phiên","Cho mỗi người mua hai vé mỗi lượt.","3 1 2",`from collections import deque
q = deque(enumerate(map(int,input().split()),1))
while q:
    person,tickets = q.popleft()
    print("Phục vụ khách",person)
    if tickets > 1:
        q.append((person,tickets-1))`),
sample(ds,"THPT","Lịch sử trình duyệt","Thêm thao tác tiến tới trang vừa rời.","tin game lua BACK BACK toan",`history = ["home"]
for page in input().split():
    if page == "BACK":
        if len(history)>1:
            history.pop()
    else:
        history.append(page)
    print("Đang xem:",history[-1])`),
sample(ds,"HSG","Ngày ấm hơn","Đổi điều kiện để tìm ngày lạnh hơn.","28 26 27 31 30",`temp = list(map(int,input().split()))
wait = [0]*len(temp)
stack = []
for i,t in enumerate(temp):
    while stack and temp[stack[-1]] < t:
        j = stack.pop()
        wait[j] = i-j
    stack.append(i)
print("Số ngày chờ:",wait)`),
sample(ds,"HSG","Trộn tệp âm thanh","Thử ghép hai tệp lớn nhất trước để so sánh.","2 7 4 3",`import heapq
q = list(map(int,input().split()))
heapq.heapify(q)
total = 0
while len(q)>1:
    size = heapq.heappop(q)+heapq.heappop(q)
    total += size
    heapq.heappush(q,size)
print("Tổng dữ liệu xử lý:",total)`),
sample(ds,"HSG","Cửa sổ đỉnh gió","Thay độ rộng cửa sổ đo.","2 4 1 5 3 2",`from collections import deque
a = list(map(int,input().split()))
k = 3
q = deque()
for i,x in enumerate(a):
    while q and q[0] <= i-k:
        q.popleft()
    while q and a[q[-1]] <= x:
        q.pop()
    q.append(i)
    if i>=k-1:
        print("Đỉnh:",a[q[0]])`),
sample(ds,"HSG","Nhóm bạn kết nối","Thêm thao tác kiểm tra hai bạn đã cùng nhóm chưa.","0 2\n1 3\n2 3",`p = list(range(5))
def root(u):
    while p[u]!=u:
        p[u] = p[p[u]]
        u = p[u]
    return u
for _ in range(3):
    u,v = map(int,input().split())
    p[root(u)] = root(v)
print("Số nhóm:",len({root(i) for i in range(5)}))`),
sample(ds,"ICPC","Bảng điểm Fenwick","Cộng thêm điểm tại vị trí 2 rồi truy vấn lại.","4 2 7 1 3",`a = list(map(int,input().split()))
bit = [0]*(len(a)+1)
def add(i,x):
    while i<len(bit):
        bit[i] += x
        i += i & -i
def prefix(i):
    s = 0
    while i:
        s += bit[i]
        i -= i & -i
    return s
for i,x in enumerate(a,1):
    add(i,x)
print("Tổng từ 2 đến 4:",prefix(4)-prefix(1))`),
sample(ds,"ICPC","Từ điển tiền tố","Đổi tiền tố và thử thêm từ trùng.","tin tim tinh toan\nti",`tree = {}
for word in input().split():
    node = tree
    for ch in word:
        node = node.setdefault(ch,{})
        node["#"] = node.get("#",0)+1
node = tree
for ch in input():
    node = node.get(ch,{})
print("Số từ khớp:",node.get("#",0))`),
sample(ds,"ICPC","Trung vị trực tuyến","Tính trung bình hai phần tử giữa khi độ dài chẵn.","5 2 9 3 4",`from heapq import heappush, heappop
low,high = [],[]
for x in map(int,input().split()):
    heappush(low,-x)
    heappush(high,-heappop(low))
    if len(low)<len(high):
        heappush(low,-heappop(high))
    print("Trung vị dưới:",-low[0])`),
sample(search,"THPT","Ghế trống đầu tiên","Tìm ghế trống cuối cùng trong hàng.","1110010",`row = input()
for i,c in enumerate(row,1):
    if c=="0":
        print("Ghế",i)
        break
else:
    print("Hết chỗ")`),
sample(search,"THPT","Cặp quà vừa túi","Thử ngân sách không có cặp phù hợp.","2 4 8 3 9\n11",`prices = sorted(map(int,input().split()))
budget = int(input())
l,r = 0,len(prices)-1
while l<r:
    cost = prices[l]+prices[r]
    if cost == budget:
        print(prices[l],prices[r])
        break
    if cost<budget:
        l += 1
    else:
        r -= 1
else:
    print("Không có cặp vừa đủ")`),
sample(search,"THPT","Chèn sách vào kệ","Chèn sau các sách có cùng số trang.","80 90 90 120\n90",`a = list(map(int,input().split()))
x = int(input())
lo,hi = 0,len(a)
while lo<hi:
    mid = (lo+hi)//2
    if a[mid]<x:
        lo = mid+1
    else:
        hi = mid
print("Vị trí từ 1:",lo+1)`),
sample(search,"HSG","Cắt dây làm vòng","Tăng số vòng cần cắt và xem độ dài tối đa.","9 12 15\n6",`a = list(map(int,input().split()))
k = int(input())
l,r = 0,max(a)+1
while l+1<r:
    m = (l+r)//2
    if sum(x//m for x in a)>=k:
        l = m
    else:
        r = m
print("Độ dài nguyên:",l)`),
sample(search,"HSG","Xếp hậu tí hon","Đổi kích thước bàn cờ từ 4 xuống 3.","4",`n = int(input())
def place(q):
    i = len(q)
    if i==n:
        print("Cột từng hàng:",q)
        return
    for j in range(n):
        if j not in q and all(abs(j-x)!=i-r for r,x in enumerate(q)):
            place(q+[j])
place([])`),
sample(search,"HSG","Mật khẩu không lặp kề","Cấm cả hai ký tự cách nhau một vị trí trùng nhau.","ABC",`alphabet = input()
def build(s):
    if len(s)==3:
        print(s)
        return
    for c in alphabet:
        if not s.endswith(c):
            build(s+c)
build("")`),
sample(search,"HSG","Kho báu tổng đích","In tất cả nhóm đá đạt tổng mong muốn.","1 2 3 4\n5",`a = list(map(int,input().split()))
target = int(input())
def find(i,left,path):
    if left==0:
        return path
    if i==len(a) or left<0:
        return None
    take = find(i+1,left-a[i],path+[a[i]])
    return take if take is not None else find(i+1,left,path)
print(find(0,target,[]))`),
sample(search,"ICPC","Khoảng cách giữa trạm","Tăng số trạm cần đặt trên đường.","1 3 4 8 12\n3",`x = sorted(map(int,input().split()))
k = int(input())
def fits(d):
    last,count = x[0],1
    for p in x[1:]:
        if p-last>=d:
            last = p
            count += 1
    return count>=k
l,r = 0,x[-1]-x[0]+1
while l+1<r:
    m = (l+r)//2
    if fits(m):
        l = m
    else:
        r = m
print("Khoảng cách nhỏ nhất tối ưu:",l)`),
sample(search,"ICPC","Hai nửa chiếc cân","Thử thêm quả cân âm vào một nửa.","1 2 4 5 6 8\n10",`a = list(map(int,input().split()))
goal = int(input())
def sums(items):
    values = [0]
    for x in items:
        values += [v+x for v in values]
    return values
from collections import Counter
mid = len(a)//2
left = Counter(sums(a[:mid]))
print("Số tập con:",sum(left[goal-v] for v in sums(a[mid:])))`),
sample(search,"ICPC","Hành trình qua bốn thành phố","In thêm thứ tự ghé thăm tối ưu.","0",`from itertools import permutations
d = [[0,4,1,6],[4,0,5,3],[1,5,0,2],[6,3,2,0]]
s = int(input())
best = float("inf")
for order in permutations([i for i in range(4) if i!=s]):
    route = (s,)+order+(s,)
    cost = sum(d[u][v] for u,v in zip(route,route[1:]))
    best = min(best,cost)
print("Vòng ngắn nhất:",best)`),
];
