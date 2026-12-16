import type { Reading } from './readCode.ts';

function item(topic: Reading["topic"]) {
  return (id:string, level:Reading["level"], title:string, code:string, why:string, modify:string):Reading =>
    ({ id:"rd-"+id, level, topic, title, code, why, modify });
}

const dp=item("Quy hoạch động");
const greedy=item("Tham lam");
const bits=item("Bitmask");

export const dpReadings: Reading[] = [
  dp("steps","THPT","Bước cuối lên cầu thang",
`d = [1, 1]
for i in range(2, 6):
    d.append(d[i-1] + d[i-2])
print(*d)`,
  "Bước cuối dài một hoặc hai bậc. Hai nhóm cách đi tách biệt nên cộng được. Có một cách đứng yên ở bậc 0.",
  "Cấm đặt chân lên bậc 3 bằng cách gán d[3] bằng 0 ngay sau khi thêm ô này."),
  dp("streak","THPT","Dãy tăng bị ngắt",
`a = [1, 4, 2, 3, 5, 5]
d = [1] * len(a)
for i in range(1, len(a)):
    if a[i-1] < a[i]:
        d[i] = d[i-1] + 1
print(d[-1], max(d))`,
  "Mỗi ô đo độ dài đoạn tăng liên tiếp kết thúc ngay tại đó. Hai số 5 bằng nhau khiến ô cuối trở về 1.",
  "Dùng <= để cho phép đoạn không giảm."),
  dp("kadane","THPT","Nối tiếp hay bắt đầu lại?",
`a = [-2, 4, -1, 3, -8]
s = best = a[0]
for x in a[1:]:
    s = max(x, s+x)
    best = max(best, s)
print(s, best)`,
  "s bắt buộc chứa số vừa đọc. best có thể giữ đoạn tốt nhất đã kết thúc trước đó.",
  "Thay dãy bằng ba số âm. Vì sao kết quả tốt nhất vẫn âm?"),
  dp("loot","THPT","Hai kho liền kề",
`a, b = 0, 0
for x in [5, 1, 4, 7]:
    a, b = b, max(b, a+x)
    print(b)`,
  "Bỏ kho hiện tại giữ b. Lấy kho này chỉ được cộng x với kết quả trước kho liền kề là a.",
  "Đổi kho thứ hai thành 10. Kho nào được chọn cùng nó?"),
  dp("grid","THPT","Lối đi quanh ô chắn",
`d = [1, 0, 0]
for r in range(3):
    for c in range(3):
        if (r, c) == (1, 1):
            d[c] = 0
        elif c:
            d[c] += d[c-1]
    print(*d)`,
  "Ô d[c] cũ đếm đường từ trên. Ô bên trái đã cập nhật cho hàng hiện tại. Ô chắn ngắt cả hai nguồn.",
  "Dời ô chắn sang (0, 1)."),
  dp("frog","THPT","Ếch nhảy qua đá",
`h = [1, 8, 2, 6, 3]
d = [0, abs(h[1]-h[0])]
for i in range(2, len(h)):
    x = d[i-1] + abs(h[i]-h[i-1])
    y = d[i-2] + abs(h[i]-h[i-2])
    d.append(min(x, y))
print(d)`,
  "Mỗi bước trả chênh lệch độ cao. Chọn điểm xuất phát của cú nhảy cuối dựa trên cả chi phí đã trả.",
  "Tăng độ cao viên giữa lên 12 rồi so sánh hai cách đến viên cuối."),
  dp("lis","HSG","Dãy con không cần liên tiếp",
`a = [3, 1, 2, 2, 4]
d = [1] * len(a)
for i in range(len(a)):
    for j in range(i):
        if a[j] < a[i]:
            d[i] = max(d[i], d[j]+1)
print(*d)`,
  "Có thể nối vào bất kỳ vị trí trước nào có giá trị nhỏ hơn. Hai số 2 không nối được với nhau.",
  "Dùng <= rồi xem ô nào thay đổi đầu tiên."),
  dp("coins","HSG","Đếm tổ hợp đổi tiền",
`d = [1] + [0]*5
for x in [1, 2, 5]:
    for s in range(x, 6):
        d[s] += d[s-x]
    print(d[5])`,
  "Vòng ngoài cố định mệnh giá. Duyệt tổng tăng cho phép dùng thêm cùng loại mà không đếm lại hoán vị.",
  "Thay mệnh giá 5 bằng 3."),
  dp("lcs","HSG","Ký tự chung qua từng hàng",
`b = "BAC"
d = [0]*4
for x in "ABC":
    old = d[:]
    for j in range(1, 4):
        if x == b[j-1]:
            d[j] = old[j-1]+1
        else:
            d[j] = max(old[j], d[j-1])
    print(*d[1:])`,
  "Ký tự khớp nối vào ô chéo của hàng trước. Khi lệch, ta bỏ một ký tự ở một trong hai xâu.",
  "Đổi b thành ABC. Đường chéo có gì đặc biệt?"),
  dp("pal","HSG","Đếm đoạn đối xứng",
`s = "abba"
d = [[False]*4 for _ in range(4)]
for i in range(3, -1, -1):
    for j in range(i, 4):
        d[i][j] = s[i] == s[j] and (j-i < 2 or d[i+1][j-1])
print(sum(map(sum, d)))`,
  "Hai đầu phải khớp và phần giữa phải đối xứng. Duyệt i giảm giúp ô bên trong đã sẵn sàng. True được cộng như 1.",
  "Thử xâu aaaa. Mọi đoạn con có còn được tính đúng một lần?"),
  dp("game","HSG","Lấy đá về đích",
`win = [False]
for n in range(1, 9):
    good = False
    for k in [1, 3, 4]:
        if k <= n and not win[n-k]:
            good = True
    win.append(good)
print([i for i in range(9) if not win[i]])`,
  "Hết đá thì người đến lượt thua. Chỉ cần một nước đưa đối phương vào thế thua để có thế thắng.",
  "Bỏ nước lấy 4 viên. Các thế thua có quy luật gì?"),
  dp("merge","ICPC","Chi phí ghép đoạn",
`a = [3, 2, 4, 1]
d = [[0]*4 for _ in a]
for w in range(2, 5):
    for i in range(5-w):
        j = i+w-1
        cost = sum(a[i:j+1])
        d[i][j] = cost + min(d[i][k]+d[k+1][j] for k in range(i,j))
    print(d[0][w-1])`,
  "Lần ghép cuối luôn tốn tổng đoạn. Ta thử mọi ranh giới k của hai nhóm kề nhau để giảm chi phí các lần ghép trước.",
  "Đổi dãy thành [1, 1, 1, 9]. Nên ghép số 9 vào lúc nào?"),
  dp("digit","ICPC","Đếm chữ số dưới cận",
`def f(i, tight, s):
    if i == 2:
        return int(s == 3)
    cap = [2, 1][i] if tight else 9
    ans = 0
    for x in range(cap+1):
        ans += f(i+1, tight and x == cap, s+x)
    return ans
print(f(0, True, 0))`,
  "tight cho biết tiền tố còn trùng với cận 21. Chọn hàng chục nhỏ hơn 2 sẽ mở đủ mười lựa chọn hàng đơn vị. Số một chữ số có thêm số 0 đầu.",
  "Giảm cận xuống 20. Số nào bị loại?"),
  dp("lis-count","ICPC","Có bao nhiêu LIS?",
`a = [1, 3, 2, 4]
d, ways = [1]*4, [1]*4
for i in range(4):
    for j in range(i):
        if a[j] >= a[i]:
            continue
        if d[j]+1 > d[i]:
            d[i], ways[i] = d[j]+1, ways[j]
        elif d[j]+1 == d[i]:
            ways[i] += ways[j]
print(d[-1], ways[-1])`,
  "Mỗi đường dài hơn thay cả độ dài lẫn số cách. Khi độ dài bằng nhau, cộng số cách vì vị trí áp chót khác nhau. Mọi LIS ở đây đều kết thúc tại 4.",
  "Thay 3 bằng 2. Hai dãy giống giá trị nhưng khác chỉ số có được đếm riêng?"),
  greedy("calendar","THPT","Cuộc hẹn sát giờ",
`end = 0
for b,a in sorted([(4,1),(2,0),(5,2),(7,5)]):
    if a >= end:
        print(a,b)
        end = b`,
  "Mỗi cặp ghi giờ kết thúc trước. Chọn cuộc hẹn kết thúc sớm nhất còn hợp lệ để dành thời gian cho phần sau.",
  "Đổi >= thành > nếu cần nghỉ giữa hai cuộc hẹn."),
  greedy("change","THPT","Cái bẫy đồng lớn",
`v = 6
for coin in [4,3,1]:
    n,v = divmod(v,coin)
    print(n,v)`,
  "Mỗi dòng ghi số đồng vừa lấy và số tiền còn lại. Lấy đồng 4 trước dẫn tới ba đồng, dù hai đồng 3 đã đủ.",
  "Thử đổi 8. Chiến lược này có còn thua cách tối ưu?"),
  greedy("pair","THPT","Ghép thuyền hai người",
`a = [1,2,2,3,4]
l,r = 0,4
boats = 0
while l <= r:
    if l < r and a[l]+a[r] <= 5:
        l += 1
    r -= 1
    boats += 1
print(boats)`,
  "Mỗi thuyền chở người nặng nhất còn lại. Nếu ngay cả người nhẹ nhất cũng không ghép được thì người nặng nhất phải đi riêng.",
  "Hạ tải trọng xuống 4 rồi đếm lại."),
  greedy("waiting","THPT","Tổng thời gian chờ",
`t = wait = 0
for duration in sorted([5,1,3,2]):
    wait += t
    t += duration
print(wait,t)`,
  "Mỗi khách đợi đúng tổng thời gian phục vụ những người trước. Xử lý việc ngắn trước làm giảm tổng chờ.",
  "Đảo thứ tự phục vụ. Đại lượng nào giữ nguyên?"),
  greedy("cover","THPT","Phủ các điểm trên trục",
`right = -1
for x in [0,2,3,5,6,10]:
    if x > right:
        right = x+3
        print(x,right)`,
  "Bắt đầu đoạn dài 3 từ điểm trái nhất chưa phủ. Các điểm trùng đầu phải đã nằm trong đoạn đóng.",
  "Giảm độ dài đoạn còn 2."),
  greedy("fuel","HSG","Trạm xa nhất",
`a = [0,3,5,8,9,13]
i = 0
while i < len(a)-1:
    j = i
    while j+1 < len(a) and a[j+1]-a[i] <= 5:
        j += 1
    if j == i:
        print(-1)
        break
    i = j
    print(a[i])`,
  "Sau mỗi lần nạp đầy, xe đi tối đa 5 đơn vị. Đi tới trạm xa nhất còn với tới giúp giảm số lần dừng. Nếu j không tăng, xe đã mắc kẹt.",
  "Đổi tầm đi thành 3. Xe dừng ở đâu?"),
  greedy("huffman","HSG","Nối dây ngắn nhất",
`a = [2,3,4,9]
cost = 0
while len(a)>1:
    a.sort()
    s = a.pop(0)+a.pop(0)
    cost += s
    a.append(s)
    print(s,cost)`,
  "Dây ghép sớm có thể bị tính lại nhiều lần. Ghép hai dây ngắn nhất rồi đưa dây mới về tập ứng viên.",
  "Thay 9 bằng 1 để thay đổi cặp được ghép trước."),
  greedy("deadline","HSG","Việc có hạn chót",
`chosen = []
for day,score in [(1,4),(1,9),(2,5),(2,8)]:
    chosen.append(score)
    if len(chosen)>day:
        chosen.remove(min(chosen))
print(sorted(chosen),sum(chosen))`,
  "Mỗi việc mất một ngày. Khi duyệt theo hạn tăng mà số việc vượt số ngày, bỏ việc ít điểm nhất để giữ lịch khả thi.",
  "Đổi hạn của việc cuối thành ngày 3."),
  greedy("digits","ICPC","Xóa chữ số để được số lớn",
`k = 2
st = []
for x in "41725":
    while k and st and st[-1] < x:
        st.pop()
        k -= 1
    st.append(x)
print(''.join(st[:len(st)-k]))`,
  "Chữ số bên trái quyết định giá trị nhiều hơn. Khi gặp 7, ta có thể bỏ cả hai chữ số nhỏ hơn phía trước. Nếu còn lượt thì bỏ ở đuôi.",
  "Thử chuỗi 97531 để kiểm tra trường hợp còn lượt xóa."),
  greedy("jumps","ICPC","Tầm với theo lớp",
`a = [2,3,1,1,4]
edge = far = 0
for i in range(len(a)-1):
    far = max(far,i+a[i])
    if i == edge:
        edge = far
        print(edge)`,
  "edge là ranh giới của lớp hiện tại. Chỉ sau khi quét hết lớp mới chốt được tầm xa nhất với thêm một bước nhảy. Dãy này luôn tới được đích.",
  "Giảm a[1] xuống 1. Cần mấy lớp để tới chỉ số 4?"),
  bits("lights","THPT","Công tắc bật hai lần",
`m = 0
for i in [1,3,1,0]:
    m ^= 1<<i
    print(m)`,
  "XOR với một bit đảo riêng công tắc đó. Hai lần đảo cùng vị trí triệt tiêu nhau.",
  "Dùng OR thay XOR. Công tắc nào còn bật?"),
  bits("clear","THPT","Xóa bit thấp nhất",
`m = 22
while m:
    print(m)
    m &= m-1`,
  "Trừ 1 tắt bit 1 thấp nhất rồi bật những bit bên phải. AND với số cũ loại các bit vừa bật.",
  "Đổi m thành 32 và so sánh số lượt."),
  bits("sets","THPT","Hai tập giao nhau",
`a,b = 13,6
print(a & b)
print(a | b)
print((a ^ b).bit_count())`,
  "AND giữ phần chung, OR giữ hợp. Dòng cuối đếm số phần tử chỉ có mặt trong đúng một tập.",
  "Cho b bằng a. Dòng cuối cho biết gì?"),
  bits("lowbit","HSG","Bước lùi Fenwick",
`i = 13
while i:
    k = i & -i
    print(i-k+1,i)
    i -= k`,
  "Bit 1 thấp nhất cho độ dài đoạn mà nút i quản lý. Trừ độ dài này đưa ta sang đoạn liền trước.",
  "Bắt đầu ở 16. Có bao nhiêu đoạn?"),
  bits("isolated","HSG","Chọn ghế không kề",
`for m in range(16):
    if m.bit_count()==2 and not (m & (m<<1)):
        print(format(m,'04b'))`,
  "Dịch trái một vị trí rồi lấy giao với mặt nạ cũ sẽ phát hiện hai bit 1 kề nhau. Chỉ in cách chọn đúng hai ghế.",
  "Thêm điều kiện để ghế đầu và cuối cũng tính là kề nhau."),
  bits("prefix","HSG","Đếm đoạn XOR bằng 0",
`freq = {0:1}
p = ans = 0
for x in [1,2,3,3]:
    p ^= x
    ans += freq.get(p,0)
    freq[p] = freq.get(p,0)+1
    print(ans)`,
  "Hai tiền tố có cùng XOR tạo thành đoạn giữa có XOR bằng 0. Tần suất ban đầu của 0 đại diện tiền tố rỗng.",
  "Khởi tạo freq rỗng và xác định đoạn nào bị bỏ sót."),
  bits("subset","ICPC","Tổng tập con theo bit thấp",
`a = [2,5,7]
d = [0]*8
for m in range(1,8):
    b = m & -m
    i = b.bit_length()-1
    d[m] = d[m^b]+a[i]
print(*d)`,
  "Tách phần tử có chỉ số thấp nhất rồi cộng vào tổng của mặt nạ nhỏ hơn. bit_length trừ 1 chuyển từ lũy thừa hai sang chỉ số.",
  "Đổi phép cộng trong công thức thành XOR."),
  bits("route","ICPC","Đếm đường qua đủ đỉnh",
`g = [[1,2],[2],[1]]
d = [[0]*3 for _ in range(8)]
d[1][0] = 1
for m in range(1,8,2):
    for u in range(3):
        for v in g[u]:
            if not m & (1<<v):
                d[m | (1<<v)][v] += d[m][u]
print(*d[7])`,
  "d[m][u] đếm đường từ 0 đến u thăm đúng tập m, mỗi đỉnh một lần. Mọi mặt nạ hợp lệ đều lẻ vì có đỉnh 0. Hàng 7 chứa đủ ba đỉnh.",
  "Xóa cạnh từ 2 đến 1. Đích nào mất đường đi?")
];
