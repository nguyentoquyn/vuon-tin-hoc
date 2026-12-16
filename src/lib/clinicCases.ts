import {mathCases} from "./clinicMath.ts";
import {stringCases} from "./clinicString.ts";
import {geoCases} from "./clinicGeo.ts";
import {bitCases} from "./clinicBits.ts";
import {graphCases} from "./clinicGraph.ts";
import {dpCases} from "./clinicDp.ts";
import {dsCases} from "./clinicDs.ts";
export type MultiCase=Omit<ClinicCase,"line"|"fix">&{solution:string};
export type ClinicCase = {
  id: string; symptom: string; title: string; topic: string; task: string; code: string;
  line: number; fix: string; hints: string[]; why: string;
  tests: {input:string; expected:string}[];
};

function make(id:string,symptom:string,title:string,topic:string,task:string,code:string,line:number,fix:string,
  hints:[string,string,string],why:string,tests:[string,string][]):ClinicCase {
  return {id,symptom,title,topic,task,code,line,fix,hints,why,tests:tests.map(([input,expected])=>({input,expected}))};
}

const basicCases: ClinicCase[] = [
  make("sum","6","Mất số cuối","Vòng lặp","Tính tổng các số từ 1 đến n, kể cả n (n ≥ 0).",
    "n = int(input())\ns = 0\nfor i in range(1, n):\n    s += i\nprint(s)",3,"for i in range(1, n + 1):",
    ["Với n = 4, tổng bị thiếu bao nhiêu?","Liệt kê các số mà range(1, 4) tạo ra.","Cận dừng phải lớn hơn số cuối cần cộng một đơn vị."],
    "range bỏ qua cận dừng. Dùng n + 1 để vòng lặp đi đến n.",[["4","10"],["1","1"],["0","0"],["10","55"]]),
  make("add","23","Hai số dính liền","Kiểu dữ liệu","Nhập hai số nguyên cách nhau bằng dấu cách. In tổng.",
    "a, b = input().split()\nprint(a + b)",1,"a, b = map(int, input().split())",
    ["Vì sao 2 và 3 lại tạo thành 23?","split trả về những phần tử kiểu gì?","Dùng map để đổi từng phần tử thành số nguyên."],
    "Cộng hai chuỗi sẽ nối chúng. Đổi kiểu ngay khi đọc để dấu cộng thực hiện phép tính.",[["2 3","5"],["-5 6","1"],["12 -12","0"]]),
  make("pass","TRUOT","Ngay vạch đích","Điều kiện","Điểm nguyên từ 0 đến 10. In DAT khi điểm từ 5 trở lên, còn lại in TRUOT.",
    "score = int(input())\nif score > 5:\n    print('DAT')\nelse:\n    print('TRUOT')",2,"if score >= 5:",
    ["Hãy xét đúng điểm chuẩn.","Dấu > loại bỏ trường hợp nào?","Điều kiện cần chứa cả dấu bằng."],
    "Điểm 5 cũng đạt nên phải dùng >=. Thử sát hai phía của ngưỡng để phát hiện lỗi biên.",[["5","DAT"],["4","TRUOT"],["10","DAT"]]),
  make("even","SyntaxError","Cánh cửa im lặng","Cú pháp","Đọc số nguyên n. In CHAN nếu n chẵn, ngược lại in LE.",
    "n = int(input())\nif n % 2 == 0\n    print('CHAN')\nelse:\n    print('LE')",2,"if n % 2 == 0:",
    ["Python chưa chạy được phép kiểm tra.","So sánh cuối dòng if và cuối dòng else.","Cần dấu hai chấm để mở khối lệnh."],
    "Dấu hai chấm kết thúc phần điều kiện và báo hiệu một khối lệnh thụt vào bên dưới.",[["8","CHAN"],["-3","LE"],["0","CHAN"]]),
  make("groups","2","Xếp đủ đội","Số học","Nhập n học sinh và k người mỗi đội (n ≥ 0, k > 0). In số đội đủ người.",
    "n, k = map(int, input().split())\nprint(n % k)",2,"print(n // k)",
    ["11 người lập được mấy đội 3 người?","Phần dư đếm người còn lẻ.","Dùng phép chia lấy phần nguyên."],
    "% cho số người dư, còn // cho số đội đủ người.",[["11 3","3"],["8 4","2"],["2 5","0"]]),
  make("last","IndexError","Ô cuối biến mất","Danh sách","In phần tử cuối của dãy số nguyên không rỗng.",
    "a = list(map(int, input().split()))\nprint(a[len(a)])",2,"print(a[-1])",
    ["Dãy một phần tử có chỉ số nào?","Chỉ số không âm đầu tiên là 0.","Có thể đếm từ cuối bằng chỉ số âm."],
    "Với n phần tử, chỉ số không âm lớn nhất là n − 1. Chỉ số -1 trỏ thẳng tới phần tử cuối.",[["8 3 5","5"],["-4","-4"],["1 0","0"]]),
  make("peak","0","Đỉnh dưới mực biển","Danh sách","In giá trị lớn nhất trong một dãy số nguyên không rỗng.",
    "a = list(map(int, input().split()))\nbest = 0\nfor x in a:\n    if x > best:\n        best = x\nprint(best)",2,"best = a[0]",
    ["Nếu mọi số đều âm thì sao?","Kết quả có nhất thiết thuộc dãy không?","Khởi tạo bằng phần tử đầu tiên."],
    "Số 0 có thể lớn hơn toàn bộ dãy âm. Chọn một phần tử thật làm mốc để kết quả luôn thuộc dãy.",[["-9 -2 -7","-2"],["-8","-8"],["0 4 -1","4"]]),
  make("positive","12","Đếm nhầm thành cộng","Vòng lặp","Đếm số phần tử dương của dãy số nguyên.",
    "a = list(map(int, input().split()))\ncount = 0\nfor x in a:\n    if x > 0:\n        count += x\nprint(count)",5,"        count += 1",
    ["Một số 9 đóng góp mấy phần tử?","Biến count đang lưu tổng hay số lượng?","Mỗi lần điều kiện đúng, chỉ tăng một đơn vị."],
    "Mỗi phần tử dương được tính đúng một lần, bất kể độ lớn của nó.",[["9 0 -2 3","2"],["0 -1","0"],["1 1 1","3"]]),
  make("reverse","abc","Gương soi","Xâu","Đảo ngược một dòng văn bản, giữ nguyên hoa thường.",
    "s = input()\nprint(s[:-1])",2,"print(s[::-1])",
    ["Thử với xâu một ký tự.","Trong lát cắt, vị trí thứ hai biểu thị điểm dừng.","Đặt -1 ở vị trí bước nhảy, sau hai dấu hai chấm."],
    "s[:-1] bỏ ký tự cuối. s[::-1] dùng bước âm để duyệt từ phải sang trái.",[["abcd","dcba"],["A","A"],["Tin Hoc","coH niT"]]),
  make("lower","PyTHon","Chữ hoa cứng đầu","Xâu","In lại dòng chữ sau khi chuyển mọi chữ cái thành chữ thường.",
    "s = input()\ns.lower()\nprint(s)",2,"s = s.lower()",
    ["In ra sau khi gọi lower, điều gì thay đổi?","Chuỗi Python bất biến.","Gán kết quả trả về cho s."],
    "lower tạo chuỗi mới. Nếu bỏ qua kết quả, s vẫn tham chiếu chuỗi ban đầu.",[["PyTHon","python"],["ABC 12","abc 12"],["tin","tin"]]),
  make("distinct","4","Thẻ trùng số","Tập hợp","Đếm số giá trị nguyên phân biệt trong dãy.",
    "a = list(map(int, input().split()))\nprint(len(a))",2,"print(len(set(a)))",
    ["Ba số giống nhau tính thành mấy giá trị?","Cần loại bản sao trước khi đếm.","Dùng set để mỗi số chỉ xuất hiện một lần."],
    "len(a) đếm cả các lần lặp. Chuyển sang tập hợp rồi đo kích thước sẽ đếm số giá trị riêng biệt.",[["2 2 5 2","2"],["-1 -1","1"],["0 3 4","3"]]),
  make("freq","KeyError","Cuốn sổ mất mục","Từ điển","Đọc xâu chữ cái không rỗng. In số lần xuất hiện của ký tự đầu.",
    "s = input()\nf = {}\nfor c in s:\n    f[c] += 1\nprint(f[s[0]])",4,"    f[c] = f.get(c, 0) + 1",
    ["Xét lần đầu gặp chữ a.","Một khóa mới đã có trong từ điển chưa?","Dùng get với mặc định 0 trước khi cộng."],
    "Phép += phải đọc giá trị cũ. Nếu khóa chưa tồn tại, Python báo KeyError. get giúp đặt mốc đếm ban đầu.",[["abaca","3"],["x","1"],["bbaa","2"]]),
  make("fact","0","Tích luôn bằng không","Đệ quy","Tính n! với 0 ≤ n ≤ 12.",
    "def fact(n):\n    if n == 0:\n        return 0\n    return n * fact(n - 1)\nprint(fact(int(input())))",3,"        return 1",
    ["Khai triển fact(2) đến điều kiện dừng.","Nhân với 0 làm mọi kết quả về 0.","Quy ước 0! là 1."],
    "1 là phần tử trung hòa của phép nhân. Trả về 1 tại đáy để các thừa số phía trên được giữ nguyên.",[["4","24"],["0","1"],["7","5040"]]),
  make("prime","YES","Số chính phương lọt lưới","Số học","Với 2 ≤ n ≤ 10000, in YES nếu n nguyên tố, còn lại in NO.",
    "n = int(input())\nok = True\nfor d in range(2, int(n ** 0.5)):\n    if n % d == 0:\n        ok = False\nprint('YES' if ok else 'NO')",3,"for d in range(2, int(n ** 0.5) + 1):",
    ["Thử n = 49.","Ước nhỏ nhất của 49 chính là căn bậc hai.","Thử cả phần nguyên của căn bậc hai."],
    "Hợp số có ít nhất một ước từ 2 đến căn bậc hai, có thể bằng đúng căn. Cận dừng range cần tăng thêm 1.",[["49","NO"],["2","YES"],["15","NO"],["97","YES"]]),
  make("prefix","7","Mất đầu đoạn","Tổng tiền tố","Nhập dãy số nguyên, dòng sau là l r (1 ≤ l ≤ r ≤ n). Tính tổng từ l đến r, tính cả hai đầu.",
    "a = list(map(int, input().split()))\nl, r = map(int, input().split())\np = [0]\nfor x in a:\n    p.append(p[-1] + x)\nprint(p[r] - p[l])",6,"print(p[r] - p[l - 1])",
    ["Nếu l bằng r, kết quả phải bằng phần tử ấy.","p[l] bao gồm cả phần tử l.","Chỉ bỏ l − 1 phần tử đầu tiên."],
    "p[r] chứa tổng r số đầu. Trừ p[l − 1] để giữ nguyên phần tử bắt đầu đoạn.",[["2 5 7 4\n2 3","12"],["-3 4\n1 1","-3"],["1 2 3\n1 3","6"]]),
  make("binary","3","Vị trí đầu tiên","Tìm kiếm nhị phân","Nhập dãy đã sắp không giảm. Dòng hai nhập x. Đếm số phần tử nhỏ hơn x.",
    "a = list(map(int, input().split()))\nx = int(input())\nl, r = 0, len(a)\nwhile l < r:\n    m = (l + r) // 2\n    if a[m] <= x:\n        l = m + 1\n    else:\n        r = m\nprint(l)",6,"    if a[m] < x:",
    ["Thử nhiều số bằng x liên tiếp.","Khi gặp x, có được đếm nó vào nhóm nhỏ hơn không?","Chỉ đẩy l qua m nếu a[m] nhỏ hơn hẳn x."],
    "Cần tìm vị trí đầu tiên có giá trị ít nhất bằng x. Dùng <= sẽ bỏ qua toàn bộ các phần tử bằng x.",[["1 3 3 5\n3","1"],["2 2\n2","0"],["1 2 3\n4","3"]]),
  make("stack","YES","Chiếc ngoặc không đôi","Stack","Với xâu chỉ gồm ( và ), in YES nếu ngoặc cân bằng, ngược lại in NO.",
    "s = input()\nst = []\nfor c in s:\n    if c == '(':\n        st.append(c)\n    elif st:\n        st.pop()\n    else:\n        print('NO')\n        break\nelse:\n    print('YES')",12,"    print('NO' if st else 'YES')",
    ["Điều gì xảy ra với xâu (( ?","Kết thúc vòng lặp vẫn có thể còn ngoặc mở.","Khi không có break, chỉ in YES nếu stack rỗng."],
    "Vòng lặp đã bắt ngoặc đóng thừa. Nhánh else của for chạy khi không break và cần kiểm tra cả ngoặc mở thừa.",[["(()","NO"],["()()","YES"],[")(","NO"],["(())","YES"]]),
  make("lis","4","Bậc thang bằng nhau","Quy hoạch động","Tìm độ dài dãy con tăng nghiêm ngặt dài nhất của dãy số nguyên không rỗng (n ≤ 100). Có thể bỏ qua phần tử.",
    "a = list(map(int, input().split()))\nn = len(a)\ndp = [1] * n\nfor i in range(n):\n    for j in range(i):\n        if a[j] <= a[i]:\n            dp[i] = max(dp[i], dp[j] + 1)\nprint(max(dp))",6,"        if a[j] < a[i]:",
    ["Dãy 2 2 2 có thể tăng nghiêm ngặt bao nhiêu bước?","Nối hai giá trị bằng nhau chỉ tạo dãy không giảm.","Chỉ nối khi phần tử trước nhỏ hơn hẳn phần tử sau."],
    "dp[i] là độ dài tốt nhất kết thúc tại i. Dấu < giữ đúng điều kiện tăng nghiêm ngặt trong mọi phép chuyển.",[["1 2 2 4","3"],["7 7 7","1"],["3 1 4 2 5","3"]]),
  make("bag","6","Món đồ tự nhân đôi","Quy hoạch động","Dòng đầu là sức chứa C từ 1 đến 100. Dòng sau là khối lượng nguyên dương của từng món. In tổng lớn nhất không vượt C, mỗi món chỉ dùng một lần.",
    "C = int(input())\na = list(map(int, input().split()))\ndp = [0] * (C + 1)\nfor w in a:\n    for j in range(w, C + 1):\n        dp[j] = max(dp[j], dp[j - w] + w)\nprint(dp[C])",5,"    for j in range(C, w - 1, -1):",
    ["Một món nặng 3 có thể lấp đầy túi 6 không?","Duyệt tăng có thể dùng lại ô vừa cập nhật trong cùng lượt.","Duyệt từ C xuống tới w, tính cả w."],
    "Duyệt giảm đảm bảo dp[j − w] còn thuộc lượt trước. Duyệt tăng vô tình cho phép lấy lại món đang xét.",[["6\n3","3"],["7\n3 4","7"],["5\n6 7","0"],["8\n4 4","8"]])
];

export const wards = [
  {name:"Khởi động",items:basicCases.map(({line,fix,...c})=>({
    ...c,solution:c.code.split("\n").map((s,i)=>i===line-1?fix:s).join("\n")
  }))},
  {name:"Đồ thị & cây",items:graphCases},
  {name:"Quy hoạch động & tham lam",items:dpCases},
  {name:"Cấu trúc dữ liệu",items:dsCases},
  {name:"Số học & tổ hợp",items:mathCases},
  {name:"Xử lý xâu",items:stringCases},
  {name:"Hình học",items:geoCases},
  {name:"Bitmask",items:bitCases}
];
export const cases:MultiCase[]=wards.flatMap(w=>w.items);
