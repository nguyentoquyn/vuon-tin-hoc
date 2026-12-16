import type { Reading } from "./readCode.ts";

const group = (topic:string) => (id:string,level:"HSG"|"ICPC",title:string,code:string,why:string,modify:string):Reading =>
  ({id:"rnet-"+id,topic,level,title,code,why,modify});
const scc=group("Liên thông mạnh & cầu");
const flow=group("Luồng & ghép cặp");
const path=group("Đường đi nâng cao");

export const networkReadings: Reading[] = [
  scc("mutual","HSG","Đi được cả hai chiều",`go = {0, 1, 2, 3}
back = {0, 1, 4}
print(sorted(go & back))
print(sorted(go - back))`,"go chứa các đỉnh đi tới được từ 0, back chứa các đỉnh đi được về 0. Giao hai tập là thành phần liên thông mạnh chứa 0.","Cho 3 đi được về 0. Cập nhật back rồi so sánh hai dòng."),
  scc("finish","HSG","Lần ra cuối của DFS",`g = [[1, 2], [0], [3], [2]]
seen, out = set(), []
def visit(u):
    seen.add(u)
    for v in g[u]:
        if v not in seen:
            visit(v)
    out.append(u)
visit(0)
print(*out[::-1])`,"Kosaraju xét đỉnh theo thời điểm kết thúc giảm dần. Đỉnh chỉ được thêm sau khi đã duyệt xong mọi nhánh con.","Đổi g[0] thành [2, 1]. Thành phần nào vẫn đứng đầu?"),
  scc("pop","ICPC","Tách nhóm trên ngăn xếp",`stack = [0, 1, 4, 3, 2]
root = 4
part = []
while stack:
    v = stack.pop()
    part.append(v)
    if v == root:
        break
print(*part)
print(*stack)`,"Khi Tarjan xác định gốc một thành phần, các đỉnh từ đỉnh ngăn xếp tới gốc đều được lấy ra, kể cả gốc.","Giả sử gốc nhóm là 1. Đỉnh nào vẫn chờ?"),
  scc("active","ICPC","Cạnh tới nhóm đã đóng",`tin = [0, 1, 2, 3]
active = {1, 2, 3}
low = tin[3]
for v in [2, 0, 1]:
    if v in active:
        low = min(low, tin[v])
    print(low)`,"Với cạnh tới đỉnh đã thăm trong Tarjan có hướng, chỉ đỉnh còn trên ngăn xếp mới có thể hạ low. Đỉnh 0 đã rời nhóm.","Thêm 0 vào active và tìm lượt đầu khác biệt."),
  scc("condense","HSG","Nén cạnh giữa các cụm",`c = [0, 0, 1, 1, 2]
arcs = set()
for u, v in [(1, 0), (0, 2), (1, 3), (3, 4)]:
    if c[u] != c[v]:
        arcs.add((c[u], c[v]))
print(sorted(arcs))`,"Nhãn c thay cho đỉnh gốc. Cạnh nội bộ biến mất, nhiều cạnh cùng hướng giữa hai cụm chỉ còn một.","Thêm cạnh (0, 4) vào danh sách."),
  scc("sources","ICPC","Nối lại đồ thị nén",`arcs = [(0, 2), (1, 2), (2, 3)]
nodes = set(range(5))
sources = nodes - {v for u, v in arcs}
sinks = nodes - {u for u, v in arcs}
print(len(sources), len(sinks))
print(max(len(sources), len(sinks)))`,"Với DAG nén có hơn một đỉnh, số cạnh tối thiểu để liên thông mạnh là số lớn hơn giữa số nguồn và số đích. Đỉnh cô lập thuộc cả hai nhóm.","Thêm cạnh (3, 4) rồi đếm lại."),
  scc("bridge","HSG","Cạnh cây có đường vòng?",`tin = [0, 1, 2, 3, 4]
low = [0, 0, 0, 3, 3]
for u, v in [(0, 1), (1, 2), (1, 3), (3, 4)]:
    if low[v] > tin[u]:
        print(u, v)`,"Trong DFS vô hướng, nếu nhánh con quay về được chính cha thì cạnh nối cha và con không phải cầu. So sánh phải là lớn hơn nghiêm ngặt.","Thay > bằng >=. Cạnh nào bị báo nhầm?"),
  scc("root","HSG","Gốc có phải đỉnh khớp?",`parent = [-1, 0, 1, 0, 3]
children = [0]*5
for p in parent:
    if p >= 0:
        children[p] += 1
print(children[0], children[0] > 1)`,"Gốc cây DFS vô hướng là đỉnh khớp khi có ít nhất hai con trực tiếp. Số cháu không được cộng vào đây.","Chuyển cha của 3 thành 2 và xét lại gốc."),
  scc("cut","ICPC","Số mảnh khi xóa đỉnh",`tin_u = 3
pieces = 1
for child_low in [1, 3, 5]:
    if child_low >= tin_u:
        pieces += 1
print(pieces)`,"Với đỉnh không phải gốc, phía cha tạo một mảnh. Mỗi con không thể quay về tổ tiên thực sự của u tạo thêm một mảnh khi xóa u.","Giảm low của con thứ hai xuống 2. So sánh với điều kiện tìm cầu."),
  scc("parallel","ICPC","Hai cạnh cùng nối về cha",`parent_edge = 7
tin = [0, 1]
low = tin[1]
for v, edge in [(0, 7), (0, 8)]:
    if edge != parent_edge:
        low = min(low, tin[v])
print(low, low > tin[0])`,"DFS trên đa đồ thị phải bỏ qua đúng mã cạnh đã đi xuống. Cạnh song song còn lại cho phép quay về cha.","Bỏ cạnh 8 và xem cạnh 7 có trở thành cầu không."),
  scc("split","HSG","Cặp đỉnh bị chia cắt",`n = 8
for size in [1, 3, 4]:
    print(size * (n-size))`,"Mỗi dòng xét riêng một cầu trong đồ thị liên thông. Chọn một đỉnh ở mỗi phía để đếm các cặp mất liên lạc.","Thêm kích thước 5. Vì sao có hai kết quả bằng nhau?"),
  scc("sat","ICPC","Mâu thuẫn trong 2-SAT",`comp = [2, 0, 1, 1, 3, 4]
for i in range(0, len(comp), 2):
    if comp[i] == comp[i+1]:
        print(i//2)
        break
else:
    print('OK')`,"Mỗi cặp chỉ số liên tiếp biểu diễn biến và phủ định. Nếu chung thành phần liên thông mạnh trong đồ thị kéo theo thì công thức vô nghiệm.","Thử nhãn [2, 0, 1, 5, 3, 4] và quan sát nhánh else."),
  flow("balance","HSG","Kiểm tra bảo toàn luồng",`net = [0]*4
for u,v,f in [(0,1,5),(0,2,2),(1,2,1),(1,3,4),(2,3,3)]:
    net[u] -= f
    net[v] += f
print(*net)
print(all(x == 0 for x in net[1:-1]))`,"Dòng vào mang dấu dương và dòng ra mang dấu âm. Hai đỉnh trung gian phải cân bằng, nguồn và đích được phép lệch.","Giảm luồng cạnh 1 → 3 còn 3."),
  flow("push","HSG","Nút thắt trên đường tăng",`residual = [6, 3, 8]
pushed = min(residual)
print(pushed)
print(*[x-pushed for x in residual])`,"Cùng một lượng phải đi qua từng cạnh. Dung lượng dư nhỏ nhất quyết định lượng đẩy tối đa trên đường đã chọn.","Đổi cạnh giữa thành 7 rồi tìm cạnh bão hòa mới."),
  flow("cancel","HSG","Rút lại một phần luồng",`forward, reverse = 7, 0
for change in [5, -2, 4]:
    forward -= change
    reverse += change
    print(forward, reverse)`,"Với một cạnh ban đầu dung lượng 7, đi ngược trong mạng dư làm giảm luồng cũ và khôi phục dung lượng chiều thuận.","Thay −2 bằng −4 và kiểm tra tổng hai số."),
  flow("flow-cut","HSG","Hướng của lát cắt",`left = {0, 2}
total = 0
for u,v,c in [(0,2,7),(0,1,4),(1,2,9),(2,3,5)]:
    if u in left and v not in left:
        total += c
print(total)`,"Dung lượng lát cắt có hướng chỉ tính cạnh từ phía nguồn sang phía đích. Cạnh 1 → 2 đi ngược nên bị loại.","Chuyển đỉnh 2 sang phía đích rồi tính lại."),
  flow("level","ICPC","Cạnh hợp lệ trong Dinic",`level = [0, 1, 1, 2]
for u,v,r in [(0,1,2),(0,2,0),(1,2,4),(2,3,1),(3,1,3)]:
    if r and level[v] == level[u]+1:
        print(u, v)`,"Đồ thị phân lớp chỉ dùng cạnh còn dung lượng dư đi tới đúng lớp kế tiếp.","Tăng dung lượng dư của cạnh 0 → 2 lên 1."),
  flow("pointer","ICPC","Con trỏ cạnh hiện tại",`cap = [0, 2, 5, 0]
i = 0
for request in [1, 3]:
    while request and i < len(cap):
        if cap[i] == 0:
            i += 1
            continue
        x = min(request, cap[i])
        cap[i] -= x
        request -= x
    print(i, request)`,"Giả sử các cạnh đều dẫn thẳng tới đích. Con trỏ được giữ giữa hai lần đẩy và chỉ tiến khi gặp cạnh đã cạn.","Tăng yêu cầu thứ hai lên 8. Còn thiếu bao nhiêu?"),
  flow("residual","ICPC","Phía nguồn sau khi chặn",`r = [[0,2,0,0],[1,0,3,0],[0,1,0,0],[0,2,1,0]]
seen = {0}
q = [0]
for u in q:
    for v,c in enumerate(r[u]):
        if c > 0 and v not in seen:
            seen.add(v)
            q.append(v)
print(*sorted(seen))`,"Trên mạng dư, BFS từ nguồn chỉ theo cạnh dương. Nếu không gặp đích 3 thì tập đã thăm cho một phía của lát cắt cực tiểu.","Cho r[2][3] = 1 trước BFS. Đích còn bị chặn không?"),
  flow("cost","ICPC","Chi phí khi đổi tuyến",`cost = 21
for unit, amount in [(-4, 2), (1, 2), (3, 1)]:
    cost += unit * amount
    print(cost)`,"Đi qua cạnh dư ngược hoàn lại chi phí của luồng cũ. Vì thế đơn giá đầu tiên âm và tổng tạm giảm.","Nếu dùng nhầm +4 thay vì −4 thì tổng cuối lệch bao nhiêu?"),
  flow("hall","HSG","Nhóm thiếu chỗ",`g = [{0}, {0}, {1,2}]
for group in [(0,), (0,1), (0,1,2)]:
    seats = set()
    for u in group:
        seats.update(g[u])
    print(len(seats) < len(group))`,"Điều kiện Hall xét số láng giềng phân biệt của từng tập con. Chỉ cần một nhóm thiếu chỗ là không thể ghép hết phía trái.","Cho người 1 chọn thêm ghế 1 rồi xét ba nhóm trên."),
  flow("cover","ICPC","Phủ đỉnh từ đường xen kẽ",`L = {0,1,2,3}
seenL = {0,1,3}
seenR = {2,3}
print(*sorted(L-seenL))
print(*sorted(seenR))`,"Sau ghép cực đại về số cặp, đi xen kẽ từ các đỉnh trái tự do. Phủ đỉnh nhỏ nhất gồm trái chưa thăm và phải đã thăm.","Thêm đỉnh trái cô lập 4 vào cả L và seenL. Phủ có đổi không?"),
  flow("perm","HSG","Ghép người theo chi phí",`from itertools import permutations
a = [[4,2,5],[1,3,6],[7,2,3]]
cost, p = min((sum(a[i][v] for i,v in enumerate(q)), q)
              for q in permutations(range(3)))
print(cost)
print(*p)`,"Một hoán vị dùng mỗi việc đúng một lần. min so tổng chi phí trước rồi mới so thứ tự hoán vị nếu hòa.","Đổi a[0][1] thành 9 và tìm phương án thắng mới."),
  flow("paths","ICPC","Phủ đường đi trên DAG",`mate = [2, 3, 4, -1, -1]
starts = set(range(len(mate)))
for v in mate:
    starts.discard(v)
print(len(starts))
print(*sorted(starts))`,"mate lưu đỉnh tiếp theo ứng với cạnh ghép trên DAG tách đôi. Đỉnh không là đích của cạnh ghép sẽ bắt đầu một đường.","Thay mate[1] bằng −1 và xem đường nào bị tách."),
  path("bottleneck","HSG","Tuyến có tải trọng lớn nhất",`best = 0
for road in [[5,2],[4,4,6],[8,3]]:
    best = max(best, min(road))
    print(best)`,"Mỗi tuyến bị giới hạn bởi đoạn yếu nhất. Trong các tuyến đã xét, giữ giá trị giới hạn lớn nhất.","Tăng sức chịu tải đoạn cuối của tuyến thứ ba thành 7."),
  path("minimax","HSG","Đường ít dốc nhất",`d = [0, 8, 4, 12]
for u,v,w in [(2,1,5),(1,3,6),(2,3,9)]:
    d[v] = min(d[v], max(d[u], w))
    print(d[v])`,"Chi phí là độ dốc lớn nhất trên đường đi. Nối thêm cạnh dùng max, chọn phương án dùng min.","Giảm độ dốc cạnh 2 → 3 xuống 3."),
  path("coupon","HSG","Một vé giảm nửa giá",`full, used = 0, 999
for w in [3, 9, 4]:
    used = min(used+w, full+w//2)
    full += w
    print(full, used)`,"Vé chỉ dùng một lần trên tuyến cố định. Tại mỗi chặng có thể đã dùng vé trước đó hoặc dùng ngay bây giờ, làm tròn xuống.","Đổi giá chặng cuối thành 13. Lúc nào nên dùng vé?"),
  path("multi","HSG","Khoảng cách tới trạm gần nhất",`d = [99]*7
q = [1, 5]
for s in q:
    d[s] = 0
for u in q:
    for v in (u-1, u+1):
        if 0 <= v < 7 and d[v] == 99:
            d[v] = d[u]+1
            q.append(v)
print(*d)`,"Hai nguồn cùng khởi hành ở lớp 0. Vòng for cũng duyệt các phần tử mới nối cuối danh sách.","Đặt thêm nguồn ở 3."),
  path("count","HSG","Hai tuyến cùng ngắn nhất",`d, ways = 99, 0
for dist, count in [(7,4),(5,2),(5,3),(6,1)]:
    if dist < d:
        d, ways = dist, count
    elif dist == d:
        ways += count
    print(ways)`,"Mỗi cặp mô tả một nhóm tuyến phân biệt cùng độ dài. Gặp độ dài tốt hơn phải bỏ toàn bộ số cách cũ.","Đổi độ dài nhóm cuối thành 5."),
  path("second","ICPC","Độ dài thứ nhì phân biệt",`a = b = 999
for x in [7, 4, 4, 9, 6]:
    if x < a:
        a, b = x, a
    elif a < x < b:
        b = x
print(a, b)`,"Khi kỷ lục ngắn nhất bị phá, giá trị cũ chuyển sang vị trí hai. Hòa ở vị trí đầu không tạo độ dài mới.","Thay bất đẳng thức a < x bằng a <= x để thấy ảnh hưởng của tuyến đồng hạng."),
  path("potential","ICPC","Đổi trọng số Johnson",`h = [0, -3, -1]
s = 0
for u,v,w in [(0,1,-3),(1,2,4)]:
    x = w+h[u]-h[v]
    print(x)
    s += x
print(s-h[0]+h[2])`,"Thế tại đỉnh giữa tự triệt tiêu khi cộng các cạnh. Để khôi phục độ dài gốc, trừ thế đầu và cộng thế cuối.","Cộng 5 vào mọi thế. Trọng số mới có đổi không?"),
  path("negative","ICPC","Chu trình âm tới được",`d = [0, 999, 999]
for k in range(3):
    changed = False
    for u,v,w in [(0,1,2),(1,2,-3),(2,1,1)]:
        if d[u] != 999 and d[u]+w < d[v]:
            d[v] = d[u]+w
            changed = True
    print(d[1], changed)`,"Đồ thị ba đỉnh vẫn giảm khoảng cách ở lượt thứ ba. Chu trình 1 → 2 → 1 có trọng số âm và tới được từ nguồn.","Đổi trọng số cạnh 2 → 1 thành 3."),
  path("bounded","HSG","Giới hạn số chặng",`d = [0, 99, 99]
for step in range(2):
    nxt = d[:]
    for u,v,w in [(0,1,2),(1,2,2),(0,2,9)]:
        nxt[v] = min(nxt[v], d[u]+w)
    d = nxt
    print(d[2])`,"Chỉ đọc hàng cũ nên một lượt thêm tối đa một cạnh. Sao chép giữ lại các đường đi ngắn hơn về số chặng.","Thay d[:] bằng d rồi kiểm tra lượt đầu."),
  path("corridor","ICPC","Cạnh thuộc đường ngắn nhất",`ds = [0,2,3,5]
dt = [5,3,2,0]
for u,v,w in [(0,1,2),(0,2,4),(1,2,1),(2,3,2)]:
    if ds[u]+w+dt[v] == ds[3]:
        print(u, v)`,"ds là khoảng cách từ nguồn, dt là khoảng cách về đích. Cạnh có trọng số dương nằm trên một đường tối ưu khi tổng ba đoạn bằng độ dài tối ưu.","Đổi cạnh 0 → 2 thành 3. Kiểm tra xem hai mảng khoảng cách còn đúng không."),
  path("astar","ICPC","Ưu tiên của A sao",`from heapq import heappush, heappop
q = []
for name,g,h in [('A',3,5),('B',6,1),('C',2,5)]:
    heappush(q, (g+h, h, name))
while q:
    print(heappop(q)[2])`,"Hàng đợi xét tổng chi phí đã đi và ước lượng còn lại. Nếu hòa, đoạn mã chọn h nhỏ hơn trước.","Dùng g thay h ở khóa thứ hai và so sánh thứ tự."),
  path("cycle","ICPC","Nhảy xa trên đồ thị hàm",`nxt = [1, 2, 3, 1]
u, k = 0, 10
while k:
    if k & 1:
        u = nxt[u]
        print(u)
    nxt = [nxt[v] for v in nxt]
    k >>= 1`,"Mỗi lượt bình phương ánh xạ nên số bước nhảy tăng gấp đôi. Chỉ khi bit bằng 1 mới cập nhật vị trí.","Đổi k thành 13. Đếm số lần in trước khi chạy.")
];
