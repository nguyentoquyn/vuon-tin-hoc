import Bip from "./Bip";
import type {BipPose} from "../lib/bip.ts";
import "./clinic-bip.css";

const moods={idle:"curious",busy:"run",error:"debug",success:"correct"} as const;
type Props={mood?:keyof typeof moods;pose?:BipPose;signal?:string|number};

export default function ClinicBip({mood="idle",pose,signal}:Props) {
  return <Bip className="clinic-bip" size={112} pose={pose??moods[mood]} signal={signal}/>;
}
