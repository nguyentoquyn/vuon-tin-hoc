import type { Frame } from "./experiment.ts";

export const stringNames = {
  strKmp:"KMP · Tìm mẫu", strRK:"Rabin–Karp", strNaive:"So mẫu trực tiếp",
  strPi:"Hàm tiền tố π", strZ:"Hàm Z", strOdd:"Manacher · Tâm lẻ",
  strEven:"Manacher · Tâm chẵn", strLCS:"Dãy con chung dài nhất",
  strBlock:"Đoạn chung dài nhất", strEdit:"Khoảng cách Levenshtein",
  strSCS:"Siêu dãy chung ngắn nhất", strCount:"Đếm cách nhúng mẫu",
  strSA:"Mảng hậu tố", strKasai:"Kasai · LCP", strDistinct:"Đếm đoạn phân biệt",
  strBWT:"Burrows–Wheeler", strBooth:"Booth · Xoay nhỏ nhất", strDuval:"Phân tích Lyndon"
};

export function stringTrace(id:string,a:number[]):Frame[]{
  const n=a.length, d=Array<number>(n).fill(0), frames:Frame[]=[];
  let ops=0,writes=0,space=n;
  function show(note:string,...active:number[]){
    frames.push({note,active,done:[],ops,writes,space,values:d.slice()});
  }
  function put(i:number,v:number,note:string){
    d[i]=v; writes++; show(note+" → ô "+(i+1)+" nhận "+v+".",i);
  }
  function eq(i:number,j:number){ops++;return a[i]===a[j]}
  function prefix(m:number){
    const pi=Array<number>(m).fill(0);
    space=n+m;
    for(let i=1;i<m;i++){
      let k=pi[i-1];
      while(k&&!eq(k,i))k=pi[k-1];
      if(eq(k,i))k++;
      pi[i]=k;
      if(id==="strPi")put(i,k,"Tiền tố thực cũng là hậu tố dài nhất của "+(i+1)+" ký hiệu đầu");
    }
    return pi;
  }
  const m=Math.max(1,Math.floor(n/3)), t=n-m;
  const split="Mỗi số là một ký hiệu. Mẫu ["+a.slice(0,m).join(" ")+"] và văn bản ["+a.slice(m).join(" ")+"]. ";
  if(["strKmp","strRK","strNaive"].includes(id)){
    show(split+"Đánh dấu 1 tại vị trí bắt đầu khớp trên dãy gốc.");
    if(id==="strKmp"){
      const pi=prefix(m);
      show("Bảng lùi π của mẫu là ["+pi.join(" ")+"].");
      let k=0;
      for(let i=m;i<n;i++){
        while(k&&!eq(k,i)){
          k=pi[k-1];show("Lùi về độ dài "+k+" và thử lại.",i);
        }
        if(eq(k,i))k++;
        if(k===m){
          put(i-m+1,1,"Đã khớp đủ mẫu"); k=pi[k-1];
        }else show("Khớp được "+k+" ký hiệu đầu mẫu.",i);
      }
    }else{
      const hash=id==="strRK", mod=1009;
      let p=0,h=0,pow=1;
      if(hash)for(let j=0;j<m;j++){
        p=(p*101+a[j])%mod;h=(h*101+a[m+j])%mod;
        if(j)pow=pow*101%mod;
      }
      for(let i=m;i<=n-m;i++){
        let j=0;
        if(hash){ops++;show("Băm cửa sổ "+h+", băm mẫu "+p+". Nếu bằng nhau cần so từng ký hiệu.",i)}
        if(!hash||p===h)while(j<m&&eq(i+j,j))j++;
        put(i,Number(j===m),"Khớp "+j+" ký hiệu");
        if(hash&&i+m<n)h=((((h-pow*a[i])%mod+mod)*101)+a[i+m])%mod;
      }
    }
    show("Số lần khớp kể cả chồng lấn là "+d.reduce((x,y)=>x+y,0)+".");
  }else if(id==="strPi"){
    show("Mỗi số là một ký hiệu. π[1] = 0.");prefix(n);
  }else if(id==="strZ"){
    show("Độ dài đoạn trùng tiền tố bắt đầu tại từng ô. Quy ước Z[1] = 0.");
    for(let i=1,l=0,r=0;i<n;i++){
      let k=i<r?Math.min(r-i,d[i-l]):0;
      while(i+k<n&&eq(k,i+k))k++;
      if(i+k>r){l=i;r=i+k}
      put(i,k,"So từ vị trí "+(i+1)+" với đầu dãy");
    }
  }else if(id==="strOdd"||id==="strEven"){
    const even=Number(id==="strEven");
    show(even?"Tâm là khe trước mỗi ô. Lưu bán kính mỗi bên.":"Tâm là từng ô. Bán kính tính cả tâm.");
    for(let i=0,l=0,r=-1;i<n;i++){
      let k=i>r?1-even:Math.min(d[l+r-i+even],r-i+1);
      while(i-k-even>=0&&i+k<n&&eq(i-k-even,i+k))k++;
      if(i+k-1>r){l=i-k+1-even;r=i+k-1}
      put(i,k,"Độ dài đối xứng "+(2*k-1+even));
    }
    show("Độ dài đối xứng lớn nhất với kiểu tâm này là "+(2*Math.max(...d)-1+even)+".");
  }else if(["strLCS","strBlock","strEdit","strSCS","strCount"].includes(id)){
    const linear=id==="strEdit"||id==="strSCS",count=id==="strCount";
    space=n+2*(t+1);
    let row=Array.from({length:t+1},(_,j)=>linear?j:Number(count)),best=0;
    show(split+"Các ô văn bản lần lượt ứng với các tiền tố của nó. Mỗi lượt thêm một ký hiệu mẫu.");
    for(let i=1;i<=m;i++){
      const prev=row;row=[linear?i:0];
      for(let j=1;j<=t;j++){
        const same=eq(i-1,m+j-1),x=prev[j],y=row[j-1],z=prev[j-1];
        const v=count?y+(same?z:0):id==="strBlock"?same?z+1:0:
          id==="strEdit"?Math.min(x+1,y+1,z+Number(!same)):
          id==="strSCS"?1+(same?z:Math.min(x,y)):same?z+1:Math.max(x,y);
        best=Math.max(best,v);row.push(v);
        put(m+j-1,v,"Mẫu dài "+i+", văn bản dài "+j+", hai ký hiệu cuối "+(same?"trùng":"khác")+" nhau");
      }
    }
    show(stringNames[id as keyof typeof stringNames]+" với hai phần đã chọn cho kết quả "+(id==="strBlock"?best:row[t])+".",n-1);
  }else if(id==="strBooth"){
    show("So hai phép xoay, loại cả nhóm bắt đầu tại vị trí thua. Giá trị 1 đánh dấu vị trí bị loại.");
    let i=0,j=1,k=0;
    while(i<n&&j<n&&k<n){
      const x=(i+k)%n,y=(j+k)%n;
      if(eq(x,y)){k++;continue}
      const lose=a[x]>a[y]?i:j;
      for(let u=lose;u<Math.min(n,lose+k+1);u++)put(u,1,"Loại điểm bắt đầu");
      if(lose===i){i+=k+1;if(i===j)i++}else{j+=k+1;if(i===j)j++}
      k=0;
    }
    const s=Math.min(i,j);
    show("Xoay từ vị trí "+(s+1)+" được "+a.slice(s).concat(a.slice(0,s)).join(" ")+".",s);
  }else if(id==="strDuval"){
    show("Tách dãy thành các từ Lyndon không tăng theo thứ tự từ điển. Ô lưu số thứ tự nhóm.");
    let i=0,g=0;
    while(i<n){
      let j=i+1,k=i;
      while(j<n){ops++;if(a[k]>a[j])break;k=a[k]<a[j]?i:k+1;j++}
      while(i<=k){
        const end=i+j-k;g++;
        while(i<end)put(i++,g,"Nhóm "+g+" dài "+(j-k));
      }
    }
    show("Số từ Lyndon là "+g+".");
  }else{
    const cyclic=id==="strBWT";
    show(cyclic?"Sắp các phép xoay, lấy cột cuối.":"Sắp hậu tố theo thứ tự từ điển, vị trí bắt đầu tính từ 1.");
    const sa=Array.from({length:n},(_,i)=>i);
    space=3*n;
    sa.sort((i,j)=>{
      for(let k=0;k<n&&(cyclic||Math.max(i,j)+k<n);k++){
        const x=(i+k)%n,y=(j+k)%n;
        if(!eq(x,y))return a[x]-a[y];
      }
      return cyclic?i-j:j-i;
    });
    sa.forEach((s,i)=>put(i,cyclic?a[(s+n-1)%n]:s+1,"Hạng "+(i+1)+" bắt đầu ở vị trí "+(s+1)));
    if(cyclic)show("Cột cuối đã dựng xong. Dòng chứa dãy gốc có chỉ số "+(sa.indexOf(0)+1)+".");
    else if(id!=="strSA"){
      const rank=Array<number>(n);
      sa.forEach((v,i)=>rank[v]=i);
      let k=0,total=0;
      show("Thay từng hạng bằng "+(id==="strKasai"?"độ dài tiền tố chung với hạng trước.":"số đoạn mới bằng độ dài hậu tố trừ tiền tố chung."));
      for(let i=0;i<n;i++){
        const r=rank[i];
        if(!r)k=0;
        else while(i+k<n&&sa[r-1]+k<n&&eq(i+k,sa[r-1]+k))k++;
        total+=n-i-k;
        put(r,id==="strKasai"?k:n-i-k,"Hậu tố từ "+(i+1)+" có tiền tố chung dài "+k);
        k=Math.max(0,k-1);
      }
      if(id==="strDistinct")show("Có "+total+" đoạn khác nhau.");
    }
  }
  return frames;
}

