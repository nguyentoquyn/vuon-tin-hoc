import type {Reading} from "./readCode.ts";

function group(topic:string){
  return (slug:string,level:Reading["level"],title:string,code:string,why:string,modify:string):Reading=>
    ({id:"rsearch-"+slug,topic,level,title,code,why,modify});
}

const back=group("Quay lui");
const split=group("Chia để trị");
const bound=group("Tìm kiếm đáp án");

// l and r enclose the optimum. The upper midpoint prevents a stall on two candidates.
function first(init:string,predicate:string){
  return init+"\n"+predicate+`
while l < r:
    m = (l+r)//2
    if ok(m):
        r = m
    else:
        l = m+1
print(l)`;
}
function last(init:string,predicate:string){
  return init+"\n"+predicate+`
while l < r:
    m = (l+r+1)//2
    if ok(m):
        l = m
    else:
        r = m-1
print(l)`;
}

export const searchReadings:Reading[]=[
back("binary","THPT","Thứ tự sinh mã",`def gen(s):
    if len(s) == 2:
        print(s)
        return
    for c in '10':
        gen(s+c)
gen('')`,"Chọn 1 trước 0 ở mỗi tầng. Nhánh bắt đầu bằng 1 in xong cả hai lá rồi mới sang nhánh 0.","Đổi '10' thành '01' và so sánh thứ tự các lá."),
back("pairs","THPT","Hai bạn trực lớp",`def pick(s, start):
    if len(s) == 2:
        print(s)
        return
    for i in range(start, 4):
        pick(s+str(i), i+1)
pick('', 1)`,"Chỉ số sau lớn hơn chỉ số trước nên mỗi cặp xuất hiện đúng một lần.","Truyền i thay cho i+1. Những cặp nào được thêm?"),
back("pop","THPT","Dọn đường cho nhánh sau",`path = []
def walk(k):
    if k == 0:
        print(*path)
        return
    for c in 'AB':
        path.append(c)
        walk(k-1)
        path.pop()
walk(2)
print(len(path))`,"Mỗi append được ghép với một pop sau khi thử nhánh. Danh sách trở lại trạng thái ban đầu khi hàm kết thúc.","Bỏ pop và theo dõi độ dài cuối cùng."),
back("stairs","THPT","Liệt kê cách bước",`def go(n, path):
    if n == 0:
        print(path)
    for k in [1, 2]:
        if k <= n:
            go(n-k, path+str(k))
go(4, '')`,"Chuỗi ghi thứ tự các bước. Mỗi nhánh chọn 1 hoặc 2 bậc và không được vượt phần còn lại.","Thêm bước 3 và tìm những chuỗi có đúng hai bước."),
back("paren","HSG","Ngoặc hợp lệ theo tiền tố",`def gen(s, x, y):
    if y == 2:
        print(s)
        return
    if x < 2:
        gen(s+'(', x+1, y)
    if y < x:
        gen(s+')', x, y+1)
gen('', 0, 0)`,"x đếm ngoặc mở, y đếm ngoặc đóng. Điều kiện y < x giữ cho mọi tiền tố có đủ ngoặc mở.","Đổi cả hai giới hạn 2 thành 3."),
back("distinct","HSG","Hoán vị tránh trùng",`def perm(s, left):
    if not left:
        print(s)
    for i, c in enumerate(left):
        if i and left[i-1] == c:
            continue
        perm(s+c, left[:i]+left[i+1:])
perm('', 'AAB')`,"Hai chữ A kề nhau tạo cùng lựa chọn ở một tầng. Bỏ chữ A thứ hai tại tầng đó vẫn cho phép dùng nó ở tầng sau.","Thử 'ABA'. Vì sao cần sắp xếp trước khi bỏ trùng?"),
back("sum","HSG","Tổng vừa đủ",`a = [1, 2, 3, 5]
def take(i, need, path):
    if need == 0:
        print(*path)
        return
    for j in range(i, len(a)):
        if a[j] > need:
            break
        take(j+1, need-a[j], path+[a[j]])
take(0, 6, [])`,"Dãy tăng nên có thể dừng ngay khi phần tử đang xét vượt phần còn thiếu. Mỗi phần tử chỉ được dùng một lần.","Tìm các tập con có tổng 5."),
back("first-path","HSG","Dừng ở đường đầu tiên",`g = [[1, 2], [2, 3], [3], []]
def visit(u, path):
    if u == 3:
        print(*path)
        return True
    for v in g[u]:
        if visit(v, path+[v]):
            return True
    return False
visit(0, [0])`,"Giá trị True truyền ngược qua từng lời gọi và chặn các nhánh còn lại. Đường tìm thấy phụ thuộc thứ tự duyệt.","Đảo thứ tự hai đỉnh kề của 0 rồi dự đoán độ dài đường tìm thấy."),
back("color","HSG","Tô ba đỉnh tam giác",`def count(s):
    if len(s) == 3:
        return int(s[0] != s[-1])
    total = 0
    for c in 'RGB':
        if c != s[-1]:
            total += count(s+c)
    return total
print(count('R'))`,"Đỉnh đầu đã cố định màu đỏ. Đỉnh cuối phải khác đỉnh trước và khác cả đỉnh đầu.","Đổi độ dài đích thành 4 để đếm cách tô chu trình bốn đỉnh."),
back("queens","ICPC","Bốn hậu trên bàn cờ",`def place(cols):
    i = len(cols)
    if i == 4:
        print(*cols)
        return
    for j in range(4):
        if j in cols:
            continue
        if all(abs(j-c) != i-r for r,c in enumerate(cols)):
            place(cols+[j])
place([])`,"Mỗi hàng có một hậu. Trùng cột bị loại trước khi kiểm tra độ lệch hàng và cột trên hai đường chéo.","Cố định hậu hàng đầu ở cột 1 bằng place([1])."),
back("partition","ICPC","Chia hai đội cân sức",`a = [7, 4, 3, 2]
best = sum(a)
def assign(i, d):
    global best
    if i == len(a):
        if abs(d) < best:
            best = abs(d)
            print(best)
        return
    assign(i+1, d+a[i])
    assign(i+1, d-a[i])
assign(1, a[0])`,"d là chênh lệch hai đội. Cố định người đầu tiên tránh lặp hai cách chia chỉ khác tên đội. Chỉ in khi kỷ lục giảm.","Đổi điểm cuối từ 2 thành 1. Hai đội có thể hòa không?"),
back("exact","ICPC","Phủ đúng mỗi cột một lần",`rows = [{1,2}, {3}, {1}, {2,3}, {2}]
def cover(left, path):
    if not left:
        print(*path)
        return
    x = min(left)
    for i, row in enumerate(rows):
        if x in row and row <= left:
            cover(left-row, path+[i])
cover({1,2,3}, [])`,"Mỗi bước buộc phủ cột nhỏ nhất còn trống. Kiểm tra tập con loại các hàng đụng cột đã phủ và tránh lặp thứ tự chọn.","Bỏ hàng cuối. Cách phủ nào biến mất?"),

split("halves","THPT","Nửa nào dài hơn?",`def cut(a):
    if len(a) == 1:
        print(a)
        return
    m = len(a)//2
    cut(a[m:])
    cut(a[:m])
cut('ABCDE')`,"Với độ dài lẻ, nửa phải dài hơn một ký tự. Duyệt nửa phải trước tại mọi tầng đảo thứ tự các lá.","Đổi thứ tự hai lời gọi và theo dõi chữ C."),
split("merge-sum","THPT","Gộp tổng từ lá",`def f(a):
    if len(a) == 1:
        return a[0]
    m = len(a)//2
    s = f(a[:m]) + f(a[m:])
    print(s)
    return s
f([1, 3, 2, 7])`,"Hai nửa phải trả kết quả trước khi in tổng của nút cha. Các lá không in gì.","Chuyển lệnh in sang đầu hàm và in độ dài a."),
split("minmax","THPT","Hai cực trị một lượt",`def bounds(a):
    if len(a) == 1:
        return a[0], a[0]
    m = len(a)//2
    x,y = bounds(a[:m])
    u,v = bounds(a[m:])
    return min(x,u), max(y,v)
lo,hi = bounds([6, -2, 5, 1])
print(lo, hi, hi-lo)`,"Mỗi nửa trả một cặp cực trị. Độ rộng bằng giá trị lớn nhất trừ giá trị nhỏ nhất.","Đổi −2 thành 7 và xác định nửa chứa mỗi cực trị."),
split("tournament","THPT","Vòng đấu loại",`def win(a):
    if len(a) == 1:
        return a[0]
    m = len(a)//2
    x,y = win(a[:m]), win(a[m:])
    print(min(x,y))
    return max(x,y)
print(win([7, 2, 4, 9]))`,"Ở mỗi trận, người thua được in trước khi người thắng đi tiếp. Lệnh ngoài cùng in nhà vô địch.","Đổi thứ tự các đấu thủ để 7 gặp 9 ngay vòng đầu."),
split("calls","HSG","Số lần gọi bị nhân đôi",`calls = 0
def power(n):
    global calls
    calls += 1
    if n == 1:
        return 2
    return power(n//2)*power(n//2)
print(power(8), calls)`,"Hai lời gọi giống nhau vẫn chạy độc lập. Số mũ trong ví dụ là lũy thừa của hai nên mọi phép chia trước lá đều chia hết.","Lưu một kết quả vào t rồi trả t*t. Có bao nhiêu lượt gọi?"),
split("peak","HSG","Đỉnh núi ở nửa nào?",`a = [2, 6, 8, 5, 1]
def peak(l,r):
    if l == r:
        return l
    m = (l+r)//2
    print(m)
    if a[m] < a[m+1]:
        return peak(m+1,r)
    return peak(l,m)
print(peak(0,4))`,"Sườn tăng giữ nửa phải. Khi gặp sườn giảm, m vẫn có thể là đỉnh nên giữ cả m.","Đổi 5 thành 9. Vị trí đỉnh dịch thế nào?"),
split("majority","HSG","Ứng viên quá bán",`def vote(a):
    if len(a) == 1:
        return a[0]
    m = len(a)//2
    x,y = vote(a[:m]),vote(a[m:])
    if a.count(x) > len(a)//2:
        return x
    if a.count(y) > len(a)//2:
        return y
    return None
print(vote([2,1,2,2,3]))`,"Giá trị quá bán trên toàn dãy phải quá bán ở ít nhất một nửa. Đếm lại ứng viên trước khi trả kết quả.","Thay số cuối bằng 2 rồi thay tiếp hai số 2 đầu tiên bằng 4." ),
split("select","HSG","Chọn hạng bằng ba nhóm",`def kth(a,k):
    p = a[0]
    lo = [x for x in a if x < p]
    hi = [x for x in a if x > p]
    j = len(a)-len(hi)
    print(p)
    if k < len(lo):
        return kth(lo,k)
    if k >= j:
        return kth(hi,k-j)
    return p
print(kth([3,1,5,3,4],3))`,"Hạng bắt đầu từ 0. Nhóm bằng chốt chiếm mọi hạng từ len(lo) tới j−1. Sang nhóm lớn phải trừ j.","Tìm hạng 2 để xem khi nào dừng ngay ở chốt đầu."),
split("hanoi","HSG","Trạm trung chuyển Hà Nội",`def move(n,a,b,c):
    if n:
        move(n-1,a,c,b)
        print(a+c)
        move(n-1,b,a,c)
move(2,'A','B','C')`,"Bước giữa chuyển đĩa lớn từ a sang c. Hai lời gọi con đổi vai trò của cọc trung gian.","Thử ba đĩa và tìm dòng chuyển đĩa lớn nhất."),
split("cross","ICPC","Đoạn tốt nhất qua điểm giữa",`a = [-2, 5, -1, 4, -7, 3]
m = len(a)//2
x = max(sum(a[i:m]) for i in range(m))
y = max(sum(a[m:j]) for j in range(m+1,len(a)+1))
print(x, y, x+y)`,"Đoạn cắt qua biên giữa là một hậu tố trái ghép với một tiền tố phải. Cả hai phía đều phải có phần tử.","Thay 4 bằng −4. Tổng tối ưu có nhất thiết đi qua giữa?"),
split("poly","ICPC","Ba tích Karatsuba",`x,y = 34,27
a,b = divmod(x,10)
c,d = divmod(y,10)
p,q = a*c,b*d
r = (a+b)*(c+d)-p-q
print(p,r,q)
print(100*p+10*r+q)`,"Khai triển tích của hai tổng rồi trừ p và q cho hai tích chéo. Ba hệ số mang trọng số 100, 10 và 1.","Thử x bằng 90. Hệ số nào bằng 0?"),
split("mitm","ICPC","Gặp nhau ở giữa",`from bisect import bisect_right
def sums(a):
    s = [0]
    for x in a:
        s += [v+x for v in s]
    return s
r = sorted(sums([3,5]))
ways = [bisect_right(r,6-v) for v in sums([1,2])]
print(*ways)
print(sum(ways))`,"Mỗi tổng bên trái ghép với mọi tổng bên phải không vượt phần còn lại. bisect_right tính cả trường hợp vừa đủ và mỗi bên có thể chọn rỗng.","Thay bisect_right bằng bisect_left ở cả lệnh nhập và lời gọi."),

bound("root","THPT","Căn nguyên phía dưới",last("l, r = 0, 30",`def ok(x):
    return x*x <= 30`),"Bình phương tăng trên miền không âm. Chọn điểm giữa trên để hai ứng viên cuối vẫn thu hẹp được.","Tìm căn nguyên của 36 bằng cách đổi cả hai số 30."),
bound("rows","THPT","Hàng ghế tối thiểu",first("l, r = 0, 40",`def ok(n):
    return n*(n+1)//2 >= 22`),"Hàng thứ i có i ghế. Tổng số ghế tăng theo số hàng, cần tìm lần đầu đủ chỗ.","Giảm số người xuống 21 rồi so sánh."),
bound("powers","THPT","Bao nhiêu lần nhân đôi?",first("l, r = 0, 10",`def ok(t):
    print(t)
    return (1 << t) >= 17`),"Mỗi lượt thử in số mũ. Lệnh cuối in đáp án, kể cả khi giá trị đó đã xuất hiện trước.","Đổi ngưỡng thành 16 và theo dõi các lần thử."),
bound("pages","THPT","Số trang vừa ngân sách",last("l, r = 0, 100",`def ok(n):
    return 5 + 2*n <= 20`),"Phí cố định là 5, mỗi trang thêm 2. Tìm số trang nguyên lớn nhất còn trong ngân sách.","Nâng ngân sách lên 21 và dự đoán số trang tăng thêm."),
bound("wood","HSG","Độ cao lưỡi cưa",last("a = [4, 9, 12, 15]\nl, r = 0, max(a)",`def ok(h):
    return sum(max(0,x-h) for x in a) >= 10`),"Tăng chiều cao cắt làm lượng gỗ thu được không tăng. Chỉ cây cao hơn lưỡi cưa đóng góp gỗ.","Thử yêu cầu 11 đơn vị gỗ."),
bound("rope","HSG","Cắt dây cùng độ dài",last("a = [7, 11, 15]\nl, r = 1, max(a)",`def ok(d):
    return sum(x//d for x in a) >= 6`),"Từng sợi đóng góp số đoạn nguyên riêng. Phần thừa của các sợi không được ghép với nhau.","So sánh với phép thử sum(a)//d >= 6."),
bound("machines","HSG","Hạn hoàn thành đơn hàng",first("l, r = 0, 60",`def ok(t):
    return sum(t//k for k in [2,3,6]) >= 10`),"Ba máy chạy song song. Tại thời điểm t chỉ tính sản phẩm đã hoàn thành trên mỗi máy.","Bỏ máy chậm nhất. Thời điểm hoàn thành thay đổi ra sao?"),
bound("distance","HSG","Khoảng cách các trạm",last("a = [0, 3, 4, 8, 11]\nl, r = 0, 11",`def ok(d):
    prev, count = a[0], 1
    for x in a[1:]:
        if x-prev >= d:
            prev = x
            count += 1
    return count >= 3`),"Đặt trạm tiếp theo ở vị trí hợp lệ sớm nhất để giữ nhiều chỗ phía sau. Khoảng cách càng lớn càng khó đặt đủ trạm.","Nâng số trạm cần đặt thành 4."),
bound("capacity","HSG","Sức chứa mỗi chuyến",first("a = [3, 2, 6, 4]\nl, r = max(a), sum(a)",`def ok(cap):
    trips, load = 1, 0
    for x in a:
        if load+x > cap:
            trips += 1
            load = 0
        load += x
    return trips <= 2`),"Giữ nguyên thứ tự và chất đầy nhất có thể mỗi chuyến. Cận dưới đảm bảo mọi kiện đều vừa khi chở riêng.","Cho phép ba chuyến. Cận dưới có đạt được không?"),
bound("median","ICPC","Nâng trung vị",last("a = [1, 2, 4, 5, 9]\nl, r = 4, 10",`def ok(x):
    return sum(max(0,x-v) for v in a[2:]) <= 6`),"Muốn trung vị ít nhất x, cần ba số đạt x. Nâng ba số lớn nhất của dãy tốn ít lần tăng nhất.","Giảm ngân sách từ 6 xuống 5 và kiểm tra trung vị."),
bound("multiply","ICPC","Hạng trong bảng nhân",first("l, r = 1, 12",`def ok(x):
    count = 0
    for i in range(1,4):
        count += min(4,x//i)
    return count >= 7`),"Trong hàng i của bảng nhân 3 × 4 có tối đa bốn số không vượt x. Đếm cả số trùng để tìm hạng 7 tính từ 1.","Tìm hạng 8 rồi kiểm tra hai hạng có trùng nhau không."),
bound("kpair","ICPC","Tổng cặp nhỏ thứ k",first("a, b = [1, 4, 7], [2, 3, 6]\nl, r = 3, 13",`def ok(x):
    j, count = len(b), 0
    for v in a:
        while j and v+b[j-1] > x:
            j -= 1
        count += j
    return count >= 5`),"Hai dãy tăng nên khi v tăng, số phần tử b ghép được không tăng. Con trỏ j chỉ dịch trái trong một lần kiểm tra.","Đổi hạng cần tìm thành 6 và đếm cả các cặp có tổng bằng nhau.")
];
