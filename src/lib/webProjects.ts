export const webKey="vt-web-projects-1";
export type Site={name:string,html:string,css:string,js:string};
export type SiteFile=Site & {id:string};
export function validSites(data:unknown):data is SiteFile[]{
  return Array.isArray(data)&&data.length<=40&&new Set(data.map(p=>p?.id)).size===data.length&&
    data.every(p=>p&&typeof p.id==="string"&&/^[0-9a-f-]{36}$/.test(p.id)&&typeof p.name==="string"&&p.name.trim()&&p.name.length<=60&&
      [p.html,p.css,p.js].every(code=>typeof code==="string"&&code.length<=16000));
}
