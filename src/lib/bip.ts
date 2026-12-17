export const bipPoses=[
  "idle","hello","welcome","watch","think","curious","hint","point","read","type",
  "run","wait","debug","surprise","miss","encourage","correct","streak","finish","badge",
  "water","grow","sleep","wake","drag","place","walk","focus","review","celebrate"
] as const;
export type BipPose=typeof bipPoses[number];

export function puzzlePose(correct:boolean,missed:boolean,streak:number):BipPose{
  if(!correct)return missed?"encourage":"miss";
  return missed?"celebrate":streak>=2?"streak":"correct";
}

// Each exercise owns its reaction. Reset only the current character, never
// keep a card or a student answer in a global store.
export function reactBip(scope:Element|null,pose:BipPose){
  const actor=scope?.querySelector<HTMLElement>(".vt-bip");
  if(!actor)return;
  if(actor.dataset.pose!==pose){actor.dataset.pose=pose;return}
  if(document.documentElement.hasAttribute("data-lite")||actor.hasAttribute("data-still"))return;
  for(const animation of actor.getAnimations?.({subtree:true})??[]){
    const timing=animation.effect?.getTiming();
    if(timing?.iterations===1)animation.currentTime=0;
  }
}

export function exerciseBip(host:HTMLElement,pose:BipPose){
  reactBip(host.closest(".mini-lesson"),pose);
}
