import {graphReadings} from "./readGraph.ts";
import {dpReadings} from "./readDp.ts";
import {dsReadings} from "./readDs.ts";
import {patternReadings} from "./readPatterns.ts";
import {geometryReadings} from "./readGeometry.ts";
import {searchReadings} from "./readSearch.ts";
import {networkReadings} from "./readNetwork.ts";
import {strategyReadings} from "./readStrategy.ts";

export type Reading={id:string;title:string;code:string;why:string;modify:string;topic:string;level:"THPT"|"HSG"|"ICPC"};
const starter:Reading[]=[
  ["swap","Đổi chỗ","a, b = 3, 8\na, b = b, a + b\nprint(a, b)","Python tính cả vế phải trước khi gán. Hai biểu thức dùng chung giá trị cũ của a và b.","Tách phép gán thành hai dòng a = b và b = a + b. Kết quả nào đổi?"],
  ["range","Bậc thang","s = 0\nfor i in range(1, 6, 2):\n    s += i\n    print(s)","Bước nhảy là 2. Mỗi lần in cho thấy tổng mới, cận dừng 6 không thuộc dãy.","Đưa print ra ngoài vòng lặp. Còn bao nhiêu dòng?"],
  ["branch","Nhánh nào thắng?","for x in [6, 4, 9]:\n    if x % 2 == 0:\n        print('A')\n    elif x % 3 == 0:\n        print('B')","Khi if đúng, Python bỏ qua elif kể cả khi điều kiện thứ hai cũng đúng.","Thay elif bằng if. Quan sát riêng trường hợp x bằng 6."],
  ["slice","Bước lùi","s = 'PYTHON'\nprint(s[1:5:2])\nprint(s[::-2])","Lát cắt dừng trước chỉ số cuối. Bước âm với điểm đầu bỏ trống bắt đầu từ bên phải.","Đổi bước −2 thành −1 rồi dự đoán lại."],
  ["alias","Hai tên, một danh sách","a = [2, 4]\nb = a\nb.append(6)\nprint(a)","Hai tên cùng trỏ tới một danh sách. append thay đổi chính danh sách đó.","Thay b = a bằng b = a[:]."],
  ["scope","Trong và ngoài hàm","x = 4\ndef tang(x):\n    x += 3\n    return x\nprint(tang(x))\nprint(x)","Tham số x trong hàm là biến cục bộ. return trả về giá trị mới.","Gán x = tang(x) trước lần in đầu. Theo dõi hai biến x."],
  ["prefix","Tổng một đoạn","a = [5, 2, 4, 1]\np = [0]\nfor x in a:\n    p.append(p[-1] + x)\nprint(p[3] - p[1])","p[i] là tổng i số đầu. Trừ p[1] loại phần tử đầu tiên.","Đổi biểu thức để tính tổng ba phần tử cuối."],
  ["stack","Ngăn xếp","st = []\nfor x in [4, 2, 5, 3]:\n    while st and st[-1] < x:\n        st.pop()\n    st.append(x)\n    print(st[-1], len(st))","Mỗi lượt loại các phần tử nhỏ hơn x trên đỉnh. Khi gặp 5, vòng while có thể chạy nhiều lần.","Thay while bằng if. Dòng nào khác đầu tiên?"],
  ["binary","Tìm biên trái","a = [1, 3, 3, 7]\nl, r = 0, len(a)\nwhile l < r:\n    m = (l + r) // 2\n    print(m)\n    if a[m] < 3:\n        l = m + 1\n    else:\n        r = m\nprint(l)","Khoảng tìm kiếm là [l, r). Khi gặp 3, vẫn cần tìm về trái để giữ vị trí đầu tiên.","Thay < 3 bằng <= 3 để tìm vị trí đầu tiên lớn hơn 3."],
  ["bfs","Hàng đợi BFS","g = [[1, 2], [3], [3], []]\nq = [0]\nseen = {0}\nwhile q:\n    u = q.pop(0)\n    print(u)\n    for v in g[u]:\n        if v not in seen:\n            seen.add(v)\n            q.append(v)","Đỉnh được đánh dấu khi vào hàng đợi. Hai cạnh cùng dẫn tới đỉnh 3 chỉ đưa nó vào một lần.","Thay pop(0) bằng pop(). Đỉnh nào được lấy ra sau 0?"],
  ["bag","Một món hay nhiều món?","d = [0] * 7\nfor w in [2, 3]:\n    for j in range(6, w - 1, -1):\n        d[j] = max(d[j], d[j-w] + w)\n    print(d[6])","Duyệt giảm giữ giá trị d[j−w] từ lượt trước. Mỗi món chỉ được dùng một lần.","Thử range(w, 7) và tìm bước một món được dùng lại."],
  ["mask","Duyệt mặt nạ con","m = 10\ns = m\nwhile s:\n    print(s)\n    s = (s - 1) & m","Phép AND chỉ giữ những bit có trong m. Vòng lặp dừng trước khi in 0.","Đổi m thành 7. Tự viết phiên bản in cả mặt nạ 0."]
].map<Reading>(([id,title,code,why,modify],i)=>({id,title,code,why,modify,topic:"Nhập môn",level:i<7?"THPT":"HSG"}));
// Append new sets so old lesson numbers and shared links remain valid.
export const readings=[...starter,...patternReadings,...dsReadings,...graphReadings,...dpReadings,
  ...geometryReadings,...searchReadings,...networkReadings,...strategyReadings];
