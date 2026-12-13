import Game, { type GamePageProps } from "./Game.tsx";
import { Workshop } from "./GameOverview.tsx";

export default function GameHomePage(props: GamePageProps) {
  return <Game {...props} initialView="home" initialScreen={Workshop} />;
}
