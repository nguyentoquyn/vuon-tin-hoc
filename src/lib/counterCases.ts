export type Case={
  id:string,title:string,topic:string,level:string,goal:string,code:string,fix:string,
  hint:string,why:string,example:number[],witness:number[],min:number,max:number,
  wrong:(a:number[])=>number,right:(a:number[])=>number
};

function streak(a:number[],ties:boolean){
  let best=1,k=1;
  for(let i=1;i<a.length;i++){
    k=a[i]>a[i-1]||(ties&&a[i]===a[i-1])?k+1:1;
    best=Math.max(best,k);
  }
  return best;
}
function subsequence(a:number[],ties:boolean){
  const dp=a.map(()=>1);
  for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){
    if(a[j]<a[i]||(ties&&a[j]===a[i]))dp[i]=Math.max(dp[i],dp[j]+1);
  }
  return Math.max(...dp);
}
function pack(a:number[],reuse:boolean){
  const d=Array(8).fill(0);
  for(const x of a)for(let i=x;i<=7;i++){
    const j=reuse?i:7+x-i;
    d[j]=Math.max(d[j],d[j-x]+x);
  }
  return d[7];
}
function zero(a:number[],empty:boolean){
  const freq=new Map<number,number>();
  if(empty)freq.set(0,1);
  let s=0,k=0;
  for(const x of a){s+=x;k+=freq.get(s)??0;freq.set(s,(freq.get(s)??0)+1)}
  return k;
}
function blocks(a:number[],greedy:boolean){
  let best=0;
  for(let i=0;i<a.length;i++){
    let s=0;
    for(let j=i;j<a.length;j++){
      s+=a[j];
      if(s<=3)best=Math.max(best,j-i+1);
      else if(greedy)break;
    }
  }
  return best;
}
function bestSum(a:number[],empty:boolean){
  let end=0,best=empty?0:a[0];
  for(const x of a){end=Math.max(x,end+x);best=Math.max(best,end)}
  return best;
}
const runCode=`best = k = 1
for i in range(1, len(a)):
    k = k + 1 if a[i] >= a[i-1] else 1
    best = max(best, k)
print(best)`;
const lisCode=`d = [1] * len(a)
for i in range(len(a)):
    for j in range(i):
        if a[j] <= a[i]:
            d[i] = max(d[i], d[j] + 1)
print(max(d))`;
const bagCode=`d = [0] * 8
for x in a:
    for j in range(x, 8):
        d[j] = max(d[j], d[j-x] + x)
print(d[7])`;
const zeroCode=`freq = {}
s = ans = 0
for x in a:
    s += x
    ans += freq.get(s, 0)
    freq[s] = freq.get(s, 0) + 1
print(ans)`;
const sumCode=`best = 0
end = 0
for x in a:
    end = max(x, end + x)
    best = max(best, end)
print(best)`;
const blockCode=`best = 0
for i in range(len(a)):
    s = 0
    for j in range(i, len(a)):
        s += a[j]
        if s > 3:
            break
        best = max(best, j-i+1)
print(best)`;

export const cases:Case[]=[
  {id:"max-zero",title:"Cực đại khởi đầu từ 0",topic:"Duyệt dãy",level:"THPT",min:-5,max:9,
    goal:"In số lớn nhất trong dãy.",example:[2,5,1],witness:[-2,-1],
    code:"best = 0\nfor x in a:\n    best = max(best, x)\nprint(best)",
    fix:"best = a[0]\nfor x in a:\n    best = max(best, x)\nprint(best)",
    hint:"Điều gì xảy ra nếu mọi phần tử đều nhỏ hơn giá trị ban đầu?",
    why:"Với dãy toàn số âm, số 0 thắng mọi phép so sánh dù không nằm trong dãy. Khởi tạo bằng phần tử đầu tiên để giữ một ứng viên hợp lệ.",
    wrong:a=>Math.max(0,...a),right:a=>Math.max(...a)},
  {id:"last-match",title:"Ai đến đầu tiên?",topic:"Tìm kiếm",level:"THPT",min:0,max:5,
    goal:"In chỉ số đầu tiên của số 2, tính từ 0. In -1 nếu không có.",example:[3,2,4],witness:[2,2],
    code:"pos = -1\nfor i, x in enumerate(a):\n    if x == 2:\n        pos = i\nprint(pos)",
    fix:"print(a.index(2) if 2 in a else -1)",
    hint:"Một lần gặp là đủ. Nếu gặp thêm lần nữa thì sao?",
    why:"Mỗi lần gặp 2, biến pos bị ghi đè. Dừng ngay khi khớp hoặc dùng index để giữ vị trí đầu tiên.",
    wrong:a=>a.lastIndexOf(2),right:a=>a.indexOf(2)},
  {id:"binary-order",title:"Nửa dãy bị bỏ quên",topic:"Tìm kiếm",level:"THPT",min:0,max:9,
    goal:"Dãy có thứ tự tùy ý. In 1 nếu có số 4, ngược lại in 0.",example:[1,3,4,7],witness:[6,4],
    code:`l, r = 0, len(a) - 1
while l <= r:
    m = (l + r) // 2
    if a[m] == 4:
        break
    if a[m] < 4:
        l = m + 1
    else:
        r = m - 1
print(int(l <= r))`,
    fix:"print(int(4 in a))",hint:"Bạn có chắc bên phải phần tử giữa chỉ chứa số lớn hơn?",
    why:"Tìm nhị phân cần thứ tự để loại một nửa dãy. Khi dãy chưa sắp xếp, nửa bị loại vẫn có thể chứa 4. Duyệt tuyến tính là đủ cho một lần tìm.",
    wrong:a=>{let l=0,r=a.length-1;while(l<=r){const m=(l+r)>>1;if(a[m]===4)return 1;if(a[m]<4)l=m+1;else r=m-1}return 0},
    right:a=>Number(a.includes(4))},
  {id:"run-tie",title:"Bậc thang đứng yên",topic:"Đoạn liên tiếp",level:"THPT",min:0,max:9,
    goal:"In độ dài đoạn liên tiếp tăng nghiêm ngặt dài nhất.",example:[1,3,2],witness:[3,3],
    code:runCode,fix:runCode.replace(">=",">"),hint:"Hai bậc cao bằng nhau có tạo thành một bước lên?",
    why:"Dấu >= cho phép giữ nguyên giá trị. Đoạn tăng nghiêm ngặt phải bắt đầu lại khi hai phần tử kề nhau bằng nhau.",
    wrong:a=>streak(a,true),right:a=>streak(a,false)},
  {id:"inversion-tie",title:"Nghịch thế hay hòa?",topic:"Đếm cặp",level:"THPT",min:0,max:9,
    goal:"Đếm các cặp i < j có a[i] > a[j].",example:[3,1,2],witness:[1,1],
    code:"print(sum(x >= y for i, x in enumerate(a) for y in a[i+1:]))",
    fix:"print(sum(x > y for i, x in enumerate(a) for y in a[i+1:]))",
    hint:"Thử đổi chỗ hai phần tử có cùng giá trị.",why:"Hai giá trị bằng nhau đã đúng thứ tự không giảm. Dấu >= cộng thừa mỗi cặp bằng nhau một lần.",
    wrong:a=>a.reduce((s,x,i)=>s+a.slice(i+1).filter(y=>x>=y).length,0),
    right:a=>a.reduce((s,x,i)=>s+a.slice(i+1).filter(y=>x>y).length,0)},
  {id:"stock",title:"Mua trước, bán sau",topic:"Tham lam",level:"HSG",min:1,max:9,
    goal:"Giá mỗi ngày theo thứ tự thời gian. In lãi lớn nhất khi mua một lần rồi bán vào ngày sau. Có thể bỏ giao dịch.",example:[2,1,6],witness:[7,1],
    code:"print(max(a) - min(a))",fix:"lo = a[0]\nbest = 0\nfor x in a:\n    best = max(best, x-lo)\n    lo = min(lo, x)\nprint(best)",
    hint:"Ngày có giá cao nhất có thể đứng trước ngày rẻ nhất.",why:"Hiệu hai cực trị bỏ mất thứ tự thời gian. Với mỗi ngày bán, chỉ dùng giá mua thấp nhất đã thấy trước đó.",
    wrong:a=>Math.max(...a)-Math.min(...a),right:a=>Math.max(0,...a.map((x,i)=>x-Math.min(...a.slice(0,i+1))))},
  {id:"pair-target",title:"Một thẻ dùng hai lần",topic:"Tập hợp",level:"HSG",min:0,max:8,
    goal:"In 1 nếu chọn được hai vị trí khác nhau có tổng bằng 8, ngược lại in 0.",example:[3,5],witness:[4],
    code:"s = set(a)\nprint(int(any(8-x in s for x in a)))",
    fix:"s = set()\nok = False\nfor x in a:\n    if 8-x in s:\n        ok = True\n    s.add(x)\nprint(int(ok))",
    hint:"Số nào bằng chính phần bù của nó?",why:"Một số 4 có thể tự ghép với chính nó trong tập toàn dãy. Tra tập những phần tử trước rồi mới thêm phần tử hiện tại để bảo đảm hai vị trí khác nhau.",
    wrong:a=>Number(a.some(x=>a.includes(8-x))),right:a=>Number(a.some((x,i)=>a.slice(0,i).includes(8-x)))},
  {id:"empty-sum",title:"Đoạn rỗng chen ngang",topic:"Quy hoạch động",level:"HSG",min:-5,max:5,
    goal:"Tìm tổng lớn nhất của một đoạn liên tiếp có ít nhất một phần tử.",example:[-1,2,3,-4],witness:[-3],
    code:sumCode,fix:sumCode.replace("best = 0","best = a[0]"),hint:"Nếu buộc phải chọn một khoản lỗ, có thể báo lãi 0 không?",
    why:"Giá trị 0 mặc định tương ứng với việc không chọn gì. Khi mọi đoạn đều âm, khởi tạo bằng một đoạn hợp lệ giúp giữ lại khoản lỗ nhỏ nhất.",
    wrong:a=>bestSum(a,true),right:a=>bestSum(a,false)},
  {id:"jump-greedy",title:"Bước nhảy xa nhất",topic:"Tham lam",level:"HSG",min:0,max:5,
    goal:"Từ ô 0, mỗi lần tiến từ 1 đến a[i] ô. In 1 nếu tới được ô cuối, ngược lại in 0.",example:[2,1,1,0],witness:[2,2,0,0],
    code:"i = 0\nwhile i < len(a)-1 and a[i]:\n    i += a[i]\nprint(int(i >= len(a)-1))",
    fix:"far = 0\nfor i, x in enumerate(a):\n    if i > far:\n        break\n    far = max(far, i+x)\nprint(int(far >= len(a)-1))",
    hint:"Đặt một ô không thể đi tiếp ngay chỗ đáp xa nhất.",why:"Nhảy hết sức có thể bỏ qua ô trung gian tốt hơn. Mọi ô tới biên far đều đến được nên cần xét khả năng mở rộng từ từng ô đó.",
    wrong:a=>{let i=0;while(i<a.length-1&&a[i])i+=a[i];return Number(i>=a.length-1)},
    right:a=>{let far=0;for(let i=0;i<=far&&i<a.length;i++)far=Math.max(far,i+a[i]);return Number(far>=a.length-1)}},
  {id:"zero-prefix",title:"Tiền tố vô hình",topic:"Tổng tiền tố",level:"HSG",min:-5,max:5,
    goal:"Đếm đoạn liên tiếp không rỗng có tổng bằng 0.",example:[4,-1,1],witness:[1,-1],
    code:zeroCode,fix:zeroCode.replace("{}","{0: 1}"),hint:"Tổng đứng ngay trước phần tử đầu tiên là bao nhiêu?",
    why:"Hai tổng tiền tố bằng nhau tạo ra một đoạn tổng 0. Thiếu tiền tố rỗng làm mất mọi đoạn bắt đầu tại ô 0 và có tổng 0.",
    wrong:a=>zero(a,false),right:a=>zero(a,true)},
  {id:"bag-once",title:"Ba lô nhân bản",topic:"Quy hoạch động",level:"ICPC",min:1,max:9,
    goal:"Ba lô chứa tối đa 7 kg. Mỗi phần tử là khối lượng một món chỉ có một bản. In tổng lớn nhất mang được.",example:[4,3],witness:[3],
    code:bagCode,fix:bagCode.replace("range(x, 8)","range(7, x-1, -1)"),hint:"Ở lượt xét món 3 kg, ô 6 đọc ô 3 trước hay sau khi ô 3 đổi?",
    why:"Duyệt tăng khiến trạng thái vừa chọn món hiện tại được dùng lại trong cùng lượt. Duyệt giảm để trạng thái nguồn vẫn thuộc lượt trước.",
    wrong:a=>pack(a,true),right:a=>pack(a,false)},
  {id:"early-break",title:"Ngưỡng có thể quay lại",topic:"Đoạn liên tiếp",level:"ICPC",min:-5,max:9,
    goal:"In độ dài lớn nhất của đoạn liên tiếp có tổng không quá 3. In 0 nếu không có.",example:[1,2,4],witness:[5,-2],
    code:blockCode,fix:blockCode.replace("if s > 3:\n            break\n        best","if s <= 3:\n            best"),
    hint:"Tổng vượt ngưỡng rồi có thể giảm trở lại không?",why:"Gặp số âm có thể làm tổng giảm. Dừng sớm bỏ qua các đoạn dài hơn vẫn hợp lệ. Với dãy nhỏ, xét hết các điểm cuối.",
    wrong:a=>blocks(a,true),right:a=>blocks(a,false)},
  {id:"lis-tie",title:"Chuỗi kỷ lục",topic:"Quy hoạch động",level:"HSG",min:0,max:9,
    goal:"Bỏ tùy ý một số phần tử, giữ nguyên thứ tự. In độ dài dãy con tăng nghiêm ngặt dài nhất.",example:[1,5,2,3],witness:[1,3,1,2],
    code:lisCode,fix:lisCode.replace("<=","<"),hint:"Thử lặp cùng giá trị ở hai vị trí cách xa nhau.",
    why:"Điều kiện <= cho phép nối hai giá trị bằng nhau, kể cả khi chúng không kề nhau. Chỉ chuyển từ trạng thái kết thúc ở giá trị nhỏ hơn.",
    wrong:a=>subsequence(a,true),right:a=>subsequence(a,false)},
  {id:"xor-odd",title:"Hai dấu vết lẻ",topic:"Kỹ thuật bit",level:"ICPC",min:0,max:9,
    goal:"Đếm số giá trị phân biệt xuất hiện lẻ lần.",example:[2,3,2],witness:[1,2],
    code:"v = 0\nfor x in a:\n    v ^= x\nprint(int(v != 0))",
    fix:"odd = set()\nfor x in a:\n    odd ^= {x}\nprint(len(odd))",
    hint:"Một bit đúng hoặc sai có thể diễn đạt mọi số lượng không?",why:"XOR loại các cặp trùng nhưng gộp mọi giá trị còn lại thành một số. Phép hiệu đối xứng với tập một phần tử bật tắt riêng từng giá trị, kể cả số 0.",
    wrong:a=>Number(a.reduce((s,x)=>s^x,0)!==0),right:a=>[...new Set(a)].filter(x=>a.filter(y=>y===x).length%2).length},
];
