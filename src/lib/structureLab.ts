import type {Frame} from "./experiment.ts";

export const structureNames={
  stackMax:"Stack cực đại",stackMin:"Stack cực tiểu",prevLess:"Stack · nhỏ hơn gần nhất bên trái",
  prevMore:"Stack · lớn hơn gần nhất bên trái",windowMax:"Deque · max 3 ô",windowMin:"Deque · min 3 ô",
  heapMax:"Max Heap",heapMin:"Min Heap",bitSum:"Fenwick · tổng",bitMax:"Fenwick · max",
  bitMin:"Fenwick · min",bitXor:"Fenwick · XOR",rankStream:"BST · hạng khi chèn"
};
export function structureTrace(id:string,input:number[]):Frame[]{
  const frames:Frame[]=[],a:number[]=[],out:number[]=[],n=input.length;
  let ops=0,writes=0,space=0;
  function step(note:string,...active:number[]){
    space=Math.max(space,a.length);
    frames.push({note,active,done:[],values:a.slice(),ops,writes,space});
  }
  const min=id.endsWith("Min")||id==="prevLess";
  const better=(x:number,y:number)=>{ops++;return min?x<y:x>y};
  const combine=(x:number,y:number)=>id==="bitSum"?x+y:id==="bitXor"?x^y:min?Math.min(x,y):Math.max(x,y);
  if(id.startsWith("bit"))a.push(...input.map(()=>min?100:0));
  step(min&&id.startsWith("bit")?"100 là lính canh lớn hơn mọi đầu vào.":"Đọc lần lượt từng số từ trái sang phải.");
  const left:number[]=[],right:number[]=[],size:number[]=[];
  input.forEach((x,i)=>{
    const msg="Đọc "+x+" ở vị trí "+(i+1)+". ";
    if(id.startsWith("bit")){
      for(let j=i+1;j<=n;j+=j&-j){
        ops++;writes++;a[j-1]=combine(a[j-1],x);
        step(msg+"Cập nhật ô "+j+" quản lý đoạn "+(j-(j&-j)+1)+"–"+j+".",j-1);
      }
      let ans=min?100:0;
      for(let j=i+1;j;j-=j&-j){
        ops++;ans=combine(ans,a[j-1]);step("Gộp ô "+j+" vào kết quả tiền tố, được "+ans+".",j-1);
      }
      out.push(ans);
    }else if(id==="rankStream"){
      let j=0,r=1;
      while(j<a.length){
        ops++;size[j]++;
        const go=x>a[j];
        if(go)r+=1+(size[left[j]]||0);
        step(msg+"So với nút "+(j+1)+", rẽ "+(go?"phải":"trái")+". Hạng tạm "+r+".",j);
        const child=go?right:left;
        j=child[j]??(child[j]=a.length);
      }
      size.push(1);a.push(x);writes++;out.push(r);
      step(msg+"Thêm nút theo thứ tự tạo. Hạng bằng 1 cộng số giá trị nhỏ hơn, được "+r+".",j);
    }else if(id.startsWith("heap")){
      a.push(x);writes++;let j=i;
      step(msg+"Chèn cuối heap.",j);
      while(j){
        const p=(j-1)>>1;
        if(!better(a[j],a[p]))break;
        [a[j],a[p]]=[a[p],a[j]];writes+=2;
        step("Đổi con "+(j+1)+" với cha "+(p+1)+" để giữ tính chất heap.",p,j);j=p;
      }
      out.push(a[0]);step("Gốc heap hiện bằng "+a[0]+".",0);
    }else if(id.startsWith("stack")){
      a.push(!i||better(x,a[i-1])?x:a[i-1]);writes++;out.push(a[i]);
      step(msg+"Lưu cực trị của "+(i+1)+" số đầu ở đỉnh stack, được "+a[i]+".",i);
    }else{
      const win=id.startsWith("window");
      if(win&&a[0]<=i-2){step(msg+"Loại vị trí "+a[0]+" đã ra khỏi cửa sổ.",0);a.shift();writes++}
      while(a.length&&!better(input[a[a.length-1]-1],x)){
        step(msg+"Bỏ vị trí "+a[a.length-1]+" vì "+x+" thay thế được nó.",a.length-1);a.pop();writes++;
      }
      out.push(win?input[(a[0]??i+1)-1]:a[a.length-1]||0);
      a.push(i+1);writes++;
      step(msg+"Lưu vị trí "+(i+1)+". "+(win?"Cực trị của tối đa 3 số cuối là "+out[i]:"Vị trí gần nhất thỏa mãn là "+out[i]+" (0 nếu thiếu)")+".",a.length-1);
    }
  });
  step("Kết quả sau mỗi lần đọc theo thứ tự đầu vào — "+out.join(", ")+".");
  return frames;
}
