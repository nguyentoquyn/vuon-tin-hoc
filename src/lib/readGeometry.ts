import type {Reading} from "./readCode.ts";

function group(topic:string) {
  return (id:string,level:Reading["level"],title:string,code:string,why:string,modify:string):Reading =>
    ({id:"rgeo-"+id,level,topic,title,code,why,modify});
}

const geometry=group("Hình học tính toán");
const grid=group("Lưới & tọa độ");

export const geometryReadings:Reading[] = [
  geometry("box","THPT","Khung bao song song trục",
`p = [(2, 4), (-1, 1), (3, -2)]
x, y = zip(*p)
w = max(x) - min(x)
h = max(y) - min(y)
print(w*h, 2*(w+h))`,
    "zip tách hai trục. Chiều dài mỗi cạnh bằng độ chênh hai cực trị, kể cả khi một tọa độ âm.",
    "Thêm điểm (0, 0). Khung bao có lớn hơn không?"),
  geometry("distance","THPT","So sánh khoảng cách không căn",
`p = [(3, 4), (1, -2), (-2, 1)]
def d(t):
    x, y = t
    return x*x + y*y
print(min(p, key=d))`,
    "Bình phương khoảng cách giữ nguyên thứ tự. min chọn phần tử gặp trước khi khóa bằng nhau.",
    "Đảo thứ tự danh sách trước khi chọn."),
  geometry("rotate","THPT","Quay quanh tâm lệch",
`x, y = 4, 3
a, b = 1, 2
for _ in range(3):
    x, y = a-(y-b), b+(x-a)
    print(x, y)`,
    "Dịch tâm về gốc, biến (u, v) thành (−v, u) rồi dịch lại. Mỗi lượt quay trái 90 độ.",
    "Chạy thêm một lượt để kiểm tra chu kỳ."),
  geometry("dot","THPT","Góc nhìn từ gốc",
`u, v = 2, -1
for x, y in [(1, 2), (3, 1), (0, 4)]:
    d = u*x + v*y
    print((d > 0) - (d < 0))`,
    "Tích vô hướng cho biết góc nhọn, vuông hay tù qua dấu của nó với các cặp vectơ trong bài. True có giá trị 1.",
    "Đổi hướng vectơ đầu thành (−2, 1)."),
  geometry("circle","THPT","Đếm trên và trong đường tròn",
`inside = edge = 0
for x, y in [(1, 0), (4, 4), (1, 5), (5, 5)]:
    d = (x-1)**2 + y*y
    inside += d < 25
    edge += d == 25
print(inside, edge)`,
    "Tâm là (1, 0). So sánh bình phương khoảng cách với 25 để tách điểm nằm trên biên.",
    "Đổi tâm sang gốc tọa độ."),
  geometry("area","THPT","Phần giao hai hình chữ nhật",
`def overlap(a, b, c, d):
    return max(0, min(b, d)-max(a, c))
w = overlap(-2, 5, 1, 8)
h = overlap(0, 4, 3, 5)
print(w, h, w*h)`,
    "Trên mỗi trục lấy đầu phải nhỏ hơn trừ đầu trái lớn hơn. Hai đoạn rời nhau cho độ dài giao 0.",
    "Đổi đoạn [3, 5] thành [4, 5] để hai hình chỉ chạm cạnh."),
  geometry("cross","HSG","Hướng rẽ của đường gấp khúc",
`p = [(1, 1), (3, 2), (4, 4), (5, 6), (7, 5)]
for i in range(2, len(p)):
    (a,b), (c,d), (x,y) = p[i-2:i+1]
    print((c-a)*(y-b) - (d-b)*(x-a))`,
    "Trong hệ trục y hướng lên, tích có hướng dương khi rẽ trái, âm khi rẽ phải và bằng 0 khi thẳng hàng.",
    "Đảo ngược đường đi rồi so sánh dấu."),
  geometry("segment","HSG","Điểm có thuộc đoạn thẳng?",
`for x, y in [(2, 1), (6, 3), (1, 1), (4, 2)]:
    line = 2*y == x
    dot = x*(x-4) + y*(y-2)
    print(line and dot <= 0)`,
    "Điểm phải thẳng hàng với (0, 0), (4, 2). Tích vô hướng từ điểm tới hai đầu không dương khi nằm giữa hoặc trùng đầu.",
    "Thay <= bằng < để bỏ hai đầu mút."),
  geometry("shoe","HSG","Dây giày có hướng",
`p = [(0, 0), (0, 3), (4, 3), (2, 1)]
s = 0
for (x,y), (u,v) in zip(p, p[1:]+p[:1]):
    s += x*v - y*u
print(s, abs(s)//2)`,
    "Tổng định thức các cạnh kể cả cạnh khép kín là hai lần diện tích có dấu. Ở đây diện tích nguyên.",
    "Đảo p trước vòng lặp. Đại lượng nào giữ nguyên?"),
  geometry("lattice","HSG","Các điểm nguyên trên đoạn",
`from math import gcd
a, b = -2, 3
x, y = 4, -1
g = gcd(x-a, y-b)
for i in range(g+1):
    print(a+i*((x-a)//g), b+i*((y-b)//g))`,
    "ƯCLN cho số đoạn nhỏ bằng nhau giữa các điểm nguyên liên tiếp. Cần thêm một điểm để tính cả hai đầu.",
    "Thay điểm cuối bằng (5, −1) và đếm lại."),
  geometry("slope","HSG","Gộp hướng đường thẳng",
`from math import gcd
seen = set()
for x,y in [(2,4), (-1,-2), (0,2), (0,-3), (4,2)]:
    g = gcd(x, y)
    if x < 0 or (x == 0 and y < 0):
        g = -g
    seen.add((x//g, y//g))
    print(len(seen))`,
    "Rút gọn cặp tọa độ rồi chuẩn hóa dấu giúp hai vectơ ngược hướng cùng đại diện một đường thẳng qua gốc.",
    "Bỏ bước đổi dấu để đếm tia."),
  geometry("median","HSG","Điểm hẹn trên phố",
`p = [(1, 6), (8, 4), (3, 2)]
x, y = zip(*p)
a, b = sorted(x)[1], sorted(y)[1]
print(a, b)
print(sum(abs(u-a)+abs(v-b) for u,v in p))`,
    "Khoảng cách Manhattan tách thành hai tổng độc lập. Trung vị mỗi trục cho một điểm tối ưu, có thể khác cả ba điểm đầu.",
    "Thử dùng điểm đầu làm nơi hẹn rồi so sánh tổng."),
  geometry("pick","ICPC","Đếm điểm trong tam giác",
`from math import gcd
a, b = 6, 4
boundary = a+b+gcd(a, b)
twice = a*b
print(boundary, (twice-boundary+2)//2)`,
    "Với tam giác vuông hai cạnh góc vuông dọc trục, tổng ƯCLN trên ba cạnh đếm mỗi đỉnh một lần. Định lý Pick cho 2I = 2S − B + 2.",
    "Thử hai cạnh 5 và 3 để thấy diện tích nửa nguyên."),
  geometry("hull","ICPC","Nửa dưới bao lồi",
`h = []
for x,y in [(0,0), (1,2), (2,1), (3,3), (4,2)]:
    while len(h) >= 2:
        (a,b), (c,d) = h[-2:]
        if (c-a)*(y-b) > (d-b)*(x-a):
            break
        h.pop()
    h.append((x,y))
print(h)`,
    "Khi xét từ trái qua phải, chỉ giữ góc rẽ trái nghiêm ngặt. Một điểm mới có thể làm nhiều đỉnh trước đó bị loại.",
    "Đổi > thành >= để giữ cả điểm thẳng hàng trên biên."),
  geometry("parity","ICPC","Tia ngang cắt đa giác",
`p = [(0,0), (4,2), (0,4)]
for x,y in [(1,2), (5,2), (2,3)]:
    hits = 0
    for (a,b),(c,d) in zip(p,p[1:]+p[:1]):
        if (b>y) != (d>y):
            hits += a+(y-b)*(c-a)/(d-b) > x
    print(hits % 2)`,
    "Điều kiện hai đầu khác phía theo quy ước nửa mở tránh đếm đôi tại đỉnh. Phép so sánh nghiêm ngặt không tính giao ngay trên điểm xét. Điểm biên cần kiểm tra riêng.",
    "Đổi điểm cuối thành (1, 3) để đưa nó hẳn vào trong."),
  geometry("manhattan","ICPC","Cặp xa nhất qua phép đổi trục",
`p = [(0, 3), (2, -1), (5, 4), (-2, 2)]
best = 0
for sign in [1, -1]:
    z = [x+sign*y for x,y in p]
    best = max(best, max(z)-min(z))
    print(best)`,
    "Tổng hai trị tuyệt đối bằng cực đại của trị tuyệt đối tổng và hiệu. Mỗi lần chiếu tìm một khoảng cách ứng viên.",
    "Dùng hai điểm (0, 5), (5, 0) để thấy vai trò của phép chiếu thứ hai."),
  geometry("diag","ICPC","Ghép đường chéo hình bình hành",
`p = [(0,0), (2,0), (0,1), (2,1), (4,1)]
count = {}
ans = 0
for i,(x,y) in enumerate(p):
    for u,v in p[:i]:
        k = (x+u, y+v)
        ans += count.get(k, 0)
        count[k] = count.get(k, 0)+1
print(ans)`,
    "Hai đường chéo chung trung điểm tạo hình bình hành trên bộ điểm này. Lưu gấp đôi tọa độ trung điểm để tránh số thực. Không có bốn điểm thẳng hàng.",
    "Bỏ điểm (4, 1) và xác định cặp đường chéo còn lại."),
  geometry("sweep","ICPC","Quét hợp hình chữ nhật",
`rect = [(0,0,3,2), (1,1,4,3)]
xs = [0,1,3,4]
total = 0
for l,r in zip(xs, xs[1:]):
    rows = set()
    for a,b,c,d in rect:
        if a <= l < c:
            rows.update(range(b,d))
    total += len(rows)*(r-l)
    print(total)`,
    "Giữa hai mốc x liên tiếp, tập hình phủ dải không đổi. Mỗi hàng nguyên trong tập đại diện một đoạn cao một đơn vị, phần giao chỉ tính một lần.",
    "Dời hình thứ hai lên một đơn vị, giữ nguyên các mốc x."),
  grid("index","THPT","Tọa độ từ số ghế",
`for k in [1, 5, 6, 14]:
    r, c = divmod(k-1, 5)
    print(r+1, c+1)`,
    "Ghế đánh số từ 1, mỗi hàng 5 ghế. Trừ 1 trước khi chia để ghế cuối hàng không bị chuyển xuống dưới.",
    "Đổi thành 4 ghế mỗi hàng."),
  grid("transpose","THPT","Đọc bảng theo cột",
`a = ['ABC', 'DEF']
for col in zip(*a):
    print(''.join(col))`,
    "zip lấy lần lượt phần tử cùng chỉ số trong các hàng. Mỗi bộ ghép thành một cột.",
    "Thay DEF bằng DE để xem zip dừng ở đâu."),
  grid("snake","THPT","Dãy uốn khúc",
`a = [[1,2,3],[4,5,6],[7,8,9]]
for i,row in enumerate(a):
    print(*row[::(-1)**i])`,
    "Lũy thừa của −1 đổi dấu theo tính chẵn lẻ của chỉ số hàng, làm đổi hướng duyệt.",
    "Bắt đầu enumerate từ 1."),
  grid("diagonal","THPT","Ô giữa hai đường chéo",
`a = [[2,0,5],[1,7,3],[4,0,8]]
s = 0
for i in range(3):
    s += a[i][i]
    if i != 2-i:
        s += a[i][2-i]
print(s)`,
    "Tại hàng giữa, hai chỉ số cột trùng nhau nên chỉ cộng một lần.",
    "Bỏ điều kiện và tính chênh lệch."),
  grid("torus","THPT","Bước qua mép bản đồ",
`x, y = 0, 0
for dx,dy in [(-1,0), (0,-2), (2,1)]:
    x = (x+dx)%4
    y = (y+dy)%3
    print(x, y)`,
    "Mỗi trục dùng một chu kỳ khác nhau. Vượt mép âm đưa tọa độ sang phía đối diện.",
    "Đổi hai kích thước cho nhau."),
  grid("shared","THPT","Hàng dùng chung bộ nhớ",
`a = [[0]*3]*2
b = [[0]*3 for _ in range(2)]
for grid in [a,b]:
    grid[0][1] = 9
    print(grid[1])`,
    "Phép nhân danh sách ngoài lặp lại tham chiếu tới cùng hàng. Biểu thức tạo b sinh hàng mới ở mỗi lượt.",
    "Thay phép gán một ô bằng thay cả hàng đầu."),
  grid("spiral","HSG","Bóc từng lớp xoắn ốc",
`a = [[1,2,3],[4,5,6],[7,8,9]]
while a:
    print(*a.pop(0))
    a = list(zip(*a))[::-1]`,
    "Sau khi in hàng đầu, chuyển vị rồi đảo thứ tự hàng để cột phải cũ trở thành hàng đầu mới.",
    "Thử bảng 2 hàng 4 cột."),
  grid("knight","HSG","Nước đi của mã",
`for r,c in [(0,0), (1,2), (3,3)]:
    k = 0
    for a,b in [(1,2),(2,1)]:
        for x in [r-a,r+a]:
            for y in [c-b,c+b]:
                k += 0 <= x < 6 and 0 <= y < 6
    print(k)`,
    "Hai cách hoán đổi độ dài bước và bốn cặp dấu tạo tám nước ứng viên. Chỉ đếm đích trong bàn.",
    "Thử điểm đối xứng (5, 5) của góc đầu."),
  grid("mines","HSG","Số mìn quanh ô",
`mine = {(0,0), (1,2), (2,0)}
for r,c in [(0,1), (1,1), (1,2)]:
    print(sum(max(abs(r-x),abs(c-y)) == 1 for x,y in mine))`,
    "Khoảng cách Chebyshev bằng 1 chọn tám ô kề nhưng loại chính ô đang xét.",
    "Dùng tổng thay cho max để chỉ đếm hàng xóm chung cạnh."),
  grid("rotate-grid","HSG","Xoay bảng tại chỗ",
`a = [[1,2,3],[4,5,6],[7,8,9]]
for i in range(3):
    for j in range(i):
        a[i][j], a[j][i] = a[j][i], a[i][j]
for row in a:
    row.reverse()
    print(*row)`,
    "Chỉ hoán đổi nửa dưới để mỗi cặp đổi một lần. Chuyển vị rồi đảo từng hàng là quay phải 90 độ.",
    "Thay range(i) bằng range(3) và tìm các cặp đổi hai lần."),
  grid("perim","HSG","Hàng rào quanh vườn",
`cells = {(0,0),(0,1),(1,0),(2,0)}
s = 0
for x,y in cells:
    s += 4
    s -= 2*((x+1,y) in cells)
    s -= 2*((x,y+1) in cells)
print(s)`,
    "Mỗi cạnh chung xóa hai cạnh khỏi chu vi. Chỉ xét phải và dưới để không trừ hai lần.",
    "Thêm ô (1, 1) và giải thích vì sao diện tích tăng nhưng chu vi có thể giữ nguyên."),
  grid("life","HSG","Một thế hệ mới",
`live = {(1,0),(1,1),(1,2)}
for x in range(3):
    row = []
    for y in range(3):
        k = sum(max(abs(x-i),abs(y-j)) == 1 for i,j in live)
        row.append(int(k == 3 or (k == 2 and (x,y) in live)))
    print(*row)`,
    "Mỗi ô lấy láng giềng từ cùng thế hệ cũ. Ô sống giữ được với hai hoặc ba láng giềng, ô trống cần đúng ba.",
    "Dùng cột giữa thay cho hàng giữa làm trạng thái đầu."),
  grid("diff","ICPC","Bốn góc mảng hiệu",
`a = [[0]*4 for _ in range(3)]
for r,c,w in [(0,1,2),(2,1,-2),(0,3,-2),(2,3,2)]:
    a[r][c] += w
for row in a:
    for j in range(1,4):
        row[j] += row[j-1]
for i in range(1,3):
    for j in range(4):
        a[i][j] += a[i-1][j]
for row in a:
    print(*row)`,
    "Hai lần cộng dồn mở rộng tác động của mỗi góc. Góc cuối cộng bù phần bị trừ hai lần.",
    "Bỏ bộ ba cuối và tìm ô chịu ảnh hưởng."),
  grid("compress","ICPC","Diện tích ô nén",
`x = [1, 4, 10]
y = [0, 2, 3]
marked = [(0,1), (1,0)]
ans = 0
for i,j in marked:
    ans += (x[i+1]-x[i])*(y[j+1]-y[j])
    print(ans)`,
    "Một ô trên lưới nén có chiều rộng và chiều cao bằng hiệu tọa độ gốc liên tiếp, không nhất thiết bằng 1.",
    "Di chuyển mốc 4 thành 5 và so sánh tổng."),
  grid("bishops","ICPC","Cặp tượng cùng đường chéo",
`a, b = {}, {}
s = 0
for x,y in [(0,0),(1,1),(0,2),(2,2)]:
    u, v = x-y, x+y
    s += a.get(u,0)+b.get(v,0)
    a[u] = a.get(u,0)+1
    b[v] = b.get(v,0)+1
    print(s)`,
    "Hiệu hoặc tổng tọa độ không đổi trên mỗi họ đường chéo. Mã đếm cả cặp bị quân khác chắn.",
    "Bỏ quân (1, 1) rồi so sánh số cặp trên từng họ đường chéo."),
  grid("flood","ICPC","Nước từ hai nguồn",
`q = [(0,0), (2,3)]
d = {p:0 for p in q}
for x,y in q:
    for i,j in [(x+1,y),(x-1,y),(x,y+1),(x,y-1)]:
        if 0<=i<3 and 0<=j<4 and (i,j) not in d:
            d[i,j] = d[x,y]+1
            q.append((i,j))
print(d[1,2], max(d.values()))`,
    "Hai nguồn cùng xuất phát ở mức 0. Vòng for trên danh sách tiếp tục đọc các ô mới nối ở cuối theo thứ tự BFS.",
    "Bỏ nguồn (2, 3) và tính lại khoảng cách xa nhất."),
  grid("squares","ICPC","Hình vuông toàn ô sáng",
`a = ['111', '111', '011']
d = [[0]*4 for _ in range(4)]
for i,row in enumerate(a,1):
    for j,c in enumerate(row,1):
        if c == '1':
            d[i][j] = 1+min(d[i-1][j],d[i][j-1],d[i-1][j-1])
    print(*d[i][1:])
print(sum(map(sum,d)))`,
    "Ô d[i][j] cho cạnh lớn nhất của hình vuông kết thúc tại đó. Mọi cạnh nhỏ hơn cũng hợp lệ nên tổng bảng đếm tất cả hình vuông.",
    "Đổi ô tối duy nhất thành sáng rồi đếm số hình mới."),
  grid("hist","ICPC","Hình chữ nhật dưới đường chân trời",
`h = [2,1,4,4,0]
st = []
best = 0
for i,v in enumerate(h):
    while st and h[st[-1]] > v:
        height = h[st.pop()]
        left = st[-1]+1 if st else 0
        best = max(best, height*(i-left))
    st.append(i)
    print(best)`,
    "Khi gặp cột thấp hơn, ngăn xếp xác định biên trái sau mỗi lần lấy cột ra. Số 0 cuối giúp xét hết các cột dương.",
    "Xóa số 0 cuối và xem hình chữ nhật nào bị bỏ qua."),
];
