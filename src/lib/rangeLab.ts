import type {Frame} from "./experiment.ts";

export const rangeNames = {
  rqSparse:"Sparse Table · Min đoạn",
  rqSegment:"Segment Tree · Min đoạn",
  rqBlocks:"Chia căn · Min đoạn",
  rqPrefix:"Tổng tiền tố · Tổng đoạn",
  rqDiff:"Mảng hiệu · Cộng đoạn",
  rqSum:"Hai con trỏ · Tổng ≥ 100",
  rqUnique:"Cửa sổ không trùng",
  rqDistinct:"Cửa sổ ≤ 2 giá trị",
  rqExact:"Đếm đoạn có tổng 100",
  rqMedian:"Quickselect · Trung vị dưới",
  rqRank:"Nén tọa độ",
  rqInv:"Merge Sort · Đếm nghịch thế",
  rqMajor:"Boyer–Moore · Đa số",
  rqPairs:"Hai đầu · Cặp gần 100",
  rqRain:"Hai đầu · Nước đọng",
  rqArea:"Stack · Hình chữ nhật lớn nhất",
  rqWater:"Hai đầu · Bình nước lớn nhất",
  rqMex:"Đánh dấu · Số dương thiếu nhỏ nhất"
};

export function rangeTrace(id:string,values:number[]):Frame[]{
  const a=values, n=a.length, L=Math.floor(n/4), R=n-1-L;
  const frames:Frame[]=[];
  let v=a.slice(),writes=0,space=n;
  function step(note:string,...active:number[]){
    space=Math.max(space,v.length);
    frames.push({values:v.slice(),note,active,done:[],ops:frames.length,writes,space});
  }
  function put(i:number,x:number){v[i]=x;writes++}
  function swap(i:number,j:number){[v[i],v[j]]=[v[j],v[i]];writes+=2}
  const interval="["+ (L+1)+", "+(R+1)+"]";
  const label=rangeNames[id as keyof typeof rangeNames];
  step(label+". "+(["rqSparse","rqSegment","rqBlocks","rqPrefix","rqDiff"].includes(id)
    ?"Xét đoạn "+interval+" sau khi bỏ ⌊n/4⌋ số mỗi đầu.":"Xét toàn dãy."));
  let ans=0,result="";
  switch(id){
    case "rqSparse":{
      let k=1;
      while(2*k<=R-L+1){
        const prev=v;v=[];
        for(let i=0;i+2*k<=n;i++){
          put(i,Math.min(prev[i],prev[i+k]));
          step("Ghép hai đoạn dài "+k+". Ô "+(i+1)+" lưu min của "+(2*k)+" số từ đây.",i);
        }
        k*=2;
      }
      ans=Math.min(v[L],v[R-k+1]);
      step("Phủ "+interval+" bằng hai đoạn dài "+k+". Phần trùng không làm đổi min.",L,R-k+1);
      result="Min đoạn "+interval;break;
    }
    case "rqSegment":{
      v=Array(2*n-1).fill(0);
      a.forEach((x,i)=>put(n+i-1,x));
      for(let j=n-1;j>=1;j--){
        put(j-1,Math.min(v[2*j-1],v[2*j]));
        step("Gộp hai con lấy min tại nút "+j+". Lá bắt đầu từ ô "+n+".",j-1,2*j-1,2*j);
      }
      ans=Infinity;
      function take(j:number){ans=Math.min(ans,v[j-1]);step("Lấy nút biên "+j+". Min tạm "+ans+".",j-1)}
      for(let l=n+L,r=n+R;l<=r;l>>=1,r>>=1){
        if(l%2)take(l++);
        if(!(r%2))take(r--);
      }
      result="Min đoạn "+interval;break;
    }
    case "rqBlocks":{
      const b=Math.ceil(Math.sqrt(n));
      v=[];
      for(let i=0;i<n;i+=b){
        put(i/b,Math.min(...a.slice(i,i+b)));
        step("Lưu min khối từ "+(i+1)+" đến "+Math.min(i+b,n)+".",i/b);
      }
      ans=Infinity;
      for(let i=L;i<=R;){
        const full=i%b===0&&i+b-1<=R;
        ans=Math.min(ans,full?v[i/b]:a[i]);
        step((full?"Dùng cả khối":"Đọc riêng số")+" từ vị trí "+(i+1)+". Min tạm "+ans+".",Math.floor(i/b));
        i+=full?b:1;
      }
      result="Min đoạn "+interval;break;
    }
    case "rqPrefix":{
      for(let i=1;i<n;i++){
        put(i,v[i-1]+a[i]);step("Tổng "+(i+1)+" số đầu là "+v[i]+".",i-1,i);
      }
      ans=v[R]-(L?v[L-1]:0);
      result="Lấy hai tổng tiền tố trừ nhau. Tổng đoạn "+interval;break;
    }
    case "rqDiff":{
      for(let i=n-1;i>0;i--)put(i,a[i]-a[i-1]);
      step("Lưu hiệu với số đứng trước. Số đầu giữ nguyên.");
      put(L,v[L]+10);if(R+1<n)put(R+1,v[R+1]-10);
      step("Cộng 10 ở đầu đoạn, trừ 10 ngay sau đoạn nếu còn ô.",L,...(R+1<n?[R+1]:[]));
      for(let i=1;i<n;i++){put(i,v[i]+v[i-1]);step("Cộng dồn để khôi phục ô "+(i+1)+".",i)}
      result="Đã cộng 10 vào "+interval+". Tổng toàn dãy mới";ans=v.reduce((x,y)=>x+y);break;
    }
    case "rqSum":{
      let l=0,sum=0;ans=n+1;
      a.forEach((x,r)=>{
        sum+=x;step("Mở rộng đến tổng "+sum+".",l,r);
        while(sum>=100){
          ans=Math.min(ans,r-l+1);step("Đủ 100, thử bỏ đầu trái. Độ dài tốt nhất "+ans+".",l,r);
          sum-=a[l++];
        }
      });
      if(ans>n)ans=0;
      result="Độ dài ngắn nhất có tổng ≥ 100 (0 nếu thiếu)";break;
    }
    case "rqUnique":
    case "rqDistinct":{
      let l=0;const count=new Map<number,number>();
      a.forEach((x,r)=>{
        count.set(x,(count.get(x)||0)+1);
        while(id==="rqUnique"?count.get(x)!>1:count.size>2){
          const y=a[l++],c=count.get(y)!-1;
          if(c)count.set(y,c);else count.delete(y);
        }
        ans=Math.max(ans,r-l+1);
        step("Cửa sổ hợp lệ dài "+(r-l+1)+" với "+count.size+" giá trị khác nhau.",l,r);
      });
      result="Độ dài lớn nhất thỏa điều kiện";break;
    }
    case "rqExact":{
      const seen=new Set([0]);let sum=0;
      a.forEach((x,i)=>{
        sum+=x;if(seen.has(sum-100))ans++;
        seen.add(sum);put(i,sum);
        step("Tìm tổng tiền tố "+(sum-100)+" trong các tổng trước. Đã thấy "+ans+" đoạn.",i);
      });
      result="Số đoạn có tổng 100";break;
    }
    case "rqMedian":{
      const k=(n-1)>>1;let l=0,r=n-1;
      while(l<=r){
        let p=l;
        for(let j=l;j<r;j++)if(v[j]<v[r])swap(p++,j);
        swap(p,r);step("Chốt "+v[p]+" ở hạng "+(p+1)+". Cần hạng "+(k+1)+".",p,k);
        if(p===k)break;
        if(p<k)l=p+1;else r=p-1;
      }
      ans=v[k];result="Trung vị dưới";break;
    }
    case "rqRank":{
      const keys=[...new Set(a)].sort((x,y)=>x-y);
      const ranks=new Map(keys.map((x,i)=>[x,i+1]));
      a.forEach((x,i)=>{put(i,ranks.get(x)!);step("Thay "+x+" bằng hạng "+v[i]+" trong các số phân biệt.",i)});
      ans=keys.length;result="Số hạng sau nén";break;
    }
    case "rqInv":{
      function merge(l:number,r:number){
        if(r-l<=1)return;
        const m=(l+r)>>1;merge(l,m);merge(m,r);
        const t:number[]=[];let i=l,j=m;
        while(i<m||j<r){
          if(j===r||i<m&&v[i]<=v[j])t.push(v[i++]);
          else{ans+=m-i;t.push(v[j++])}
        }
        t.forEach((x,k)=>put(l+k,x));
        step("Khi lấy số phải nhỏ hơn, cộng số còn lại bên trái. Tổng nghịch thế "+ans+".",l,r-1);
      }
      merge(0,n);result="Số cặp i < j có a[i] > a[j]";break;
    }
    case "rqMajor":{
      let votes=0;
      a.forEach((x,i)=>{
        if(!votes)ans=x;
        votes+=ans===x?1:-1;
        step("Ứng viên "+ans+" còn "+votes+" phiếu sau triệt tiêu.",i);
      });
      if(a.filter(x=>x===ans).length<=n/2)ans=0;
      result="Kiểm đếm lại. Số chiếm hơn một nửa (0 nếu không có)";break;
    }
    case "rqPairs":{
      v.sort((x,y)=>x-y);writes+=n;
      let l=0,r=n-1,best=Infinity;
      while(l<r){
        const s=v[l]+v[r];
        if(Math.abs(s-100)<best){best=Math.abs(s-100);ans=s}
        step("Sau sắp xếp, tổng hai đầu "+s+". Tổng tốt nhất "+ans+".",l,r);
        if(s<100)l++;else r--;
      }
      result="Tổng cặp gần 100 nhất";break;
    }
    case "rqRain":{
      let l=0,r=n-1,x=0,y=0;
      while(l<=r){
        x=Math.max(x,a[l]);y=Math.max(y,a[r]);
        const p=x<=y?l++:r--;
        const water=Math.min(x,y)-a[p];ans+=water;
        step("Biên thấp hơn cao "+Math.min(x,y)+". Cột này giữ "+water+" đơn vị nước.",p);
      }
      result="Tổng nước đọng trên các cột rộng 1";break;
    }
    case "rqArea":{
      const stack:number[]=[];
      for(let i=0;i<=n;i++){
        while(stack.length&&a[stack[stack.length-1]]>(a[i]||0)){
          const p=stack.pop()!,w=i-(stack[stack.length-1]??-1)-1;
          ans=Math.max(ans,a[p]*w);
          step("Rút cột cao "+a[p]+", mở rộng được "+w+" ô. Diện tích tốt nhất "+ans+".",p);
        }
        stack.push(i);
      }
      result="Diện tích hình chữ nhật lớn nhất dưới biểu đồ";break;
    }
    case "rqWater":{
      let l=0,r=n-1;
      while(l<r){
        const h=Math.min(a[l],a[r]);ans=Math.max(ans,h*(r-l));
        step("Hai vách cách nhau "+(r-l)+", giữ cao "+h+". Bỏ vách thấp hơn.",l,r);
        if(a[l]<a[r])l++;else r--;
      }
      result="Sức chứa lớn nhất giữa hai vách";break;
    }
    case "rqMex":{
      v=Array(n+1).fill(0);
      for(const x of a){
        if(x<=n+1){put(x-1,1);step("Đánh dấu đã gặp "+x+".",x-1)}
        else step(x+" vượt n+1 nên bỏ qua.");
      }
      ans=v.indexOf(0)+1;result="Ô chưa đánh dấu đầu tiên là số dương thiếu nhỏ nhất";break;
    }
    default:throw new Error("Không có thuật toán này.");
  }
  step(result+" = "+ans+".");
  return frames;
}
