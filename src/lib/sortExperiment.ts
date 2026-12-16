import type {Frame} from "./experiment.ts";

// Count key comparisons and main-array writes. Space counts peak auxiliary
// value slots, excluding indices, call frames and the visualizer's snapshots.
export function sortTrace(id:string,values:number[]):Frame[] {
  const a=values.slice(), n=a.length, frames:Frame[]=[];
  const fixed=new Set<number>();
  let ops=0,writes=0,space=0;
  function show(note:string,...active:number[]) {
    frames.push({values:a.slice(),active,done:[...fixed],note,ops,writes,space});
  }
  function swap(i:number,j:number) {
    if(i===j)return;
    space=Math.max(space,1);
    [a[i],a[j]]=[a[j],a[i]];
    writes+=2;
    show("Đổi chỗ "+a[j]+" và "+a[i]+".",i,j);
  }
  function bubble(){
    for(let end=n-1;end>0;end--){
      let moved=false;
      for(let i=0;i<end;i++){
        ops++;
        const out=a[i]>a[i+1];
        show(a[i]+(out?" > ":" ≤ ")+a[i+1]+(out?" nên cần đổi chỗ.":" nên giữ nguyên."),i,i+1);
        if(out){swap(i,i+1);moved=true}
      }
      fixed.add(end);
      show(moved?a[end]+" đã về đúng vị trí.":"Cả lượt không có lần đổi chỗ nào. Có thể dừng sớm.");
      if(!moved)break;
    }
  }
  function selection(){
    for(let i=0;i<n-1;i++){
      let smallest=i;
      for(let j=i+1;j<n;j++){
        ops++;
        const old=smallest;
        if(a[j]<a[smallest])smallest=j;
        show("So sánh "+a[old]+" với "+a[j]+". Nhỏ nhất đến đây là "+a[smallest]+".",old,j);
      }
      swap(i,smallest);
      fixed.add(i);
      show("Chốt "+a[i]+" ở đầu đoạn vừa xét.");
    }
  }
  function insertion(){
    for(let i=1;i<n;i++){
      const key=a[i];
      space=1;
      let j=i;
      show("Giữ "+key+" trong ô tạm để tìm chỗ chèn.",i);
      while(j>0){
        ops++;
        const shift=a[j-1]>key;
        show(a[j-1]+(shift?" > ":" ≤ ")+key+(shift?" nên dịch sang phải.":" nên dừng dịch."),j-1);
        if(!shift)break;
        a[j]=a[j-1];
        writes++;
        show("Dịch "+a[j]+" sang phải. Ô tạm vẫn giữ "+key+".",j-1,j);
        j--;
      }
      a[j]=key;
      writes++;
      show("Chèn "+key+". "+(i+1)+" phần tử đầu đã có thứ tự.",j);
    }
  }
  function quick(lo:number,hi:number){
    if(lo>hi)return;
    if(lo===hi){fixed.add(lo);return}
    let split=lo;
    show("Chọn phần tử cuối đoạn làm chốt ("+a[hi]+").",hi);
    for(let j=lo;j<hi;j++){
      ops++;
      const left=a[j]<=a[hi];
      show(a[j]+(left?" ≤ ": " > ")+a[hi]+(left?" nên đưa vào nhóm bên trái.":" nên giữ ở nhóm lớn hơn chốt."),j,hi);
      if(left)swap(split++,j);
    }
    swap(split,hi);
    fixed.add(split);
    show("Chốt "+a[split]+" đã về đúng chỗ. Xét tiếp các đoạn còn lại.");
    quick(lo,split-1);
    quick(split+1,hi);
  }
  function merge(){
    for(let size=1;size<n;size*=2){
      for(let lo=0;lo+size<n;lo+=2*size){
        const mid=lo+size,hi=Math.min(lo+2*size,n);
        const buffer:number[]=[];
        let i=lo,j=mid;
        while(i<mid || j<hi){
          const compare=i<mid && j<hi;
          if(compare)ops++;
          // Once the left run is exhausted both cursors can equal mid.
          const takeLeft=j>=hi || (i<mid && a[i]<=a[j]);
          const next=takeLeft?i:j;
          buffer.push(a[next]);
          space=Math.max(space,buffer.length);
          show((compare?"So sánh "+a[i]+" với "+a[j]+". ":"Một đoạn đã hết. ")+"Đưa "+a[next]+" vào dãy tạm.",...(compare?[i,j]:[next]));
          if(takeLeft)i++;else j++;
        }
        for(let k=lo;k<hi;k++){
          a[k]=buffer[k-lo];
          writes++;
          show("Ghi "+a[k]+" từ dãy tạm vào ô thứ "+(k+1)+".",k);
        }
      }
    }
  }
  show("Đọc dãy từ trái sang phải. Mục tiêu là sắp xếp tăng dần.");
  switch(id){
    case "bubble":bubble();break;
    case "selection":selection();break;
    case "insertion":insertion();break;
    case "quick":quick(0,n-1);break;
    case "merge":merge();break;
    default:throw new Error("Thuật toán sắp xếp không hợp lệ.");
  }
  for(let i=0;i<n;i++)fixed.add(i);
  show("Đã sắp xếp xong. Mỗi số đều nhỏ hơn hoặc bằng số đứng sau.");
  return frames;
}
