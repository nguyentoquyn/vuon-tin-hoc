import {createElement,type CSSProperties} from "react";
import type {BipPose} from "../lib/bip";
import BipArt from "./BipArt";
import "../styles/bip.css";

type Props={
  pose?:BipPose; size?:number; look?:number; still?:boolean;
  signal?:string|number; className?:string;
};

export default function Bip({pose="idle",size=80,look=0,still=false,signal,className=""}:Props){
  const style={"--bip-size":size+"px","--bip-look-x":Math.max(-1,Math.min(1,look))*4+"px"} as CSSProperties;
  return createElement("vt-bip",{
    class:"vt-bip "+className,"data-pose":pose,"data-still":still?"":undefined,
    "aria-hidden":"true",style
  },<BipArt key={signal}/>);
}
