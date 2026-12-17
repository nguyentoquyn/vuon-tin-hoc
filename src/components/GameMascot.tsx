import Bip from "./Bip";
import type {BipPose} from "../lib/bip.ts";

const actions = {
  idle:"idle", aim:"watch", point:"point", reach:"drag", place:"place",
  miss:"miss", work:"run", walk:"walk", good:"correct", try:"encourage"
} as const satisfies Record<string,BipPose>;
type Pose = keyof typeof actions;

export function GameMascot({pose,look,reduced,signal}: {pose:Pose;look:number;reduced:boolean;signal?:string}) {
  return <span className="mascot-stand" data-pose={pose} aria-hidden="true">
    <Bip pose={actions[pose]} look={look} still={reduced} signal={signal}/>
  </span>;
}
