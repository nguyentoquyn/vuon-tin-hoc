import ExtraEdit,{extraIds} from "./ExtraEdit";
import SequenceEdit,{sequenceIds} from "./SequenceEdit";
import NumberEdit,{numberIds} from "./NumberEdit";
import FormulaEdit,{formulaIds} from "./FormulaEdit";
import type {ComponentType} from "react";
import GraphEdit,{graphIds} from "./GraphEdit";
import TreeEdit,{treeIds} from "./TreeEdit";
import DpEdit,{dpIds} from "./DpEdit";
import StructureEdit,{structureIds} from "./StructureEdit";

type Editor=ComponentType<{slug:string;input:string;apply:(s:string)=>void}>;
export const editors=new Map<string,Editor>();
for(const [ids,component] of [[graphIds,GraphEdit],[treeIds,TreeEdit],[dpIds,DpEdit],[structureIds,StructureEdit],[extraIds,ExtraEdit],[sequenceIds,SequenceEdit],[numberIds,NumberEdit],[formulaIds,FormulaEdit]] as const){
  for(const id of ids){
    if(editors.has(id))throw Error("Trùng trình chỉnh sửa "+id);
    editors.set(id,component);
  }
}
