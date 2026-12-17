// Use one observer across static pages, React mounts and lesson clones.
// The component remains a readable SVG even with scripting disabled.
if("customElements" in window && "IntersectionObserver" in window && !customElements.get("vt-bip")){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)entry.target.toggleAttribute("data-paused",!entry.isIntersecting);
  });
  customElements.define("vt-bip",class extends HTMLElement{
    connectedCallback(){observer.observe(this)}
    disconnectedCallback(){observer.unobserve(this)}
  });
}
