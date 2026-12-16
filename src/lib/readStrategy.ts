import type {Reading} from "./readCode.ts";

function section(topic:string) {
  return (id:string,level:Reading["level"],title:string,code:string,why:string,modify:string):Reading =>
    ({id:"rx-"+id,level,topic,title,code,why,modify});
}
const game=section("Lý thuyết trò chơi");
const matrix=section("Ma trận & đại số");
export const strategyReadings=[
game("parity","THPT","Ai lấy viên cuối?",`stones = 9
turn = 0
for take in [2, 1, 2, 2, 2]:
    stones -= take
    print("AB"[turn], stones)
    turn ^= 1`,"Biến turn đổi sau khi in. Dòng có số đá bằng 0 vẫn mang tên người vừa lấy.","Đổi turn ban đầu thành 1. Ai lấy viên cuối?"),
game("lose","THPT","Bẫy lấy viên cuối",`win = [True]
for n in range(1, 8):
    win.append(any(not win[n-k] for k in (1,2) if k <= n))
    if not win[n]:
        print(n)`,"Luật ở đây là lấy viên cuối thì thua. Vì thế người nhận bàn trống đã thắng. Mỗi vị trí thắng cần ít nhất một nước đưa đối phương vào thế thua.","Đổi giá trị đầu thành False để xét luật lấy cuối thắng."),
game("choice","THPT","Đếm nước an toàn",`for n in [4, 5, 6, 7]:
    moves = [k for k in (1, 2, 3) if (n-k) % 4 == 0]
    print(n, moves)`,"Mỗi lượt được lấy 1–3 viên, lấy cuối thắng. Để lại bội của 4 cho phép đáp lại k bằng 4−k.","Cho phép lấy 4 viên rồi sửa cả điều kiện chia hết."),
game("nim","HSG","Nim · đống cần giảm",`a = [3, 4, 6]
s = 0
for x in a:
    s ^= x
for i, x in enumerate(a):
    y = x ^ s
    if y < x:
        print(i, x-y)`,"Thay x bằng x XOR s sẽ đưa XOR toàn bàn về 0. Chỉ được bớt đá nên phải kiểm tra y nhỏ hơn x.","Đổi 6 thành 7. Vì sao không có dòng nào được in?"),
game("misere","HSG","Nim ngược · toàn đống đơn",`for a in [[1,1,1], [1,1], [1,2,3]]:
    s = 0
    for x in a:
        s ^= x
    win = len(a)%2 == 0 if max(a)==1 else s != 0
    print(win)`,"Trong Nim ngược, nếu mọi đống chỉ có một viên thì số lượt đã cố định và người lấy cuối thua. Khi còn đống lớn, điều kiện thắng là XOR khác 0.","Thêm bàn [1,1,2]. Nhánh nào được chọn?"),
game("mex","HSG","Số thiếu nhỏ nhất · mex",`seen = set()
for g in [2, 0, 0, 1, 4]:
    seen.add(g)
    m = 0
    while m in seen:
        m += 1
    print(m)`,"mex bỏ qua số lặp. Khi thêm số còn thiếu, vòng while có thể đi qua nhiều giá trị đã có.","Đưa 1 lên trước 2 và so sánh chuỗi mex."),
game("grundy","HSG","Grundy của trò trừ",`g = [0]
for n in range(1, 9):
    options = {g[n-k] for k in (1, 3, 4) if k <= n}
    m = 0
    while m in options:
        m += 1
    g.append(m)
print(*g)`,"Mỗi ô lấy mex của các trạng thái có thể tới. Giá trị 0 đánh dấu thế thua theo luật thường.","Bỏ nước lấy 4 và quan sát chu kỳ."),
game("dag","HSG","Đích cụt trên DAG",`edges = [[1,2],[3],[3,4],[4],[]]
w = [False]*5
for u in range(4,-1,-1):
    w[u] = any(not w[v] for v in edges[u])
    print(u, int(w[u]))`,"Mọi cạnh đều đi tới chỉ số lớn hơn nên có thể tính ngược. any trên danh sách rỗng cho False.","Bỏ cạnh từ 2 tới 4. Những đỉnh nào đổi trạng thái?"),
game("ends","ICPC","Chênh lệch điểm hai đầu",`a = [4, 8, 1, 6]
d = a[:]
for size in range(2, 5):
    for l in range(5-size):
        r = l + size - 1
        d[l] = max(a[l]-d[l+1], a[r]-d[l])
    print(d[0])`,"d lưu lợi thế của người sắp đi. Sau khi lấy một đầu, cần trừ lợi thế của đối thủ trên đoạn còn lại. Duyệt l tăng để d[l+1] chưa bị ghi đè.","Đổi 8 thành −8 và dự đoán lợi thế cuối."),
game("split","ICPC","Tách đống không đều",`g = [0, 0]
for n in range(2, 9):
    opts = {g[i]^g[n-i] for i in range(1,(n+1)//2)}
    m = 0
    while m in opts:
        m += 1
    g.append(m)
    print(n, m)`,"Mỗi cách tách thành hai đống dương khác nhau tạo hai trò độc lập. XOR ghép hai giá trị, mex chọn giá trị của đống gốc.","Cho phép hai phần bằng nhau bằng cách dùng n//2+1 làm cận dừng."),
game("stair","ICPC","Nim trên bậc thang",`a = [0, 4, 3, 4, 1]
s = 0
for i in range(1, len(a), 2):
    s ^= a[i]
print(s)
a[2] -= 1
a[1] += 1
print(s ^ 4 ^ a[1])`,"Chỉ các bậc lẻ đóng góp vào XOR đang theo dõi. Khi chuyển một viên từ bậc 2 xuống bậc 1, loại số cũ bằng XOR rồi thêm số mới.","Thử chuyển một viên từ bậc 3 xuống bậc 2 thay cho lượt trên."),
game("alpha","ICPC","Cắt nhánh alpha–beta",`alpha = -100
for row in [[5,7],[3,9],[8,6]]:
    beta = 100
    for x in row:
        print(x)
        beta = min(beta,x)
        if beta <= alpha:
            break
    alpha = max(alpha,beta)
print(alpha)`,"Gốc lấy max, mỗi hàng lấy min. Khi min tạm không thể vượt đáp án đang có, các ô còn lại của hàng không thể giúp gốc.","Đảo thứ tự hai ô hàng thứ hai và đếm số lần in."),
matrix("diagonal","THPT","Hai đường chéo",`a = [[1,2,3],[4,5,6],[7,8,9]]
s = 0
for i in range(3):
    s += a[i][i] + a[i][2-i]
    print(s)`,"Ô giữa thuộc cả hai đường chéo nên được cộng hai lần.","Sửa để ô giữa chỉ đóng góp một lần."),
matrix("transpose","THPT","Chuyển vị tại chỗ",`a = [[1,2,3],[4,5,6],[7,8,9]]
for i in range(3):
    for j in range(i):
        a[i][j], a[j][i] = a[j][i], a[i][j]
print(*a[0])
print(*a[2])`,"Chỉ duyệt tam giác dưới để mỗi cặp đổi đúng một lần.","Thay range(i) bằng range(3). Vì sao kết quả giống ban đầu?"),
matrix("product","THPT","Nhân hàng với cột",`a = [[2,1],[0,3]]
b = [[1,4],[2,0]]
for row in a:
    print([sum(x*y for x,y in zip(row,col)) for col in zip(*b)])`,"zip(*b) ghép từng cột. Mỗi phần tử đầu ra là tích vô hướng của một hàng và một cột.","Đổi vị trí hai ma trận và so sánh ô đầu tiên."),
matrix("rotate","THPT","Xoay bảng chữ",`a = ['ABC', 'DEF']
for col in zip(*a[::-1]):
    print(''.join(col))`,"Đảo thứ tự hàng rồi chuyển vị tạo phép xoay 90 độ theo chiều kim đồng hồ.","Bỏ [::-1] để chỉ chuyển vị."),
matrix("det","HSG","Định thức sau phép biến đổi",`a, b = [2,3], [5,7]
for k in [0,1,3]:
    c = [x+k*y for x,y in zip(b,a)]
    print(a[0]*c[1]-a[1]*c[0])`,"Cộng bội hàng thứ nhất vào hàng thứ hai không đổi định thức vì hai tích phát sinh triệt tiêu.","Đổi thứ tự hai hàng trong công thức định thức."),
matrix("gauss","HSG","Khử ẩn thứ nhất",`a = [[1,2,7],[3,4,17]]
k = a[1][0]
for j in range(3):
    a[1][j] -= k*a[0][j]
print(*a[1])
y = a[1][2]//a[1][1]
print(a[0][2]-2*y, y)`,"Lưu hệ số trước khi cập nhật cột đầu. Hàng sau khử cho y, thế ngược tìm x.","Đổi 17 thành 19 và kiểm tra nghiệm nguyên."),
matrix("fib","HSG","Bình phương ma trận Fibonacci",`a,b,c,d = 1,1,1,0
for _ in range(3):
    a,b,c,d = a*a+b*c, a*b+b*d, c*a+d*c, c*b+d*d
    print(b)`,"Mỗi lượt nhân ma trận với chính nó nên số mũ tăng gấp đôi. Ô trên bên phải là số Fibonacci tương ứng.","In b trước phép gán để đổi dãy số mũ quan sát."),
matrix("paths","HSG","Số hành trình đúng k cạnh",`a = [[0,1,1],[1,0,1],[0,0,1]]
v = [1,0,0]
for _ in range(3):
    v = [sum(x*y for x,y in zip(v,c)) for c in zip(*a)]
    print(*v)`,"v là số cách đến mỗi đỉnh sau đúng từng lượt. Khuyên tại đỉnh cuối cho phép ở lại thêm một bước.","Bỏ khuyên cuối và so sánh số cách tới đỉnh 2."),
matrix("basis","ICPC","Cơ sở XOR",`b = [0]*4
for x in [6,5,3,8]:
    for i in range(3,-1,-1):
        if x >> i & 1:
            if not b[i]:
                b[i] = x
                break
            x ^= b[i]
    print(x)`,"Mỗi vị trí giữ một vectơ có bit cao nhất riêng. Nếu khử về 0 thì số mới phụ thuộc tuyến tính.","Thêm số 14 và xét các bit bị khử."),
matrix("gf2","ICPC","Hạng trên GF(2)",`rows = [5,3,6]
rank = 0
for bit in [4,2,1]:
    p = next((x for x in rows if x & bit), 0)
    if p:
        rank += 1
        rows = [x^p if x & bit else x for x in rows]
    print(rank, sum(rows))`,"XOR chính là cộng hàng trên GF(2). Pivot cũng bị xóa khỏi phần còn xét sau khi tăng hạng.","Thay 6 bằng 7 rồi kiểm tra hạng."),
matrix("minplus","ICPC","Tích min–plus",`a = [[0,7,2],[99,0,3],[99,1,0]]
for j in range(3):
    print(min(a[0][k]+a[k][j] for k in range(3)))`,"Thử từng đỉnh trung gian rồi lấy chi phí nhỏ nhất. Đường chéo 0 cho phép đi ít hơn hai cạnh. 99 biểu diễn cạnh thiếu trong ví dụ nhỏ này.","Đổi trọng số cạnh 2 tới 1 thành 9."),
matrix("mod","ICPC","Khử modulo số nguyên tố",`p = 7
a = [3, 2, 4]
b = [2, 5, 6]
inv = pow(a[0], -1, p)
a = [x*inv % p for x in a]
print(*a)
print(*[(y-b[0]*x)%p for x,y in zip(a,b)])`,"Nghịch đảo modulo chuẩn hóa phần tử đầu thành 1. Trừ bội hàng đã chuẩn hóa để đưa cột đầu của hàng sau về 0.","Thay p bằng 11 và kiểm tra hệ số nghịch đảo mới.")
];
