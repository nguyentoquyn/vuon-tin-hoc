import {numberNames,numberTrace} from "./numberLab.ts";
import {stringNames,stringTrace} from "./stringLab.ts";
import {rangeNames,rangeTrace} from "./rangeLab.ts";
import {packNames,packTrace} from "./packLab.ts";
import {networkNames} from "./networkLab.ts";
import {treeNames} from "./treeLab.ts";
import {dpNames} from "./dpLab.ts";
import {structureNames} from "./structureLab.ts";
export type Graph={nodes:{x:number;y:number}[];edges:{a:number;b:number;w:number}[]};
export type Frame={note:string;ops:number;writes:number;space:number;values:number[];active:number[];done:number[];edges?:number[];frontier?:number[]};
export const names={...numberNames,...stringNames,...rangeNames,...packNames,...networkNames,...treeNames,...dpNames,...structureNames,bubble:"Bubble Sort",selection:"Selection Sort",insertion:"Insertion Sort",quick:"Quick Sort",merge:"Merge Sort",bfs:"BFS",dfs:"DFS",dijkstra:"Dijkstra"};
export type Algorithm=keyof typeof names;
export const sorts:Algorithm[]=["bubble","selection","insertion","quick","merge"];
export const graphs:Algorithm[]=["bfs","dfs","dijkstra"];
const keys=(o:object)=>Object.keys(o) as Algorithm[];
export const groups=[
  {label:"▥ Sắp xếp",options:sorts,pair:["bubble","quick"]},
  {label:"◎ Đồ thị",options:[...graphs,...keys(networkNames)],pair:["bfs","dijkstra"]},
  {label:"♧ Cây",options:keys(treeNames),pair:["treePre","treePost"]},
  {label:"▦ Quy hoạch động",options:keys(dpNames),pair:["lis","lisFast"]},
  {label:"▤ Cấu trúc dữ liệu",options:keys(structureNames),pair:["heapMax","heapMin"]},
  {label:"∑ Số học",options:keys(numberNames),pair:["ntGcd","ntStein"],trace:numberTrace,
    sample:[84,36,60,42,18,27],hint:"So sánh Euclid và Stein trên từng cặp liền nhau, kể cả cặp cuối và đầu."},
  {label:"⌗ Truy vấn đoạn",options:keys(rangeNames),pair:["rqSparse","rqSegment"],trace:rangeTrace,
    sample:[5,2,8,7,3,6,4,9],hint:"Thử tìm cực tiểu đoạn giữa bằng Sparse Table và cây phân đoạn. Đổi số nhỏ nhất bên ngoài đoạn và quan sát."},
  {label:"Aa Xâu ký hiệu",options:keys(stringNames),pair:["strKmp","strRK"],trace:stringTrace,
    sample:[1,2,1,2,1,2,1,2],hint:"Mỗi số là một ký hiệu. Khi tìm mẫu, lấy một phần ba đầu dãy (làm tròn xuống, ít nhất một số) để tìm trong phần còn lại."},
  {label:"◈ Ba lô & đổi tiền",options:keys(packNames),pair:["bagOnce","bagRepeat"],trace:packTrace,
    sample:[12,5,4,6],hint:"Số đầu là mục tiêu. Các số sau là khối lượng hoặc mệnh giá. Chỉ số ô bắt đầu từ 0. Thử đổi số lần được dùng mỗi vật."}
] satisfies {label:string;options:Algorithm[];pair:[Algorithm,Algorithm];trace?:(id:string,input:number[])=>Frame[];sample?:number[];hint?:string}[];
export type Setup={ids:[Algorithm,Algorithm];values:number[];graph:Graph};
export const example:Setup={
  ids:["bubble","quick"],values:[46,19,73,32,88,54,26,65],
  graph:{nodes:[[30,110],[125,32],[125,184],[233,32],[233,184],[330,110]].map(([x,y])=>({x,y})),
    edges:[[0,1,7],[0,2,1],[1,2,2],[1,3,3],[2,4,8],[3,4,1],[3,5,6],[4,5,2]].map(([a,b,w])=>({a,b,w}))}
};
export function decodeSetup(hash:string):Setup|null {
  if(!hash.startsWith("#lab1=")||hash.length>6000)return null;
  try {
    const {ids,values,graph:{nodes,edges}}=JSON.parse(decodeURIComponent(hash.slice(6))) as Setup;
    const valid=(v:number,min:number,max:number)=>Number.isInteger(v)&&v>=min&&v<=max;
    if(!Array.isArray(ids)||ids.length!==2||ids[0]===ids[1]||!groups.some(group=>ids.every(id=>group.options.includes(id))))return null;
    if(!Array.isArray(values)||values.length<2||values.length>20||!values.every(v=>valid(v,1,99)))return null;
    if(!Array.isArray(nodes)||nodes.length>9||!nodes.every(({x,y})=>Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<=360&&y>=0&&y<=220))return null;
    const pairs=new Set<string>();
    if(!Array.isArray(edges)||edges.length>36)return null;
    for(const {a,b,w} of edges){
      if(!valid(a,0,nodes.length-1)||!valid(b,0,nodes.length-1)||a===b||!valid(w,1,99))return null;
      pairs.add([a,b].sort().join("-"));
    }
    if(pairs.size!==edges.length)return null;
    return {ids,values,graph:{nodes:nodes.map(({x,y})=>({x,y})),edges:edges.map(({a,b,w})=>({a,b,w}))}};
  }catch{return null}
}
