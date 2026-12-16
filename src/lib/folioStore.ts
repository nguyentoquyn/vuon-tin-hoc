export const folioKey="vt-folio-1";
export const kinds={python:"Python",web:"Web",sql:"SQL",logic:"Logic",data:"Dữ liệu",other:"Tự tạo"};
export type Piece={id:string,kind:keyof typeof kinds,title:string,note:string,files:{name:string,text:string}[]};
export type Folio={title:string,items:Piece[]};
const label=(s:unknown,max:number)=>typeof s==="string"&&s.trim().length>0&&s.length<=max;

export function parseFolio(raw:string):Folio{
  const f=JSON.parse(raw);
  if(!label(f?.title,80)||!Array.isArray(f.items)||f.items.length>40||
    new Set(f.items.map((p:Piece)=>p?.id)).size!==f.items.length)throw Error("Hồ sơ không hợp lệ hoặc vượt 40 sản phẩm.");
  const items=f.items.map((p:Piece)=>{
    if(!p||typeof p.id!=="string"||!/^[a-f0-9-]{36}$/.test(p.id)||typeof p.kind!=="string"||!Object.hasOwn(kinds,p.kind)||
      !label(p.title,80)||typeof p.note!=="string"||p.note.length>1200||
      !Array.isArray(p.files)||p.files.length>6||(!p.files.length&&!p.note.trim())||
      !p.files.every(file=>label(file?.name,100)&&typeof file.text==="string"&&file.text.length<=2000000))
      throw Error("Kiểm tra tên, mô tả và nội dung sản phẩm.");
    return {id:p.id,kind:p.kind,title:p.title,note:p.note,files:p.files.map(({name,text})=>({name,text}))};
  });
  return {title:f.title,items};
}
