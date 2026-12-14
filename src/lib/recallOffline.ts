// Published packs only. A pending download may not have all of its dependencies.
export async function offlineLinks(urls:string[]) {
  const available=new Set<string>();
  if(!navigator.serviceWorker?.controller || !("caches" in window)) return available;
  const match=(path:string,name:string)=>caches.match(path,{cacheName:name});
  const records=async(name:string)=>{
    if(!await caches.has(name)) return [];
    const cache=await caches.open(name);
    return Promise.all((await cache.keys()).map(async key=>(await cache.match(key))?.json()));
  };
  const [packs,games]=await Promise.all([
    records("vt-pack-index-v1").catch(()=>[]),
    records("vuon-tin-game-offline-v1-registry").catch(()=>[])
  ]);
  await Promise.allSettled(urls.map(async href=>{
    const url=new URL(href,location.origin);
    const path=url.pathname;
    if(path.startsWith("/game/")) {
      const band=url.searchParams.get("dao");
      const registration=await navigator.serviceWorker.getRegistration(path);
      if(!registration?.active || !registration.scope.endsWith("/game/")) return;
      for(const game of games) {
        if(!game?.paths?.includes(path) || (band && !game.paths.includes("/game/goi/"+band+".json"))) continue;
        if(!await caches.has(game.name)) continue;
        const cache=await caches.open(game.name);
        const files=new Set((await cache.keys()).map(req=>new URL(req.url).pathname));
        if(game.paths.every((p:string)=>files.has(p))) {available.add(href);return}
      }
      return;
    }
    for(const pack of packs) {
      const hash=pack?.files?.[path];
      if(!hash) continue;
      if(await (pack.name?match(path,pack.name):match("/_vt/file/"+encodeURIComponent(hash),"vt-pack-files-v2"))) {
        available.add(href);
        return;
      }
    }
    if(path.startsWith("/bai-hoc/") && await match(path,"vt-saved-v1")) available.add(href);
  }));
  return available;
}
