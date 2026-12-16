import type { Reading } from "./readCode.ts";

export const graphReadings: Reading[] = [
  {
    "id": "rg-degree",
    "title": "Đếm hai đầu cạnh",
    "level": "THPT",
    "topic": "Đồ thị",
    "code": "d = [0]*4\nfor u,v in [(0,1),(1,2),(0,2)]:\n    d[u] += 1\n    d[v] += 1\nprint(*d)",
    "why": "Mỗi cạnh vô hướng tăng bậc cả hai đầu. Đỉnh 3 cô lập nên bậc bằng 0.",
    "modify": "Thêm cạnh (1,3) rồi kiểm tra tổng bậc."
  },
  {
    "id": "rg-in",
    "title": "Bậc vào và bậc ra",
    "level": "THPT",
    "topic": "Đồ thị",
    "code": "g = [[1,2],[2],[],[1]]\nd = [0]*4\nfor row in g:\n    for v in row:\n        d[v] += 1\nprint(d[2], len(g[2]))",
    "why": "Mỗi lần 2 xuất hiện trong một danh sách kề là một cung đi vào 2. Độ dài g[2] đếm cung đi ra.",
    "modify": "Thay g[2] bằng [3] và in cả d."
  },
  {
    "id": "rg-matrix",
    "title": "Đường đi hai bước",
    "level": "THPT",
    "topic": "Đồ thị",
    "code": "a = [[0,1,1],[0,0,1],[0,0,0]]\nfor v in range(3):\n    print(sum(a[0][k]*a[k][v] for k in range(3)))",
    "why": "Mỗi tích bằng 1 khi có cả hai cung từ 0 qua k tới v. Cung trực tiếp 0 tới 2 chỉ dài một bước.",
    "modify": "Thêm cung từ 2 về 0. Đích nào có thêm một cách đến?"
  },
  {
    "id": "rg-dfs",
    "title": "Thứ tự trên ngăn xếp",
    "level": "THPT",
    "topic": "Đồ thị",
    "code": "g = [[1,2],[3],[],[]]\nst = [0]\nwhile st:\n    u = st.pop()\n    print(u)\n    st.extend(g[u])",
    "why": "Ngăn xếp lấy phần tử cuối trước. Đỉnh 2 được thêm sau 1 nên được lấy ra trước.",
    "modify": "Đảo danh sách con trước khi extend."
  },
  {
    "id": "rg-bfs",
    "title": "Khoảng cách theo lớp",
    "level": "THPT",
    "topic": "Đồ thị",
    "code": "g = [[1,2],[3],[3],[],[]]\nd = [0,-1,-1,-1,-1]\nq = [0]\nwhile q:\n    u = q.pop(0)\n    for v in g[u]:\n        if d[v] == -1:\n            d[v] = d[u]+1\n            q.append(v)\nprint(*d)",
    "why": "BFS đánh dấu khi đưa đỉnh vào hàng đợi. Đỉnh 3 chỉ được thêm một lần, còn 4 không thể tới từ 0.",
    "modify": "Thêm cung từ 0 tới 3 rồi kiểm tra khoảng cách."
  },
  {
    "id": "rg-components",
    "title": "Các đảo tách biệt",
    "level": "THPT",
    "topic": "Đồ thị",
    "code": "g = [[1],[0],[3],[2],[]]\nseen = set()\ndef visit(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen:\n            visit(v)\nfor i in range(5):\n    if i not in seen:\n        print(i)\n        visit(i)",
    "why": "Mỗi lần bắt đầu DFS mới là một thành phần liên thông. Chương trình in đỉnh nhỏ nhất trong từng thành phần.",
    "modify": "Nối hai chiều 1 với 2 rồi đếm số dòng in."
  },
  {
    "id": "rg-grid",
    "title": "Biên của lưới",
    "level": "THPT",
    "topic": "Đồ thị",
    "code": "a = ['..#','...']\nfor x,y in [(0,0),(0,1),(1,1)]:\n    k = 0\n    for i,j in [(x-1,y),(x+1,y),(x,y-1),(x,y+1)]:\n        if 0<=i<2 and 0<=j<3 and a[i][j]=='.':\n            k += 1\n    print(k)",
    "why": "Bốn hướng chỉ tính ô trống bên trong lưới. Kiểm tra biên trước khi đọc ô tránh việc chỉ số âm trỏ tới cuối dãy.",
    "modify": "Đổi ô tường thành ô trống. Ô nào có thêm hàng xóm?"
  },
  {
    "id": "rg-bipartite",
    "title": "Chu trình lẻ",
    "level": "HSG",
    "topic": "Đồ thị",
    "code": "g = [[1,2],[0,2],[0,1]]\ncolor = [0,-1,-1]\nq = [0]\nbad = 0\nwhile q:\n    u = q.pop(0)\n    for v in g[u]:\n        if color[v]<0:\n            color[v] = 1-color[u]\n            q.append(v)\n        elif color[v]==color[u]:\n            bad += 1\nprint(bad)",
    "why": "Cả 1 và 2 đều nhận màu đối với 0. Cạnh nối chúng gây xung đột và được xét từ cả hai đầu.",
    "modify": "Xóa cả hai chiều của cạnh 1–2."
  },
  {
    "id": "rg-topo",
    "title": "Hàng đợi Kahn",
    "level": "HSG",
    "topic": "Đồ thị",
    "code": "g = [[2],[2,3],[],[]]\nd = [0,0,2,1]\nq = [0,1]\nwhile q:\n    u = q.pop(0)\n    print(u)\n    for v in g[u]:\n        d[v] -= 1\n        if d[v]==0:\n            q.append(v)",
    "why": "Khi loại 1, cả 2 và 3 đều hết điều kiện phụ thuộc. Thứ tự trong g[1] quyết định thứ tự thêm chúng.",
    "modify": "Đảo g[1] rồi thử xem thứ tự mới vẫn hợp lệ không."
  },
  {
    "id": "rg-paths",
    "title": "Đếm đường trên DAG",
    "level": "HSG",
    "topic": "Đồ thị",
    "code": "g = [[1,2],[2,3],[3],[]]\nways = [1,0,0,0]\nfor u in range(4):\n    for v in g[u]:\n        ways[v] += ways[u]\nprint(*ways)",
    "why": "Các đỉnh đã theo thứ tự tô pô. Mỗi đường tới u có thể nối thêm một cung u tới v.",
    "modify": "Xóa cung 1 tới 2 và đếm lại đường tới 3."
  },
  {
    "id": "rg-relax",
    "title": "Một lượt Bellman–Ford",
    "level": "HSG",
    "topic": "Đồ thị",
    "code": "edges = [(1,2,-2),(0,1,5),(0,2,9)]\nd = [0,99,99]\nfor _ in range(2):\n    for u,v,w in edges:\n        if d[u]<99:\n            d[v] = min(d[v],d[u]+w)\n    print(d[2])",
    "why": "Cung từ 1 tới 2 được xét trước khi tìm thấy đường tới 1. Phải chờ lượt sau mới sử dụng được đường qua 1.",
    "modify": "Đảo thứ tự các cạnh và so sánh lượt đầu."
  },
  {
    "id": "rg-dijkstra",
    "title": "Mục cũ trong heap",
    "level": "HSG",
    "topic": "Đồ thị",
    "code": "from heapq import heappop,heappush\ng = [[(1,7),(2,2)],[],[(1,1)]]\nd = [0,99,99]\nq = [(0,0)]\nwhile q:\n    t,u = heappop(q)\n    if t != d[u]:\n        continue\n    print(u,t)\n    for v,w in g[u]:\n        if t+w<d[v]:\n            d[v] = t+w\n            heappush(q,(d[v],v))",
    "why": "Đỉnh 1 xuất hiện hai lần trong heap. Mục có chi phí 7 bị bỏ qua vì đường qua 2 đã giảm chi phí xuống 3.",
    "modify": "Đổi trọng số 7 thành 3. Còn mục cũ nào trong heap?"
  },
  {
    "id": "rg-mst",
    "title": "Kruskal bỏ cạnh nào?",
    "level": "HSG",
    "topic": "Đồ thị",
    "code": "p = list(range(4))\ndef root(x):\n    while x != p[x]:\n        x = p[x]\n    return x\ns = 0\nfor w,u,v in sorted([(3,0,2),(1,0,1),(4,2,3),(2,1,2)]):\n    a,b = root(u),root(v)\n    if a != b:\n        p[a] = b\n        s += w\nprint(s)",
    "why": "Hai cạnh nhẹ nhất đã nối 0 với 2. Thêm cạnh trọng số 3 sẽ tạo chu trình nên chỉ cần nối thêm 3 bằng cạnh trọng số 4.",
    "modify": "Đổi trọng số cạnh 0–2 thành 0 rồi chọn lại cây khung."
  },
  {
    "id": "rg-floyd",
    "title": "Đỉnh trung gian Floyd",
    "level": "HSG",
    "topic": "Đồ thị",
    "code": "d = [[0,2,9],[99,0,3],[1,99,0]]\nfor k in range(3):\n    for u in range(3):\n        for v in range(3):\n            d[u][v] = min(d[u][v],d[u][k]+d[k][v])\n    print(d[0][2],d[1][0])",
    "why": "Mỗi lượt cho phép dùng thêm đỉnh k. Đường 0 tới 2 ngắn hơn khi qua 1, còn đường 1 tới 0 cần qua 2.",
    "modify": "Đổi chi phí 0 tới 2 từ 9 thành 4."
  },
  {
    "id": "rg-zero",
    "title": "BFS trọng số 0–1",
    "level": "ICPC",
    "topic": "Đồ thị",
    "code": "from collections import deque\nq = deque([0])\ng = [[(1,1),(2,0)],[],[(1,0)]]\nd = [0,9,9]\nwhile q:\n    u = q.popleft()\n    print(u)\n    for v,w in g[u]:\n        if d[u]+w<d[v]:\n            d[v] = d[u]+w\n            if w:\n                q.append(v)\n            else:\n                q.appendleft(v)",
    "why": "Cạnh 0 đưa đỉnh lên đầu deque. Đỉnh 1 được cải thiện qua 2 nhưng mục cũ vẫn còn nên 1 được lấy ra hai lần.",
    "modify": "Đổi trọng số cung 2 tới 1 thành 1."
  },
  {
    "id": "rg-scc",
    "title": "Đồ thị đảo chiều",
    "level": "ICPC",
    "topic": "Đồ thị",
    "code": "g = [[1],[0,2],[3],[2]]\nr = [[],[],[],[]]\nfor u in range(4):\n    for v in g[u]:\n        r[v].append(u)\ndef reach(a):\n    q = [1]\n    seen = {1}\n    while q:\n        for v in a[q.pop()]:\n            if v not in seen:\n                seen.add(v)\n                q.append(v)\n    return seen\nprint(sorted(reach(g) & reach(r)))",
    "why": "Trên đồ thị đảo, các đỉnh tới được từ 1 chính là các đỉnh đi được tới 1 ở đồ thị gốc. Giao hai tập cho thành phần liên thông mạnh chứa 1.",
    "modify": "Thêm cung từ 3 về 0 trước khi tạo đồ thị đảo."
  },
  {
    "id": "rg-matching",
    "title": "Đường tăng ghép cặp",
    "level": "ICPC",
    "topic": "Đồ thị",
    "code": "g = [[0,1],[0]]\nowner = [-1,-1]\ndef match(u,seen):\n    for v in g[u]:\n        if v in seen:\n            continue\n        seen.add(v)\n        if owner[v]<0 or match(owner[v],seen):\n            owner[v] = u\n            return True\n    return False\nfor u in range(2):\n    match(u,set())\n    print(*owner)",
    "why": "Khi người 1 cần vị trí 0, hàm đệ quy chuyển người 0 sang vị trí 1. Tập seen chặn việc thử lại cùng vị trí trong một lượt.",
    "modify": "Bỏ lựa chọn thứ hai của người 0."
  },
  {
    "id": "rg-euler",
    "title": "Lấy cạnh cuối trước",
    "level": "ICPC",
    "topic": "Đồ thị",
    "code": "g = [[1,2],[0],[0]]\nst = [0]\nans = []\nwhile st:\n    u = st[-1]\n    if g[u]:\n        st.append(g[u].pop())\n    else:\n        ans.append(st.pop())\nprint(*ans[::-1])",
    "why": "Hierholzer đi theo cung cuối còn lại. Chỉ khi hết cung đi ra mới đưa đỉnh vào đáp án nên phải đảo kết quả.",
    "modify": "Đổi thứ tự hai cung ra của 0."
  },
  {
    "id": "rg-leaves",
    "title": "Nút không có con",
    "level": "THPT",
    "topic": "Cây",
    "code": "g = [[1,2],[3,4],[],[],[]]\nfor i,row in enumerate(g):\n    if not row:\n        print(i)",
    "why": "Danh sách con rỗng đánh dấu lá. Vòng lặp xét theo số hiệu đỉnh, nên 2 được in trước 3.",
    "modify": "Thêm 5 làm con của 2 và thêm danh sách rỗng cho 5."
  },
  {
    "id": "rg-ancestor",
    "title": "Lần ngược về gốc",
    "level": "THPT",
    "topic": "Cây",
    "code": "p = [-1,0,0,1,3]\nv = 4\nwhile v != -1:\n    print(v)\n    v = p[v]",
    "why": "Mỗi lần tra p[v] di chuyển lên một cạnh. Gốc 0 được in trước khi v nhận giá trị canh −1.",
    "modify": "Đổi đỉnh bắt đầu thành 2."
  },
  {
    "id": "rg-pre",
    "title": "Duyệt tiền thứ tự",
    "level": "THPT",
    "topic": "Cây",
    "code": "g = [[1,2],[3,4],[],[],[]]\ndef dfs(u):\n    print(u)\n    for v in g[u]:\n        dfs(v)\ndfs(0)",
    "why": "In đỉnh ngay khi đi vào hàm nên toàn bộ nhánh 1 xuất hiện trước nhánh 2.",
    "modify": "Đưa print xuống sau vòng for trong hàm."
  },
  {
    "id": "rg-depth",
    "title": "Độ sâu từ gốc",
    "level": "THPT",
    "topic": "Cây",
    "code": "p = [-1,0,0,1,3]\nd = [0]*5\nfor i in range(1,5):\n    d[i] = d[p[i]]+1\nprint(*d)",
    "why": "Cha có chỉ số nhỏ hơn con trong dữ liệu này. Độ sâu của cha vì vậy đã được tính khi xét con.",
    "modify": "Đổi cha của 3 thành 0. Độ sâu nào thay đổi?"
  },
  {
    "id": "rg-heap",
    "title": "Cha trong cây nhị phân",
    "level": "THPT",
    "topic": "Cây",
    "code": "i = 8\nwhile i>0:\n    i = (i-1)//2\n    print(i)",
    "why": "Cây nhị phân đầy đủ đánh số từ 0 có hai con 2i+1 và 2i+2. Công thức ngược dùng phép chia lấy phần nguyên.",
    "modify": "Thử i = 7 rồi so sánh đường về gốc."
  },
  {
    "id": "rg-size",
    "title": "Kích thước cây con",
    "level": "HSG",
    "topic": "Cây",
    "code": "g = [[1,2],[3,4],[],[],[]]\ndef size(u):\n    n = 1\n    for v in g[u]:\n        n += size(v)\n    print(u,n)\n    return n\nsize(0)",
    "why": "Mỗi cây con tính cả đỉnh gốc của nó. Lệnh in nằm sau đệ quy nên các con báo kết quả trước cha.",
    "modify": "Chỉ gọi size(1) để xem một nhánh."
  },
  {
    "id": "rg-lca",
    "title": "Tổ tiên chung gần nhất",
    "level": "HSG",
    "topic": "Cây",
    "code": "p = [0,0,0,1,1,3]\na,b = 5,4\ns = {0}\nwhile a:\n    s.add(a)\n    a = p[a]\nwhile b not in s:\n    b = p[b]\nprint(b)",
    "why": "Tập s lưu cả 5 lẫn các tổ tiên. Từ 4 đi ngược lên, đỉnh đầu tiên trong s là 1.",
    "modify": "Đổi b thành 3 để thử trường hợp một đỉnh là tổ tiên của đỉnh kia."
  },
  {
    "id": "rg-height",
    "title": "Cạnh dài nhất tới lá",
    "level": "HSG",
    "topic": "Cây",
    "code": "g = [[1,2],[3,4],[],[],[]]\ndef height(u):\n    h = 0\n    for v in g[u]:\n        h = max(h,1+height(v))\n    return h\nprint(height(0), height(2))",
    "why": "Lá có chiều cao 0 theo số cạnh. Cha chọn đường dài nhất qua một con rồi cộng một cạnh.",
    "modify": "Chuyển sang đếm số đỉnh bằng cách khởi tạo h = 1."
  },
  {
    "id": "rg-tour",
    "title": "Khoảng thời gian Euler",
    "level": "HSG",
    "topic": "Cây",
    "code": "g = [[1,2],[3,4],[],[],[]]\norder = []\nstart = [0]*5\nend = [0]*5\ndef walk(u):\n    start[u] = len(order)\n    order.append(u)\n    for v in g[u]:\n        walk(v)\n    end[u] = len(order)\nwalk(0)\nprint(start[1],end[1])\nprint(order[start[1]:end[1]])",
    "why": "Mọi đỉnh thuộc cây con 1 xuất hiện liên tiếp. Mốc kết thúc là vị trí ngay sau phần tử cuối.",
    "modify": "Đảo thứ tự g[0] để thay đổi mốc bắt đầu."
  },
  {
    "id": "rg-lift",
    "title": "Bước nhảy tổ tiên",
    "level": "ICPC",
    "topic": "Cây",
    "code": "p = [0,0,1,2,2,4,5]\nup = [p]\nfor _ in range(2):\n    row = up[-1]\n    up.append([row[row[i]] for i in range(7)])\nv = 6\nfor j in range(3):\n    if 5 & (1<<j):\n        v = up[j][v]\n        print(v)",
    "why": "Mỗi hàng nhân đôi số cạnh nhảy. Số 5 có hai bit bật nên đi lên một cạnh từ 6, rồi bốn cạnh từ 5.",
    "modify": "Đổi số bước thành 3 và ghi lại hai điểm dừng."
  },
  {
    "id": "rg-independent",
    "title": "Chọn đỉnh không kề",
    "level": "ICPC",
    "topic": "Cây",
    "code": "g = [[1,2],[3,4],[],[],[]]\nw = [3,5,6,2,4]\ndef best(u):\n    skip,take = 0,w[u]\n    for v in g[u]:\n        a,b = best(v)\n        skip += max(a,b)\n        take += a\n    return skip,take\nprint(*best(0))",
    "why": "Nếu chọn 0 thì phải bỏ 1 và 2 nhưng vẫn có thể chọn 3 và 4. Khi bỏ 0, mỗi nhánh chọn trạng thái tốt nhất của nó.",
    "modify": "Đổi trọng số gốc thành 10 rồi so sánh hai trạng thái."
  },
  {
    "id": "rg-reroot",
    "title": "Đổi gốc trên một cạnh",
    "level": "ICPC",
    "topic": "Cây",
    "code": "p = [0,0,0,1,1]\nsize = [1]*5\nfor u in range(4,0,-1):\n    size[p[u]] += size[u]\nd = [6,0,0,0,0]\nfor u in range(1,5):\n    d[u] = d[p[u]]+5-2*size[u]\nprint(*d)",
    "why": "Tổng khoảng cách ban đầu từ 0 là 6. Khi chuyển tới u, size[u] đỉnh gần hơn một cạnh và các đỉnh còn lại xa hơn một cạnh.",
    "modify": "In chỉ số đỉnh có tổng khoảng cách nhỏ nhất."
  },
  {
    "id": "rg-diameter",
    "title": "Ghép hai nhánh dài nhất",
    "level": "ICPC",
    "topic": "Cây",
    "code": "g = [[1,2],[3,4],[],[],[]]\nans = [0]\ndef walk(u):\n    h = [0,0]\n    for v in g[u]:\n        h.append(walk(v)+1)\n    h.sort()\n    ans[0] = max(ans[0],h[-1]+h[-2])\n    return h[-1]\nprint(walk(0),ans[0])",
    "why": "Hàm trả chiều cao cho cha. Đường kính có thể đi qua hai nhánh nên phải cộng hai chiều cao lớn nhất tại mỗi đỉnh.",
    "modify": "Đổi g thành chuỗi [[1],[2],[3],[4],[]]. Hai kết quả còn khác nhau không?"
  },
  {
    "id": "rg-centroid",
    "title": "Tìm trọng tâm cây",
    "level": "ICPC",
    "topic": "Cây",
    "code": "g = [[1,2],[3,4],[],[],[]]\ndef visit(u):\n    sizes = [visit(v) for v in g[u]]\n    n = 1+sum(sizes)\n    if 2*max(sizes+[5-n])<=5:\n        print(u)\n    return n\nvisit(0)",
    "why": "Bỏ u tạo ra các cây con và phần phía cha có 5−n đỉnh. Trọng tâm là đỉnh mà không phần nào vượt quá nửa cây.",
    "modify": "Đổi cây thành chuỗi năm đỉnh rồi tìm trọng tâm mới."
  }
];
