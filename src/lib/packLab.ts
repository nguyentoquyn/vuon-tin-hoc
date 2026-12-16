import type { Frame } from "./experiment.ts";

export const packNames = {
  bagOnce:"Ba lô 0/1 · lấp đầy nhất",
  bagRepeat:"Ba lô vô hạn · lấp đầy nhất",
  bagTwice:"Ba lô giới hạn · tối đa hai bản",
  bagSubset:"Đếm tập con đúng tổng",
  bagCoin:"Đếm tổ hợp đổi tiền",
  bagOrder:"Đếm cách đổi có thứ tự",
  bagFew:"Đổi tiền ít đồng nhất",
  bagReach:"Tổng tập con · bitset",
  bagSigned:"Đếm cách gán dấu ±"
};

export function packTrace(id:string,input:number[]):Frame[]{
  const [target,...items]=input;
  const frames:Frame[]=[];
  const cells=Array<number>(target+1).fill(0);
  let ops=0,writes=0;
  function show(note:string,...active:number[]){
    frames.push({values:cells.slice(),note,active,done:[],ops,writes,space:cells.length});
  }
  const result=(answer:string|number)=>show("Mục tiêu "+target+". Kết quả — "+answer+".",target);
  const count=["bagSubset","bagCoin","bagOrder","bagSigned"].includes(id);
  const few=id==="bagFew";
  const mod=1000000007;
  if(count||id==="bagReach")cells[0]=1;
  if(few){cells.fill(target+1);cells[0]=0}
  show("Ô đầu ứng với tổng 0. Mỗi vị trí sau mục tiêu là một loại riêng."+
    (count?" Đếm theo modulo 1 000 000 007.":few?" "+(target+1)+" biểu thị chưa đạt được.":""));
  if(id==="bagSigned"){
    // The final sum alone is bounded by target. Intermediate sums may exceed it.
    let ways=new Map([[0,1]]);
    for(const x of items){
      const next=new Map<number,number>();
      for(const [s,c] of ways)for(const v of [s+x,s-x]){
        next.set(v,((next.get(v)??0)+c)%mod);ops++;
      }
      ways=next;
      for(let j=0;j<=target;j++){cells[j]=ways.get(j)??0;writes++}
      show("Gán + hoặc − cho "+x+". Có "+ways.size+" tổng khác nhau. Bảng chỉ hiện từ 0 đến "+target+".",target);
    }
  }else if(id==="bagReach"){
    let bits=1n;
    const mask=(1n<<BigInt(target+1))-1n;
    for(const x of items){
      bits=(bits|(bits<<BigInt(x)))&mask;ops++;
      const changed:number[]=[];
      for(let j=0;j<=target;j++)if(!cells[j]&&(bits>>BigInt(j)&1n)){
        cells[j]=1;changed.push(j);writes++;
      }
      show("Dịch trái "+x+" bit rồi OR với tập cũ. Bit 1 đánh dấu tổng đạt được.",...changed);
    }
  }else if(id==="bagOrder"){
    for(let j=1;j<=target;j++){
      for(const x of items)if(x<=j){cells[j]=(cells[j]+cells[j-x])%mod;ops++;writes++}
      show("Thử từng loại làm đồng cuối để tạo tổng "+j+". Có "+cells[j]+" cách.",j);
    }
  }else{
    const forward=["bagCoin","bagRepeat","bagFew"].includes(id);
    for(const x of items){
      if(x>target){show("Bỏ qua "+x+" vì vượt mục tiêu.");continue}
      for(let k=0;k<=target-x;k++){
        const j=forward?x+k:target-k;
        const old=cells[j],prev=cells[j-x];
        const two=id==="bagTwice"&&j>=2*x;
        ops+=two?2:1;
        cells[j]=few?Math.min(old,prev+1):count?(old+prev)%mod:
          Math.max(old,prev+x,two?cells[j-2*x]+2*x:0);
        writes++;
        if(old!==cells[j])show("Xét "+x+", duyệt "+(forward?"tăng để dùng lại":"giảm để giữ hàng trước")+
          ". Ô "+j+" đổi từ "+old+" thành "+cells[j]+".",j-x,j,...(two?[j-2*x]:[]));
      }
      show("Đã xét xong loại "+x+".",target);
    }
  }
  result(few&&cells[target]>target?"không thể đổi":cells[target]);
  return frames;
}
