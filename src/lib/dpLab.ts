import type { Frame } from "./experiment.ts";

export const dpNames = {
  lis: "Dãy con tăng · LIS",
  lisFast: "LIS · Tìm nhị phân",
  lnds: "Dãy con không giảm",
  lds: "Dãy con giảm",
  msis: "Tổng dãy con tăng lớn nhất",
  divisible: "Chuỗi chia hết",
  zigzag: "Dãy con lên xuống",
  bitonic: "Dãy con hình núi",
  robber: "Chọn cách ô · Tổng lớn nhất",
  frog: "Ếch nhảy · 1–2 bước",
  frogK: "Ếch nhảy · 1–3 bước",
  jumps: "Ít lần nhảy nhất",
  minPath: "Chi phí qua các ô",
  blocks: "Chia đoạn · Tối đa 3 ô",
  lps: "Dãy con đối xứng",
  mergeCost: "Ghép đoạn tối ưu",
};

export function dpTrace(id:string, values:number[]):Frame[] {
  const n=values.length, d=Array<number>(n).fill(0), frames:Frame[]=[];
  let ops=0,writes=0,space=n;
  function show(note:string,active:number[]=[],done:number[]=[]){
    frames.push({note,active,done,values:d.slice(),ops,writes,space});
  }
  function put(i:number,v:number,why:string,j=-1){
    d[i]=v;
    writes++;
    show(why+" → ô "+(i+1)+" nhận "+v+".",j<0?[i]:[j,i]);
  }
  const rules:Record<string,string>={
    lis:"Mỗi ô là độ dài dãy tăng nghiêm ngặt kết thúc tại đây.",
    lisFast:"Ô k giữ đuôi nhỏ nhất của dãy tăng dài k. Tìm ô đầu tiên ≥ số mới.",
    lnds:"Nối sau một giá trị nhỏ hơn hoặc bằng. Mỗi ô lưu độ dài tốt nhất.",
    lds:"Nối sau một giá trị lớn hơn. Mỗi ô lưu độ dài tốt nhất.",
    msis:"Nối sau giá trị nhỏ hơn để tối đa tổng kết thúc tại mỗi ô.",
    divisible:"Giữ thứ tự. Số sau phải chia hết cho số trước. Tối đa độ dài.",
    zigzag:"Dấu chênh lệch phải luân phiên, bỏ qua số bằng nhau. Hiển thị độ dài tốt nhất kết thúc tại mỗi ô.",
    bitonic:"Tăng rồi giảm nghiêm ngặt, cho phép một phía rỗng. Tính chiều tăng trước.",
    robber:"Tổng lớn nhất từng tiền tố khi không chọn hai ô kề nhau.",
    frog:"Từ ô đầu tới ô cuối, nhảy 1–2 ô. Chi phí mỗi lần bằng chênh lệch độ cao tuyệt đối.",
    frogK:"Từ ô đầu tới ô cuối, nhảy 1–3 ô. Chi phí mỗi lần bằng chênh lệch độ cao tuyệt đối.",
    jumps:"Từ ô đầu tới ô cuối, mỗi số là tầm nhảy tối đa tại ô đó. Đếm số lần nhảy ít nhất.",
    minPath:"Từ ô đầu tới ô cuối, bước 1 hoặc 2 ô, trả giá tại mọi ô đặt chân kể cả ô đầu.",
    blocks:"Chia hết tiền tố thành đoạn dài 1–3 ô, thay mỗi số bằng số lớn nhất đoạn để tối đa tổng.",
    lps:"Ô phải j lưu độ dài đối xứng tốt nhất từ đầu trái đang xét đến j, được phép bỏ số.",
    mergeCost:"Ghép hai đoạn kề nhau tốn tổng các số trong chúng. Ô j lưu chi phí nhỏ nhất từ đầu trái hiện tại đến j.",
  };
  if(!Object.hasOwn(dpNames,id))throw new Error("Chưa có quy hoạch động này.");
  show(rules[id]);
  let result=0;
  if(id==="lisFast"){
    for(const x of values){
      let lo=0,hi=result;
      while(lo<hi){
        const m=(lo+hi)>>1;
        ops++;
        show("So đuôi "+d[m]+" với "+x+(d[m]<x?". Tìm bên phải.":". Thu biên phải về đây."),[m]);
        if(d[m]<x)lo=m+1;else hi=m;
      }
      result=Math.max(result,lo+1);
      put(lo,x,"Độ dài hiện tại "+result);
    }
  }else if(id==="lps"||id==="mergeCost"){
    const table=Array.from({length:n},()=>Array<number>(n).fill(0));
    space+=n*n;
    for(let i=n-1;i>=0;i--){
      let sum=values[i];
      for(let j=i;j<n;j++){
        let best=id==="lps"?1:0,why="Một ô";
        if(j>i){
          sum+=values[j];
          if(id==="lps"){
            ops++;
            const match=values[i]===values[j];
            best=match?2+table[i+1][j-1]:Math.max(table[i+1][j],table[i][j-1]);
            why=match?"Ghép hai đầu giống nhau":"Bỏ đầu trái hoặc phải, lấy dài hơn";
          }else{
            best=Infinity;
            for(let k=i;k<j;k++){
              ops++;
              const cost=table[i][k]+table[k+1][j]+sum;
              if(cost<best){best=cost;why="Tách sau ô "+(k+1)+", cộng phí ghép "+sum}
            }
          }
        }
        table[i][j]=best;
        put(j,best,"Đoạn "+(i+1)+"–"+(j+1)+". "+why,i);
      }
    }
    result=d[n-1];
  }else if(["robber","frog","frogK","jumps","minPath","blocks"].includes(id)){
    for(let i=0;i<n;i++){
      if(id==="robber"){
        ops++;
        const skip=d[i-1]??0,take=(d[i-2]??0)+values[i];
        put(i,Math.max(skip,take),"Bỏ được "+skip+", chọn được "+take);
      }else if(id==="blocks"){
        let best=0,largest=0,start=i;
        for(let j=i;j>=Math.max(0,i-2);j--){
          ops++;
          largest=Math.max(largest,values[j]);
          const score=(d[j-1]??0)+(i-j+1)*largest;
          if(score>best){best=score;start=j}
        }
        put(i,best,"Đoạn cuối tốt nhất bắt đầu tại ô "+(start+1),start);
      }else if(!i)put(i,id==="minPath"?values[i]:0,"Xuất phát");
      else{
        let best=Infinity,from=-1;
        for(let j=i-1;j>=0&&(id==="jumps"||i-j<=(id==="frogK"?3:2));j--){
          ops++;
          if(id==="jumps"&&values[j]<i-j)continue;
          const cost=d[j]+(id==="jumps"?1:id==="minPath"?values[i]:Math.abs(values[i]-values[j]));
          if(cost<best){best=cost;from=j}
        }
        put(i,best,"Đi từ ô "+(from+1)+" là tối ưu",from);
      }
    }
    result=d[n-1];
  }else if(id==="zigzag"){
    const up=Array(n).fill(1),down=Array(n).fill(1);
    space+=2*n;
    for(let i=0;i<n;i++){
      for(let j=0;j<i;j++){
        ops++;
        if(values[i]>values[j])up[i]=Math.max(up[i],down[j]+1);
        if(values[i]<values[j])down[i]=Math.max(down[i],up[j]+1);
      }
      put(i,Math.max(up[i],down[i]),"Kết thúc bằng bước lên dài "+up[i]+", bước xuống dài "+down[i]);
    }
    result=Math.max(...d);
  }else{
    for(let i=0;i<n;i++){
      const x=values[i],unit=id==="msis"?x:1;
      put(i,unit,"Bắt đầu với "+x);
      for(let j=0;j<i;j++){
        const y=values[j];
        ops++;
        const ok=id==="lds"?y>x:id==="lnds"?y<=x:id==="divisible"?x%y===0:y<x;
        if(ok&&d[j]+unit>d[i])put(i,d[j]+unit,"Nối "+x+" sau "+y+" ở ô "+(j+1),j);
        else show("Thử nối "+x+" sau "+y+(ok?". Không cải thiện.":". Chưa thỏa điều kiện."),[j,i]);
      }
    }
    if(id==="bitonic"){
      const dec=Array(n).fill(1);
      space+=n;
      for(let i=n-1;i>=0;i--){
        for(let j=i+1;j<n;j++){
          ops++;
          if(values[i]>values[j])dec[i]=Math.max(dec[i],dec[j]+1);
        }
        put(i,d[i]+dec[i]-1,"Đỉnh "+values[i]+". Tăng "+d[i]+", giảm "+dec[i]+", trừ đỉnh đếm lặp");
      }
    }
    result=Math.max(...d);
  }
  show(dpNames[id as keyof typeof dpNames]+" · Kết quả "+result+". "+rules[id],[],values.map((_,i)=>i));
  return frames;
}
