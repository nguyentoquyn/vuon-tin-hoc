import type {Frame} from "./experiment.ts";

export const numberNames={
  ntGcd:"Euclid · ƯCLN",ntStein:"Stein · ƯCLN nhị phân",ntLcm:"BCNN qua ƯCLN",
  ntInverse:"Euclid mở rộng · Nghịch đảo",ntOrder:"Cấp nhân modulo",
  ntPower:"Lũy thừa nhị phân mod 101",ntFib:"Fibonacci nhân đôi mod 101",
  ntPrime:"Thử chia · Nguyên tố",ntSieve:"Sàng · Đếm nguyên tố",
  ntTau:"Số lượng ước",ntSigma:"Tổng các ước",ntPhi:"Phi hàm Euler",
  ntMu:"Hàm Möbius",ntRad:"Tích thừa số nguyên tố phân biệt",
  ntSquares:"Rút gọn căn bậc hai",ntZeros:"Số 0 cuối giai thừa",
  ntLegendre:"Legendre · Số mũ của 2 trong n!",ntRoot:"Căn nguyên · Tìm nhị phân"
};

export function numberTrace(id:string,values:number[]):Frame[]{
  const frames:Frame[]=[], result:number[]=[], cells=values.map(()=>0);
  const pair=["ntGcd","ntStein","ntLcm","ntInverse","ntOrder","ntPower"].includes(id);
  let ops=0,writes=0,space=values.length;
  function show(note:string){
    frames.push({note,ops,writes,space,values:cells.slice(),active:result.length<values.length?[result.length]:[],done:result.map((_,i)=>i)});
  }
  show((pair?"Ô đầu dùng cặp (a₁, a₂), mỗi ô sau dùng số tại đó và số kế tiếp, ô cuối ghép với ô đầu. ":"Mỗi ô tính riêng cho số đầu vào cùng vị trí. ")+
    "Đếm lượt lặp chính và lần ghi ô. Bộ nhớ tính theo số ô kết quả và bảng phụ, bỏ qua biến đơn."+
    (id==="ntMu"?" Ô hiển thị μ + 1 để tránh số âm.":""));
  function solve(a:number,b:number):[number,string]{
    const tick=(s:string)=>{ops++;show((pair?"("+a+", "+b+")":"n = "+a)+" · "+s)};
    let x=a,y=b;
    if(id==="ntStein"){
      let f=1;
      while(!(x%2)&&!(y%2)){x/=2;y/=2;f*=2;tick("Tách thừa số chung, hệ số "+f+", còn "+x+" và "+y+".")}
      while(x!==y){
        if(x%2===0)x/=2;
        else if(y%2===0)y/=2;
        else if(x>y)x=(x-y)/2;
        else y=(y-x)/2;
        tick("Chia số chẵn hoặc lấy nửa hiệu hai số lẻ → "+x+" và "+y+".");
      }
      return [f*x,"ƯCLN"];
    }
    if(id==="ntPower"){
      let r=1;
      while(y){
        if(y%2)r=r*x%101;
        tick("Số mũ còn "+y+", cơ số "+x+", tích sau khi xét bit cuối là "+r+".");
        y>>=1;x=x*x%101;
      }
      return [r,a+"^"+b+" mod 101"];
    }
    if(pair){
      let u=1,v=0;
      while(y){
        const q=Math.floor(x/y);
        tick(x+" = "+q+" × "+y+" + "+x%y+(id==="ntInverse"?". Hệ số mới của "+a+" là "+(u-q*v):""));
        [u,v]=[v,u-q*v];[x,y]=[y,x%y];
      }
      if(id==="ntGcd")return [x,"ƯCLN"];
      if(id==="ntLcm")return [a/x*b,a+" / "+x+" × "+b+" = BCNN"];
      if(x!==1||b===1)return [0,"Không xét modulo 1 hoặc cặp không nguyên tố cùng nhau, quy ước"];
      if(id==="ntInverse")return [((u%b)+b)%b,"Nghịch đảo của "+a+" modulo "+b];
      let r=1,k=0;
      do{r=r*a%b;k++;tick(a+"^"+k+" mod "+b+" = "+r)}while(r!==1);
      return [k,"Số mũ dương đầu tiên cho dư 1"];
    }
    if(id==="ntFib"){
      x=0;y=1;
      for(const bit of a.toString(2)){
        const c=x*(2*y-x+101)%101,d=(x*x+y*y)%101;
        [x,y]=bit==="0"?[c,d]:[d,(c+d)%101];
        tick("Đọc bit "+bit+", cặp F(k), F(k+1) sau nhân đôi và dịch chỉ số là "+x+", "+y+" modulo 101.");
      }
      return [x,"F("+a+") mod 101"];
    }
    if(id==="ntRoot"){
      let lo=0,hi=a+1;
      while(hi-lo>1){
        const m=(lo+hi)>>1;
        if(m*m<=a)lo=m;else hi=m;
        tick(m+"² = "+m*m+", giữ đoạn ["+lo+", "+hi+").");
      }
      return [lo,"Phần nguyên căn bậc hai"];
    }
    if(id==="ntZeros"||id==="ntLegendre"){
      const p=id==="ntZeros"?5:2;
      let s=0;
      for(let d=p;d<=a;d*=p){s+=Math.floor(a/d);tick("Cộng ⌊"+a+"/"+d+"⌋, tổng hiện là "+s+".")}
      return [s,p===5?"Số 0 cuối "+a+"! bằng số thừa số 5":"Số mũ của 2 trong "+a+"!"];
    }
    if(id==="ntPrime"){
      for(let i=2;i*i<=a;i++){
        tick(a+" chia "+i+" dư "+a%i+".");
        if(!(a%i))return [0,"Hợp số, đánh dấu"];
      }
      return a===1?[0,"1 không nguyên tố, đánh dấu"]:[1,"Nguyên tố, đánh dấu"];
    }
    if(id==="ntSieve"){
      const crossed=Array(a+1).fill(false);
      space=Math.max(space,values.length+a+1);
      let count=a-1;
      for(let i=2;i*i<=a;i++)if(!crossed[i]){
        for(let k=i*i;k<=a;k+=i)if(!crossed[k]){crossed[k]=true;count--}
        tick("Gạch bội của "+i+" từ "+i*i+", còn "+count+" ứng viên.");
      }
      return [count,"Số nguyên tố không vượt quá "+a];
    }
    let ans=id==="ntPhi"?a:1;
    for(let p=2;p<=x;p++){
      if(x%p)continue;
      let e=0;
      while(!(x%p)){x/=p;e++}
      switch(id){
        case "ntTau":ans*=e+1;break;
        case "ntSigma":ans*=(p**(e+1)-1)/(p-1);break;
        case "ntPhi":ans-=ans/p;break;
        case "ntMu":ans=e>1?0:-ans;break;
        case "ntRad":ans*=p;break;
        case "ntSquares":ans*=p**Math.floor(e/2);break;
      }
      tick("Tách "+p+"^"+e+", còn "+x+". Giá trị tạm "+ans+".");
    }
    if(id==="ntMu")return [ans+1,"μ("+a+") = "+ans+", ghi μ + 1"];
    if(id==="ntSquares")return [ans,"√"+a+" = "+ans+"√"+a/(ans*ans)+", hệ số ngoài căn"];
    return [ans,numberNames[id as keyof typeof numberNames]];
  }
  values.forEach((a,i)=>{
    const b=values[(i+1)%values.length];
    const [r,label]=solve(a,b);
    cells[i]=r;writes++;
    show((pair?"("+a+", "+b+")":"n = "+a)+" · "+label+" → "+r+".");
    result.push(r);
  });
  show((id==="ntMu"?"Giá trị μ thực (trừ 1 mỗi ô) — ":"Kết quả theo thứ tự đầu vào — ")+result.map(v=>id==="ntMu"?v-1:v).join(", ")+".");
  return frames;
}
