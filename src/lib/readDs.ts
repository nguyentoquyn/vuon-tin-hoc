import type {Reading} from './readCode.ts';

export const dsReadings: Reading[] = [
  {
    id: "rs-queue", title: "Vòng trực nhật", topic: "Cấu trúc dữ liệu", level: "THPT",
    code: `from collections import deque
q = deque("ABCD")
for _ in range(2):
    q.append(q.popleft())
print(*q)`,
    why: "Mỗi lượt đưa người đầu hàng xuống cuối. Thứ tự tương đối của những người còn lại được giữ nguyên.",
    modify: "Đổi số lượt thành 5. Khi nào hàng trở về thứ tự cũ?"
  },
  {
    id: "rs-undo", title: "Hoàn tác gõ chữ", topic: "Cấu trúc dữ liệu", level: "THPT",
    code: `st = []
for c in "AB<C<D":
    if c == "<":
        st.pop()
    else:
        st.append(c)
print("".join(st))`,
    why: "Ngăn xếp lưu các ký tự còn trên màn hình. Mỗi dấu < xóa ký tự được thêm gần nhất.",
    modify: "Thêm một dấu < vào cuối chuỗi."
  },
  {
    id: "rs-dict", title: "Dấu vết tần suất", topic: "Cấu trúc dữ liệu", level: "THPT",
    code: `d = {}
for c in "BANANA":
    d[c] = d.get(c, 0) + 1
for c in d:
    print(c, d[c])`,
    why: "Từ điển giữ thứ tự thêm khóa lần đầu. Tăng số đếm của một khóa cũ không làm nó đổi vị trí.",
    modify: "Thay vòng cuối bằng for c in sorted(d):"
  },
  {
    id: "rs-sets", title: "Hai nhóm đăng ký", topic: "Cấu trúc dữ liệu", level: "THPT",
    code: `a = {2, 4, 6, 8}
b = {3, 4, 6}
print(sorted(a ^ b))
print(len(a | b))`,
    why: "Hiệu đối xứng giữ các phần tử thuộc đúng một nhóm. Phép hợp đếm mỗi phần tử một lần.",
    modify: "Đổi ^ thành & để tìm người đăng ký cả hai nhóm."
  },
  {
    id: "rs-brackets", title: "Ngoặc đóng đến sớm", topic: "Cấu trúc dữ liệu", level: "THPT",
    code: `s = 0
for c in "())(":
    s += 1 if c == "(" else -1
    if s < 0:
        break
print(s)`,
    why: "Bộ đếm biểu diễn số ngoặc mở chưa ghép. Khi âm, tiền tố hiện tại đã sai dù toàn chuỗi có thể có số ngoặc hai loại bằng nhau.",
    modify: "Thử chuỗi ()() rồi so sánh thời điểm kết thúc."
  },
  {
    id: "rs-heap", title: "Quầy ưu tiên", topic: "Cấu trúc dữ liệu", level: "HSG",
    code: `import heapq
h = []
for item in [(2, "B"), (1, "C"), (1, "A")]:
    heapq.heappush(h, item)
while h:
    print(heapq.heappop(h)[1])`,
    why: "Heap lấy bộ nhỏ nhất. Khi độ ưu tiên bằng nhau, thành phần thứ hai của bộ quyết định thứ tự.",
    modify: "Đổi tên C thành Z và ưu tiên của B thành 1."
  },
  {
    id: "rs-infix", title: "Máy tính hậu tố", topic: "Cấu trúc dữ liệu", level: "HSG",
    code: `st = []
for c in "82-3*":
    if c.isdigit():
        st.append(int(c))
    else:
        b, a = st.pop(), st.pop()
        st.append(a - b if c == "-" else a * b)
print(st[-1])`,
    why: "Toán hạng bên phải nằm trên đỉnh ngăn xếp. Đảo thứ tự lấy sẽ đổi dấu phép trừ.",
    modify: "Thử biểu thức 823*- để đổi thứ tự tính."
  },
  {
    id: "rs-next", title: "Chờ số lớn hơn", topic: "Cấu trúc dữ liệu", level: "HSG",
    code: `a = [3, 1, 3, 4]
ans = [-1] * len(a)
st = []
for i, x in enumerate(a):
    while st and a[st[-1]] < x:
        ans[st.pop()] = i
    st.append(i)
print(*ans)`,
    why: "Ngăn xếp giữ chỉ số chưa có đáp án. Chỉ số bị lấy ra lần đầu khi gặp một giá trị lớn hơn ở bên phải.",
    modify: "Thay < bằng <=. Hai số 3 tác động thế nào?"
  },
  {
    id: "rs-dsu", title: "Rút ngắn đường về gốc", topic: "Cấu trúc dữ liệu", level: "HSG",
    code: `p = [0, 0, 1, 2, 3]
def find(x):
    if p[x] != x:
        p[x] = find(p[x])
    return p[x]
print(find(3))
print(*p)`,
    why: "Khi đệ quy quay về, các đỉnh đã đi qua trỏ thẳng tới gốc. Đỉnh ngoài đường tìm vẫn giữ cha cũ.",
    modify: "Thay find(3) bằng find(4)."
  },
  {
    id: "rs-trie", title: "Đếm nhánh mới", topic: "Cấu trúc dữ liệu", level: "ICPC",
    code: `root = {}
n = 0
for word in ["an", "anh", "ao"]:
    t = root
    for c in word:
        if c not in t:
            t[c] = {}
            n += 1
        t = t[c]
    print(n)`,
    why: "Các từ dùng chung tiền tố đi qua cùng nhánh trie. Chỉ cạnh chưa có mới tạo thêm nút, không tính gốc.",
    modify: "Thêm từ a rồi từ am vào cuối danh sách."
  },
  {
    id: "rs-rollback", title: "Hoàn tác hợp tập", topic: "Cấu trúc dữ liệu", level: "ICPC",
    code: `p = [0, 1, 2, 3]
log = []
for x, y in [(1, 0), (2, 0), (3, 2)]:
    log.append((x, p[x]))
    p[x] = y
while len(log) > 1:
    x, old = log.pop()
    p[x] = old
print(*p)`,
    why: "Nhật ký lưu cha cũ trước từng lần nối. Hoàn tác theo thứ tự ngược khôi phục trạng thái sau lần nối đầu.",
    modify: "Đổi mốc dừng từ 1 thành 2."
  },
  {
    id: "rs-median", title: "Trung vị trực tuyến", topic: "Cấu trúc dữ liệu", level: "ICPC",
    code: `import heapq
lo, hi = [], []
for x in [5, 1, 8, 2]:
    heapq.heappush(lo, -x)
    heapq.heappush(hi, -heapq.heappop(lo))
    if len(lo) < len(hi):
        heapq.heappush(lo, -heapq.heappop(hi))
    print(-lo[0])`,
    why: "Đổi dấu biến lo thành heap cực đại. Sau cân bằng, lo chứa nửa nhỏ và có thể dư một phần tử, nên đỉnh là trung vị dưới.",
    modify: "Thêm 3 vào cuối và theo dõi sự cân bằng của hai heap."
  },
  {
    id: "rs-stable", title: "Thứ hạng bằng điểm", topic: "Sắp xếp", level: "THPT",
    code: `a = [("C", 7), ("B", 9), ("A", 7)]
a.sort(key=lambda p: p[1], reverse=True)
print(*(p[0] for p in a))`,
    why: "Sắp xếp ổn định giữ nguyên thứ tự ban đầu của hai bạn cùng điểm, kể cả khi sắp giảm.",
    modify: "Dùng khóa (-p[1], p[0]) và bỏ reverse=True."
  },
  {
    id: "rs-bubble", title: "Một lượt nổi bọt", topic: "Sắp xếp", level: "THPT",
    code: `a = [5, 3, 4, 1]
for i in range(len(a)-1):
    if a[i] > a[i+1]:
        a[i], a[i+1] = a[i+1], a[i]
print(*a)`,
    why: "Một lượt từ trái qua phải đưa số lớn nhất về cuối. Các số còn lại chưa chắc đã tăng dần.",
    modify: "Đảo hướng duyệt với range(len(a)-2, -1, -1)."
  },
  {
    id: "rs-select", title: "Đổi chỗ cực tiểu", topic: "Sắp xếp", level: "THPT",
    code: `a = [4, 2, 1, 3]
for i in range(2):
    j = a.index(min(a[i:]), i)
    a[i], a[j] = a[j], a[i]
    print(*a)`,
    why: "Mỗi lượt tìm phần tử nhỏ nhất trong phần chưa xếp và đưa vào đầu phần đó.",
    modify: "Thay min bằng max."
  },
  {
    id: "rs-insert", title: "Chi phí chèn", topic: "Sắp xếp", level: "HSG",
    code: `a = [4, 1, 3, 3]
n = 0
for i in range(1, len(a)):
    j = i
    while j and a[j] < a[j-1]:
        a[j], a[j-1] = a[j-1], a[j]
        j -= 1
        n += 1
    print(n)`,
    why: "Mỗi đổi chỗ liền kề loại một nghịch thế. Dấu nhỏ hơn giữ thứ tự hai giá trị bằng nhau.",
    modify: "Thay < bằng <= và tính số lượt đổi thừa."
  },
  {
    id: "rs-radix", title: "Chữ số hàng đơn vị", topic: "Sắp xếp", level: "HSG",
    code: `a = [21, 13, 12, 20]
for k in [1, 10]:
    a.sort(key=lambda x: x // k % 10)
    print(*a)`,
    why: "Lượt hàng chục giữ thứ tự hàng đơn vị trong mỗi nhóm cùng hàng chục, nhờ tính ổn định.",
    modify: "Đảo thứ tự hai lượt thành [10, 1]."
  },
  {
    id: "rs-partition", title: "Ranh giới chốt", topic: "Sắp xếp", level: "HSG",
    code: `a = [4, 2, 5, 1, 3]
j = 0
for i in range(len(a)-1):
    if a[i] < a[-1]:
        a[i], a[j] = a[j], a[i]
        j += 1
a[j], a[-1] = a[-1], a[j]
print(j, a)`,
    why: "j đếm các phần tử nhỏ hơn chốt. Hai phía của chốt mới được phân nhóm, chưa sắp hoàn chỉnh.",
    modify: "Đổi chốt cuối thành 4 rồi so sánh < với <=."
  },
  {
    id: "rs-rank", title: "Hạng có khoảng trống", topic: "Sắp xếp", level: "HSG",
    code: `a = [90, 75, 90, 60]
rank = {}
for i, x in enumerate(sorted(a, reverse=True), 1):
    rank.setdefault(x, i)
print(*(rank[x] for x in a))`,
    why: "setdefault giữ vị trí xuất hiện đầu tiên. Hai điểm đồng hạng vẫn chiếm hai vị trí.",
    modify: "Dùng sorted(set(a), reverse=True) để bỏ khoảng trống giữa các hạng."
  },
  {
    id: "rs-inversions", title: "Nghịch thế khi trộn", topic: "Sắp xếp", level: "ICPC",
    code: `a, b = [2, 4, 6], [1, 4, 5]
i = ans = 0
for x in b:
    while i < len(a) and a[i] <= x:
        i += 1
    ans += len(a) - i
print(ans)`,
    why: "Mỗi x ở nửa phải tạo nghịch thế với các số lớn hơn x ở nửa trái. Vì b tăng dần, con trỏ i không cần lùi.",
    modify: "Thay <= bằng <. Cặp 4 bằng nhau có bị đếm không?"
  },
  {
    id: "rs-events", title: "Hai sự kiện cùng giờ", topic: "Sắp xếp", level: "ICPC",
    code: `events = [(1, 1), (3, -1), (3, 1), (5, -1)]
active = peak = 0
for t, delta in sorted(events):
    active += delta
    peak = max(peak, active)
print(peak)`,
    why: "Khi thời gian bằng nhau, −1 được xử lý trước +1. Hai khoảng nửa mở chạm đầu mút không chồng nhau.",
    modify: "Dùng key=lambda p: (p[0], -p[1]) để ưu tiên sự kiện đến."
  },
  {
    id: "rs-concat", title: "Ghép số lớn nhất", topic: "Sắp xếp", level: "ICPC",
    code: `from functools import cmp_to_key
a = ["3", "30", "34", "9"]
def cmp(x, y):
    return int(y+x) - int(x+y)
a.sort(key=cmp_to_key(cmp))
print("".join(a))`,
    why: "Nếu xy lớn hơn yx, hàm so sánh trả âm nên x được xếp trước y. So sánh từng số riêng lẻ có thể chọn sai thứ tự.",
    modify: "Thay cách sắp bằng khóa int và reverse=True rồi so sánh."
  },
  {
    id: "rs-diff", title: "Tưới hai luống", topic: "Truy vấn đoạn", level: "THPT",
    code: `d = [0] * 6
for l, r in [(0, 2), (2, 4)]:
    d[l] += 1
    d[r+1] -= 1
v = 0
for x in d[:-1]:
    v += x
    print(v)`,
    why: "Mảng hiệu tăng tại đầu đoạn, giảm sau cuối đoạn. Tổng tích lũy đếm số lần mỗi ô được tưới.",
    modify: "Đổi đoạn thứ hai thành (3, 4)."
  },
  {
    id: "rs-parity", title: "Chẵn trong đoạn", topic: "Truy vấn đoạn", level: "THPT",
    code: `p = [0]
for x in [2, 7, 4, 6, 1]:
    p.append(p[-1] + (x % 2 == 0))
for l, r in [(1, 4), (2, 2)]:
    print(p[r] - p[l])`,
    why: "Mỗi giá trị True đóng góp 1. Hiệu hai tiền tố đếm số chẵn trong đoạn [l, r), kể cả đoạn rỗng.",
    modify: "Thử đoạn (0, 5)."
  },
  {
    id: "rs-slide", title: "Tổng cửa sổ trượt", topic: "Truy vấn đoạn", level: "THPT",
    code: `a = [3, -2, 4, 1, 6]
s = sum(a[:3])
for i in range(3, len(a)):
    s += a[i] - a[i-3]
    print(s)`,
    why: "Mỗi lần trượt loại phần tử đầu và thêm phần tử bên phải. Tổng cửa sổ đầu tiên chưa được in.",
    modify: "Thêm print(s) trước vòng lặp."
  },
  {
    id: "rs-xor", title: "XOR khử tiền tố", topic: "Truy vấn đoạn", level: "HSG",
    code: `p = [0]
for x in [3, 6, 3, 2]:
    p.append(p[-1] ^ x)
print(p[3] ^ p[0])
print(p[4] ^ p[1])`,
    why: "XOR hai tiền tố triệt tiêu các phần tử chung vì x XOR x bằng 0.",
    modify: "Đổi số 2 ở cuối thành 6."
  },
  {
    id: "rs-prefix2d", title: "Hình chữ nhật con", topic: "Truy vấn đoạn", level: "HSG",
    code: `a = [[1, 2, 3], [4, 5, 6]]
p = [[0]*4 for _ in range(3)]
for i in range(1, 3):
    for j in range(1, 4):
        p[i][j] = a[i-1][j-1] + p[i-1][j] + p[i][j-1] - p[i-1][j-1]
print(p[2][3] - p[2][1])`,
    why: "Ô góc trên trái được trừ vì đã cộng hai lần. Hiệu cuối bỏ đi cột đầu tiên.",
    modify: "Đổi p[2][1] ở dòng cuối thành p[1][3]."
  },
  {
    id: "rs-fenwick", title: "Các ô nhận cập nhật", topic: "Truy vấn đoạn", level: "HSG",
    code: `b = [0] * 9
for i in [3, 5]:
    while i <= 8:
        b[i] += 1
        i += i & -i
print(*b[1:])`,
    why: "Cộng bit thấp nhất đang bật đưa chỉ số tới ô Fenwick quản lý đoạn lớn hơn. Hai đường cập nhật gặp nhau ở 8.",
    modify: "Đổi cặp vị trí thành [3, 4]."
  },
  {
    id: "rs-windowmax", title: "Cực đại cửa sổ", topic: "Truy vấn đoạn", level: "HSG",
    code: `from collections import deque
a = [4, 2, 3, 1, 5]
q = deque()
for i, x in enumerate(a):
    if q and q[0] <= i-3:
        q.popleft()
    while q and a[q[-1]] <= x:
        q.pop()
    q.append(i)
    if i >= 2:
        print(a[q[0]])`,
    why: "Deque lưu chỉ số có giá trị giảm dần. Đầu hàng là cực đại còn trong cửa sổ dài 3.",
    modify: "Đổi điều kiện loại ở đuôi thành >= để tìm cực tiểu."
  },
  {
    id: "rs-sparse", title: "Hai khối giao nhau", topic: "Truy vấn đoạn", level: "ICPC",
    code: `a = [7, 1, 4, 3, 9]
b = [min(a[i:i+2]) for i in range(4)]
for l in range(3):
    print(min(b[l], b[l+1]))`,
    why: "Hai đoạn dài 2 phủ một đoạn dài 3. Phần tử giữa xuất hiện hai lần nhưng không đổi giá trị nhỏ nhất.",
    modify: "Thử cộng hai tổng khối thay cho min. Ô nào bị tính hai lần?"
  },
  {
    id: "rs-segment", title: "Tách đoạn bằng cây", topic: "Truy vấn đoạn", level: "ICPC",
    code: `t = [0, 15, 7, 8, 2, 5, 1, 7]
l, r = 5, 8
s = 0
while l < r:
    if l % 2:
        s += t[l]
        l += 1
    if r % 2:
        r -= 1
        s += t[r]
    l //= 2
    r //= 2
    print(s)`,
    why: "Bốn lá ở chỉ số 4 đến 7. Đoạn nửa mở [5, 8) lấy lá lẻ bên trái rồi gộp phần còn lại ở tầng cha.",
    modify: "Đổi hai biên thành 4 và 7."
  },
  {
    id: "rs-offline", title: "Đếm phần tử lớn hơn ngưỡng", topic: "Truy vấn đoạn", level: "ICPC",
    code: `a = [4, 1, 5, 4]
flag = [0]*4
order = sorted(range(4), key=lambda i: -a[i])
i = 0
for x, l, r in [(4, 0, 4), (3, 1, 4), (0, 0, 2)]:
    while i < len(a) and a[order[i]] > x:
        flag[order[i]] = 1
        i += 1
    print(sum(flag[l:r]))`,
    why: "Ngưỡng giảm dần nên vị trí đã bật không cần tắt. Tổng cờ trong [l, r) đếm giá trị lớn hơn x.",
    modify: "Thử >= để kiểm tra tác động của hai số 4."
  },
];
