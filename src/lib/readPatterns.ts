import type { Reading } from "./readCode.ts";

const puzzles: [Reading["level"],string,string,string,string,string][] = [
["THPT","euclid","Số dư cuối cùng",`a, b = 48, 18
while b:
    a, b = b, a % b
    print(a, b)`,"Mỗi lượt giữ nguyên ƯCLN. Cặp mới dùng hai giá trị trước phép gán.","Đổi chỗ 48 và 18. Lượt nào xuất hiện thêm?"],
["THPT","digits","Chữ số bị đảo",`n, r = 4020, 0
while n:
    r = 10*r + n%10
    n //= 10
    print(r)`,"Phần dư là chữ số cuối. Số nguyên không giữ các số 0 ở đầu.","Thay 4020 bằng 4002 và tìm hai lượt có chữ số mới bằng 0."],
["THPT","pairs","Cặp ước chính phương",`n = 36
count = 0
for i in range(1, 7):
    if n % i == 0:
        count += 1 if i*i == n else 2
print(count)`,"Hai ước i và n // i chỉ trùng nhau tại căn bậc hai.","Thay n bằng 40. Vẫn chỉ cần xét đến 6, vì sao?"],
["THPT","clock","Đồng hồ chạy lùi",`h = 2
for delta in [-5, 26, -24]:
    h = (h + delta) % 24
    print(h)`,"Chia lấy dư với 24 luôn cho kết quả từ 0 đến 23 trong Python.","Đổi sang đồng hồ 12 giờ và quy ước hiển thị 0 thành 12."],
["HSG","sieve","Lượt đánh dấu của sàng",`a = [True]*16
for p in [2, 3]:
    for j in range(p*p, 16, p):
        a[j] = False
    print(sum(a[2:]))`,"Bắt đầu từ bình phương vì bội nhỏ hơn đã có ước nguyên tố nhỏ hơn. Tổng chỉ xét từ 2.","In cả các chỉ số còn True sau từng lượt."],
["HSG","pow","Lũy thừa nhị phân",`a, n, r = 3, 5, 1
while n:
    if n & 1:
        r = r*a % 11
    n >>= 1
    a = a*a % 11
    print(n, r)`,"Chỉ nhân vào kết quả khi bit thấp nhất bằng 1. Cơ số được bình phương ở mọi lượt.","Đổi số mũ thành 6 và xác định lượt r giữ nguyên."],
["HSG","phi","Đếm số nguyên tố cùng nhau",`n = 30
r = n
for p in [2, 3, 5]:
    r -= r // p
    print(r)`,"Mỗi ước nguyên tố khác nhau đóng góp đúng một thừa số (p−1)/p trong phi hàm.","Đổi n thành 60 và giữ nguyên ba ước nguyên tố."],
["HSG","factorial","Số mũ của 5",`n, s = 125, 0
while n >= 5:
    n //= 5
    s += n
    print(s)`,"Một bội của 25 đóng góp thêm một thừa số 5. Bội của 125 còn đóng góp thêm lần nữa.","Đổi 125 thành 124 và giải thích độ chênh cuối cùng."],
["ICPC","floor","Gom nhóm thương nguyên",`n, l = 10, 1
while l <= n:
    q = n // l
    r = n // q
    print(q, r-l+1)
    l = r+1`,"r là chỉ số cuối có cùng thương với l. Độ dài đoạn tính cả hai đầu.","Tính tổng các thương bằng cách nhân q với độ dài từng đoạn."],
["ICPC","crt","Ghép hai đồng dư",`x = 2
while x % 5 != 4:
    print(x)
    x += 3
print(x)`,"Cộng 3 giữ nguyên phần dư theo 3. Dòng in sau vòng lặp cho nghiệm đầu tiên.","Tìm nghiệm kế tiếp bằng cách cộng chu kỳ chung."],
["ICPC","mobius","Khử bội bằng Möbius",`mu = [0, 1, -1, -1, 0, -1, 1]
ans = 0
for d in range(1, 7):
    ans += mu[d] * (6 // d)**2
print(ans)`,"Có (6 // d)² cặp có thứ tự cùng chia hết cho d. Trọng số Möbius giữ lại các cặp có ƯCLN bằng 1.","Đổi miền của tọa độ thứ hai thành 1 đến 4."],
["ICPC","pascal","Pascal một hàng",`c = [1, 0, 0, 0]
for n in range(1, 6):
    for j in range(min(n, 3), 0, -1):
        c[j] = (c[j] + c[j-1]) % 7
    print(c[3])`,"Duyệt giảm để cả hai số hạng thuộc hàng trước. Chỉ lưu bốn cột đầu theo modulo 7.","Duyệt tăng và tìm hàng đầu tiên mà c[3] khác."],
["THPT","split","Khoảng trắng liền nhau",`s = ' a  b '
print(len(s.split()))
print(len(s.split(' ')))`,"split() gộp khoảng trắng và bỏ phần rỗng ở hai đầu. Tách theo dấu cách tường minh giữ trường rỗng.","Thay hai dấu cách giữa bằng một dấu tab."],
["THPT","repeat","Mã hóa đoạn lặp",`s = 'aaabbc'
k = 1
for i in range(1, len(s)+1):
    if i < len(s) and s[i] == s[i-1]:
        k += 1
    else:
        print(s[i-1], k)
        k = 1`,"Lượt cuối ép in đoạn còn lại. Điều kiện and ngăn truy cập vượt cuối xâu.","Nối thêm hai chữ c vào cuối."],
["THPT","overlap","Mẫu chồng lấn",`s = 'ababa'
print(s.count('aba'))
print(sum(s.startswith('aba', i) for i in range(len(s))))`,"count đếm các lần khớp không chồng lấn. startswith thử từng vị trí.","Thử xâu aaaa và mẫu aa."],
["THPT","rot","Xoay vòng xâu",`s = 'BIP'
for k in [1, 2, 4]:
    k %= len(s)
    s = s[k:] + s[:k]
    print(s)`,"Mỗi lần xoay bắt đầu từ xâu đã thay đổi ở lượt trước.","Giữ xâu gốc cố định rồi so sánh lượt thứ hai."],
["HSG","prefix","Bảng tiền tố KMP",`s = 'ababaca'
p = [0]*len(s)
for i in range(1, len(s)):
    j = p[i-1]
    while j and s[i] != s[j]:
        j = p[j-1]
    p[i] = j + (s[i] == s[j])
print(*p)`,"Khi lệch, quay về tiền tố ngắn hơn cũng là hậu tố. True cộng vào số nguyên như 1.","Thay c bằng b và tìm ô đầu tiên thay đổi."],
["HSG","window","Đoạn không lặp",`last = {}
l = 0
for i, c in enumerate('abba'):
    l = max(l, last.get(c, -1)+1)
    last[c] = i
    print(l, i-l+1)`,"Biên trái không được lùi khi lần gặp trước nằm ngoài cửa sổ.","Bỏ max và kiểm tra chữ a cuối."],
["HSG","mirror","Mở rộng quanh tâm",`s = 'abba'
for i in range(1, len(s)):
    k = 0
    while i-k-1 >= 0 and i+k < len(s) and s[i-k-1] == s[i+k]:
        k += 1
    print(2*k)`,"Tâm nằm giữa hai ký tự. Mỗi cặp khớp thêm hai ký tự vào độ dài.","Thử xâu aaaa rồi so sánh các tâm."],
["HSG","hash","Băm đoạn con",`h = [0]
for c in 'abac':
    h.append((h[-1]*3 + ord(c)-96) % 17)
for i in range(3):
    print((h[i+2]-9*h[i]) % 17)`,"Nhân tiền tố với 3² trước khi trừ để bỏ phần đứng trước đoạn dài hai.","Tính cho đoạn dài ba bằng cách đổi cả chỉ số và lũy thừa."],
["ICPC","suffix","Thứ tự hậu tố",`s = 'banana'
a = sorted(range(len(s)), key=lambda i: s[i:])
print(*a)
for i in a:
    print(s[i])`,"Khi một hậu tố là tiền tố của hậu tố khác, xâu ngắn hơn đứng trước.","Thay banana bằng cacao rồi nhóm các hậu tố theo chữ đầu."],
["ICPC","z","Độ dài khớp tiền tố",`s = 'aba#ababa'
for i in range(4, len(s)):
    z = 0
    while i+z < len(s) and s[z] == s[i+z]:
        z += 1
    if z == 3:
        print(i-4)`,"Dấu # chặn phần khớp ở độ dài mẫu. Trừ 4 để tính chỉ số trong văn bản.","Đổi mẫu thành bab, giữ nguyên văn bản."],
["ICPC","trie","Đếm nút Trie",`root = {}
n = 1
for word in ['to', 'tea', 'ten', 'to']:
    node = root
    for c in word:
        if c not in node:
            node[c] = {}
            n += 1
        node = node[c]
    print(n)`,"Mỗi tiền tố mới sinh một nút. Nút gốc được tính từ đầu.","Thêm từ te và dự đoán liệu số nút có tăng."],
["ICPC","subseq","Đếm dãy con phân biệt",`d = 1
old = {}
for c in 'abaa':
    d, old[c] = 2*d-old.get(c, 0), d
    print(d-1)`,"Mỗi chữ mới nhân đôi số cách rồi trừ phần trùng từ lần gặp trước. Trừ 1 để bỏ xâu rỗng.","Thử xâu aaaa rồi tìm quy luật."]
];
export const patternReadings:Reading[]=puzzles.map(([level,id,title,code,why,modify],i)=>({
  id:"rp-"+id,level,title,code,why,modify,topic:i<12?"Số học & tổ hợp":"Xử lý xâu"
}));
