export const sequences = [
  [
    "cs-bridge", "Cầu vượt khe", "Dãy số", 1,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Mỗi số là độ cao tại một mốc. Từ mốc đầu tới mốc cuối, mỗi lần đi sang mốc kế tốn đúng độ chênh cao tuyệt đối. Được bỏ qua nhiều nhất một mốc nằm giữa và đi thẳng từ mốc liền trước sang mốc liền sau với cùng cách tính phí. In tổng phí nhỏ nhất.",
    "n = int(input())\na = list(map(int, input().split()))\ntotal = sum(abs(x-y) for x,y in zip(a,a[1:]))\nsave = 0\nfor x,y,z in zip(a,a[1:],a[2:]):\n    save = max(save,abs(x-y)+abs(y-z)-abs(x-z))\nprint(total-save)",
    [["6\n3 -2 4 -1 4 0", "15"], ["1\n-5", "0"], ["1\n0", "0"], ["4\n7 7 7 7", "0"], ["4\n-4 -1 -7 -2", "4"], ["6\n0 -1 3 0 -1 3", "7"], ["7\n1 2 3 4 5 6 7", "6"], ["3\n1000000000 -1000000000 1000000000", "0"]]
  ],
  [
    "cs-fuel", "Trạm nạp đầu tuyến", "Tổng tiền tố", 1,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Các số là thay đổi năng lượng sau từng chặng, theo thứ tự. Chỉ được nạp trước khi đi. In mức năng lượng ban đầu không âm nhỏ nhất để sau mọi chặng năng lượng vẫn không âm.",
    "n = int(input())\na = list(map(int, input().split()))\ns = need = 0\nfor x in a:\n    s += x\n    need = max(need,-s)\nprint(need)",
    [["6\n3 -2 4 -1 4 0", "0"], ["1\n-5", "5"], ["1\n0", "0"], ["4\n7 7 7 7", "0"], ["4\n-4 -1 -7 -2", "14"], ["6\n0 -1 3 0 -1 3", "1"], ["7\n1 2 3 4 5 6 7", "0"], ["3\n1000000000 -1000000000 1000000000", "0"]]
  ],
  [
    "cs-hall", "Chìa khóa hội trường", "Quét sự kiện", 1,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Mỗi dòng trong n dòng tiếp theo ghi hai số nguyên l r (0 ≤ l < r ≤ 10⁹). Mỗi cặp là giờ bắt đầu và kết thúc một hoạt động. Một phòng chỉ chứa một hoạt động tại mỗi thời điểm và được dùng lại ngay khi hoạt động kết thúc. In số phòng ít nhất để phục vụ đủ các hoạt động.",
    "n = int(input())\na = [tuple(map(int,input().split())) for _ in range(n)]\nevents = [(l,1) for l,r in a] + [(r,-1) for l,r in a]\nrooms = ans = 0\nfor t,d in sorted(events):\n    rooms += d\n    ans = max(ans,rooms)\nprint(ans)",
    [["4\n1 3\n3 7\n1 6\n6 8", "2"], ["1\n0 1", "1"], ["3\n2 5\n2 5\n2 5", "3"], ["3\n1 3\n6 9\n4 5", "1"], ["4\n4 7\n1 10\n3 9\n5 8", "4"], ["5\n0 4\n1 6\n2 8\n4 12\n6 13", "3"], ["3\n0 1000000000\n0 1\n1 2", "2"]]
  ],
  [
    "cs-sale", "Phiếu mua sách", "Tham lam", 1,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ 1 đến 10⁹. Mỗi số là giá một cuốn sách. Mua đủ ba cuốn trong một nhóm thì được miễn tiền một cuốn rẻ nhất nhóm. Mỗi cuốn chỉ thuộc tối đa một nhóm và sách lẻ phải trả đủ. In số tiền ít nhất để mua hết sách.",
    "n = int(input())\na = list(map(int, input().split()))\na.sort(reverse=True)\nprint(sum(a)-sum(a[2::3]))",
    [["6\n4 1 6 1 2 3", "13"], ["1\n1", "1"], ["4\n5 5 5 5", "15"], ["2\n1 2", "3"], ["5\n9 8 7 6 5", "28"], ["6\n3 1 3 1 3 1", "8"], ["3\n1 1000000000 1", "1000000001"]]
  ],
  [
    "cs-rain", "Mái hiên tránh mưa", "Sắp xếp", 1,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Mỗi dòng trong n dòng tiếp theo ghi hai số nguyên l r (0 ≤ l < r ≤ 10⁹). Mỗi cặp là một mái hiên che đoạn [l,r] trên cùng con phố. In tổng chiều dài phần đường có mái che, phần chồng lấn chỉ tính một lần.",
    "n = int(input())\na = [tuple(map(int,input().split())) for _ in range(n)]\nend = ans = 0\nfor l,r in sorted(a):\n    ans += max(0,r-max(l,end))\n    end = max(end,r)\nprint(ans)",
    [["4\n1 3\n3 7\n1 6\n6 8", "7"], ["1\n0 1", "1"], ["3\n2 5\n2 5\n2 5", "3"], ["3\n1 3\n6 9\n4 5", "6"], ["4\n4 7\n1 10\n3 9\n5 8", "9"], ["5\n0 4\n1 6\n2 8\n4 12\n6 13", "13"], ["3\n0 1000000000\n0 1\n1 2", "1000000000"]]
  ],
  [
    "cs-poster", "Bảng hiệu ba màu", "Xử lý xâu", 1,
    "Nhập một xâu dài từ 1 đến 10000 ký tự, chỉ gồm a, b, c. Mỗi ký tự là màu một ô. Cần sửa các ô để dãy màu là abcabc… bắt đầu bằng a hoặc một trong hai mẫu dịch vòng bcabca… và cabcab… có cùng độ dài với xâu. In số ô ít nhất phải đổi màu.",
    "s = input()\nn = len(s)\nprint(min(sum(c!=\"abc\"[(i+k)%3] for i,c in enumerate(s)) for k in range(3)))",
    [["abacabbca", "5"], ["a", "0"], ["aaaaaa", "4"], ["abcabc", "0"], ["cba", "2"], ["abccba", "2"], ["ccccabccaa", "5"], ["abcbacacac", "5"], ["ba", "1"]]
  ],
  [
    "cs-pairs", "Đôi bạn đồng điệu", "Bảng tần số", 1,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Mỗi số là mã sở thích của một học sinh đứng trong hàng. In số cặp vị trí i < j có cùng mã và ở giữa có ít nhất một học sinh.",
    "n = int(input())\na = list(map(int, input().split()))\nseen = {}\nans = 0\nfor i,x in enumerate(a):\n    if i>=2:\n        y = a[i-2]\n        seen[y] = seen.get(y,0)+1\n    ans += seen.get(x,0)\nprint(ans)",
    [["6\n3 -2 4 -1 4 0", "1"], ["1\n-5", "0"], ["1\n0", "0"], ["4\n7 7 7 7", "3"], ["4\n-4 -1 -7 -2", "0"], ["6\n0 -1 3 0 -1 3", "3"], ["7\n1 2 3 4 5 6 7", "0"], ["3\n1000000000 -1000000000 1000000000", "1"]]
  ],
  [
    "cs-seal", "Con dấu đầu cuối", "Xử lý xâu", 1,
    "Nhập một xâu dài từ 1 đến 10000 ký tự, chỉ gồm a, b, c. Một đoạn liên tiếp hợp lệ nếu dài ít nhất hai và hai chữ đầu, cuối khác nhau. In số đoạn hợp lệ, phân biệt theo vị trí.",
    "s = input()\nn = len(s)\nseen = {}\nans = 0\nfor i,c in enumerate(s):\n    ans += i-seen.get(c,0)\n    seen[c] = seen.get(c,0)+1\nprint(ans)",
    [["abacabbca", "26"], ["a", "0"], ["aaaaaa", "0"], ["abcabc", "12"], ["cba", "3"], ["abccba", "12"], ["ccccabccaa", "27"], ["abcbacacac", "32"], ["ba", "1"]]
  ],
  [
    "cs-terrain", "Bậc thềm sau mưa", "Tham lam", 1,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Các số là độ cao bậc thềm. Chỉ được nâng từng bậc với chi phí bằng độ cao tăng thêm. In tổng chi phí nhỏ nhất để độ cao tăng nghiêm ngặt từ trái sang phải.",
    "n = int(input())\na = list(map(int, input().split()))\nans = 0\nfor i in range(1,n):\n    y = max(a[i],a[i-1]+1)\n    ans += y-a[i]\n    a[i] = y\nprint(ans)",
    [["6\n3 -2 4 -1 4 0", "25"], ["1\n-5", "0"], ["1\n0", "0"], ["4\n7 7 7 7", "6"], ["4\n-4 -1 -7 -2", "10"], ["6\n0 -1 3 0 -1 3", "15"], ["7\n1 2 3 4 5 6 7", "0"], ["3\n1000000000 -1000000000 1000000000", "2000000003"]]
  ],
  [
    "cs-stock", "Gieo hạt đúng ngày", "Dãy số", 1,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ 1 đến 10⁹. Các số là giá một túi hạt theo ngày. Được mua đúng một túi rồi bán vào ngày sau đó hoặc không giao dịch. In lợi nhuận lớn nhất sau khi trừ phí cố định 2 nếu có giao dịch.",
    "n = int(input())\na = list(map(int, input().split()))\nbest = 0\nlow = a[0]\nfor x in a[1:]:\n    best = max(best,x-low-2)\n    low = min(low,x)\nprint(best)",
    [["6\n4 1 6 1 2 3", "3"], ["1\n1", "0"], ["4\n5 5 5 5", "0"], ["2\n1 2", "0"], ["5\n9 8 7 6 5", "0"], ["6\n3 1 3 1 3 1", "0"], ["3\n1 1000000000 1", "999999997"]]
  ],
  [
    "cs-cut", "Chia kho lương", "Tổng tiền tố", 1,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ 1 đến 10⁹. Mỗi số là lượng lương ở một kho. Chọn một ranh giới chia hàng kho thành hai phần liên tiếp, cho phép một phần rỗng. In độ chênh lệch tuyệt đối nhỏ nhất giữa tổng lượng lương hai phần.",
    "n = int(input())\na = list(map(int, input().split()))\ns = sum(a)\nans = s\nfor x in a:\n    s -= 2*x\n    ans = min(ans,abs(s))\nprint(ans)",
    [["6\n4 1 6 1 2 3", "5"], ["1\n1", "1"], ["4\n5 5 5 5", "0"], ["2\n1 2", "1"], ["5\n9 8 7 6 5", "1"], ["6\n3 1 3 1 3 1", "2"], ["3\n1 1000000000 1", "1000000000"]]
  ],
  [
    "cs-sand", "Chuỗi cát màu", "Xử lý xâu", 1,
    "Nhập một xâu dài từ 1 đến 10000 ký tự, chỉ gồm a, b, c. Mỗi thao tác xóa hai ký tự giống nhau đứng liền kề, sau đó nối phần còn lại. Luôn chọn cặp ngoài cùng bên trái cho tới khi không xóa tiếp được. In độ dài còn lại.",
    "s = input()\nn = len(s)\nstack = []\nfor c in s:\n    if stack and stack[-1]==c:\n        stack.pop()\n    else:\n        stack.append(c)\nprint(len(stack))",
    [["abacabbca", "7"], ["a", "1"], ["aaaaaa", "0"], ["abcabc", "6"], ["cba", "3"], ["abccba", "0"], ["ccccabccaa", "2"], ["abcbacacac", "10"], ["ba", "2"]]
  ],
  [
    "cs-paint", "Trạm tiếp màu", "Cửa sổ trượt", 2,
    "Nhập một xâu dài từ 1 đến 10000 ký tự, chỉ gồm a, b, c. Đội trang trí muốn cắt một đoạn liên tiếp chứa đủ ba màu a, b, c. In độ dài ngắn nhất của đoạn như vậy, hoặc 0 nếu không có.",
    "s = input()\nn = len(s)\nlast = dict.fromkeys(\"abc\",-1)\nans = n+1\nfor i,c in enumerate(s):\n    last[c] = i\n    if min(last.values())>=0:\n        ans = min(ans,i-min(last.values())+1)\nprint(ans if ans<=n else 0)",
    [["abacabbca", "3"], ["a", "0"], ["aaaaaa", "0"], ["abcabc", "3"], ["cba", "3"], ["abccba", "3"], ["ccccabccaa", "3"], ["abcbacacac", "3"], ["ba", "0"]]
  ],
  [
    "cs-concert", "Liên hoan giai điệu", "Quy hoạch động", 2,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Mỗi dòng trong n dòng tiếp theo ghi hai số nguyên l r (0 ≤ l < r ≤ 10⁹). Mỗi cặp là thời gian một tiết mục diễn ra. Điểm mỗi tiết mục bằng thời lượng r−l. Chọn các tiết mục để xem trọn vẹn, có thể bắt đầu xem ngay lúc tiết mục trước kết thúc. In tổng điểm lớn nhất.",
    "n = int(input())\na = [tuple(map(int,input().split())) for _ in range(n)]\nfrom bisect import bisect_right\nends = []\ndp = [0]\nfor r,l in sorted((r,l) for l,r in a):\n    dp.append(max(dp[-1],dp[bisect_right(ends,l)]+r-l))\n    ends.append(r)\nprint(dp[-1])",
    [["4\n1 3\n3 7\n1 6\n6 8", "7"], ["1\n0 1", "1"], ["3\n2 5\n2 5\n2 5", "3"], ["3\n1 3\n6 9\n4 5", "6"], ["4\n4 7\n1 10\n3 9\n5 8", "9"], ["5\n0 4\n1 6\n2 8\n4 12\n6 13", "12"], ["3\n0 1000000000\n0 1\n1 2", "1000000000"]]
  ],
  [
    "cs-left", "Tín hiệu vượt dốc", "Ngăn xếp", 2,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Mỗi số là chiều cao một cột sóng. Mỗi cột gửi tín hiệu đến cột cao hơn nghiêm ngặt gần nhất bên trái nếu có. In tổng khoảng cách của mọi tín hiệu đã gửi, khoảng cách là hiệu chỉ số.",
    "n = int(input())\na = list(map(int, input().split()))\nstack = []\nans = 0\nfor i,x in enumerate(a):\n    while stack and a[stack[-1]]<=x:\n        stack.pop()\n    if stack:\n        ans += i-stack[-1]\n    stack.append(i)\nprint(ans)",
    [["6\n3 -2 4 -1 4 0", "3"], ["1\n-5", "0"], ["1\n0", "0"], ["4\n7 7 7 7", "0"], ["4\n-4 -1 -7 -2", "3"], ["6\n0 -1 3 0 -1 3", "3"], ["7\n1 2 3 4 5 6 7", "0"], ["3\n1000000000 -1000000000 1000000000", "1"]]
  ],
  [
    "cs-ocean", "Mẫu nước biển", "Tổng tiền tố", 2,
    "Nhập một xâu dài từ 1 đến 10000 ký tự, chỉ gồm a, b, c. Các ký tự a và b là hai khoáng chất, c là nước tinh khiết. Đếm các đoạn liên tiếp có số a bằng số b, cho phép cả hai bằng 0. In số đoạn không rỗng, phân biệt theo vị trí.",
    "s = input()\nn = len(s)\ncnt = {0:1}\nbalance = ans = 0\nfor c in s:\n    balance += (c==\"a\")-(c==\"b\")\n    ans += cnt.get(balance,0)\n    cnt[balance] = cnt.get(balance,0)+1\nprint(ans)",
    [["abacabbca", "16"], ["a", "0"], ["aaaaaa", "0"], ["abcabc", "11"], ["cba", "3"], ["abccba", "10"], ["ccccabccaa", "29"], ["abcbacacac", "14"], ["ba", "1"]]
  ],
  [
    "cs-relay", "Ba xe chở quà", "Tìm kiếm nhị phân", 2,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ 1 đến 10⁹. Mỗi số là cân nặng một kiện quà. Dùng tối đa ba xe, mỗi xe nhận một đoạn liên tiếp và mỗi kiện lên đúng một xe. In tải trọng chung nhỏ nhất đủ chở hết.",
    "n = int(input())\na = list(map(int, input().split()))\nlo,hi = max(a),sum(a)\nwhile lo<hi:\n    mid = (lo+hi)//2\n    trucks = 1\n    cur = 0\n    for x in a:\n        if cur+x>mid:\n            trucks += 1\n            cur = 0\n        cur += x\n    if trucks<=3:\n        hi = mid\n    else:\n        lo = mid+1\nprint(lo)",
    [["6\n4 1 6 1 2 3", "6"], ["1\n1", "1"], ["4\n5 5 5 5", "10"], ["2\n1 2", "2"], ["5\n9 8 7 6 5", "15"], ["6\n3 1 3 1 3 1", "4"], ["3\n1 1000000000 1", "1000000000"]]
  ],
  [
    "cs-ride", "Đường trượt tiết kiệm", "Quy hoạch động", 2,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ 1 đến 10⁹. Các số là phí tại từng trạm. Xuất phát ở trạm 1, mỗi lượt tiến một hoặc hai trạm để tới trạm n. Phải trả phí mọi trạm ghé, kể cả đầu và cuối, nhưng được miễn phí đúng một trạm tùy chọn. In chi phí tối thiểu.",
    "n = int(input())\na = list(map(int, input().split()))\npaid = [a[0]]\nfree = [0]\nfor x in a[1:]:\n    free.append(min(min(paid[-2:]),min(free[-2:])+x))\n    paid.append(min(paid[-2:])+x)\nprint(free[-1])",
    [["6\n4 1 6 1 2 3", "5"], ["1\n1", "0"], ["4\n5 5 5 5", "10"], ["2\n1 2", "1"], ["5\n9 8 7 6 5", "12"], ["6\n3 1 3 1 3 1", "3"], ["3\n1 1000000000 1", "1"]]
  ],
  [
    "cs-cake", "Bánh kem nhiều tầng", "Ngăn xếp", 2,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ 1 đến 10⁹. Mỗi số là chiều cao một cột bánh rộng 1, xếp sát nhau và cùng đáy. Chọn một đoạn cột liên tiếp và cắt tất cả về chiều cao nhỏ nhất trong đoạn. In diện tích lớn nhất có thể thu được.",
    "n = int(input())\na = list(map(int, input().split()))\nstack = []\nbest = 0\nfor i,x in enumerate(a+[0]):\n    start = i\n    while stack and stack[-1][1]>=x:\n        start,h = stack.pop()\n        best = max(best,h*(i-start))\n    stack.append((start,x))\nprint(best)",
    [["6\n4 1 6 1 2 3", "6"], ["1\n1", "1"], ["4\n5 5 5 5", "20"], ["2\n1 2", "2"], ["5\n9 8 7 6 5", "25"], ["6\n3 1 3 1 3 1", "6"], ["3\n1 1000000000 1", "1000000000"]]
  ],
  [
    "cs-pulse", "Lịch nghỉ hai ngày", "Quy hoạch động", 2,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Các số là lợi nhuận theo ngày. Có thể chọn tùy ý các ngày, nhưng giữa hai ngày chọn liên tiếp phải nghỉ ít nhất hai ngày. In lợi nhuận lớn nhất và số cách chọn đạt mức đó modulo 1000000007, cách rỗng được phép.",
    "n = int(input())\na = list(map(int, input().split()))\ndp = [(0,1)]*3\nfor x in a:\n    v,c = dp[-3]\n    w,d = dp[-1]\n    if v+x==w:\n        dp.append((w,(c+d)%1000000007))\n    else:\n        dp.append(max((v+x,c),(w,d)))\nprint(*dp[-1])",
    [["6\n3 -2 4 -1 4 0", "7 1"], ["1\n-5", "0 1"], ["1\n0", "0 2"], ["4\n7 7 7 7", "14 1"], ["4\n-4 -1 -7 -2", "0 1"], ["6\n0 -1 3 0 -1 3", "6 1"], ["7\n1 2 3 4 5 6 7", "12 1"], ["3\n1000000000 -1000000000 1000000000", "1000000000 2"]]
  ],
  [
    "cs-flash", "Đèn chớp ba nhịp", "Quy hoạch động", 2,
    "Nhập một xâu dài từ 1 đến 10000 ký tự, chỉ gồm a, b, c. Chọn ba vị trí i < j < k sao cho ba ký tự lần lượt là a, b, a. In số bộ ba như vậy, không cần lấy dư.",
    "s = input()\nn = len(s)\none = two = ans = 0\nfor c in s:\n    if c==\"a\":\n        ans += two\n        one += 1\n    elif c==\"b\":\n        two += one\nprint(ans)",
    [["abacabbca", "9"], ["a", "0"], ["aaaaaa", "0"], ["abcabc", "1"], ["cba", "0"], ["abccba", "2"], ["ccccabccaa", "2"], ["abcbacacac", "6"], ["ba", "0"]]
  ],
  [
    "cs-merchant", "Hội chợ đồng xu", "Tham lam", 2,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ 1 đến 10⁹. Các số là mệnh giá của n đồng xu, mỗi đồng dùng nhiều nhất một lần. Được bổ sung tùy ý các đồng xu mệnh giá nguyên dương. In số đồng cần bổ sung ít nhất để mọi giá trị từ 1 đến tổng tiền ban đầu đều có thể tạo riêng rẽ.",
    "n = int(input())\na = list(map(int, input().split()))\ngoal = sum(a)\na.sort()\ni = ans = reach = 0\nwhile reach<goal:\n    if i<n and a[i]<=reach+1:\n        reach += a[i]\n        i += 1\n    else:\n        reach += reach+1\n        ans += 1\nprint(ans)",
    [["6\n4 1 6 1 2 3", "0"], ["1\n1", "0"], ["4\n5 5 5 5", "3"], ["2\n1 2", "0"], ["5\n9 8 7 6 5", "3"], ["6\n3 1 3 1 3 1", "0"], ["3\n1 1000000000 1", "29"]]
  ],
  [
    "cs-loop", "Vòng tay ánh sáng", "Tổng tiền tố", 2,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Các số là điểm sáng của bóng đèn xếp thành vòng theo đúng thứ tự. Bật một đoạn gồm từ 1 tới n bóng liền kề trên vòng. In tổng điểm lớn nhất.",
    "n = int(input())\na = list(map(int, input().split()))\nhigh = low = best = worst = a[0]\nfor x in a[1:]:\n    high = max(x,high+x)\n    low = min(x,low+x)\n    best = max(best,high)\n    worst = min(worst,low)\nprint(best if best<0 else max(best,sum(a)-worst))",
    [["6\n3 -2 4 -1 4 0", "10"], ["1\n-5", "-5"], ["1\n0", "0"], ["4\n7 7 7 7", "28"], ["4\n-4 -1 -7 -2", "-1"], ["6\n0 -1 3 0 -1 3", "5"], ["7\n1 2 3 4 5 6 7", "28"], ["3\n1000000000 -1000000000 1000000000", "2000000000"]]
  ],
  [
    "cs-boats", "Tàu gom hành khách", "Tham lam", 2,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Mỗi dòng trong n dòng tiếp theo ghi hai số nguyên l r (0 ≤ l < r ≤ 10⁹). Mỗi cặp là khoảng thời gian [l,r] mà một khách có thể lên tàu, kể cả hai đầu. Mỗi chuyến đón được mọi khách có mặt đúng lúc tàu khởi hành. In số chuyến ít nhất để đón hết khách, cho phép chọn giờ khởi hành bất kỳ.",
    "n = int(input())\na = [tuple(map(int,input().split())) for _ in range(n)]\nlast = -1\nans = 0\nfor r,l in sorted((r,l) for l,r in a):\n    if l>last:\n        last = r\n        ans += 1\nprint(ans)",
    [["4\n1 3\n3 7\n1 6\n6 8", "2"], ["1\n0 1", "1"], ["3\n2 5\n2 5\n2 5", "1"], ["3\n1 3\n6 9\n4 5", "3"], ["4\n4 7\n1 10\n3 9\n5 8", "1"], ["5\n0 4\n1 6\n2 8\n4 12\n6 13", "2"], ["3\n0 1000000000\n0 1\n1 2", "1"]]
  ],
  [
    "cs-merge", "Đoàn toa khoáng sản", "Quy hoạch động", 3,
    "Dòng đầu ghi n (1 ≤ n ≤ 140). Dòng sau ghi n số nguyên từ 1 đến 10⁹. Các số là khối lượng các toa theo thứ tự. Mỗi lần ghép hai toa kề nhau thành một toa có khối lượng bằng tổng hai toa, chi phí bằng khối lượng mới. In tổng chi phí nhỏ nhất để còn một toa.",
    "n = int(input())\na = list(map(int, input().split()))\np = [0]\nfor x in a:\n    p.append(p[-1]+x)\ndp = [[0]*n for _ in a]\nfor d in range(1,n):\n    for i in range(n-d):\n        j = i+d\n        dp[i][j] = p[j+1]-p[i]+min(dp[i][k]+dp[k+1][j] for k in range(i,j))\nprint(dp[0][-1])",
    [["6\n4 1 6 1 2 3", "42"], ["1\n1", "0"], ["4\n5 5 5 5", "40"], ["2\n1 2", "3"], ["5\n9 8 7 6 5", "81"], ["6\n3 1 3 1 3 1", "32"], ["3\n1 1000000000 1", "2000000003"]]
  ],
  [
    "cs-echo", "Tiếng vọng phân biệt", "Quy hoạch động", 3,
    "Nhập một xâu dài từ 1 đến 10000 ký tự, chỉ gồm a, b, c. Tạo một thông điệp bằng cách xóa tùy ý một số ký tự, có thể không xóa. Giữ nguyên thứ tự ký tự còn lại. In số xâu kết quả khác nhau, không tính xâu rỗng, modulo 1000000007.",
    "s = input()\nn = len(s)\ncount = 1\nlast = {}\nfor c in s:\n    old = count\n    count = (2*count-last.get(c,0))%1000000007\n    last[c] = old\nprint((count-1)%1000000007)",
    [["abacabbca", "243"], ["a", "1"], ["aaaaaa", "6"], ["abcabc", "51"], ["cba", "7"], ["abccba", "42"], ["ccccabccaa", "145"], ["abcbacacac", "393"], ["ba", "3"]]
  ],
  [
    "cs-trio", "Ba đỉnh thẳng tiến", "Cấu trúc dữ liệu", 3,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Các số là độ cao các điểm quan sát. In số cách chọn ba vị trí i < j < k sao cho aᵢ < aⱼ < aₖ. Hai cách khác nhau nếu có ít nhất một vị trí khác nhau.",
    "n = int(input())\na = list(map(int, input().split()))\ndef count(b):\n    ranks = {x:i for i,x in enumerate(sorted(set(b)),1)}\n    bit = [0]*(n+1)\n    out = []\n    for x in b:\n        i = ranks[x]-1\n        total = 0\n        while i:\n            total += bit[i]\n            i -= i&-i\n        out.append(total)\n        i = ranks[x]\n        while i<=n:\n            bit[i] += 1\n            i += i&-i\n    return out\nleft = count(a)\nright = count([-x for x in a[::-1]])[::-1]\nprint(sum(x*y for x,y in zip(left,right)))",
    [["6\n3 -2 4 -1 4 0", "2"], ["1\n-5", "0"], ["1\n0", "0"], ["4\n7 7 7 7", "0"], ["4\n-4 -1 -7 -2", "0"], ["6\n0 -1 3 0 -1 3", "1"], ["7\n1 2 3 4 5 6 7", "35"], ["3\n1000000000 -1000000000 1000000000", "0"]]
  ],
  [
    "cs-basin", "Tổng mực nước tối thiểu", "Ngăn xếp", 3,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Các số là mực nước từng ngày. Mỗi khoảng ngày liên tiếp không rỗng có chỉ số bằng mực nước nhỏ nhất trong khoảng. In tổng chỉ số của mọi khoảng, không lấy dư.",
    "n = int(input())\na = list(map(int, input().split()))\nstack = []\ncurrent = ans = 0\nfor x in a:\n    ways = 1\n    while stack and stack[-1][0]>=x:\n        v,k = stack.pop()\n        current -= v*k\n        ways += k\n    current += x*ways\n    stack.append((x,ways))\n    ans += current\nprint(ans)",
    [["6\n3 -2 4 -1 4 0", "-15"], ["1\n-5", "-5"], ["1\n0", "0"], ["4\n7 7 7 7", "70"], ["4\n-4 -1 -7 -2", "-53"], ["6\n0 -1 3 0 -1 3", "-10"], ["7\n1 2 3 4 5 6 7", "84"], ["3\n1000000000 -1000000000 1000000000", "-2000000000"]]
  ],
  [
    "cs-symmetric", "Mật thư gấp đôi", "Quy hoạch động", 3,
    "Nhập một xâu dài từ 1 đến 1200 ký tự, chỉ gồm a, b, c. Chia toàn bộ xâu thành ít đoạn liên tiếp không rỗng nhất sao cho mỗi đoạn đọc xuôi hay ngược đều như nhau. In số đoạn tối thiểu.",
    "s = input()\nn = len(s)\ndp = list(range(n+1))\nfor i in range(n):\n    for j in (i,i+1):\n        l,r = i,j\n        while l>=0 and r<n and s[l]==s[r]:\n            dp[r+1] = min(dp[r+1],dp[l]+1)\n            l -= 1\n            r += 1\nprint(dp[n])",
    [["abacabbca", "5"], ["a", "1"], ["aaaaaa", "1"], ["abcabc", "6"], ["cba", "3"], ["abccba", "1"], ["ccccabccaa", "5"], ["abcbacacac", "2"], ["ba", "2"]]
  ],
  [
    "cs-clock", "Chu kỳ đủ vốn", "Cấu trúc dữ liệu", 3,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Có n trạm trên một vòng. Mỗi số là thay đổi số dư khi ghé trạm tương ứng. Xuất phát với số dư 0 và đi theo chiều chỉ số tăng, sau trạm n tới trạm 1. In số trạm xuất phát mà khi ghé đủ n trạm, tính cả trạm đầu, số dư chưa từng âm.",
    "n = int(input())\na = list(map(int, input().split()))\nfrom collections import deque\np = [0]\nfor x in a+a:\n    p.append(p[-1]+x)\nq = deque()\nans = 0\nfor i in range(1,2*n):\n    while q and q[0]<=i-n:\n        q.popleft()\n    while q and p[q[-1]]>=p[i]:\n        q.pop()\n    q.append(i)\n    if i>=n and p[q[0]]>=p[i-n]:\n        ans += 1\nprint(ans)",
    [["6\n3 -2 4 -1 4 0", "4"], ["1\n-5", "0"], ["1\n0", "1"], ["4\n7 7 7 7", "4"], ["4\n-4 -1 -7 -2", "0"], ["6\n0 -1 3 0 -1 3", "2"], ["7\n1 2 3 4 5 6 7", "7"], ["3\n1000000000 -1000000000 1000000000", "2"]]
  ],
  [
    "cs-prism", "Lăng kính đổi màu", "Quy hoạch động", 3,
    "Nhập một xâu dài từ 1 đến 140 ký tự, chỉ gồm a, b, c. Có thể xóa một khối liên tiếp gồm các ký tự bằng nhau trong một lượt rồi nối hai phần còn lại. In số lượt ít nhất để xóa hết xâu.",
    "s = input()\nn = len(s)\ndp = [[0]*n for _ in s]\nfor i in range(n-1,-1,-1):\n    dp[i][i] = 1\n    for j in range(i+1,n):\n        cost = 1+dp[i+1][j]\n        for k in range(i+1,j+1):\n            if s[i]==s[k]:\n                cost = min(cost,dp[i+1][k-1]+dp[k][j])\n        dp[i][j] = cost\nprint(dp[0][-1])",
    [["abacabbca", "5"], ["a", "1"], ["aaaaaa", "1"], ["abcabc", "5"], ["cba", "3"], ["abccba", "3"], ["ccccabccaa", "4"], ["abcbacacac", "6"], ["ba", "2"]]
  ],
  [
    "cs-rings", "Vòng phủ lồng nhau", "Cấu trúc dữ liệu", 3,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Mỗi dòng trong n dòng tiếp theo ghi hai số nguyên l r (0 ≤ l < r ≤ 10⁹). Mỗi cặp biểu diễn một dải [l,r]. In số cặp có thứ tự (i,j) sao cho dải i bao dải j với cả hai biên đều nghiêm ngặt, tức lᵢ < lⱼ và rⱼ < rᵢ.",
    "n = int(input())\na = [tuple(map(int,input().split())) for _ in range(n)]\nseen = 0\nranks = {x:i for i,x in enumerate(sorted({r for l,r in a}),1)}\nbit = [0]*(n+1)\nans = 0\nfor l,r in sorted(a):\n    i = ranks[r]\n    x = i\n    while x<=n:\n        bit[x] += 1\n        x += x&-x\n    total = 0\n    while i:\n        total += bit[i]\n        i -= i&-i\n    seen += 1\n    ans += seen-total\nprint(ans)",
    [["4\n1 3\n3 7\n1 6\n6 8", "0"], ["1\n0 1", "0"], ["3\n2 5\n2 5\n2 5", "0"], ["3\n1 3\n6 9\n4 5", "0"], ["4\n4 7\n1 10\n3 9\n5 8", "5"], ["5\n0 4\n1 6\n2 8\n4 12\n6 13", "0"], ["3\n0 1000000000\n0 1\n1 2", "1"]]
  ],
  [
    "cs-harvest", "Hai mùa thu hoạch", "Quy hoạch động", 3,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Các số là lợi nhuận từng ngày. Chọn một hoặc hai đoạn ngày liên tiếp, mỗi đoạn không rỗng. Nếu chọn hai đoạn thì phải nghỉ ít nhất một ngày giữa chúng. In tổng lợi nhuận lớn nhất.",
    "n = int(input())\na = list(map(int, input().split()))\nend = [a[0]]\nfor x in a[1:]:\n    end.append(max(x,end[-1]+x))\nbest = max(end)\nright = a[-1]\nsuffix = right\nfor i in range(n-3,-1,-1):\n    best = max(best,end[i]+suffix)\n    right = a[i+1]+max(0,right)\n    suffix = max(suffix,right)\nprint(best)",
    [["6\n3 -2 4 -1 4 0", "10"], ["1\n-5", "-5"], ["1\n0", "0"], ["4\n7 7 7 7", "28"], ["4\n-4 -1 -7 -2", "-1"], ["6\n0 -1 3 0 -1 3", "6"], ["7\n1 2 3 4 5 6 7", "28"], ["3\n1000000000 -1000000000 1000000000", "2000000000"]]
  ],
  [
    "cs-rope", "Cuộn dây cân bằng", "Quy hoạch động", 3,
    "Dòng đầu ghi n (1 ≤ n ≤ 1000). Dòng sau ghi n số nguyên từ 1 đến 200. Các số là chiều dài những đoạn dây. Chia chúng thành hai nhóm tùy ý, mỗi đoạn thuộc đúng một nhóm và cho phép nhóm rỗng. In chênh lệch tuyệt đối nhỏ nhất giữa tổng chiều dài hai nhóm.",
    "n = int(input())\na = list(map(int, input().split()))\nbits = 1\nfor x in a:\n    bits |= bits<<x\ntotal = sum(a)\nbest = (bits & ((1<<(total//2+1))-1)).bit_length()-1\nprint(total-2*best)",
    [["6\n4 1 6 1 2 3", "1"], ["1\n1", "1"], ["4\n5 5 5 5", "0"], ["2\n1 2", "1"], ["5\n9 8 7 6 5", "1"], ["6\n3 1 3 1 3 1", "0"], ["3\n1 200 1", "198"]]
  ],
  [
    "cs-tilt", "Đường đua vượt chuẩn", "Ngăn xếp", 3,
    "Dòng đầu ghi n (1 ≤ n ≤ 10000). Dòng sau ghi n số nguyên từ −10⁹ đến 10⁹. Các số là số điểm hơn hoặc kém chuẩn ở từng chặng. Tìm đoạn chặng liên tiếp dài nhất có tổng dương nghiêm ngặt. In độ dài đó, hoặc 0 nếu không có.",
    "n = int(input())\na = list(map(int, input().split()))\np = [0]\nfor x in a:\n    p.append(p[-1]+x)\nstack = []\nfor i,x in enumerate(p):\n    if not stack or p[stack[-1]]>x:\n        stack.append(i)\nans = 0\nfor j in range(n,0,-1):\n    while stack and p[j]>p[stack[-1]]:\n        ans = max(ans,j-stack.pop())\nprint(ans)",
    [["6\n3 -2 4 -1 4 0", "6"], ["1\n-5", "0"], ["1\n0", "0"], ["4\n7 7 7 7", "4"], ["4\n-4 -1 -7 -2", "0"], ["6\n0 -1 3 0 -1 3", "6"], ["7\n1 2 3 4 5 6 7", "7"], ["3\n1000000000 -1000000000 1000000000", "3"]]
  ],
  [
    "cs-balanced", "Bưu kiện đủ sắc", "Tổng tiền tố", 3,
    "Nhập một xâu dài từ 1 đến 10000 ký tự, chỉ gồm a, b, c. Một đoạn liên tiếp không rỗng được đóng gói khi số ký tự a, b, c bằng nhau. In số đoạn có thể đóng gói và độ dài đoạn dài nhất, cách nhau một dấu cách. Nếu không có, in 0 0.",
    "s = input()\nn = len(s)\ncnt = {(0,0):1}\nfirst = {(0,0):0}\nu = v = ans = best = 0\nfor i,c in enumerate(s,1):\n    u += (c==\"a\")-(c==\"b\")\n    v += (c==\"a\")-(c==\"c\")\n    key = (u,v)\n    ans += cnt.get(key,0)\n    cnt[key] = cnt.get(key,0)+1\n    best = max(best,i-first.setdefault(key,i))\nprint(ans,best)",
    [["abacabbca", "5 6"], ["a", "0 0"], ["aaaaaa", "0 0"], ["abcabc", "5 6"], ["cba", "1 3"], ["abccba", "3 6"], ["ccccabccaa", "2 3"], ["abcbacacac", "5 6"], ["ba", "0 0"]]
  ],
 ] as const;

function numbers(n: number, value: (i: number) => number) {
  return n+"\n"+Array.from({length:n},(_,i)=>value(i)).join(" ");
}
const signed = (n: number) => numbers(n,i=>i*37%113-56);
const positive = (n: number) => numbers(n,i=>i*19%137+1);
const blocks = (n: number) => n+"\n"+Array.from({length:n},(_,i)=>i+" "+(i+i%17+1)).join("\n");
const letters = (n: number) => "acabbcaabccab".repeat(Math.ceil(n/13)).slice(0,n);

export function sequenceExtra(id: string): [string,string][] {
  switch(id) {
    case "cs-bridge": return [[signed(10000), "497575"]];
    case "cs-fuel": return [[signed(10000), "75"]];
    case "cs-hall": return [[blocks(10000), "9"]];
    case "cs-sale": return [[positive(10000), "460012"]];
    case "cs-rain": return [[blocks(10000), "10012"]];
    case "cs-poster": return [[letters(10000), "6666"]];
    case "cs-pairs": return [[signed(10000), "437492"]];
    case "cs-seal": return [[letters(10000), "33135443"]];
    case "cs-terrain": return [[signed(10000), "50514841"]];
    case "cs-stock": return [[positive(10000), "134"]];
    case "cs-cut": return [[positive(10000), "56"]];
    case "cs-sand": return [[letters(10000), "5386"]];
    case "cs-paint": return [[letters(10000), "3"]];
    case "cs-concert": return [[blocks(10000), "10011"]];
    case "cs-left": return [[signed(10000), "24743"]];
    case "cs-ocean": return [[letters(10000), "59939"]];
    case "cs-relay": return [[positive(10000), "230006"]];
    case "cs-ride": return [[positive(10000), "309183"]];
    case "cs-cake": return [[positive(10000), "10000"]];
    case "cs-pulse": return [[signed(10000), "124412 1"]];
    case "cs-flash": return [[letters(10000), "7591108138"]];
    case "cs-merchant": return [[positive(10000), "0"]];
    case "cs-loop": return [[signed(10000), "318"]];
    case "cs-boats": return [[blocks(10000), "1766"]];
    case "cs-merge": return [[positive(140), "65615"]];
    case "cs-echo": return [[letters(10000), "642031314"]];
    case "cs-trio": return [[signed(10000), "26923092573"]];
    case "cs-basin": return [[signed(10000), "-2795641142"]];
    case "cs-symmetric": return [[letters(1200), "645"]];
    case "cs-clock": return [[signed(10000), "0"]];
    case "cs-prism": return [[letters(140), "66"]];
    case "cs-rings": return [[blocks(10000), "21158"]];
    case "cs-harvest": return [[signed(10000), "636"]];
    case "cs-rope": return [[positive(1000), "0"]];
    case "cs-tilt": return [[signed(10000), "9998"]];
    case "cs-balanced": return [[letters(10000), "21519 24"]];
    default: return [];
  }
}
