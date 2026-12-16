export type PlayProject = {
  id: string;
  name: string;
  code: string;
  input: string;
  updated: number;
  workshop?: { id:string; completed:number };
};

export const projectPrefix = "vt-python-project:";
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
export const isProjectKey = (key:string) =>
  key.startsWith(projectPrefix) && uuid.test(key.slice(projectPrefix.length));

// The storage key and the embedded id must agree, including after a restore.
function validate(key:string, value:Partial<PlayProject>):PlayProject {
  if (!isProjectKey(key) || typeof value?.id !== "string" || projectPrefix + value.id !== key)
    throw new Error("Mã dự án không hợp lệ.");
  const {id,name,code,input,updated} = value;
  if (typeof name !== "string" || !name.trim() || name.length > 60)
    throw new Error("Đặt tên dự án từ 1 đến 60 ký tự.");
  if (typeof code !== "string" || code.length > 12000)
    throw new Error("Mã Python dài tối đa 12.000 ký tự.");
  if (typeof input !== "string" || input.length > 4000)
    throw new Error("Dữ liệu nhập dài tối đa 4.000 ký tự.");
  if (typeof updated !== "number" || !Number.isSafeInteger(updated) || updated < 0 || updated > 8640000000000000)
    throw new Error("Thời điểm lưu không hợp lệ.");
  const project:PlayProject = {id,name:name.trim(),code,input,updated};
  if (value.workshop !== undefined) {
    const step = value.workshop;
    if (typeof step?.id !== "string" || step.id.length > 120 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(step.id)
      || !Number.isInteger(step.completed) || step.completed < 0 || step.completed > 3)
      throw new Error("Tiến độ thực hành dự án không hợp lệ.");
    project.workshop = {id:step.id,completed:step.completed};
  }
  return project;
}

export function parseProject(key:string, text:string):PlayProject {
  return validate(key,JSON.parse(text));
}

export function listProjects():PlayProject[] {
  const projects:PlayProject[] = [];
  try {
    for (const key of Object.keys(localStorage)) {
      if (!isProjectKey(key)) continue;
      const text = localStorage.getItem(key);
      if (text === null) continue;
      try { projects.push(parseProject(key,text)); }
      catch { /* A damaged entry must not hide other projects. */ }
    }
  } catch {
    throw new Error("Không đọc được dự án. Hãy kiểm tra quyền lưu của trình duyệt.");
  }
  return projects.sort((a,b)=>b.updated-a.updated || a.id.localeCompare(b.id));
}

export function saveProject(project:PlayProject):void {
  const key = projectPrefix + project.id;
  const value = validate(key,project);
  try { localStorage.setItem(key,JSON.stringify(value)); }
  catch { throw new Error("Chưa lưu được dự án. Hãy kiểm tra dung lượng và quyền lưu của trình duyệt."); }
}

export function deleteProject(id:string):void {
  const key = projectPrefix + id;
  if (!isProjectKey(key)) throw new Error("Mã dự án không hợp lệ.");
  try { localStorage.removeItem(key); }
  catch { throw new Error("Chưa xóa được dự án. Hãy kiểm tra quyền lưu của trình duyệt."); }
}
