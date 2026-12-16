export const gates=["AND","OR","NOT","XOR","NAND","NOR","XNOR"] as const;
export type Gate={op:typeof gates[number],a:number,b:number};
export type Logic={bits:number[],three:boolean,gates:Gate[]};
export const limit=8;
export function validLogic(value:unknown):value is Logic{
  const v=value as Logic;
  return !!v&&typeof v.three==="boolean"&&Array.isArray(v.bits)&&v.bits.length===3&&v.bits.every(b=>b===0||b===1)
    &&Array.isArray(v.gates)&&v.gates.length>0&&v.gates.length<=limit&&v.gates.every((g,i)=>g&&gates.includes(g.op)
      &&[g.a,g.b].every(x=>Number.isInteger(x)&&x>=0&&x<3+i&&(v.three||x!==2)));
}
export const source=(i:number)=>i<3?"ABC"[i]:"G"+(i-2);
export function runCircuit(circuit:Logic,bits=circuit.bits){
  const all=[...bits];
  for(const g of circuit.gates){
    const a=all[g.a],b=all[g.b];
    const out={AND:a&b,OR:a|b,NOT:1-a,XOR:a^b,NAND:1-(a&b),NOR:1-(a|b),XNOR:1-(a^b)};
    all.push(out[g.op]);
  }
  return all;
}
const gate=(op:Gate["op"],a=0,b=1):Gate=>({op,a,b});
export function truth(c:Logic){
  return Array.from({length:c.three?8:4},(_,i)=>runCircuit(c,c.three?[i>>2,(i>>1)&1,i&1]:[i>>1,i&1,0]));
}
export function logicDataset(value:unknown):{headers:string[],rows:string[][]}|null{
  if(!validLogic(value))return null;
  const indices=[0,1,...value.three?[2]:[],...value.gates.map((_,i)=>i+3)];
  const headers=indices.map(source);
  headers[headers.length-1]="Y";
  return {headers,rows:truth(value).map(row=>indices.map(i=>String(row[i])))};
}
export const presets:{name:string,model:Logic}[]=[
  {name:"Hai khóa cùng mở",model:{bits:[1,0,0],three:false,gates:[gate("AND")]}},
  {name:"Đèn cầu thang",model:{bits:[1,0,0],three:false,gates:[gate("XOR")]}},
  {name:"A bật khi B tắt",model:{bits:[1,0,0],three:false,gates:[gate("NOT",1),gate("AND",0,3)]}},
  {name:"Biểu quyết đa số",model:{bits:[0,1,1],three:true,gates:[gate("AND"),gate("OR"),gate("AND",4,2),gate("OR",3,5)]}},
  {name:"Bit tổng bộ cộng",model:{bits:[1,1,1],three:true,gates:[gate("XOR"),gate("XOR",3,2)]}}
];
export const challenges=[
  {name:"Khám phá tự do",goal:"",three:false},
  {name:"Hai công tắc",goal:"Đèn sáng khi đúng một công tắc bật.",three:false},
  {name:"Khóa an toàn",goal:"Chỉ cho phép khi A bật và B tắt.",three:false},
  {name:"Đa số",goal:"Đèn sáng nếu ít nhất hai trong ba bạn đồng ý.",three:true},
  {name:"Chẵn lẻ",goal:"Đèn sáng khi số đầu vào bật là số lẻ.",three:true},
];
