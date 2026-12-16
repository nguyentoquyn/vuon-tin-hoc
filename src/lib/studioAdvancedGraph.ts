type Level = "THPT"|"HSG"|"ICPC";
function group(topic:string, header="", input=""){
  return (level:Level,name:string,idea:string,body:string,stdin=input)=>
    ({topic,level,name,idea,code:header+body,input:stdin});
}
const tree=group("Cây",`# Gốc 0, cha luôn mang số nhỏ hơn con
p = [-1] + list(map(int,input().split()))
n = len(p)
`,"0 0 1 1 2 5");
const net=group("Mạng và ghép cặp");
const path=group("Đường đi nâng cao",`# Cung một chiều u → v có giá w
edges = [(0,1,3),(0,2,6),(1,2,1),(2,3,2),(1,3,5)]
n = 4
`);
const grid=group("Lưới và mê cung",`a = [input() for _ in range(3)]
h,w = len(a),len(a[0])
`,"....\n.##.\n....");
const near=`def near(i,j):
    for x,y in [(i+1,j),(i-1,j),(i,j+1),(i,j-1)]:
        if 0<=x<h and 0<=y<w and a[x][y]!="#":
            yield x,y
`;
export const advancedGraph=[
tree("THPT","Gia phả tí hon","In thêm số người ở thế hệ đông nhất.",`depth = [0]*n
for i in range(1,n):
    depth[i] = depth[p[i]] + 1
print("Thế hệ mỗi người:",depth)
print("Cao nhất:",max(depth))`),
tree("THPT","Tán lá cuối mùa","Chuyển một lá sang nhánh khác rồi đếm lại.",`children = [0]*n
for u in p[1:]:
    children[u] += 1
print("Lá:",[i for i in range(n) if children[i]==0])`),
tree("THPT","Lối về cội","Đổi nơi xuất phát và in đường đi theo chiều ngược.",`u = n-1
route = []
while u!=-1:
    route.append(u)
    u = p[u]
print(*route,sep=" → ")`),
tree("HSG","Quân số từng nhánh","Thử đếm riêng hậu duệ, bỏ chính nút đang xét.",`size = [1]*n
for u in range(n-1,0,-1):
    size[p[u]] += size[u]
print(size)`),
tree("HSG","Tổ tiên chung gần nhất","Chọn hai đỉnh thuộc hai nhánh khác nhau.",`u,v = 3,4
seen = set()
while u!=-1:
    seen.add(u)
    u = p[u]
while v not in seen:
    v = p[v]
print("Gặp nhau tại",v)`),
tree("HSG","Đường kính vườn cây","Thêm một nhánh dài ở gốc để thay đổi đường kính.",`down = [0]*n
best = 0
for u in range(n-1,0,-1):
    v = p[u]
    best = max(best,down[v]+1+down[u])
    down[v] = max(down[v],1+down[u])
print("Số cạnh xa nhất:",best)`),
tree("HSG","Cắt cây cân đối","Tìm mọi cạnh cùng đạt độ lệch nhỏ nhất.",`s = [1]*n
for i in range(n-1,0,-1):
    s[p[i]] += s[i]
v = min(range(1,n),key=lambda i:abs(n-2*s[i]))
print("Cắt",p[v],v,"được",s[v],"và",n-s[v])`),
tree("HSG","Đánh số vào ra","Dùng khoảng thời gian để kiểm tra một đỉnh có là hậu duệ.",`order = []
def visit(u):
    start = len(order)
    order.append(u)
    for v in range(1,n):
        if p[v]==u:
            visit(v)
    print(u,"chiếm đoạn",start,len(order)-1)
visit(0)
print(order)`),
tree("ICPC","Tiệc không ngồi cạnh sếp","Thay điểm vui của gốc và xem chọn gốc có lợi không.",`yes = [i+1 for i in range(n)]
no = [0]*n
for v in range(n-1,0,-1):
    yes[p[v]] += no[v]
    no[p[v]] += max(yes[v],no[v])
print("Điểm vui tối đa:",max(yes[0],no[0]))`),
tree("ICPC","Bưu tá đổi gốc","In đỉnh có tổng khoảng cách nhỏ nhất.",`s = [1]*n
d = [0]*n
for i in range(n-1,0,-1):
    s[p[i]] += s[i]
    d[0] += s[i]
for i in range(1,n):
    d[i] = d[p[i]] + n - 2*s[i]
print("Tổng khoảng cách:",d)`),
tree("ICPC","Bảng nhảy tổ tiên","Tăng k và xử lý khi bước vượt gốc.",`up = [p]
for _ in range(2):
    row = up[-1]
    up.append([row[x] if x!=-1 else -1 for x in row])
u,k = n-1,3
for bit in range(len(up)):
    if k>>bit&1 and u!=-1:
        u = up[bit][u]
print("Tổ tiên:",u)`),
tree("ICPC","Phủ đường bằng đèn","Thử cho mỗi nút một chi phí đèn khác nhau.",`# Mỗi cạnh cần ít nhất một đầu có đèn
on,off = [1]*n,[0]*n
for i in range(n-1,0,-1):
    on[p[i]] += min(on[i],off[i])
    off[p[i]] += on[i]
print("Ít đèn nhất:",min(on[0],off[0]))`),

net("THPT","Cổng mạng bận nhất","Tách số kết nối đến và đi.",`degree = [0]*5
for u,v in [(0,1),(2,1),(1,3),(0,4)]:
    degree[u] += 1
    degree[v] += 1
print("Cổng",degree.index(max(degree)),degree)`),
net("THPT","Đổi chỗ trong phòng máy","Thêm một yêu cầu trùng máy và in tên người phải chờ.",`taken = set()
for i,pc in enumerate(input().split()):
    if pc in taken:
        print(i,"chờ máy",pc)
    else:
        taken.add(pc)
print("Máy đang dùng:",sorted(taken))`,"A B C A D B"),
net("THPT","Bắt cặp áo thi đấu","Đổi độ lệch kích cỡ cho phép từ 1 thành 2.",`need = sorted(map(int,input().split()))
shirts = [2,3,5,8]
i = j = total = 0
while i<len(need) and j<len(shirts):
    if abs(need[i]-shirts[j])<=1:
        total += 1
        i += 1
        j += 1
    elif need[i]<shirts[j]:
        i += 1
    else:
        j += 1
print(total)`,"1 2 3 7"),
net("HSG","Ghép đội ít chênh lệch","Tính thêm chênh lệch lớn nhất của một cặp.",`a = sorted(map(int,input().split()))
b = sorted(map(int,input().split()))
print("Các cặp:",list(zip(a,b)))
print("Tổng lệch nhỏ nhất:",sum(abs(x-y) for x,y in zip(a,b)))`,"8 2 4 6\n3 1 7 9"),
net("HSG","Kiểm toán luồng nước","Thay lưu lượng một ống để tìm nút bị rò.",`balance = [0]*4
for u,v,f in [(0,1,4),(0,2,2),(1,2,1),(1,3,3),(2,3,3)]:
    balance[u] -= f
    balance[v] += f
print("Cân bằng:",balance)
print("Nút giữa hợp lệ:",all(x==0 for x in balance[1:-1]))`),
net("HSG","Tô cụm máy chủ","Thêm cáp nối hai cụm và đếm số mạng độc lập.",`p = list(range(6))
def root(x):
    while p[x]!=x:
        x = p[x]
    return x
for a,b in [(1,2),(3,4),(4,5),(0,2)]:
    p[root(a)] = root(b)
print("Đại diện:",[root(i) for i in range(6)])`),
net("HSG","Bộ chia cáp dư","In từng cạnh tạo chu trình khi nối mạng.",`group = list(range(5))
for u,v in [(0,1),(1,2),(0,2),(2,3),(3,4),(1,4)]:
    x,y = group[u],group[v]
    if x==y:
        print("Dư:",u,v)
    else:
        group = [x if z==y else z for z in group]`),
net("HSG","Phân ca nhẹ nhất","Cấm một cặp người và ca rồi tìm lại phương án.",`from itertools import permutations
cost = [[6,2,3],[2,7,1],[3,4,8]]
def score(p):
    return sum(cost[i][p[i]] for i in range(3))
best = min(permutations(range(3)),key=score)
print(best,score(best))`),
net("ICPC","Lát cắt công suất nhỏ nhất","Tăng công suất một cạnh thuộc lát cắt tối ưu.",`edges = [(0,1,5),(0,2,2),(1,2,1),(2,3,4),(1,3,2)]
cuts = []
for mask in range(4):
    s = {0}|{i+1 for i in range(2) if mask>>i&1}
    total = sum(c for u,v,c in edges if u in s and v not in s)
    cuts.append((total,sorted(s)))
print("Công suất và phía nguồn:",min(cuts))`),
net("ICPC","Đếm cách giao nhiệm vụ","Tắt một ô cho phép và xem còn bao nhiêu cách.",`ok = ["110","011","111"]
ways = [1]+[0]*7
for mask in range(7):
    i = mask.bit_count()
    for j in range(3):
        if ok[i][j]=="1" and not mask>>j&1:
            ways[mask|1<<j] += ways[mask]
print(ways[-1])`),
net("ICPC","Điều kiện Hall","Thêm một lựa chọn cho người thứ hai để ghép đủ.",`options = [{1},{1},{2,3}]
for mask in range(1,8):
    union = set()
    for i in range(3):
        if mask>>i&1:
            union.update(options[i])
    if len(union)<mask.bit_count():
        print("Nhóm thiếu chỗ:",mask)
        break
else:
    print("Ghép được hết")`),
net("ICPC","Bơm luồng qua đường tăng","Đổi công suất cổng ra và quan sát mạng dư.",`r = [[0,3,2,0],[0,0,1,2],[0,0,0,3],[0,0,0,0]]
flow = 0
while True:
    p = [0,-1,-1,-1]
    q = [0]
    for u in q:
        for v,c in enumerate(r[u]):
            if c and p[v]<0:
                p[v] = u
                q.append(v)
    if p[3]<0:
        break
    v,f = 3,float("inf")
    while v:
        f = min(f,r[p[v]][v])
        v = p[v]
    v = 3
    while v:
        r[p[v]][v] -= f
        r[v][p[v]] += f
        v = p[v]
    flow += f
print("Luồng cực đại:",flow)`),

path("THPT","Bản đồ một chiều","Thêm cung ngược và so sánh hai nửa bảng.",`matrix = [[0]*n for _ in range(n)]
for u,v,w in edges:
    matrix[u][v] = w
for row in matrix:
    print(*row)`),
path("THPT","Kiểm tra vé liên tuyến","Thử lộ trình có một đoạn ngược chiều.",`fare = {(u,v):w for u,v,w in edges}
route = list(map(int,input().split()))
total = 0
for pair in zip(route,route[1:]):
    if pair not in fare:
        print("Không có tuyến",pair)
        break
    total += fare[pair]
else:
    print(total)`,"0 1 2 3"),
path("THPT","Bảng giá đi thẳng","Tìm thêm điểm đến đắt nhất từ mỗi trạm.",`for i in range(n):
    offers = [(w,v) for u,v,w in edges if u==i]
    if offers:
        cost,dest = min(offers)
        print(i,"→",dest,"giá",cost)`),
path("HSG","Đi đúng hai chặng","Đổi số chặng thành 3 rồi so sánh chi phí.",`d = [0]+[float("inf")]*(n-1)
for _ in range(2):
    nxt = [float("inf")]*n
    for u,v,w in edges:
        nxt[v] = min(nxt[v],d[u]+w)
    d = nxt
print(d[-1])`),
path("HSG","Chặng dốc nhất","So sánh với đường có tổng độ dốc nhỏ nhất.",`# Thứ tự đỉnh là thứ tự tô pô
d = [0]+[float("inf")]*(n-1)
for i in range(n):
    for u,v,w in edges:
        if i==u:
            d[v] = min(d[v],max(d[u],w))
print("Độ dốc lớn nhất phải chịu:",d[-1])`),
path("HSG","Chuyển hàng siêu trọng","Giảm tải trọng một cây cầu và tìm nút thắt mới.",`# w là tải trọng tối đa, các cung đi từ số nhỏ lên số lớn
cap = [float("inf"),0,0,0]
for u,v,w in sorted(edges):
    cap[v] = max(cap[v],min(cap[u],w))
print(cap[-1])`),
path("HSG","Truy vết tiền thưởng âm","Tạo thêm cạnh âm không gây chu trình.",`edges.append((2,1,-1))
d = [0]+[float("inf")]*(n-1)
for _ in range(n-1):
    for u,v,w in edges:
        d[v] = min(d[v],d[u]+w)
print("Bellman-Ford:",d)`),
path("HSG","Đường găng công trình","In thêm công việc kết thúc muộn nhất trước đích.",`# Các công việc đều hướng từ số nhỏ đến số lớn
finish = [0]*n
for u,v,w in sorted(edges):
    finish[v] = max(finish[v],finish[u]+w)
print("Sớm nhất để hoàn thành:",finish[-1])`),
path("ICPC","Vé giảm một nửa","Thử cho một chặng hoàn toàn miễn phí.",`# Đồ thị không chu trình, giá giảm làm tròn xuống
d = [[float("inf")]*2 for _ in range(n)]
d[0][0] = 0
for u,v,w in sorted(edges):
    d[v][0] = min(d[v][0],d[u][0]+w)
    d[v][1] = min(d[v][1],d[u][1]+w,d[u][0]+w//2)
print("Giá thường và giá ưu đãi:",d[-1])`),
path("ICPC","Lộ trình á quân","Thay tập hợp bằng danh sách để giữ cả giá trùng.",`# Giữ hai chi phí phân biệt nhỏ nhất theo thứ tự tô pô
best = [[0],[],[],[]]
for u,v,w in sorted(edges):
    options = best[v]+[c+w for c in best[u]]
    best[v] = sorted(set(options))[:2]
print("Hai mức giá:",best[-1])`),
path("ICPC","Đếm tuyến đồng giá","Tăng giá một tuyến để phá thế hòa.",`d = [0]+[float("inf")]*(n-1)
cnt = [1,0,0,0]
for u,v,w in sorted(edges):
    alt = d[u]+w
    if alt<d[v]:
        d[v],cnt[v] = alt,cnt[u]
    elif alt==d[v]:
        cnt[v] += cnt[u]
print("Giá và số đường:",d[-1],cnt[-1])`),
path("ICPC","Vòng giảm giá vô hạn","Đổi trọng số cạnh quay lại thành -1 để loại chu trình âm.",`edges.append((2,1,-2))
d = [0]*n
for step in range(n):
    changed = False
    for u,v,w in edges:
        if d[v]>d[u]+w:
            d[v] = d[u]+w
            changed = True
print("Có chu trình âm:",changed)`),

grid("THPT","Gương trong hang","Lật thêm theo chiều dọc rồi so sánh.",`for row in a:
    print(row[::-1])`,".#..\n...#\n##.."),
grid("THPT","Xoay bản đồ","Sửa để xoay ngược chiều kim đồng hồ.",`for j in range(w):
    print("".join(row[j] for row in reversed(a)))`,"#...\n.#..\n..##"),
grid("THPT","Chu vi bồn hoa","Thêm một ô hoa liền kề và tính lại chu vi.",`perimeter = 0
for i in range(h):
    for j in range(w):
        if a[i][j]=="#":
            perimeter += 4
            if i and a[i-1][j]=="#":
                perimeter -= 2
            if j and a[i][j-1]=="#":
                perimeter -= 2
print(perimeter)`),
grid("THPT","Dò mìn mini","Chỉ đếm các ô kề theo bốn hướng.",`for i,row in enumerate(a):
    line = ""
    for j,c in enumerate(row):
        mines = sum(r[max(0,j-1):j+2].count("#") for r in a[max(0,i-1):i+2])
        line += "*" if c=="#" else str(mines)
    print(line)`),
grid("HSG","Mê cung chỉ rẽ phải và xuống","Mở thêm một ô tường để đếm đường mới.",`dp = [1]+[0]*(w-1)
for row in a:
    for j,c in enumerate(row):
        if c=="#":
            dp[j] = 0
        elif j:
            dp[j] += dp[j-1]
print("Số đường:",dp[-1])`),
grid("HSG","Vệt chân thám hiểm","Đổi thứ tự duyệt để chọn một đường ngắn khác.",near+`q = [(0,0)]
prev = {q[0]:None}
for cell in q:
    for v in near(*cell):
        if v not in prev:
            prev[v] = cell
            q.append(v)
u = (h-1,w-1)
route = []
while u in prev:
    route.append(u)
    u = prev[u]
print(route[::-1])`),
grid("HSG","Kho báu trên dốc","Cho phép đi chéo khi thu thập tiền.",`# Bắt đầu từ góc trái trên, chỉ sang phải hoặc xuống
dp = [0]*w
for row in a:
    for j,x in enumerate(row):
        dp[j] = int(x)+max(dp[j],dp[j-1] if j else 0)
print("Số xu tối đa:",dp[-1])`,"1254\n2911\n1813"),
grid("HSG","Vùng trống hình vuông","Ghi lại tọa độ góc dưới phải của hình lớn nhất.",`d = [[0]*(w+1) for _ in range(h+1)]
for i in range(1,h+1):
    for j in range(1,w+1):
        if a[i-1][j-1]==".":
            d[i][j] = 1+min(d[i-1][j],d[i][j-1],d[i-1][j-1])
print("Cạnh dài nhất:",max(map(max,d)))`,"...#\n..#.\n...."),
grid("ICPC","Mốc thời gian cháy lan","Đặt thêm một nguồn lửa và so sánh thời điểm cuối.",near+`q = [(0,0),(2,2)]
t = {v:0 for v in q}
for v in q:
    for u in near(*v):
        if u not in t:
            t[u] = t[v]+1
            q.append(u)
print("Ô cuối cùng bắt lửa sau",max(t.values()),"phút")`,"...\n.#.\n..."),
grid("ICPC","Đường đua ít khúc cua","Đổi vị trí tường rồi đếm số lần đổi hướng.",`# Chỉ đi sang phải (0) hoặc xuống (1)
d = {(0,0,0):0,(0,0,1):0}
for i in range(h):
    for j in range(w):
        if a[i][j]=="#" or i+j==0:
            continue
        for k in (0,1):
            x,y = i-k,j-1+k
            d[i,j,k] = min(d.get((x,y,k),999),1+d.get((x,y,1-k),999))
ans = min(d.get((h-1,w-1,k),999) for k in (0,1))
print(ans if ans<999 else "Bế tắc")`),
grid("ICPC","Vượt một bức tường","Thử cho phép đi qua tối đa hai ô tường.",`# Đếm đường sang phải hoặc xuống, qua tối đa một tường
d = {(-1,0,0):1}
for i in range(h):
    for j in range(w):
        wall = int(a[i][j]=="#")
        for k in range(wall,2):
            d[i,j,k] = d.get((i-1,j,k-wall),0)+d.get((i,j-1,k-wall),0)
print(sum(d.get((h-1,w-1,k),0) for k in range(2)))`),
grid("ICPC","Quét vùng đông dân","Đổi kích thước cửa sổ từ 2×2 thành 2×3.",`s = [[0]*(w+1) for _ in range(h+1)]
best = 0
for i in range(1,h+1):
    for j in range(1,w+1):
        s[i][j] = int(a[i-1][j-1])+s[i-1][j]+s[i][j-1]-s[i-1][j-1]
        if i>=2 and j>=2:
            best = max(best,s[i][j]-s[i-2][j]-s[i][j-2]+s[i-2][j-2])
print(best)`,"4321\n2631\n5522"),
];
