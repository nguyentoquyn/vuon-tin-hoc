export type SavedQuery={id:string,name:string,db:number|"lesson",sql:string};
export const queryKey="vt-sql-queries-1";
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;

function checked(item:SavedQuery):SavedQuery {
  if(typeof item?.id!=="string"||!uuid.test(item.id))throw new Error("Mã truy vấn không hợp lệ.");
  const {id,name,db,sql}=item;
  if(typeof name!=="string"||!name.trim()||name.length>60)throw new Error("Đặt tên truy vấn từ 1 đến 60 ký tự.");
  if(db!=="lesson"&&(!Number.isInteger(db)||db<0||db>2))throw new Error("Hãy chọn một cơ sở dữ liệu mẫu.");
  if(typeof sql!=="string"||!sql.trim()||sql.length>12000)throw new Error("Nhập câu SQL dài từ 1 đến 12.000 ký tự.");
  return {id,name:name.trim(),db,sql};
}

export function parseQueries(text:string):SavedQuery[]{
  const items=JSON.parse(text);
  if(!Array.isArray(items)||new Set(items.map(item=>item?.id)).size!==items.length)
    throw new Error("Danh sách truy vấn không hợp lệ.");
  return items.map(checked);
}

export function listQueries():SavedQuery[]{
  try{return parseQueries(localStorage.getItem(queryKey)??"[]")}
  catch{throw new Error("Không đọc được truy vấn đã lưu. Hãy kiểm tra bộ nhớ trình duyệt.")}
}
function write(items:SavedQuery[]){
  try{
    if(items.length)localStorage.setItem(queryKey,JSON.stringify(items));
    else localStorage.removeItem(queryKey);
  }catch{throw new Error("Không lưu được thay đổi. Hãy kiểm tra dung lượng và quyền lưu trên thiết bị.")}
}
export function saveQuery(item:SavedQuery):void{
  write([checked(item),...listQueries().filter(q=>q.id!==item.id)]);
}
export function removeQuery(id:string):void{
  if(!uuid.test(id))throw new Error("Mã truy vấn không hợp lệ.");
  write(listQueries().filter(q=>q.id!==id));
}
