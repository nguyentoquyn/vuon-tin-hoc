import Game, { type GamePageProps } from "./Game.tsx";
import { Arcade } from "./ArcadeSelection.tsx";

export default function GameArcadePage(props: GamePageProps) {
  return <Game {...props} initialView="arcade" initialScreen={Arcade} />;
}
