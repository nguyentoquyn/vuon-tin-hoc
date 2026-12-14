type Test = [string,string];
type Family = {topic:string; format:string; parse:string; inputs:string[]};
const undirected = {
  topic:"Đồ thị",
  format:"Mạng vô hướng đơn có n đỉnh đánh số 1 đến n. Dòng đầu gồm n m (2 ≤ n ≤ 5000, 0 ≤ m ≤ 12000). Mỗi dòng trong m dòng sau gồm hai đầu u v của một cạnh.",
  parse:`n,m=map(int,input().split())
g=[[] for _ in range(n)]
for _ in range(m):
    u,v=map(int,input().split())
    g[u-1].append(v-1)
    g[v-1].append(u-1)
`,
  inputs:[
    "6 6\n1 2\n1 3\n2 3\n2 4\n4 5\n5 6",
    "2 0","2 1\n1 2","4 4\n1 2\n2 3\n3 4\n4 1",
    "7 5\n2 3\n4 5\n5 6\n6 4\n6 7","5 4\n3 1\n3 4\n3 2\n3 5",
    "6 7\n1 2\n1 3\n2 4\n3 4\n4 5\n5 6\n6 4","3 3\n1 2\n2 3\n1 3"
  ]
};
const tree = {
  topic:"Cây",
  format:"Cây gốc 1 có n đỉnh đánh số 1 đến n. Dòng đầu ghi n (1 ≤ n ≤ 5000). Với mỗi i từ 2 đến n, dòng thứ i ghi cha p của i (1 ≤ p < i). Mỗi cạnh dài 1.",
  parse:`n=int(input())
p=[0,0]+[int(input()) for _ in range(n-1)]
`,
  inputs:["7\n1\n1\n2\n2\n3\n3","1","2\n1","5\n1\n2\n3\n4","6\n1\n1\n1\n1\n1","8\n1\n2\n1\n4\n5\n5\n7","9\n1\n1\n3\n3\n3\n6\n1\n8"]
};
const grid = {
  topic:"Lưới",
  format:"Dòng đầu là số hàng h và số cột w (1 ≤ h,w ≤ 150). Tiếp theo là h xâu dài w gồm dấu chấm (ô trống) và # (tường). Hai ô kề nhau khi chung cạnh.",
  parse:`h,w=map(int,input().split())
a=[input() for _ in range(h)]
`,
  inputs:["4 5\n...#.\n##.#.\n#....\n.###.","1 1\n.","1 1\n#","1 4\n.##.","3 3\n###\n#.#\n###","3 4\n....\n....\n....","3 3\n.#.\n###\n.#.","5 5\n.....\n####.\n.....\n.####\n.....","4 4\n.###\n#..#\n#..#\n###.","3 4\n...#\n.#..\n#.#."]
};
const directed = {
  topic:"Đồ thị có hướng",
  format:"Dòng đầu ghi n m (2 ≤ n ≤ 5000, 0 ≤ m ≤ 12000). Mỗi dòng trong m dòng tiếp ghi một cung u v từ u tới v (1 ≤ u,v ≤ n, u ≠ v). Các cung đôi một khác nhau.",
  parse:`n,m=map(int,input().split())
g=[[] for _ in range(n)]
r=[[] for _ in range(n)]
for _ in range(m):
    u,v=map(int,input().split())
    g[u-1].append(v-1)
    r[v-1].append(u-1)
`,
  inputs:["5 6\n1 2\n2 3\n3 2\n3 5\n1 4\n4 5","2 0","2 1\n2 1","3 3\n1 2\n2 3\n3 1","4 4\n1 2\n1 3\n2 4\n3 4","6 5\n1 3\n3 1\n5 6\n6 5\n4 3","4 4\n3 1\n1 2\n2 4\n3 4","5 7\n1 2\n2 1\n2 3\n3 4\n4 3\n4 5\n5 4"]
};
const weighted = {
  topic:"Đường đi ngắn nhất",
  format:"Dòng đầu ghi n m (2 ≤ n ≤ 5000, 0 ≤ m ≤ 12000). Có m dòng u v c mô tả đường hai chiều giữa u và v, giá mỗi lần qua là c (1 ≤ u,v ≤ n, u ≠ v, 1 ≤ c ≤ 10⁹). Mỗi cặp đỉnh có tối đa một đường.",
  parse:`from heapq import heappop,heappush
n,m=map(int,input().split())
g=[[] for _ in range(n)]
for _ in range(m):
    u,v,c=map(int,input().split())
    g[u-1].append((v-1,c))
    g[v-1].append((u-1,c))
inf=10**18
`,
  inputs:["4 5\n1 2 7\n1 3 3\n3 2 4\n3 4 9\n2 4 5","2 0","2 1\n1 2 1","3 2\n1 2 5\n2 3 5","4 4\n1 2 5\n2 4 5\n1 3 4\n3 4 6","5 4\n1 5 99\n2 4 1\n3 5 2\n4 3 10","4 2\n1 2 1\n3 4 2","4 3\n1 2 1000000000\n2 3 1000000000\n3 4 1000000000","3 3\n1 2 1\n2 3 1\n1 3 3"]
};
const links = {
  topic:"DSU",
  format:"Có n trạm đánh số 1 đến n. Dòng đầu ghi n m (2 ≤ n ≤ 5000, 0 ≤ m ≤ 12000). Theo thứ tự thời gian, m dòng sau mỗi dòng ghi hai trạm u v khác nhau được nối bằng dây hai chiều. Dây đã nối vẫn giữ nguyên, một cặp có thể nối nhiều lần.",
  parse:`n,m=map(int,input().split())
edges=[tuple(map(int,input().split())) for _ in range(m)]
`,
  inputs:["5 6\n2 4\n1 2\n4 5\n1 4\n3 5\n4 2","2 0","2 1\n1 2","3 3\n1 2\n2 1\n1 2","5 4\n2 3\n3 4\n4 5\n1 5","6 5\n1 3\n4 5\n2 6\n5 6\n4 2","4 5\n2 4\n3 1\n2 3\n1 4\n3 4","3 2\n1 3\n1 2"]
};
const bfs=`q=[0]
d=[-1]*n
d[0]=0
for u in q:
    for v in g[u]:
        if d[v]<0:
            d[v]=d[u]+1
            q.append(v)
`;
const subtree=`s=[1]*(n+1)
for i in range(n,1,-1):
    s[p[i]]+=s[i]
`;
const dirs=`from collections import deque
dirs=[(0,1),(1,0),(0,-1),(-1,0)]
`;
const scc=`seen=set()
order=[]
for s in range(n):
    stack=[s]
    while stack:
        u=stack.pop()
        if u<0:
            order.append(~u)
        elif u not in seen:
            seen.add(u)
            stack.append(~u)
            stack.extend(g[u])
comp=[-1]*n
sizes=[]
for s in reversed(order):
    if comp[s]!=-1: continue
    q=[s]
    comp[s]=len(sizes)
    for u in q:
        for v in r[u]:
            if comp[v]==-1:
                comp[v]=comp[s]
                q.append(v)
    sizes.append(len(q))
`;
const dsu=`p=list(range(n+1))
size=[1]*(n+1)
def root(u):
    while p[u]!=u:
        p[u]=p[p[u]]
        u=p[u]
    return u
`;

function problem(id:string, name:string, f:Family, difficulty:1|2|3, goal:string, solution:string, answers:number[]) {

  if (answers.length!==f.inputs.length) throw Error(id);
  const tests:Test[]=f.inputs.map((input,i)=>[input,String(answers[i])]);
  return [id,name,f.topic,difficulty,f.format+" "+goal,f.parse+solution,tests] as const;
}
export const graphs = [
  /* @__PURE__ */ problem("cg-01","Đèn ở ngã rẽ",undirected,1,"Tại mỗi đỉnh, số đèn cần lắp bằng bình phương số cạnh kề. In tổng số đèn.",`print(sum(len(t)**2 for t in g))`,[26, 0, 2, 16, 20, 20, 36, 12]),
  /* @__PURE__ */ problem("cg-02","Đỉnh gió",undirected,1,"Đỉnh i cao i mét. In số đỉnh cao hơn mọi đỉnh kề nó, tính cả đỉnh cô lập.",`print(sum(all(v<u for v in g[u]) for u in range(n)))`,[2, 2, 1, 1, 3, 2, 1, 1]),
  /* @__PURE__ */ problem("cg-03","Nối ngang tầng",undirected,2,"Tầng của một đỉnh là khoảng cách ít cạnh nhất đến đỉnh 1. In số cạnh có hai đầu cùng tầng, bỏ qua đỉnh không đến được từ 1.",bfs+`print(sum(d[u]==d[v] for u in q for v in g[u])//2)`,[1, 0, 0, 0, 0, 0, 1, 1]),
  /* @__PURE__ */ problem("cg-04","Rừng tín hiệu",undirected,2,"In số thành phần liên thông không chứa chu trình. Một đỉnh cô lập cũng là một thành phần như vậy.",`seen=set()
ans=0
for s in range(n):
    if s in seen: continue
    seen.add(s)
    q=[s]
    for u in q:
        for v in g[u]:
            if v not in seen:
                q.append(v)
                seen.add(v)
    ans+=sum(len(g[u]) for u in q)==2*(len(q)-1)
print(ans)`,[0, 2, 1, 0, 2, 1, 0, 0]),
  /* @__PURE__ */ problem("cg-05","Chuyến tàu hai nhịp",undirected,3,"Tìm hành trình từ đỉnh 1 tới n qua số cạnh chẵn ít nhất. Được phép lặp đỉnh và cạnh. In số cạnh hoặc −1 nếu không có.",`d=[[-1,-1] for _ in g]
d[0][0]=0
q=[(0,0)]
for u,t in q:
    for v in g[u]:
        if d[v][1-t]<0:
            d[v][1-t]=d[u][t]+1
            q.append((v,1-t))
print(d[-1][0])`,[4, -1, -1, -1, -1, 2, 4, 2]),
  /* @__PURE__ */ problem("cg-06","Tổn thất khi đứt cáp",undirected,3,"Với từng cạnh, giả sử chỉ cạnh ấy bị xóa. Đếm số cặp đỉnh không thứ tự vốn liên thông nhưng nay mất liên lạc. In tổng các số đếm trên m giả sử.",`tin=[-1]*n
low=[0]*n
sz=[1]*n
clock=ans=0
for s in range(n):
    if tin[s]>=0: continue
    cut=[]
    low[s]=tin[s]=clock
    clock+=1
    stack=[(s,-1,iter(g[s]))]
    while stack:
        u,p,it=stack[-1]
        v=next(it,None)
        if v is None:
            stack.pop()
            if p>=0:
                sz[p]+=sz[u]
                low[p]=min(low[p],low[u])
                if low[u]>tin[p]: cut.append(sz[u])
        elif v!=p:
            if tin[v]<0:
                low[v]=tin[v]=clock
                clock+=1
                stack.append((v,u,iter(g[v])))
            else:
                low[u]=min(low[u],tin[v])
    ans+=sum(x*(sz[s]-x) for x in cut)
print(ans)`,[22, 0, 1, 0, 4, 16, 0, 0]),
  /* @__PURE__ */ problem("cg-07","Vành lá chẵn",tree,1,"In số đỉnh cách gốc một khoảng chẵn, kể cả gốc.",`d=[0]*(n+1)
for i in range(2,n+1):
    d[i]=d[p[i]]+1
print(sum(x%2==0 for x in d[1:]))`,[5, 1, 1, 3, 1, 4, 5]),
  /* @__PURE__ */ problem("cg-08","Cành cuối mùa",tree,1,"Mỗi đỉnh không có con ra một hoa. In số hoa.",`print(n-len(set(p[2:])))`,[4, 1, 1, 1, 5, 3, 5]),
  /* @__PURE__ */ problem("cg-09","Hộp thư dưới tán",tree,2,"Mỗi đỉnh chọn hai người đưa thư trong cây con của mình, kể cả chính nó. Hai vai trò phân biệt và có thể chọn trùng. In tổng số cách chọn của tất cả đỉnh.",subtree+`print(sum(x*x for x in s[1:]))`,[71, 1, 5, 55, 41, 116, 119]),
  /* @__PURE__ */ problem("cg-10","Nhà sách lưu động",tree,2,"Đặt nhà sách tại một đỉnh. In tổng khoảng cách từ đó đến tất cả đỉnh nhỏ nhất có thể.",subtree+`d=[0,sum(s[2:])]
for i in range(2,n+1):
    d.append(d[p[i]]+n-2*s[i])
print(min(d[1:]))`,[10, 0, 1, 6, 5, 14, 13]),
  /* @__PURE__ */ problem("cg-11","Đêm đom đóm",tree,3,"Chọn một tập đỉnh để thắp sáng sao cho không có hai đỉnh kề cùng sáng. In số cách chọn, kể cả tập rỗng, modulo 1000000007.",`mod=1000000007
yes=[1]*(n+1)
no=[1]*(n+1)
for i in range(n,1,-1):
    yes[p[i]]=yes[p[i]]*no[i]%mod
    no[p[i]]=no[p[i]]*(yes[i]+no[i])%mod
print((yes[1]+no[1])%mod)`,[41, 2, 3, 13, 33, 58, 108]),
  /* @__PURE__ */ problem("cg-12","Song ca trên cây",tree,3,"Mỗi tiết mục dùng hai đỉnh kề nhau. Một đỉnh được tham gia tối đa một tiết mục. In số tiết mục lớn nhất.",`used=set()
for v in range(n,1,-1):
    if v not in used and p[v] not in used:
        used.add(v)
        used.add(p[v])
print(len(used)//2)`,[2, 0, 1, 2, 1, 4, 4]),
  /* @__PURE__ */ problem("cg-13","Viền vườn ươm",grid,1,"In tổng số cạnh đơn vị ngăn ô trống với tường hoặc với bên ngoài lưới.",dirs+`ans=0
for i in range(h):
    for j in range(w):
        if a[i][j]=='.':
            for x,y in dirs:
                r,c=i+x,j+y
                if not (0<=r<h and 0<=c<w) or a[r][c]=='#': ans+=1
print(ans)`,[28, 4, 0, 8, 4, 14, 16, 36, 16, 20]),
  /* @__PURE__ */ problem("cg-14","Góc đặt kính",grid,1,"In số hình vuông 2 × 2 chỉ gồm ô trống. Các hình được phép chồng lấn.",`print(sum(a[i][j:j+2]==a[i+1][j:j+2]=='..' for i in range(h-1) for j in range(w-1)))`,[0, 0, 0, 0, 0, 6, 0, 0, 1, 0]),
  /* @__PURE__ */ problem("cg-15","Hồ nước kín",grid,2,"In số ô trống không thể đến bất cứ ô biên nào bằng các bước sang ô trống kề nhau. Ô trống trên biên tự đến được chính nó.",dirs+`q=[(i,j) for i in range(h) for j in range(w) if a[i][j]=='.' and (i in (0,h-1) or j in (0,w-1))]
seen=set(q)
for i,j in q:
    for x,y in dirs:
        r,c=i+x,j+y
        if 0<=r<h and 0<=c<w and a[r][c]=='.' and (r,c) not in seen:
            seen.add((r,c))
            q.append((r,c))
print(sum(row.count('.') for row in a)-len(q))`,[0, 0, 0, 0, 1, 0, 0, 0, 4, 0]),
  /* @__PURE__ */ problem("cg-16","Chiếc búa dùng một lần",grid,2,"Được đổi tối đa một tường thành ô trống, kể cả ở điểm đầu hoặc cuối. In số bước ít nhất từ góc trên trái đến góc dưới phải, mỗi bước sang ô trống kề. In −1 nếu không tới được.",dirs+`src=(0,0,int(a[0][0]=='#'))
q=[src]
d={src:0}
ans=-1
for i,j,t in q:
    if i==h-1 and j==w-1:
        ans=d[i,j,t]
        break
    for x,y in dirs:
        r,c=i+x,j+y
        if 0<=r<h and 0<=c<w:
            s=t+(a[r][c]=='#')
            if s<=1 and (r,c,s) not in d:
                d[r,c,s]=d[i,j,t]+1
                q.append((r,c,s))
print(ans)`,[7, 0, 0, -1, -1, 5, -1, 8, -1, 5]),
  /* @__PURE__ */ problem("cg-17","Ống nước ít khớp",grid,3,"Đi từ góc trên trái đến góc dưới phải chỉ qua các ô trống kề nhau. In số lần đổi hướng ít nhất giữa hai bước liên tiếp, không tính hướng xuất phát. In −1 nếu vô nghiệm, kể cả khi một đầu là tường.",dirs+`inf=10**9
d={}
q=deque()
if a[0][0]=='.':
    for k in range(4):
        d[0,0,k]=0
        q.append((0,0,k))
while q:
    i,j,k=q.popleft()
    for t,(x,y) in enumerate(dirs):
        r,c=i+x,j+y
        if 0<=r<h and 0<=c<w and a[r][c]=='.':
            cost=d[i,j,k]+(t!=k)
            if cost<d.get((r,c,t),inf):
                d[r,c,t]=cost
                if t==k: q.appendleft((r,c,t))
                else: q.append((r,c,t))
ans=min(d.get((h-1,w-1,k),inf) for k in range(4))
print(-1 if ans==inf else ans)`,[3, 0, -1, -1, -1, 1, -1, 4, -1, 3]),
  /* @__PURE__ */ problem("cg-18","Sân tập lớn nhất",grid,3,"In diện tích lớn nhất theo số ô của một hình chữ nhật song song trục chỉ gồm ô trống. In 0 nếu không có.",`b=[0]*(w+1)
ans=0
for row in a:
    for j,t in enumerate(row):
        b[j]=b[j]+1 if t=='.' else 0
    stack=[]
    for i,x in enumerate(b):
        while stack and b[stack[-1]]>x:
            y=b[stack.pop()]
            ans=max(ans,y*(i-1-(stack[-1] if stack else -1)))
        stack.append(i)
print(ans)`,[4, 1, 0, 1, 1, 12, 1, 5, 4, 3]),
  /* @__PURE__ */ problem("cg-19","Trạm phát độc lập",directed,1,"In số đỉnh có ít nhất một cung đi ra và không có cung đi vào.",`print(sum(bool(g[u]) and not r[u] for u in range(n)))`,[1, 0, 1, 0, 1, 1, 1, 0]),
  /* @__PURE__ */ problem("cg-20","Đổi thư",directed,1,"In số cặp đỉnh không thứ tự có cung trực tiếp theo cả hai chiều.",`print(sum(len(set(g[u])&set(r[u])) for u in range(n))//2)`,[1, 0, 0, 0, 0, 2, 0, 3]),
  /* @__PURE__ */ problem("cg-21","Điểm dừng hợp lệ",directed,2,"In số đỉnh có thể xuất hiện trên ít nhất một hành trình theo chiều cung từ 1 đến n. Cho phép lặp đỉnh, tính cả điểm đầu và cuối nếu đi được.",`def reach(s,adj):
    q=[s]
    seen={s}
    for u in q:
        for v in adj[u]:
            if v not in seen:
                q.append(v)
                seen.add(v)
    return seen
print(len(reach(0,g)&reach(n-1,r)))`,[5, 0, 0, 3, 4, 0, 3, 5]),
  /* @__PURE__ */ problem("cg-22","Lịch duy nhất",directed,2,"Một lịch là hoán vị của các đỉnh sao cho u đứng trước v với mọi cung u v. In 0 nếu không có lịch, 1 nếu có đúng một lịch, 2 nếu có nhiều lịch.",`d=list(map(len,r))
q=[u for u in range(n) if not d[u]]
ways=1
for _ in range(n):
    if not q:
        ways=0
        break
    if len(q)>1: ways=2
    u=q.pop()
    for v in g[u]:
        d[v]-=1
        if d[v]==0: q.append(v)
print(ways)`,[0, 2, 1, 0, 2, 0, 1, 0]),
  /* @__PURE__ */ problem("cg-23","Đích đến chung",directed,3,"In số đỉnh mà mọi đỉnh đều có thể đi tới theo chiều cung. Cho phép hành trình dài 0.",scc+`sinks=set(comp)
for u in range(n):
    for v in g[u]:
        if comp[u]!=comp[v]:
            sinks.discard(comp[u])
print(sizes[sinks.pop()] if len(sinks)==1 else 0)`,[1, 0, 1, 3, 1, 0, 1, 3]),
  /* @__PURE__ */ problem("cg-24","Vòng lặp chuyển phát",directed,3,"In số đỉnh thuộc ít nhất một chu trình có hướng.",scc+`print(sum(s for s in sizes if s>1))`,[2, 0, 0, 3, 0, 4, 0, 5]),
  /* @__PURE__ */ problem("cg-25","Phiếu thử đường",weighted,1,"Mỗi đỉnh có đường kề mua một vé cho đường rẻ nhất kề nó. Hai đầu cùng mua vé một đường vẫn tính hai lần. In tổng tiền.",`print(sum(min(c for v,c in row) for row in g if row))`,[15, 0, 2, 15, 18, 105, 6, 4000000000, 3]),
  /* @__PURE__ */ problem("cg-26","Tuyến không trung chuyển",weighted,1,"Chỉ xét hành trình từ 1 tới n đi qua nhiều nhất một đỉnh trung gian. In chi phí nhỏ nhất hoặc −1 nếu không có.",`last=dict(g[-1])
last[n-1]=0
ans=min((c+last[v] for v,c in g[0] if v in last),default=-1)
print(ans)`,[12, -1, 1, 10, 10, 99, -1, -1, 2]),
  /* @__PURE__ */ problem("cg-27","Gói vé mười đồng",weighted,2,"In số đỉnh khác 1 có thể đi tới từ 1 với tổng giá không quá 10.",`d=[inf]*n
d[0]=0
q=[(0,0)]
while q:
    cost,u=heappop(q)
    if d[u]!=cost: continue
    for v,c in g[u]:
        if cost+c<d[v]:
            d[v]=cost+c
            heappush(q,(d[v],v))
print(sum(x<=10 for x in d)-1)`,[2, 0, 1, 2, 3, 0, 1, 0, 2]),
  /* @__PURE__ */ problem("cg-28","Mã giảm nửa giá",weighted,2,"Từ 1 tới n được dùng tối đa một mã giảm giá cho một lần qua đường, đổi c thành phần nguyên của c/2. In chi phí nhỏ nhất hoặc −1 nếu không tới được.",`d=[[inf,inf] for _ in g]
d[0][0]=0
q=[(0,0,0)]
while q:
    cost,u,t=heappop(q)
    if d[u][t]!=cost: continue
    for v,c in g[u]:
        for s in range(t,2):
            x=cost+(c if t==s else c//2)
            if x<d[v][s]:
                d[v][s]=x
                heappush(q,(x,v,s))
print(-1 if min(d[-1])==inf else min(d[-1]))`,[7, -1, 0, 7, 7, 49, -1, 2500000000, 1]),
  /* @__PURE__ */ problem("cg-29","Đếm tuyến tiết kiệm",weighted,3,"In số hành trình khác nhau từ 1 tới n có tổng chi phí nhỏ nhất, modulo 1000000007. Hai hành trình phân biệt nếu dãy đỉnh khác nhau. In 0 nếu không thể đến.",`d=[inf]*n
d[0]=0
ways=[0]*n
ways[0]=1
q=[(0,0)]
while q:
    cost,u=heappop(q)
    if d[u]!=cost: continue
    for v,c in g[u]:
        if cost+c<d[v]:
            d[v]=cost+c
            ways[v]=ways[u]
            heappush(q,(d[v],v))
        elif cost+c==d[v]:
            ways[v]=(ways[v]+ways[u])%1000000007
print(ways[-1])`,[3, 0, 1, 1, 2, 1, 0, 1, 1]),
  /* @__PURE__ */ problem("cg-30","Mức giá thứ nhì",weighted,3,"Xét mọi hành trình từ 1 đến n, cho phép lặp đỉnh và đường. In mức chi phí nhỏ thứ hai phân biệt, hoặc −1 nếu không đủ hai mức.",`d=[[] for _ in g]
q=[(0,0)]
while q:
    cost,u=heappop(q)
    if cost in d[u] or len(d[u])==2: continue
    d[u].append(cost)
    for v,c in g[u]:
        if len(d[v])<2: heappush(q,(cost+c,v))
print(d[-1][1] if len(d[-1])==2 else -1)`,[18, -1, 3, 20, 18, 103, -1, 5000000000, 3]),
  /* @__PURE__ */ problem("cg-31","Phủ dây lần đầu",links,1,"In chỉ số lượt nối đầu tiên mà mọi trạm đều có ít nhất một dây kề. Các lượt tính từ 1. In −1 nếu không có.",`seen=set()
for i,(u,v) in enumerate(edges,1):
    seen.update((u,v))
    if len(seen)==n:
        print(i)
        break
else: print(-1)`,[5, -1, 1, -1, 4, 3, 2, 2]),
  /* @__PURE__ */ problem("cg-32","Dây dự phòng",links,1,"Một lượt là dự phòng khi hai trạm đã có dây trực tiếp giữa chúng trước lượt đó. In số lượt dự phòng.",`print(m-len({(min(u,v),max(u,v)) for u,v in edges}))`,[1, 0, 0, 2, 0, 0, 0, 0]),
  /* @__PURE__ */ problem("cg-33","Tin đến biên giới",links,2,"In chỉ số lượt nối sớm nhất khiến 1 và n có đường truyền qua một hay nhiều dây. Lượt đầu là 1. In −1 nếu không có.",dsu+`for i,(u,v) in enumerate(edges,1):
    p[root(u)]=root(v)
    if root(1)==root(n):
        print(i)
        break
else: print(-1)`,[3, -1, 1, -1, 4, -1, 3, 1]),
  /* @__PURE__ */ problem("cg-34","Nhật ký bắt tay",links,2,"Sau mỗi lần nối, mỗi cặp trạm khác nhau liên thông (trực tiếp hoặc gián tiếp) ghi một dòng vào sổ, không phân biệt thứ tự. In tổng số dòng sau m lần.",dsu+`ans=pairs=0
for u,v in edges:
    a,b=root(u),root(v)
    if a!=b:
        pairs+=size[a]*size[b]
        p[a]=b
        size[b]+=size[a]
    ans+=pairs
print(ans)`,[36, 0, 1, 3, 20, 20, 21, 4]),
  /* @__PURE__ */ problem("cg-35","Hai tần số",links,3,"Sau mỗi lượt được gán lại cho mỗi trạm một trong hai tần số. Hai đầu mỗi dây phải khác tần số. In chỉ số lượt đầu tiên (từ 1) không còn cách gán hợp lệ, hoặc −1 nếu luôn gán được.",`p=list(range(2*n+1))
def root(u):
    while p[u]!=u:
        p[u]=p[p[u]]
        u=p[u]
    return u
for i,(u,v) in enumerate(edges,1):
    if root(u)==root(v):
        print(i)
        break
    p[root(u)]=root(v+n)
    p[root(v)]=root(u+n)
else: print(-1)`,[4, -1, -1, -1, -1, -1, 5, -1]),
  /* @__PURE__ */ problem("cg-36","Rút trạm theo ca",links,3,"Sau khi nối đủ m dây, xét từng k từ 1 đến n. Chỉ giữ các trạm k đến n và dây có cả hai đầu được giữ. In số giá trị k mà tất cả trạm còn lại liên thông. Một trạm riêng lẻ được tính là liên thông.",dsu+`g=[[] for _ in range(n+1)]
for u,v in edges:
    g[min(u,v)].append(max(u,v))
ans=groups=0
for u in range(n,0,-1):
    groups+=1
    for v in g[u]:
        a,b=root(u),root(v)
        if a!=b:
            groups-=1
            p[a]=b
    ans+=groups==1
print(ans)`,[5, 1, 2, 1, 5, 3, 4, 2]),
] as const;

// Two stress shapes per exercise. Expected results use closed forms on a
// chain and a star, or on open and blocked boards. No solutions run here.
export function graphExtra(id:string):Test[] {
  if (!/^cg-\d{2}$/.test(id)) return [];
  const k=Number(id.slice(3));
  if (k<1 || k>36) return [];
  if (k>=13 && k<=18) {
    const h=100,w=120;
    const board=(c:string)=>[h+" "+w,...Array(h).fill(c.repeat(w))].join("\n");
    return [
      [board("."),String([2*(h+w),(h-1)*(w-1),0,h+w-2,1,h*w][k-13])],
      [board("#"),String([0,0,0,-1,-1,0][k-13])]
    ];
  }
  const n=2500;
  const mod=1000000007;
  let a=1,b=2,power=1;
  for (let i=1;i<n;i++) {
    [a,b]=[b,(a+b)%mod];
    power=power*2%mod;
  }
  const sum=n*(n*n-1)/6;
  const pathAnswers=[
    4*n-6,1,0,1,-1,sum,
    n/2,1,n*(n+1)*(2*n+1)/6,n*n/4,b,n/2,
    0,0,0,0,0,0,
    1,0,n,1,1,0,
    2*n,-1,5,2*n-3,1,2*n+2,
    n-1,0,n-1,sum,-1,n
  ];
  const starAnswers=[
    n*(n-1),n-1,0,1,-1,(n-1)**2,
    1,n-1,n*n+n-1,n-1,(power+1)%mod,1,
    0,0,0,0,0,0,
    1,0,2,2,0,0,
    2*n,2,n-1,1,1,6,
    n-1,0,n-1,sum,-1,2
  ];
  const input=(star:boolean)=>{
    const tree=k>=7 && k<=12;
    const cost=k>=25 && k<=30 ? " 2" : "";
    const rows=Array.from({length:n-1},(_,i)=>{
      const u=String(star ? 1 : i+1);
      return tree ? u : u+" "+(i+2)+cost;
    });
    return [tree?String(n):n+" "+(n-1),...rows].join("\n");
  };
  return [[input(false),String(pathAnswers[k-1])],[input(true),String(starAnswers[k-1])]];
}
