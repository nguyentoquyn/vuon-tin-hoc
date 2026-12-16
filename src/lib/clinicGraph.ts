import type {MultiCase} from './clinicCases.ts';
export const graphCases: MultiCase[] = [
  {
    "id": "g-degree",
    "title": "Bậc bị hụt",
    "topic": "Đồ thị vô hướng",
    "task": "In bậc từng đỉnh theo thứ tự. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của đồ thị đơn vô hướng. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nd=[1]*n\nfor a,b in E:\n    d[a]+=1\n    d[b]+=0\nprint(*d)",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nd=[0]*n\nfor a,b in E:\n    d[a]+=1\n    d[b]+=1\nprint(*d)",
    "hints": [
      "Thử đỉnh cô lập.",
      "Một cạnh có mấy đầu?",
      "Khởi tạo từ 0 rồi tăng cả hai đầu."
    ],
    "why": "Mỗi cạnh vô hướng đóng góp một đơn vị cho mỗi đầu mút.",
    "tests": [
      {
        "input": "5 4\n0 1\n1 2\n0 2\n2 4",
        "expected": "2 2 3 0 1"
      },
      {
        "input": "1 0",
        "expected": "0"
      },
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "1 2 2 1"
      },
      {
        "input": "5 3\n1 2\n2 3\n3 1",
        "expected": "0 2 2 2 0"
      }
    ],
    "symptom": "3 2 2 1 1"
  },
  {
    "id": "g-isolated",
    "title": "Trạm mất sóng",
    "topic": "Đồ thị vô hướng",
    "task": "Đếm đỉnh cô lập. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của đồ thị đơn vô hướng. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\ns=set()\nfor a,b in E:\n    s.add(a)\n    s.add(a)\nprint(len(s))",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\ns=set()\nfor a,b in E:\n    s.add(a)\n    s.add(b)\nprint(n-len(s))",
    "hints": [
      "Xét đồ thị không cạnh.",
      "Tập s phải chứa đủ hai đầu.",
      "Lấy phần bù của tập đã gặp."
    ],
    "why": "Đỉnh cô lập không xuất hiện ở bất kỳ đầu cạnh nào.",
    "tests": [
      {
        "input": "6 2\n0 1\n1 2",
        "expected": "3"
      },
      {
        "input": "1 0",
        "expected": "1"
      },
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "0"
      },
      {
        "input": "5 3\n1 2\n2 3\n3 1",
        "expected": "2"
      }
    ],
    "symptom": "2"
  },
  {
    "id": "g-component",
    "title": "Quần đảo",
    "topic": "Đồ thị vô hướng",
    "task": "Đếm thành phần liên thông. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của đồ thị đơn vô hướng. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nseen=set()\ndef visit(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen:\n            visit(v)\nans=1\nfor i in range(n-1):\n    if i not in seen:\n        visit(i)\n        ans+=1\nprint(ans)",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nseen=set()\ndef visit(u):\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen:\n            visit(v)\nans=0\nfor i in range(n):\n    if i not in seen:\n        visit(i)\n        ans+=1\nprint(ans)",
    "hints": [
      "Thử đồ thị liên thông.",
      "Vòng ngoài phải ghé cả đỉnh cuối.",
      "Bắt đầu với 0 thành phần."
    ],
    "why": "Mỗi lần DFS từ đỉnh mới tạo đúng một thành phần.",
    "tests": [
      {
        "input": "5 4\n0 1\n1 2\n0 2\n2 4",
        "expected": "2"
      },
      {
        "input": "1 0",
        "expected": "1"
      },
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "1"
      },
      {
        "input": "5 3\n1 2\n2 3\n3 1",
        "expected": "3"
      }
    ],
    "symptom": "3"
  },
  {
    "id": "g-largest",
    "title": "Nhóm đông nhất",
    "topic": "Đồ thị vô hướng",
    "task": "In kích thước thành phần liên thông lớn nhất. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của đồ thị đơn vô hướng. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nseen=set()\ndef size(u):\n    seen.add(u)\n    t=0\n    for v in g[u]:\n        if v not in seen:\n            t+=size(v)\n    return t\nans=0\nfor u in range(n):\n    if u not in seen:\n        ans=min(ans,size(u))\nprint(ans)",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nseen=set()\ndef size(u):\n    seen.add(u)\n    t=1\n    for v in g[u]:\n        if v not in seen:\n            t+=size(v)\n    return t\nans=0\nfor u in range(n):\n    if u not in seen:\n        ans=max(ans,size(u))\nprint(ans)",
    "hints": [
      "Một đỉnh riêng lẻ cũng là một nhóm.",
      "So sánh các nhóm đã xong.",
      "Tính cả gốc và lấy max."
    ],
    "why": "Tổng kích thước nhánh cộng đỉnh hiện tại cho số đỉnh DFS đã thăm.",
    "tests": [
      {
        "input": "5 4\n0 1\n1 2\n0 2\n2 4",
        "expected": "4"
      },
      {
        "input": "1 0",
        "expected": "1"
      },
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "4"
      },
      {
        "input": "5 3\n1 2\n2 3\n3 1",
        "expected": "3"
      }
    ],
    "symptom": "0"
  },
  {
    "id": "g-distance",
    "title": "Chuyến xe ít chặng",
    "topic": "Đồ thị vô hướng",
    "task": "In số cạnh ít nhất từ 0 đến n−1, hoặc −1 nếu không tới. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của đồ thị đơn vô hướng. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nd=[-1]*n\nd[0]=1\nq=[0]\nfor u in q:\n    for v in g[u]:\n        if d[v]==-1:\n            d[v]=d[u]+2\n            q.append(v)\nprint(d[-1])",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nd=[-1]*n\nd[0]=0\nq=[0]\nfor u in q:\n    for v in g[u]:\n        if d[v]==-1:\n            d[v]=d[u]+1\n            q.append(v)\nprint(d[-1])",
    "hints": [
      "Từ 0 đến 0 mất mấy chặng?",
      "Mỗi cạnh dài một đơn vị.",
      "Sửa khoảng cách gốc và bước tăng."
    ],
    "why": "BFS thăm theo lớp, lớp đầu tiên là 0.",
    "tests": [
      {
        "input": "5 4\n0 1\n1 2\n0 2\n2 4",
        "expected": "2"
      },
      {
        "input": "1 0",
        "expected": "0"
      },
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "3"
      },
      {
        "input": "5 3\n1 2\n2 3\n3 1",
        "expected": "-1"
      }
    ],
    "symptom": "5"
  },
  {
    "id": "g-bicolor",
    "title": "Hai đội thi",
    "topic": "Đồ thị vô hướng",
    "task": "In YES nếu chia được hai đội sao cho hai đầu mỗi cạnh khác đội, ngược lại NO. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của đồ thị đơn vô hướng. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nc=[-1]*n\nok=True\nfor i in range(n):\n    if c[i]!=-1:\n        continue\n    c[i]=0\n    q=[i]\n    for u in q:\n        for v in g[u]:\n            if c[v]==-1:\n                c[v]=c[u]\n                q.append(v)\n            elif c[v]!=c[u]:\n                ok=False\nprint(\"YES\" if ok else \"NO\")",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nc=[-1]*n\nok=True\nfor i in range(n):\n    if c[i]!=-1:\n        continue\n    c[i]=0\n    q=[i]\n    for u in q:\n        for v in g[u]:\n            if c[v]==-1:\n                c[v]=1-c[u]\n                q.append(v)\n            elif c[v]==c[u]:\n                ok=False\nprint(\"YES\" if ok else \"NO\")",
    "hints": [
      "Thử tam giác.",
      "Màu mới phải khác màu cha.",
      "Hai đầu đã tô trùng màu là xung đột."
    ],
    "why": "Đảo màu qua mỗi cạnh. Chu trình lẻ gây mâu thuẫn.",
    "tests": [
      {
        "input": "5 4\n0 1\n1 2\n0 2\n2 4",
        "expected": "NO"
      },
      {
        "input": "1 0",
        "expected": "YES"
      },
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "YES"
      },
      {
        "input": "5 3\n1 2\n2 3\n3 1",
        "expected": "NO"
      }
    ],
    "symptom": "YES"
  },
  {
    "id": "g-cycle",
    "title": "Cạnh dư",
    "topic": "Đồ thị vô hướng",
    "task": "Đếm số cạnh ít nhất cần bỏ để đồ thị vô hướng không còn chu trình. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của đồ thị đơn vô hướng. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=list(range(n))\ndef root(u):\n    while p[u]!=u:\n        u=p[u]\n    return u\nans=1\nfor a,b in E:\n    x,y=root(a),root(b)\n    if x==y:\n        ans+=1\n    else:\n        p[x]=x\nprint(ans)",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=list(range(n))\ndef root(u):\n    while p[u]!=u:\n        u=p[u]\n    return u\nans=0\nfor a,b in E:\n    x,y=root(a),root(b)\n    if x==y:\n        ans+=1\n    else:\n        p[x]=y\nprint(ans)",
    "hints": [
      "Rừng ban đầu chưa có cạnh dư.",
      "DSU phải hợp nhất hai gốc khác nhau.",
      "Khi hai gốc đã trùng mới đếm cạnh dư."
    ],
    "why": "Giữ cạnh nối hai thành phần khác nhau tạo một rừng khung cực đại.",
    "tests": [
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "0"
      },
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "0"
      },
      {
        "input": "1 0",
        "expected": "0"
      },
      {
        "input": "5 4\n0 1\n1 2\n0 2\n2 4",
        "expected": "1"
      }
    ],
    "symptom": "1"
  },
  {
    "id": "g-triangle",
    "title": "Bộ ba bạn thân",
    "topic": "Đồ thị vô hướng",
    "task": "Đếm tam giác vô hướng. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của đồ thị đơn vô hướng. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nans=1\nfor a in range(n):\n    for b in g[a]:\n        for c in g[b]:\n            if a<b<c and b in g[c]:\n                ans+=1\nprint(ans)",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\nans=0\nfor a in range(n):\n    for b in g[a]:\n        for c in g[b]:\n            if a<b<c and a in g[c]:\n                ans+=1\nprint(ans)",
    "hints": [
      "Một đường hai cạnh chưa chắc khép kín.",
      "Hãy nối đỉnh cuối về đầu.",
      "Chỉ đếm thứ tự tăng dần."
    ],
    "why": "Ba đỉnh tăng dần và cạnh khép kín đảm bảo mỗi tam giác được đếm đúng một lần.",
    "tests": [
      {
        "input": "5 4\n0 1\n1 2\n0 2\n2 4",
        "expected": "1"
      },
      {
        "input": "1 0",
        "expected": "0"
      },
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "0"
      },
      {
        "input": "5 3\n1 2\n2 3\n3 1",
        "expected": "1"
      }
    ],
    "symptom": "4"
  },
  {
    "id": "g-kahn",
    "title": "Môn học tiên quyết",
    "topic": "Đồ thị có hướng",
    "task": "In số đỉnh được loại khi liên tục xóa đỉnh không có cạnh đi vào. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của đồ thị đơn có hướng a → b. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\nd=[0]*n\nfor a,b in E:\n    d[a]+=1\nq=[u for u in range(n) if d[u]==0]\nfor u in q:\n    for v in g[u]:\n        d[v]+=1\n        if d[v]==0:\n            q.append(v)\nprint(len(q))",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\nd=[0]*n\nfor a,b in E:\n    d[b]+=1\nq=[u for u in range(n) if d[u]==0]\nfor u in q:\n    for v in g[u]:\n        d[v]-=1\n        if d[v]==0:\n            q.append(v)\nprint(len(q))",
    "hints": [
      "Xét hướng mũi tên.",
      "Đầu nhận tăng bán bậc vào.",
      "Khi xóa nguồn, giảm bộ đếm các đỉnh kề."
    ],
    "why": "Kahn đưa đỉnh vào hàng đợi đúng khi không còn tiền nhiệm.",
    "tests": [
      {
        "input": "5 4\n0 1\n1 2\n0 2\n2 4",
        "expected": "5"
      },
      {
        "input": "1 0",
        "expected": "1"
      },
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "4"
      },
      {
        "input": "5 3\n1 2\n2 3\n3 1",
        "expected": "2"
      }
    ],
    "symptom": "2"
  },
  {
    "id": "g-closure",
    "title": "Chuyển tiếp tin",
    "topic": "Đồ thị có hướng",
    "task": "Đếm cặp có thứ tự (u,v) đi được từ u tới v, kể cả đường dài 0. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của đồ thị đơn có hướng a → b. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\nr=[[False]*n for _ in range(n)]\nfor i in range(n):\n    r[i][i]=False\nfor a,b in E:\n    r[a][b]=True\nfor k in range(n):\n    for i in range(n):\n        for j in range(n):\n            if r[i][k] and r[j][k]:\n                r[i][j]=True\nprint(sum(map(sum,r)))",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\nr=[[False]*n for _ in range(n)]\nfor i in range(n):\n    r[i][i]=True\nfor a,b in E:\n    r[a][b]=True\nfor k in range(n):\n    for i in range(n):\n        for j in range(n):\n            if r[i][k] and r[k][j]:\n                r[i][j]=True\nprint(sum(map(sum,r)))",
    "hints": [
      "Mỗi đỉnh đi được tới chính nó.",
      "Xét đường i → k → j.",
      "Sửa đường chéo và hướng đoạn sau k."
    ],
    "why": "Warshall ghép hai đoạn có cùng đỉnh trung gian k.",
    "tests": [
      {
        "input": "5 4\n0 1\n1 2\n0 2\n2 4",
        "expected": "11"
      },
      {
        "input": "1 0",
        "expected": "1"
      },
      {
        "input": "4 3\n0 1\n1 2\n2 3",
        "expected": "10"
      },
      {
        "input": "5 3\n1 2\n2 3\n3 1",
        "expected": "11"
      }
    ],
    "symptom": "8"
  },
  {
    "id": "g-depth",
    "title": "Tầng sâu nhất",
    "topic": "Cây",
    "task": "In chiều cao cây tính bằng cạnh. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của cây vô hướng gốc 0. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nd=[1]*n\nfor u in order[1:]:\n    d[u]=d[p[u]]+2\nprint(max(d))",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nd=[0]*n\nfor u in order[1:]:\n    d[u]=d[p[u]]+1\nprint(max(d))",
    "hints": [
      "Gốc ở độ sâu 0.",
      "Một bước xuống tăng bao nhiêu?",
      "Cộng đúng 1 vào độ sâu cha."
    ],
    "why": "Chiều cao bằng độ sâu lớn nhất.",
    "tests": [
      {
        "input": "6 5\n0 1\n0 2\n1 3\n1 4\n4 5",
        "expected": "3"
      },
      {
        "input": "1 0",
        "expected": "0"
      },
      {
        "input": "4 3\n0 2\n2 3\n3 1",
        "expected": "3"
      }
    ],
    "symptom": "7"
  },
  {
    "id": "g-down",
    "title": "Cộng khoảng cách",
    "topic": "Cây",
    "task": "Tính tổng khoảng cách từ gốc tới mọi đỉnh. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của cây vô hướng gốc 0. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nd=[0]*n\nfor u in order[1:]:\n    d[u]=d[p[u]]+2\nprint(max(d))",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nd=[0]*n\nfor u in order[1:]:\n    d[u]=d[p[u]]+1\nprint(sum(d))",
    "hints": [
      "Đếm cạnh trên đường đi.",
      "Mỗi cạnh có độ dài 1.",
      "Cộng độ sâu của tất cả đỉnh."
    ],
    "why": "Đường từ gốc đến con dài hơn đường đến cha một cạnh.",
    "tests": [
      {
        "input": "6 5\n0 1\n0 2\n1 3\n1 4\n4 5",
        "expected": "9"
      },
      {
        "input": "1 0",
        "expected": "0"
      },
      {
        "input": "4 3\n0 2\n2 3\n3 1",
        "expected": "6"
      }
    ],
    "symptom": "6"
  },
  {
    "id": "g-sub",
    "title": "Kích thước cây con",
    "topic": "Cây",
    "task": "In kích thước cây con của từng đỉnh theo thứ tự. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của cây vô hướng gốc 0. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\ns=[0]*n\nfor u in order[:0:-1]:\n    s[p[u]]=s[u]\nprint(*s)",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\ns=[1]*n\nfor u in order[:0:-1]:\n    s[p[u]]+=s[u]\nprint(*s)",
    "hints": [
      "Lá cũng có cây con.",
      "Mỗi đỉnh tính chính nó.",
      "Cộng dồn thay vì ghi đè."
    ],
    "why": "Các cây con trực tiếp rời nhau nên có thể cộng kích thước.",
    "tests": [
      {
        "input": "6 5\n0 1\n0 2\n1 3\n1 4\n4 5",
        "expected": "6 4 1 1 2 1"
      },
      {
        "input": "1 0",
        "expected": "1"
      },
      {
        "input": "4 3\n0 2\n2 3\n3 1",
        "expected": "4 1 3 2"
      }
    ],
    "symptom": "0 0 0 0 0 0"
  },
  {
    "id": "g-leaves",
    "title": "Lá trong tán",
    "topic": "Cây",
    "task": "Đếm lá của cây. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của cây vô hướng gốc 0. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\ns=[0]*n\nfor u in order[:0:-1]:\n    s[u]=1\nprint(sum(s))",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\ns=[1]*n\nfor u in order[:0:-1]:\n    s[p[u]]=0\nprint(sum(s))",
    "hints": [
      "Đỉnh nào không có con?",
      "Ban đầu coi mọi đỉnh là lá.",
      "Loại các đỉnh làm cha."
    ],
    "why": "Mỗi lần gặp cạnh cha con ta biết cha chắc chắn không phải lá.",
    "tests": [
      {
        "input": "6 5\n0 1\n0 2\n1 3\n1 4\n4 5",
        "expected": "3"
      },
      {
        "input": "1 0",
        "expected": "1"
      },
      {
        "input": "4 3\n0 2\n2 3\n3 1",
        "expected": "1"
      }
    ],
    "symptom": "5"
  },
  {
    "id": "g-height",
    "title": "Tán cây",
    "topic": "Cây",
    "task": "In chiều cao từng cây con theo thứ tự, lá cao 0. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của cây vô hướng gốc 0. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nh=[1]*n\nfor u in order[:0:-1]:\n    h[p[u]]=min(h[p[u]],h[u]+1)\nprint(*h)",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nh=[0]*n\nfor u in order[:0:-1]:\n    h[p[u]]=max(h[p[u]],h[u]+1)\nprint(*h)",
    "hints": [
      "Đường dài nhất qua con nào?",
      "Thêm cạnh từ cha tới con.",
      "Dùng max với chiều cao con cộng 1."
    ],
    "why": "Xử lý con trước cha giúp chọn được nhánh dài nhất.",
    "tests": [
      {
        "input": "6 5\n0 1\n0 2\n1 3\n1 4\n4 5",
        "expected": "3 2 0 0 1 0"
      },
      {
        "input": "1 0",
        "expected": "0"
      },
      {
        "input": "4 3\n0 2\n2 3\n3 1",
        "expected": "3 0 2 1"
      }
    ],
    "symptom": "1 1 1 1 1 1"
  },
  {
    "id": "g-pairs",
    "title": "Khoảng cách mọi cặp",
    "topic": "Cây",
    "task": "Tổng khoảng cách giữa các cặp đỉnh không thứ tự. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của cây vô hướng gốc 0. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\ns=[1]*n\nans=0\nfor u in order[:0:-1]:\n    ans+=s[u]*(n+s[u])\n    s[p[u]]=s[u]\nprint(ans)",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\ns=[1]*n\nans=0\nfor u in order[:0:-1]:\n    ans+=s[u]*(n-s[u])\n    s[p[u]]+=s[u]\nprint(ans)",
    "hints": [
      "Bỏ một cạnh sẽ chia cây đôi.",
      "Đếm cặp có hai đầu ở hai phía.",
      "Nhân kích thước hai phía rồi cộng dồn kích thước lên cha."
    ],
    "why": "Mỗi cạnh đóng góp một lần cho mỗi cặp đi qua nó.",
    "tests": [
      {
        "input": "6 5\n0 1\n0 2\n1 3\n1 4\n4 5",
        "expected": "31"
      },
      {
        "input": "1 0",
        "expected": "0"
      },
      {
        "input": "4 3\n0 2\n2 3\n3 1",
        "expected": "10"
      }
    ],
    "symptom": "35"
  },
  {
    "id": "g-mis",
    "title": "Ghế không kề",
    "topic": "Cây",
    "task": "Tìm số đỉnh lớn nhất có thể chọn sao cho không có cạnh nối hai đỉnh được chọn. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của cây vô hướng gốc 0. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nyes=[1]*n\nno=[0]*n\nfor u in order[:0:-1]:\n    yes[p[u]]+=yes[u]\n    no[p[u]]+=min(yes[u],no[u])\nprint(max(yes[0],no[0]))",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nyes=[1]*n\nno=[0]*n\nfor u in order[:0:-1]:\n    yes[p[u]]+=no[u]\n    no[p[u]]+=max(yes[u],no[u])\nprint(max(yes[0],no[0]))",
    "hints": [
      "Xét hai trạng thái chọn và bỏ cha.",
      "Chọn cha bắt buộc bỏ con.",
      "Bỏ cha cho phép lấy phương án lớn hơn ở mỗi con."
    ],
    "why": "Quy hoạch động cây cộng các lựa chọn độc lập ở từng nhánh.",
    "tests": [
      {
        "input": "6 5\n0 1\n0 2\n1 3\n1 4\n4 5",
        "expected": "3"
      },
      {
        "input": "1 0",
        "expected": "1"
      },
      {
        "input": "4 3\n0 2\n2 3\n3 1",
        "expected": "2"
      }
    ],
    "symptom": "6"
  },
  {
    "id": "g-cover",
    "title": "Trực gác",
    "topic": "Cây",
    "task": "Tìm số đỉnh ít nhất để mọi cạnh có ít nhất một đầu được chọn. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của cây vô hướng gốc 0. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nyes=[1]*n\nno=[0]*n\nfor u in order[:0:-1]:\n    no[p[u]]+=no[u]\n    yes[p[u]]+=max(yes[u],no[u])\nprint(min(yes[0],no[0]))",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nyes=[1]*n\nno=[0]*n\nfor u in order[:0:-1]:\n    no[p[u]]+=yes[u]\n    yes[p[u]]+=min(yes[u],no[u])\nprint(min(yes[0],no[0]))",
    "hints": [
      "Mỗi cạnh cần một đầu canh gác.",
      "Bỏ cha thì bắt buộc chọn con.",
      "Nếu cha được chọn, lấy chi phí nhỏ nhất từng nhánh."
    ],
    "why": "Hai trạng thái đảm bảo cạnh cha con luôn được phủ.",
    "tests": [
      {
        "input": "6 5\n0 1\n0 2\n1 3\n1 4\n4 5",
        "expected": "3"
      },
      {
        "input": "1 0",
        "expected": "0"
      },
      {
        "input": "4 3\n0 2\n2 3\n3 1",
        "expected": "2"
      }
    ],
    "symptom": "0"
  },
  {
    "id": "g-ways",
    "title": "Phương án đặt trạm",
    "topic": "Cây",
    "task": "Đếm tập đỉnh độc lập kể cả tập rỗng. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của cây vô hướng gốc 0. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nyes=[1]*n\nno=[1]*n\nfor u in order[:0:-1]:\n    yes[p[u]]+=no[u]\n    no[p[u]]*=yes[u]*no[u]\nprint(yes[0]+no[0])",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nyes=[1]*n\nno=[1]*n\nfor u in order[:0:-1]:\n    yes[p[u]]*=no[u]\n    no[p[u]]*=yes[u]+no[u]\nprint(yes[0]+no[0])",
    "hints": [
      "Mỗi lá có hai lựa chọn.",
      "Các nhánh độc lập kết hợp bằng phép nhân.",
      "Hai cách loại trừ nhau ở cùng con dùng phép cộng."
    ],
    "why": "Chọn cha buộc bỏ con. Bỏ cha cho phép cả hai trạng thái ở con.",
    "tests": [
      {
        "input": "6 5\n0 1\n0 2\n1 3\n1 4\n4 5",
        "expected": "22"
      },
      {
        "input": "1 0",
        "expected": "2"
      },
      {
        "input": "4 3\n0 2\n2 3\n3 1",
        "expected": "8"
      }
    ],
    "symptom": "10"
  },
  {
    "id": "g-parity",
    "title": "Đường chẵn",
    "topic": "Cây",
    "task": "Đếm cặp đỉnh phân biệt không thứ tự cách nhau số cạnh chẵn. Dòng đầu n m (1 ≤ n ≤ 50), tiếp theo m cạnh a b của cây vô hướng gốc 0. Các đỉnh từ 0 tới n−1.",
    "code": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nd=[0]*n\nfor u in order[1:]:\n    d[u]=d[p[u]]\nprint(sum(d.count(k)*(d.count(k)+1)//2 for k in (0,1)))",
    "solution": "n,m=map(int,input().split())\nE=[tuple(map(int,input().split())) for _ in range(m)]\ng=[[] for _ in range(n)]\nfor a,b in E:\n    g[a].append(b)\n    g[b].append(a)\np=[-1]*n\norder=[0]\nfor a in order:\n    for b in g[a]:\n        if b!=p[a]:\n            p[b]=a\n            order.append(b)\nd=[0]*n\nfor u in order[1:]:\n    d[u]=1-d[p[u]]\nprint(sum(d.count(k)*(d.count(k)-1)//2 for k in (0,1)))",
    "hints": [
      "Xét tính chẵn lẻ độ sâu.",
      "Đổi màu sau mỗi cạnh.",
      "Chọn hai đỉnh cùng màu theo tổ hợp chập hai."
    ],
    "why": "Khoảng cách có cùng tính chẵn lẻ với tổng độ sâu vì phần chung được trừ hai lần.",
    "tests": [
      {
        "input": "6 5\n0 1\n0 2\n1 3\n1 4\n4 5",
        "expected": "6"
      },
      {
        "input": "1 0",
        "expected": "0"
      },
      {
        "input": "4 3\n0 2\n2 3\n3 1",
        "expected": "2"
      }
    ],
    "symptom": "21"
  }
];
