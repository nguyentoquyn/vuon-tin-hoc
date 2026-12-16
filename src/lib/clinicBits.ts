import type {MultiCase} from "./clinicCases.ts";

// Build paired versions from the same program so unrelated lines stay identical.
function puzzle(id:string,title:string,task:string,solution:string,changes:[string,string][],hints:string[],why:string,rows:[string,string][],symptom:string):MultiCase{
  let code=solution;
  for(const [correct,bug] of changes)code=code.replace(correct,bug);
  return {id:"b-"+id,title,topic:"Bitmask",task,solution,code,hints,why,symptom,tests:rows.map(([input,expected])=>({input,expected}))};
}
export const bitCases=[
  puzzle("gray","Đèn đổi quá nhiều","Nhập n từ 1 đến 10. In 2ⁿ mã Gray phản xạ theo thứ tự chỉ số từ 0, dưới dạng số nguyên thập phân.",
`n=int(input())
codes=[]
for i in range(1<<n):
    codes.append(i ^ (i>>1))
print(*codes)`,
[["1<<n","n"],["i>>1","i<<1"]],
["Với 2 đèn cần bao nhiêu trạng thái?","Hai mã liên tiếp chỉ khác một bit.","XOR chỉ số với chính nó dịch phải một bit."],
"Có 2ⁿ trạng thái. Dịch phải rồi XOR giúp chỉ một đèn đổi khi chỉ số tăng một.",
[["2","0 1 3 2"],["1","0 1"],["3","0 1 3 2 6 7 5 4"]],"0 3"),
  puzzle("sub","Tập con thất lạc","Nhập mặt nạ m từ 0 đến 255. In tất cả mặt nạ con giảm dần, kể cả 0.",
`m=int(input())
s=m
out=[]
while s:
    out.append(s)
    s=(s-1)&m
out.append(0)
print(*out)`,
[["(s-1)&m","s-1"],["out.append(0)","out.append(m)"]],
["Thử m = 5, tức 101 trong hệ nhị phân.","Không được bật bit mà m không có.","Sau mỗi lần giảm, AND với m. Thêm 0 sau vòng lặp."],
"Phép AND loại bit ngoài m. Dừng trước khi giảm 0 vì (-1) & m sẽ quay lại m.",
[["5","5 4 1 0"],["0","0"],["8","8 0"],["3","3 2 1 0"]],"5 4 3 2 1 5"),
  puzzle("sos","Tổng trên tập con","Dòng đầu n từ 1 đến 8. Dòng sau có 2ⁿ số nguyên a. Với mỗi mặt nạ m tăng dần từ 0, in tổng a[s] trên mọi mặt nạ con s của m.",
`n=int(input())
a=list(map(int,input().split()))
for i in range(n):
    bit=1<<i
    for m in range(1<<n):
        if m&bit:
            a[m]+=a[m^bit]
print(*a)`,
[["range(n)","range(n-1)"],["a[m]+=","a[m]-="]],
["Mỗi bit cần một lượt xử lý.","Mặt nạ có bit i nhận thêm nhóm không có bit đó.","Cộng ô m XOR bit, không trừ."],
"SOS DP chia tập con thành hai nhóm theo từng bit. Bỏ lượt cuối sẽ mất nhóm không chứa bit cao nhất.",
[["2\n1 2 3 4","1 3 4 10"],["1\n2 5","2 7"],["2\n-1 0 2 0","-1 -1 1 1"]],"1 1 3 1"),
  puzzle("xor","Khoảng cách Hamming","Nhập hai số nguyên không âm dưới 2³⁰. In số vị trí bit khác nhau.",
`a,b=map(int,input().split())
x=a^b
count=0
while x:
    x&=x-1
    count+=1
print(count)`,
[["a^b","a|b"],["x&=x-1","x>>=1"]],
["Hai số giống nhau phải cho 0.","XOR bật các vị trí khác nhau.","Xóa bit 1 thấp nhất mỗi vòng."],
"OR giữ cả bit chung. Dịch phải đếm chiều dài biểu diễn, còn x & (x−1) xóa đúng một bit 1.",
[["9 8","1"],["7 7","0"],["0 10","2"],["1 6","3"]],"4"),
  puzzle("pack","Hai nhóm không giao","Nhập một dòng gồm 2–100 mặt nạ nguyên từ 0 đến 255. Đếm cặp chỉ số i < j có hai tập rời nhau.",
`a=list(map(int,input().split()))
ans=0
for i,x in enumerate(a):
    for y in a[i+1:]:
        if (x&y)==0:
            ans+=1
print(ans)`,
[["i+1:","i:"],["x&y","x^y"]],
["Hai tập rời nhau có giao rỗng.","Tập rỗng dễ tạo cặp với chính mình.","Duyệt từ i+1 và kiểm tra AND bằng 0."],
"XOR bằng 0 kiểm tra hai tập bằng nhau. AND bằng 0 mới kiểm tra giao rỗng. Bắt đầu sau i để loại cặp tự ghép.",
[["1 2 3","1"],["0 0","1"],["1 2 4 8","6"],["7 7","0"]],"3"),
  puzzle("assign","Phân công tối ưu","Nhập n từ 1 đến 10 rồi n hàng của ma trận chi phí không âm n × n. Giao mỗi người một việc khác nhau. In tổng chi phí nhỏ nhất.",
`n=int(input())
a=[list(map(int,input().split())) for _ in range(n)]
d=[float('inf')]*(1<<n)
d[0]=0
for m in range((1<<n)-1):
    i=m.bit_count()
    for j in range(n):
        if not m&(1<<j):
            t=m|(1<<j)
            d[t]=min(d[t],d[m]+a[i][j])
print(d[-1])`,
[["d[0]=0","d[0]=1"],["a[i][j]","a[0][j]"]],
["Chưa giao việc nào thì chi phí bằng bao nhiêu?","Mỗi bit 1 ứng với một người đã nhận việc.","Dùng số bit 1 chọn hàng của người tiếp theo."],
"Trạng thái rỗng có chi phí 0. Với i việc đã giao, chi phí mới lấy từ hàng i vì mỗi người chỉ nhận một việc.",
[["2\n1 9\n8 2","3"],["1\n0","0"],["2\n5 2\n1 4","3"]],"11")
];
