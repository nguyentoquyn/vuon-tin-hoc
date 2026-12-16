export type Sheet={headers:string[],rows:string[][]};
export const sheetKey="vt-data-studio-1";
const cell=(v:unknown)=>typeof v==="string"&&v.length<=200&&!v.includes("\0");
export function validData(value:unknown):value is Sheet {
  if(!value||typeof value!=="object")return false;
  const {headers,rows}=value as Sheet;
  return Array.isArray(headers)&&headers.length>=2&&headers.length<=16&&headers.every(cell)
    &&Array.isArray(rows)&&rows.length>=1&&rows.length<=300
    &&rows.every(r=>Array.isArray(r)&&r.length===headers.length&&r.every(cell));
}

function decode(text:string,sep:string):Sheet {
  const table:string[][]=[];
  let row:string[]=[],field="",quoted=false,closed=false;
  function finish(){
    if(row.length>=16||field.length>200)throw Error("Tối đa 16 cột và 200 ký tự mỗi ô.");
    row.push(field);field="";closed=false;
  }
  for(let i=0;i<=text.length;i++){
    const c=text[i]??"\n";
    if(quoted){
      if(c!=='"')field+=c;
      else if(text[i+1]==='"'){field+='"';i++}
      else {quoted=false;closed=true}
    }else if(c===sep)finish();
    else if(c==="\n"){
      if(row.length||field||closed){
        finish();table.push(row);row=[];
        if(table.length>301)throw Error("Chỉ nhận tối đa 300 dòng dữ liệu.");
      }
    }else if(c==='"'&&!field&&!closed)quoted=true;
    else if(closed||c==='"')throw Error("Hãy kiểm tra dấu ngoặc kép trong CSV.");
    else field+=c;
  }
  if(quoted)throw Error("Thiếu dấu ngoặc kép đóng.");
  const [headers,...rows]=table;
  if(!validData({headers,rows}))throw Error("Cần dòng tiêu đề và dữ liệu có cùng số cột (2–16).");
  return {headers,rows};
}
export function parseCsv(source:string):Sheet{
  if(source.length>1000000)throw Error("Tệp quá lớn. Hãy chọn tối đa 300 dòng.");
  const text=source.replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n");
  let error:unknown;
  for(const sep of ["\t",";",","]){
    try{return decode(text,sep)}
    catch(e){if(!error&&text.split("\n",1)[0].includes(sep))error=e}
  }
  throw error??Error("Hãy phân cách cột bằng dấu phẩy, chấm phẩy hoặc Tab.");
}
export function numeric(text:string){
  const s=text.trim().replace(",",".");
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s))return null;
  const n=Number(s);
  return Number.isFinite(n)&&Math.abs(n)<1e100?n:null;
}
export function statistics(values:number[]){
  if(!values.length)return [];
  const a=values.slice().sort((x,y)=>x-y),n=a.length;
  const sum=a.reduce((x,y)=>x+y,0);
  return [sum,sum/n,(a[Math.floor((n-1)/2)]+a[Math.floor(n/2)])/2,a[0],a[n-1]];
}
