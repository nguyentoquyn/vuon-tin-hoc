const groups = {
  coins:["tham-lam-doi-tien","doi-tien-it-xu-nhat-khong-gioi-han","hsg11-dp-doi-tien-so-dong-xu-it-nhat","hsg11-phan-vi-du-bac-bo-quy-tac","hsg11-chung-minh-bang-phan-tu-phan-vi-du-nho-nhat"],
  find:["tim-kiem","tim-kiem-nhi-phan-khong-thay","a6-g11-tim-kiem-tu-tuan-tu-den-nhi-phan","thpt11-tim-kiem-tuan-tu-va-nhi-phan","sap-xep-va-tim-kiem-bang-python","cp10-cpp17-binary-search"],
  descending:["tim-kiem-nhi-phan-trong-day-giam"],
  bubble:["sap-xep-noi-bot","a6-g11-sort-dem-so-sanh-doi-cho","dem-so-sanh-va-doi-cho-trong-luot-sap-xep","thpt11-mo-phong-thuat-toan-sap-xep"],
  select:["sap-xep-chon"],
  insert:["sap-xep-chen-bang-tay","sap-xep-chen-bang-python"],
  route:["duong-di-ngan-nhat-dijkstra","duong-di-ngan-nhat-tren-dag","khoi-phuc-duong-di-dijkstra","canh-do-thi-co-the-mang-trong-so","chon-duong-di-theo-muc-tieu-can-toi-uu","mo-hinh-do-thi-tu-tinh-huong","floyd-warshall-tat-ca-cap","icpc-do-thi-duong-di-bat-buoc-qua-canh"],
  negative:["bellman-ford-duong-di-am"],
  tree:["kruskal-cay-khung-nho-nhat","icpc-cay-khung-kiem-dinh-canh-bat-buoc","icpc-cay-khung-thay-the-canh"],
  stack:["ngan-xep-xu-ly-muc-moi-nhat-truoc","cpp10-stl-stack-lifo","ngan-xep-va-hang-doi","icpc-persistent-stack-duong-cha"],
  queue:["hang-doi-xu-ly-cong-viec-theo-thu-tu-den","cpp10-stl-queue-fifo","mo-phong-hang-doi-phuc-vu","icpc-queue-gop-bang-hai-ngan"],
  bag:["balo-0-1-quy-hoach-dong","icpc-dp-balo-theo-gia-tri","icpc-dp-balo-gioi-han-bang-deque"],
  window:["cua-so-truot","tong-doan-bang-mang-tien-to","cp10-cpp17-prefix-sums","tong-doan-voi-phan-khoi-can-bac-hai","hsg11-khoi-phuc-day-tu-tong-prefix"],
} as const;
export const algorithmSlugs:string[]=Object.values(groups).flat();
export type Mode=keyof typeof groups;
export function modeOf(slug:string){
  return (Object.keys(groups) as Mode[]).find(k=>(groups[k] as readonly string[]).includes(slug));
}

export function change(amount:number){
  const greedy:number[]=[];
  const plans:number[][]=[[]];
  for(let i=1;i<=amount;i++){
    for(const coin of [4,3,1]){
      if(coin>i)continue;
      const prev=plans[i-coin];
      if(!plans[i]||prev.length+1<plans[i].length)plans[i]=[coin,...prev];
    }
  }
  for(let n=amount;n>0;){
    const coin=n>=4?4:n>=3?3:1;
    greedy.push(coin);
    n-=coin;
  }
  return {greedy,optimal:plans[amount]};
}

export function searchTrace(target:number,descending:boolean){
  const values=descending?[96,88,75,61,49,35,20]:[3,7,12,19,25,34,46,58];
  const seen:number[]=[];
  let lo=0,hi=values.length-1;
  while(lo<=hi){
    const m=Math.floor((lo+hi)/2);
    seen.push(m);
    if(values[m]===target)break;
    if(descending?values[m]>target:values[m]<target)lo=m+1;
    else hi=m-1;
  }
  return {values,seen};
}

export function network(mode:"tree"|"negative"|"route",weight:number){
  const tree=mode==="tree",ab=mode==="negative"?4:2,bc=mode==="negative"?-2:3;
  const names=tree?["AB + BC","AB + AC","BC + AC"]:["A → B → C","A → C"];
  const costs=tree?[ab+bc,ab+weight,bc+weight]:[ab+bc,weight];
  const best=Math.min(...costs);
  return {names,costs,best,ab,bc};
}

export function firstPass(value:number){
  const a=[5,2,value,3,6];
  let swaps=0;
  for(let i=1;i<a.length;i++){
    if(a[i-1]>a[i]){
      [a[i-1],a[i]]=[a[i],a[i-1]];
      swaps++;
    }
  }
  return {a,swaps};
}
